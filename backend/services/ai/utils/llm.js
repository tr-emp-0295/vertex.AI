import { ChatOpenRouter } from "@langchain/openrouter";

const llm = new ChatOpenRouter({
  model: "nvidia/nemotron-3.5-lightning:free", //"deepseek/deepseek-chat:free",
  temperature: 0,
  maxTokens: 1024,
  apiKey: process.env.OPENROUTER_API_KEY,
    configuration: {
    baseURL: "https://openrouter.ai/api/v1",
  },
  // other params...
});

export default llm