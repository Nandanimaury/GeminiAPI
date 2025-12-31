 const userInput = document.getElementById("userInput");
const output = document.getElementById("output");

const askBtn = document.getElementById("askBtn");
const summaryBtn = document.getElementById("summaryBtn");
const ideaBtn = document.getElementById("ideaBtn");

const API_KEY = "AIzaSyDZDeS2a60xXi1TxQ09L-jwDjDtIJ4KBQs";

const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;


async function fetchFromGemini(prompt) {
  output.innerText = "Thinking... 🤖";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    });

    const data = await response.json();

    output.innerText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI 😢";
  } 
  catch (error) {
    output.innerText = "Error fetching data!";
    console.error(error);
  }
}


askBtn.addEventListener("click", () => {
  fetchFromGemini(`Answer clearly:\n${userInput.value}`);
});

summaryBtn.addEventListener("click", () => {
  fetchFromGemini(`Summarize simply:\n${userInput.value}`);
});

ideaBtn.addEventListener("click", () => {
  fetchFromGemini(`Generate 5 ideas about:\n${userInput.value}`);
});
