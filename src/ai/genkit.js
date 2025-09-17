const {genkit} = require('genkit');
const {googleAI} = require('@genkit-ai/googleai');

const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});
module.exports.ai = ai;
