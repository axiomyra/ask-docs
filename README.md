# Ask Docs

A small chatbot that answers only from your documents, shows its source and says when it doesn't know. Plain JavaScript, no libraries or API key.

**Try it:** https://axiomyra.github.io/ask-docs/

## Use it in your code

```js
const { Bot } = require('./ask-docs.js');

const bot = new Bot([{ title: 'Delivery', text: 'Delivery is free for orders over $50.' }]);
bot.ask('Is delivery free?');   // { found: true, answer: '...', source: 'Delivery', score: ... }
bot.ask('Who is the CEO?');     // { found: false, ... }
```

## Test it

```
node test.js
```

In the tests, it answers all 12 questions that are covered by the sample documents and declines all 7 that are not. All test data is made up.

## Limits

It matches words, not meaning, so a question that uses different words from the document can be missed, and a question that shares words with the wrong sentence can get the wrong sentence back. Every answer is copied from your documents, never written by the bot.

## Licence

MIT. Made by [Axiomyra](https://www.axiomyra.workers.dev).
