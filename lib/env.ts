const required = (value: string | undefined, label: string) => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${label}`);
  }

  return value;
};

export const getLlmApiKey = () => required(process.env.LLM_API_KEY, "LLM_API_KEY");

export const getLlmModel = () => process.env.LLM_MODEL || "gpt-4.1-mini";
