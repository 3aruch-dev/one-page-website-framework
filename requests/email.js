// The email the client gets: the details in one table, the message last, and nothing extra.
// Everything a visitor typed goes through esc() before it reaches the HTML.
import site from '../site.config.mjs';
import copy from '../src/copy/en.json' with { type: 'json' };

const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);
const show = (date, options) => new Intl.DateTimeFormat('en-GB', options).format(date);
const day = { day: 'numeric', month: 'long', year: 'numeric' };
// Right-to-left words get invisible marks, so an English subject keeps its order. Long ones are cut there only.
const quote = (s) => {
  const cut = [...s].slice(0, 60).join('');
  return /[\u0590-\u08ff]/.test(cut) ? `\u2068${cut}\u2069` : cut;
};

export const compose = (f, now = new Date()) => {
  const { fields, subject, requests: { timeZone } } = site;
  const nice = ({ name, type }) => (type === 'date' && f[name] ? show(new Date(f[name]), { weekday: 'long', ...day, timeZone: 'UTC' }) : f[name]);
  const link = ({ name, type }) => {
    if (type === 'email') return `mailto:${encodeURIComponent(f[name])}`;
    // Phones dial a number with its country code only when it starts with a plus.
    if (type === 'tel') return `tel:${/^\s*\+|^972/.test(f[name]) ? '+' : ''}${f[name].replace(/\D/g, '')}`;
  };
  const sent = `${show(now, { ...day, timeZone })} at ${show(now, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone })}`;
  const title = 'You have a new request';
  const rows = [
    ...fields.filter((x) => x.type !== 'long' && f[x.name]).map((x) => [copy[`field.${x.name}`], nice(x), link(x)]),
    ['Form sent', sent],
  ];
  const notes = fields.filter((x) => x.type === 'long' && f[x.name]).map((x) => f[x.name]);
  const value = (v, href) => (href ? `<a href="${esc(href)}" style="color:#111113"><span dir="auto">${esc(v)}</span></a>` : `<span dir="auto">${esc(v)}</span>`);

  return {
    subject: subject.map((n) => fields.find((x) => x.name === n)).filter((x) => x && f[x.name])
      .map((x) => (x.type === 'date' ? show(new Date(f[x.name]), { ...day, timeZone: 'UTC' }) : quote(f[x.name]))).join(', '),
    text: [title, '', ...rows.map(([k, v]) => `${k}: ${v}`), ...notes.flatMap((n) => ['', 'Their message:', n])].join('\n'),
    // One light background and no dark blocks: Gmail's dark mode flips every colour, so a dark header would turn white.
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#ffffff;font-family:Helvetica,Arial,sans-serif;color:#55555c">
<table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;word-break:break-word">
<tr><td style="padding:20px 8px 12px"><h1 style="margin:0;font-size:26px;line-height:1.2;color:#111113">${title}</h1></td></tr>
<tr><td style="padding:0 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:16px;line-height:1.4">
${rows.map(([k, v, href]) => `<tr><td style="padding:11px 12px 11px 0;border-top:1px solid #dcdce0;width:110px;vertical-align:top">${esc(k)}</td><td style="padding:11px 0;border-top:1px solid #dcdce0;color:#111113">${value(v, href)}</td></tr>`).join('\n')}
</table></td></tr>
${notes.map((n) => `<tr><td style="padding:22px 8px 0"><h2 style="margin:0 0 8px;font-size:17px;color:#111113">Their message</h2><div dir="auto" style="padding:16px 18px;border-radius:12px;background:#f3f3f4;font-size:17px;line-height:1.5;color:#111113">${esc(n).replace(/\r?\n/g, '<br>')}</div></td></tr>`).join('')}
<tr><td style="height:24px"></td></tr>
</table></body></html>`,
  };
};
