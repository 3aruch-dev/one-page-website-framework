# Website framework

A repeatable way to make a small, polished website for a client: a business card, a portfolio or a booking site, on one page, in one or more languages.

Small websites often take many rounds, because decisions come late. [docs/LESSONS.md](docs/LESSONS.md) shows where the rounds go. This framework moves the decisions to the start and ships the parts that every site needs.

## Start a new website

1. **Make a copy for the client.** On GitHub: "Use this template", then a private repository with the client's name. Without GitHub: copy the folder and give it a new name. Never build a client's site in this folder.
2. **Do the intake.** Fill in [docs/INTAKE.md](docs/INTAKE.md) with the person who decides. It takes one conversation.
3. **Give it to Claude Code.** Open the copy and paste this:

```text
Read CLAUDE.md and docs/PLAYBOOK.md. docs/INTAKE.md is filled in.
Tell me what is missing from the intake, in one list. Then do step 2, Direction, and stop for my choice.
```

From there, the playbook has six steps. You decide at the end of steps 1, 2, 4 and 5. Claude does the rest without asking.

## What is in it

| Part | What it does |
| --- | --- |
| `docs/INTAKE.md` | The questions that decide a website, asked once |
| `docs/PLAYBOOK.md` | The six steps, and what must be true before the next one |
| `docs/FEEDBACK.md` | A form for the client's notes, so one round replaces ten messages |
| `docs/LESSONS.md` | What usually goes wrong, and the rule that prevents it |
| `CLAUDE.md` | The rules Claude follows in every site |
| `site.config.mjs` | Languages, sections, links, form fields, domain and accounts |
| `src/copy/` | All the words, one file for each language |
| `src/styles/themes/` | Three starting looks. One file is one look |
| `src/media/` | Photos and videos, with a list of where each one is and who agreed |
| `requests/` | Emails the contact form to the client. Stores nothing |

Already working: a contact form with its own calendar and spam limit, right-to-left Hebrew, flags on Windows, language changes that keep the visitor's place, clean addresses, link previews, privacy and accessibility pages, still pictures for people who ask for less motion, and checks that stop a launch with sample text left in it.

## Commands

You need Node 22.12 or newer, Chrome, and `ffmpeg` for videos. To launch you also need Cloudflare's command line tool (`npm install -g cf`) and access to the client's Cloudflare account.

| Command | What it does |
| --- | --- |
| `npm install` | Once, in this folder and in `requests/` |
| `npm run dev` | Shows the site while you work. `/directions/` shows the looks next to each other |
| `npm run check` | Builds, then tests the form and the page in every language |
| `npm run shots` | Pictures of the whole page, phone and computer, in `shots/` |
| `npm run check:media` | Finds repeated, heavy or dangerously flashing clips, and missing permission |
| `npm run link-preview` | Draws the picture that WhatsApp and others show. Build first |
| `npm run check:launch` | Lists everything that must be real before launch |
| `npm run deploy` | Runs all the checks, then puts the site live |

## What it does not do

It is not for online shops, logins, blogs or sites with many pages. The three looks are starting points: the playbook asks for looks made for the client. The privacy and accessibility texts are drafts, not legal advice, and the Hebrew and Spanish need a native reader.

## Make it better

After each website, do step 6 of the playbook. A lesson that would help the next client goes back into this folder, in general words and without the client's story. A client's taste stays in the client's folder.

## License and credits

Made by [BOKER](https://bokerdigital.com). [MIT](LICENSE): use it, change it and sell what you make with it. Keep the license text in copies of the framework. A credit on the finished website is not needed.

Icons: [Tabler Icons](https://tabler.io/icons) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). The logos belong to their owners.
