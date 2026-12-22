// Answers questions using only the documents you give it, names its source, and says so when it can't find an answer.
// No libraries, no internet and no language model: it is a search method called TF-IDF, where rare words count for more.
const AskDocs = (() => {
  const SKIP = new Set('a an the is are was were be been am do does did can could will would should shall may might must i you he she it we they me my your our their its this that these those of to in on at by for from with about as and or but if so not no what when where who which why how much many any some there have has had get got want need please tell'.split(' '));
  const stem = w => { for (const end of ['ing', 'ed', 'es', 's']) if (w.endsWith(end) && w.length - end.length >= 3 && !w.endsWith('ss')) { w = w.slice(0, -end.length); break; } return w.replace(/(.)\1$/, '$1').replace(/e$/, '').replace(/y$/, 'i'); };
  const words = text => (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !SKIP.has(w)).map(stem);

  class Bot {
    // docs: [{ title, text }]. Every sentence becomes one passage that can be found.
    constructor(docs, { sure = 0.3 } = {}) {
      this.sure = sure;
      this.passages = docs.flatMap(d => d.text.split(/(?<=[.!?])\s+/).filter(Boolean).map(text => ({ title: d.title, text, words: [...words(text), ...words(d.title)] })));
      const seen = new Map(); this.passages.forEach(p => new Set(p.words).forEach(w => seen.set(w, (seen.get(w) || 0) + 1)));
      this.rare = w => Math.log(1 + this.passages.length / (seen.get(w) || 0.5));
      this.passages.forEach(p => { p.vector = this.vector(p.words); });
    }
    vector(list) { const v = new Map(); list.forEach(w => v.set(w, (v.get(w) || 0) + 1)); let sum = 0; v.forEach((n, w) => { const x = (1 + Math.log(n)) * this.rare(w); v.set(w, x); sum += x * x; }); v.forEach((x, w) => v.set(w, x / Math.sqrt(sum))); return v; }

    // every passage with a score from 0 to 1, best first
    search(question) { const q = this.vector(words(question)); return this.passages.map(p => { let score = 0; const matched = []; q.forEach((x, w) => { if (p.vector.has(w)) { score += x * p.vector.get(w); matched.push(w); } }); return { ...p, score, matched }; }).sort((a, b) => b.score - a.score); }
    ask(question) { const best = this.search(question)[0]; return best && best.score >= this.sure ? { found: true, answer: best.text, source: best.title, score: best.score } : { found: false, answer: "I can't find that in these documents.", source: null, score: best ? best.score : 0 }; }
  }

  // documents of a made-up shop, so the demo has something to read
  const SAMPLE = [
    { title: 'Delivery', text: 'Standard delivery takes 3 to 5 working days. Express delivery arrives the next working day if you order before 2 pm. Delivery is free for orders over $50. We deliver to 14 countries.' },
    { title: 'Returns', text: 'You can return any unused item within 30 days. Refunds reach your bank account within 5 working days. Sale items can be exchanged but not refunded.' },
    { title: 'Warranty', text: 'Every product has a 2 year warranty. The warranty covers faults but not accidental damage. Keep your receipt to make a warranty claim.' },
    { title: 'Payment', text: 'You can pay by card, bank transfer or cash on delivery. Your card is charged when the order leaves our warehouse.' },
    { title: 'Opening hours', text: 'The shop is open from 9 am to 6 pm, Monday to Saturday. We are closed on Sunday and public holidays.' },
    { title: 'Account', text: 'You can reset your password from the login page. To close your account, write to our support team.' }
  ];
  return { Bot, words, SAMPLE };
})();
if (typeof module !== 'undefined') module.exports = AskDocs;
