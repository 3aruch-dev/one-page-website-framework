# Playbook

Six steps. Each one ends with something that must be true before the next one starts. The order matters: a change to the look costs one file in step 2 and the whole page in step 5.

| Step | What you get | Who decides at the end |
| --- | --- | --- |
| 1. Intake | A filled-in `INTAKE.md` | Client |
| 2. Direction | Three first screens, one chosen | Client |
| 3. Page | The whole page, in all languages, on phone and computer | Nobody. Go on |
| 4. Content | Real pictures and words in, one round of notes | Client |
| 5. Launch | The site on its own domain | Owner |
| 6. After | Lessons back in the framework | Nobody |

## 1. Intake

Fill in `INTAKE.md`. Look at each reference site on a phone and a computer, and write under it what you will take. Then write back to the owner in five lines: who it is for, what the visitor does, how it feels, what we take from each reference, what we avoid. Start `DECISIONS.md` from the table at the end of this file.

**Go on when:** part 1 has no empty answer, and the five lines are right.

## 2. Direction

Make three looks of the first screen and one section below it. Write each as one file in `src/styles/themes/`, replacing the three samples. They must differ in more than color: another layout, another kind of letter, another feeling. Use the client's real name and line, and one real photo or clip if there is one.

Show `/directions/`. Ask one question: "Which one feels right, and what would you take from the others?" If none is right, ask what each one gets wrong before you draw again.

Then set `theme` in `site.config.mjs`, delete the other files, and remove the fonts that are not used from `src/styles/fonts.ts`.

**Go on when:** the client chose one. Write down what they like about it. That part is locked.

## 3. Page

Fill in `site.config.mjs` and `src/copy/`. Build the sections in the order from the intake. Marked empty places are fine. No special effects yet.

Run `npm run check` and `npm run shots`, and look at every picture. Fix what you see before anyone else sees it.

**Go on when:** all languages pass and you would show the pictures to a stranger. Do not ask for notes here, unless the client wants to see it.

## 4. Content

1. Watch all the photos and videos once. Make the list from `CLAUDE.md`. Propose one place for each, and send the plan in one message.
2. Cut them, write their lines in `src/media/media.json`, and run `npm run check:media`.
3. For each short text, give two or three versions in different directions, with your choice first.
4. Offer at most one special effect that belongs to this client. Build it last, in its own branch.
5. Send a preview that opens on a phone, together with `FEEDBACK.md`.
6. Do the whole round of notes at once. Two rounds should be enough. If a third one still changes the look, go back to step 2 and say so.

**Go on when:** the client says yes to the page on their own phone.

## 5. Launch

In this order:

1. Draw the browser icon (`public/favicon.svg`): show 5 to 10 options at real tab size. Two bold shapes at most.
2. Set `draft` to false. Run `npm run build`, then `npm run link-preview`.
3. `npm run check:launch` until nothing is left. It checks sample text, permission and settings, and not whether a text is true. Read the privacy page and the accessibility page yourself.
4. Read the full difference since the last approved version.
5. Ask the owner for the go-ahead. Say what was not tested.
6. The client confirms the inbox: Cloudflare sends a link to it.
7. Deploy `requests/` first (`cd requests && npm install && npm run deploy`), then the site (`npm run deploy`).
8. On the live address: open every language, press every link, send one real request, and ask the client if it arrived. Look in spam.
9. Open it on a phone without Wi-Fi. A computer that opened the address before launch can keep saying it doesn't exist for a while.

**Go on when:** the client has the test request in the inbox.

## 6. After

- Follow the release rule from the intake. For each change: test, write it down, commit, push, deploy, check the live site.
- Look at `DECISIONS.md`. For each thing that took more than two tries, ask which question or default would have avoided it. If it helps every client, change the framework and add a row to `LESSONS.md`, in general words that do not point to the client. If it is this client's taste, leave it here.

## The table for `docs/DECISIONS.md`

```text
# Decisions

## Locked: the client likes these
- 

## Rounds
| Version | Commit | What was asked | What changed | Reaction | Replaces |
| --- | --- | --- | --- | --- | --- |
```
