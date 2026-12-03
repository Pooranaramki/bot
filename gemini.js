const {GoogleGenAI} = require("@google/genai");
// let dotenv=require('dotenv')
// dotenv.config()
const ai = new GoogleGenAI({apiKey:process.env.GEMINIAPIKEYSECE});
let callai=async (query)=>{
    const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: query,
});


return interaction.output_text;
}
module.exports=callai