// Language bytes are supplied by the page. Tesseract.js 6.0.1 needs the code on initialization.
self.addEventListener('message', ({data}) => {
  if (data.action === 'initialize') data.payload.langs = 'kor';
});
importScripts('./tesseract-core-lstm.wasm.js', './worker.min.js');
