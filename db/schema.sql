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
);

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
);
