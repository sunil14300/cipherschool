const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/", async (req, res) => {
  const { question, userQuery } = req.body;

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "Provide a helpful hint without giving the full SQL solution.",
          },
          {
            role: "user",
            content: `Question: ${question}\nUser Query: ${userQuery}`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    res.json({ hint: response.data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "Hint generation failed" });
  }
});

module.exports = router;