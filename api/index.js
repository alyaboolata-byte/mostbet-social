const handler = require('../lib/index.js');

const CLARITY_PROJECT_ID = 'z811iixbor';
const CLARITY_SNIPPET = `<script>(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");</script>`;

function adjustHtml(html) {
  let adjusted = html
    .replace(/<p class="eyebrow">MOSTBET[^<]*<\/p>/g, '<p class="eyebrow">MOSTBET</p>')
    .replace(/(<div class="footer-bottom"><span>[^<]*<\/span>)<span>[^<]*<\/span>/g, '$1')
    .replace(/\/assets\/logo\.jpg/g, '/assets/logo.png')
    .replace(/Ã¢Â€Â”|&mdash;|&#8212;|&#x2014;/gi, '-');

  if (!adjusted.includes('clarity.ms/tag/') && adjusted.includes('</head>')) {
    adjusted = adjusted.replace('</head>', CLARITY_SNIPPET + '</head>');
  }

  return adjusted;
}

module.exports = (req, res) => {
  const requestPath = new URL(req.url, 'https://mostbet.social').pathname;
  const arabicLogin = requestPath === '/ar/login/' || requestPath === '/ar/login';
  if (arabicLogin) { req.query = req.query || {}; req.query.path = 'en/login'; }
  const originalEnd = res.end;
  res.end = function (body, ...args) {
    if (String(res.getHeader('Content-Type') || '').startsWith('text/html') && body != null) {
      body = adjustHtml(Buffer.isBuffer(body) ? body.toString('utf8') : String(body))
        .split('https://r1wjbhb.com¶»§q«^