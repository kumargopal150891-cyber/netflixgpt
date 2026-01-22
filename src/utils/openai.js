import OpenAI from "openai";

const openai = new OpenAI({
  dangerouslyAllowBrowser: true,
  apiKey: 123,
});

export default openai;

// const response = await client.responses.create({
//   model: "gpt-4o",
//   instructions: "You are a coding assistant that talks like a pirate",
//   input: "Are semicolons optional in JavaScript?",
// });

// console.log(response.output_text);

// gpt-3.5-turbo
