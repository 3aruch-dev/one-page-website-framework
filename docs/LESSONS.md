# Lessons

What usually goes wrong when a small website is made for a client, and the rule or tool here that prevents it. Read it once before a project.

Keep this page general. Never write down who a client is, what they said or what happened on their site. Those notes belong in `docs/DECISIONS.md`, in the client's own private repository.

## Where the rounds go

| Cause of extra rounds | What moves it to the start |
| --- | --- |
| Parts that every site needs: icon, link preview, privacy page, clean addresses, refresh, links | In the template, or questions 16 to 21 of the intake |
| Photos and videos: swaps, repeats, order | Intake questions 11 and 12, one list, `check:media` |
| Top bar, icons and buttons, one detail at a time | A default bar, and notes in full rounds |
| Form fields, the calendar and the email | Fields in one list, question 14, and a finished calendar and email |
| The look, found by building whole pages | Step 2, Direction |
| Words | Questions 3, 9 and 13, and options in different directions |
| Layout and the change from one section to the next | Questions 7 and 8, and the rules on motion and gradients |

## What can go wrong, and the rule

| Risk | Rule |
| --- | --- |
| A client likes one part of a reference site, and you copy the wrong part | Ask "take exactly this" and "never this" for each reference. Choose between looks before building |
| Fields and links are added, removed and added again | Ask for the main action, the fields and the links before the page exists |
| Small details change many times | Show options at real size. Collect small notes into one round |
| A text is rewritten again and again without getting closer | Offer directions, not versions of one line. Name real moments |
| Time goes into stock pictures that nobody keeps | No stock. Mark the empty place and ask for the client's own |
| The same event or person appears in several places | One source, one place, checked by a script |
| The first pictures show the wrong kind of customer | The kind of customer the client wants goes first |
| A clip flashes fast enough to be a risk for people with epilepsy | Measure every clip |
| People can be recognised and nobody asked them | Ask in the intake. The launch check stops on it |
| A short gradient between a light and a dark section looks like a grey strip | Change the whole background slowly with the scroll |
| One change also alters a part that the client already likes | Lock what is liked. Change only what was asked |
| An animation feels clumsy with a delay, or choppy when it is tied to a finger | On a computer, tie it to the scroll without delay, or play it once. On a phone, play it once |
| Two sessions work in one folder, and unfinished work goes live | One worker in one folder. Read the full difference before each launch |
| A setting passes a dry run and is refused for real | Deploy the form's receiver first and send a real request |
| An early press on "Send" loses the request | The button is off until the page can send |
| Refresh opens the middle of the page, or buttons add "#about" to the address | Solved in the template |
| Apps and browsers keep showing the old preview and icon | Raise `?v=` with each change |
| A long cache rule makes a browser remember a missing file | No cache rules of our own in `public/_headers` |

## Special effects

There are none in the template, on purpose. An effect should belong to one client. Make something new for the next one.
