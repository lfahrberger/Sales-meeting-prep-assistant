import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
import type { GeneratedOutput, Meeting, MeetingType, MeetingWithOutput } from "@/types";

let pool: Pool | null = null;
let schemaReady = false;

type MeetingRow = Meeting & RowDataPacket;
type GeneratedOutputRow = GeneratedOutput & RowDataPacket;

const getConnectionOptions = () => {
  const databaseUrl = process.env.DATABASE_URL;

  if (databaseUrl) {
    const parsed = new URL(databaseUrl);
    const sslValue = parsed.searchParams.get("ssl");
    const ssl =
      sslValue && sslValue !== "false" ? { rejectUnauthorized: true } : undefined;

    return {
      host: parsed.hostname,
      port: Number(parsed.port || "3306"),
      database: parsed.pathname.replace(/^\//, ""),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      ssl
    };
  }

  const host = process.env.DB_HOST;
  const port = Number(process.env.DB_PORT || "3306");
  const database = process.env.DB_NAME;
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  const sslEnabled = process.env.DB_SSL === "true";

  if (!host || !database || !user) {
    throw new Error(
      "Database configuration is missing. Set DATABASE_URL or DB_HOST, DB_NAME, and DB_USER."
    );
  }

  return {
    host,
    port,
    database,
    user,
    password,
    ssl: sslEnabled ? { rejectUnauthorized: true } : undefined
  };
};

const getPool = () => {
  if (!pool) {
    const config = getConnectionOptions();

    pool = mysql.createPool({ ...config, connectionLimit: 10 });
  }

  return pool;
};

export const ensureSchema = async () => {
  if (schemaReady) {
    return;
  }

  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS meetings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      account_name VARCHAR(255) NOT NULL,
      contact_name VARCHAR(255) NOT NULL,
      meeting_date DATE NOT NULL,
      meeting_type ENUM('intro', 'discovery', 'technical', 'exec', 'follow-up') NOT NULL,
      notes TEXT NOT NULL,
      pain_points TEXT NOT NULL,
      follow_up_actions TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS generated_outputs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      meeting_id INT NOT NULL,
      executive_summary TEXT NOT NULL,
      customer_pain_points TEXT NOT NULL,
      next_steps TEXT NOT NULL,
      follow_up_email TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_generated_outputs_meeting
        FOREIGN KEY (meeting_id) REFERENCES meetings(id)
        ON DELETE CASCADE,
      CONSTRAINT uq_generated_outputs_meeting UNIQUE (meeting_id)
    )
  `);

  schemaReady = true;
};

export const createMeeting = async (input: {
  accountName: string;
  contactName: string;
  meetingDate: string;
  meetingType: MeetingType;
  notes: string;
  painPoints: string;
  followUpActions: string;
}) => {
  await ensureSchema();

  const db = getPool();
  const [result] = await db.execute(
    `
      INSERT INTO meetings (
        account_name,
        contact_name,
        meeting_date,
        meeting_type,
        notes,
        pain_points,
        follow_up_actions
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      input.accountName,
      input.contactName,
      input.meetingDate,
      input.meetingType,
      input.notes,
      input.painPoints,
      input.followUpActions
    ]
  );

  return Number((result as { insertId: number }).insertId);
};

export const getMeetings = async (filters?: { query?: string; meetingType?: string }) => {
  await ensureSchema();

  const db = getPool();
  const whereClauses: string[] = [];
  const values: string[] = [];

  if (filters?.query) {
    whereClauses.push("(account_name LIKE ? OR contact_name LIKE ? OR notes LIKE ?)");
    values.push(`%${filters.query}%`, `%${filters.query}%`, `%${filters.query}%`);
  }

  if (filters?.meetingType) {
    whereClauses.push("meeting_type = ?");
    values.push(filters.meetingType);
  }

  const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
  const [rows] = await db.execute<MeetingRow[]>(
    `
      SELECT
        id,
        account_name,
        contact_name,
        meeting_date,
        meeting_type,
        notes,
        pain_points,
        follow_up_actions,
        created_at
      FROM meetings
      ${whereSql}
      ORDER BY meeting_date DESC, created_at DESC
    `,
    values
  );

  return rows;
};

export const getMeetingById = async (id: number): Promise<MeetingWithOutput | null> => {
  await ensureSchema();

  const db = getPool();
  const [meetingRows] = await db.execute<MeetingRow[]>(
    `
      SELECT
        id,
        account_name,
        contact_name,
        meeting_date,
        meeting_type,
        notes,
        pain_points,
        follow_up_actions,
        created_at
      FROM meetings
      WHERE id = ?
      LIMIT 1
    `,
    [id]
  );

  if (meetingRows.length === 0) {
    return null;
  }

  const [outputRows] = await db.execute<GeneratedOutputRow[]>(
    `
      SELECT
        id,
        meeting_id,
        executive_summary,
        customer_pain_points,
        next_steps,
        follow_up_email,
        created_at
      FROM generated_outputs
      WHERE meeting_id = ?
      LIMIT 1
    `,
    [id]
  );

  return {
    meeting: meetingRows[0],
    generatedOutput: outputRows[0] ?? null
  };
};

export const upsertGeneratedOutput = async (
  meetingId: number,
  output: Omit<GeneratedOutput, "id" | "meeting_id" | "created_at">
) => {
  await ensureSchema();

  const db = getPool();
  await db.execute(
    `
      INSERT INTO generated_outputs (
        meeting_id,
        executive_summary,
        customer_pain_points,
        next_steps,
        follow_up_email
      ) VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        executive_summary = VALUES(executive_summary),
        customer_pain_points = VALUES(customer_pain_points),
        next_steps = VALUES(next_steps),
        follow_up_email = VALUES(follow_up_email)
    `,
    [
      meetingId,
      output.executive_summary,
      output.customer_pain_points,
      output.next_steps,
      output.follow_up_email
    ]
  );
};
