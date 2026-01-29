// index.js
require("dotenv").config();
const express = require("express");
const LLMAgent = require("./agent");

const app = express();
app.use(express.json());

app.post("/agent", async (req, res) => {
  const userMessage = req.body.message;

  const agent = new LLMAgent(userMessage);
  const result = await agent.run();

  res.json({
    input: userMessage,
    agentResponse: result
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`LLM Agent API running on port ${PORT}`);
});
