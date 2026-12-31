# Rules for every website made with this framework

Read `docs/PLAYBOOK.md` for the steps and `docs/INTAKE.md` for this client. If `docs/INTAKE.md` is empty, do the intake first. Do not start designing.

"The owner" is the person who runs this project with you. "The client" is the person the website is for. Notes from the client count through the owner.

## How to work

1. **Decide the look before the page.** Show different looks of the first screen, get one choice, then build. Never polish a look that nobody chose.
2. **Work in rounds.** Collect all the notes, repeat them back as one numbered list, do them all, then show the result once. Do not show one change at a time before launch.
3. **Give options for taste, not a guess.** For an icon, a line of text or a color, show 3 to 10 options at real size and recommend one. After two rejected tries, stop and ask what it should feel like, with an example.
4. **When a new note goes against an old one, say so** in one line, follow the newest, and mark the old one as replaced in `docs/DECISIONS.md`.
5. **Change only what was asked.** Something the client likes is locked: list it in `docs/DECISIONS.md` and do not touch it as a side effect.
6. **Do not wait for missing facts.** Mark them TODO and go on. Never invent a quote, a client, a number, an award or a reply time.
7. **One worker in one folder.** Another Claude session on the same site gets its own branch and its own folder (`git worktree`). Before each launch, read the full difference against what is live. If something there was not asked for, leave it out and say so.
8. **Look before you say it is done.** Run `npm run check`, then `npm run shots`, and look at the pictures in every language. Say what was not tested, such as a real iPhone.
9. **Document each round** in `docs/DECISIONS.md`: what was asked, what changed, the reaction. Commit and push.

## Words

- Short, and true for this client only. If a competitor could use the line, rewrite it.
- Name a real moment the visitor can picture. No "premier", "elevate", "unforgettable experience".
- One line on a card. The pictures carry the feeling.
- Keep one voice, "I", "we" or "they", on the whole page.
- Button words come from the client. Ask in the intake.
- Do not edit a text that the client wrote. Translate it, and mark each translation until a native reader has checked it.

## Design

- The first screen says who, what and for whom, with one button.
- Every choice has a reason in the intake. Copy ideas from reference sites, never their text, pictures, logo or code.
- Colors, fonts and shapes live in the theme file. Do not put them in `site.css`.
- Design the phone first and the computer on its own. A thing that works on one can be wrong on the other.
- Motion follows the scroll directly or happens once. No bounce and no delay. On touch screens, one smooth move, not a move tied to the finger.
- Two sections of very different brightness: spread the change over a full screen of scrolling. A short gradient looks like a grey strip.
- An effect that needs more than one try goes in its own branch, with a preview.

## Photos and videos

- Ask for the client's own material in the intake. Do not spend time on stock pictures. Empty places stay marked as empty.
- Before you cut anything, watch it all and make one list: what each shows, bright or dark, who is in it, best seconds, best place.
- Put the kind of customer the client wants more of first, on the phone too.
- One source, one place, unless the client agrees to more. Each file has its line in `src/media/media.json`.
- Recognisable people need permission before launch, and children need it from the family. If nobody has confirmed it, it is `"people": "ask"` and does not go live.
- Never make a picture of a real person who is not in it.

## Always true

- All the words are in `src/copy/`, with the same keys in each language. Settings are in `site.config.mjs`. `src/copy/en.json` stays even without an English page, because the client's email uses its labels.
- Use only logical directions in CSS (`inline-start`, not `left`), so Hebrew stays right.
- The form says "sent" only when the email went out. Deploy `requests/` first, send one real test, ask the client if it arrived, then deploy the site.
- Raise `?v=` when the icon or the link preview changes, because browsers and apps keep the old one.
- The background has a stop button. If the client wants it gone, say what it is for, then write it in the accessibility page.
- The privacy and accessibility pages say what is true today. Change them when the site changes.
- The domain, the Cloudflare account and the inbox belong to the client.

## Ask first

Before the first launch, a delete, a force-push, anything that costs money, and any message to the client. After launch, follow the release rule in the intake.
