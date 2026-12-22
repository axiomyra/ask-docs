// node test.js
const assert = require('assert'), { Bot, SAMPLE } = require('./ask-docs.js'), bot = new Bot(SAMPLE);

const known = [
  ['How long does standard delivery take?', '3 to 5'], ['Is delivery free?', '$50'], ['How many countries do you deliver to?', '14 countries'], ['Can I return an unused item?', '30 days'],
  ['When will my refund reach my bank account?', '5 working days'], ['Is accidental damage covered by the warranty?', 'accidental damage'], ['How many years is the warranty?', '2 year'], ['Can I pay by bank transfer?', 'bank transfer'],
  ['Are you open on Monday?', '9 am'], ['Are you closed on public holidays?', 'closed on Sunday'], ['How do I reset my password?', 'login page'], ['When is my card charged?', 'leaves our warehouse']
];
known.forEach(([q, part]) => { const a = bot.ask(q); assert(a.found && a.answer.includes(part), `${q} -> ${a.answer} (${a.score.toFixed(2)})`); });
const unknown = ['Who is the CEO?', 'What is the weather today?', 'Do you sell bicycles?', 'Can I bring my dog?', 'Tell me a joke', 'What is your share price?', ''];
unknown.forEach(q => { const a = bot.ask(q); assert(!a.found, `${q} -> ${a.answer} (${a.score.toFixed(2)})`); });
// an answer is always a sentence copied from the documents, never invented
known.forEach(([q]) => { const a = bot.ask(q); assert(SAMPLE.find(d => d.title === a.source).text.includes(a.answer)); });
console.log(`${known.length} of ${known.length} known questions answered, ${unknown.length} of ${unknown.length} unknown questions declined`);
console.log('ask-docs: all tests passed');
