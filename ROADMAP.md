# Apple IIe menu: roadmap

What's left to do. The guiding rule: it should feel like a special thing you
discover. Nobody tells you how to use it. `HELP` is the only concession.

Finished work is in the git history, [INSTALLATION.md](INSTALLATION.md) covers
running and deploying what exists, and [CI-CD-PLAN.md](CI-CD-PLAN.md) is the
plan for deploying automatically.

## Direction: a BBS and a gopher hole

Both stay. They suit different things:

- **The BBS** is where the site's own content goes. A BBS can lay a screen
  out any way it likes: menus, doors, file areas, bulletins, a sysop. It is
  archaic and flexible, but isolated: nothing outside it links in or out.
- **The gopher hole** (`gopher://gopher.thoughtrights.com/`) connects. It's part of
  the gopherspace other servers still run, so it can link to them and they to
  it. Putting interfaces in a gopher hole (searches, small applications) is
  archaic enough to fit right in.

The Apple reaches both: the BBS by dialling in with the modem, and gopher
through `BRUN GOPHER` today and, later, as one of the BBS's doors.

## The front door (design A)

The Apple is the front page: `CATALOG` lists every project as a file on the
disk, a screenful at a time, and one quiet line under the desk links the plain
menu. Built; what's left:

- [ ] Turn it on for the live site: one `DirectoryIndex` line in Apache, in
      "The Apple as the front page" in INSTALLATION.md. Needs your go-ahead.
- [ ] Turn on links straight to a program (`/brun/debt`, `/run/baseball`,
      `/open/jobpost`) for the live site: two `RewriteRule` lines in Apache,
      in "Links straight to a program" in INSTALLATION.md. Needs your
      go-ahead. The dev server has them already.
- [ ] Add `gopher://gopher.thoughtrights.com` to the line under the desk once the
      gopher server is live. (Browsers don't open gopher links themselves, so
      it's there to be seen and copied.)
- [ ] Not on the disk yet, on purpose: the D&DBeyond integration (abandoned),
      and projects that are only a GitHub repository (Characteristics, the
      live-streaming subtitles). Add them if they should be.
- [ ] Mockups for the next steps are in the proposals from 2026-11-11: design
      B (a disk box, one floppy per section) is "Managing the disks" below,
      and design D (dial in, land on the gopher hole) needs the modem.
      Design C (a menu program with a key line) breaks the discovery rule
      and isn't planned as the front door.

## Projects on the Apple

Four projects need very different amounts of work to come into the Apple
rather than just being redirected to. Heaviest first:

### Baseball cards: heavy, and first

`RUN BASEBALL` is a browser inside the Apple: the list with a highlight bar
(arrow keys, RETURN for the card, or type a number), a name to find, a team
or set to pick, three sorts; and a card screen with the card's whole photo
dithered into green dots, and "also in the box" counts. What's left:

- [ ] Decide: show the key line at the bottom (period programs did), and show
      dollar values and the collection's total (already public on the web
      page)?
- [ ] Phones: arrow keys come from the strip of extra keys (or type a
      number instead), and no picture at 40 columns, where the card's text fills the screen.
- [ ] A way to the web page, which `RUN BASEBALL` used to open.
- [ ] Data errors, in the baseball-cards repository:
  - The two "Art Houtteman" records point at different scans, and
    `1954081-398918245-front.jpg` is Jim Hegan. There may be others like it.
  - 12 records are blank but for the photo: never identified. 11 have a
    photo of an ordinary card (among them Jake Thies, Paul Schreiber, Jim
    Busby and Whitey Lockman, sideways 1955 cards and a coach), and the
    last has no photo either. They list as "(no name)".
- Data: `/baseball-cards/baseballCards.json` and the scans beside it, same
  origin as the Apple, so no proxy. On the dev server they come from the
  public baseball-cards repository the first time they're asked for.

### Barzy

`BRUN BARZY` runs it on the Apple: the mascot bounces over Barzy's colour
bars, drawn as dot densities, and the edge it hits lights on the same frame
its bounce sound starts (Barzy's own sounds). Graphics on top, three rows of
text below: a bounce counter, the edge just hit, and the audio level, 0 to
11, starting silent as the web page does. Up and down set the level, SPACE
mutes, Q quits. What's left:

- [ ] Decide whether to keep the bounce counter, which Barzy's web page
      doesn't have.
- [ ] Phones: the strip of extra keys has the arrows, and typing `+` and
      `-` changes the level too. Not tried on a real phone.
- [ ] A way to the web page, which `BRUN BARZY` used to open.
- [ ] Sound and picture can't be closer than the browser lets them: the
      sound starts on the frame the edge lights, but the browser's own audio
      delay isn't allowed for.

### US Debt Counter

`BRUN DEBT` runs it on the Apple. A title card while the drive loads: a
tycoon in a top hat between his money bags, coins raining down, tipping his
hat. Then the counter in big lamp-board digits, ticking from the latest
Treasury figure at the past year's average rate as the web page does, with
the official figures under it. S switches to one person's share, C to a
chart since 1980 (R for 10, 20 or 50 years, or since 1790), Q quits. It reads
`/us-debt-counter/debt.js`, which the server's daily job keeps fresh; on the
dev server it comes from the public repository. What's left:

- [ ] Who holds the debt (`holders.js`), left out: a page of it, or not?
- [ ] A way to the web page.

### Resume: light, mostly writing

- [ ] Write `RESUME.TXT`: the resume as wrapped plain text. It only exists as
      a web page, PDF and DOCX today. Yours to write.
- [ ] `OPEN RESUME` back on the disk, printing it page by page (as
      `OPEN JOBPOST` does), with the web page and PDFs a command away. It
      was a redirect to `/resume/` until 2026-11-11 (see "Off the disk for
      now").
- [ ] Later, in the BBS's file area: "downloading" the PDF runs a fake XMODEM
      transfer, then the browser really downloads it.

### Off the disk for now

Taken out of `CATALOG` on 2026-11-11: each one only jumped out of the Apple
to a web page. They come back when they work inside it, the way Barzy, the
baseball cards and Dungeoneer do. The plain menu (`index.html`) still links
all of them.

- [ ] **SELFEYES** (was `BRUN SELFEYES`, `/selfeyes/`): the essay as text,
      in the BBS file area, and the pictures through the hi-res layer.
- [ ] **SPOKENWORD** (was `RUN SPOKENWORD`, `/spoken-word/`): the tape deck
      in the BBS's poetry corner. Needs the texts.
- [ ] **TEMP3RCAST** (was `BRUN TEMP3RCAST`, `/weather/`): the forecast as
      text from `/weather/weather.api`, and its announcer.
- [ ] **NYC CAM** (was `BRUN NYC CAM`, `/cam/`): browse the cameras by
      borough or street, a frame drawn in hi-res.
- [ ] **FOODNET**, **QUIVER**, **FOOD MADNESS** (were redirects to
      `www.food.net`, `qr.food.net`, `madness.food.net`): decide what each
      would be on the Apple, if anything.
- [ ] **TECH-HUNTERDON** (was `OPEN TECH-HUNTERDON`, the GitHub
      organization): a text file about it, as `OPEN JOBPOST` is.
- [ ] **DAEMOUS** (was `BRUN DAEMOUS`, `/daemous/`): the 1989 self-portrait
      in hi-res. The daemous system on 555-0147 stays.
- [ ] **WOPR** (was `BRUN WOPR`, `/WOPR/`, the interstitials page): see
      "WOPR: a computer that wants to play".
- [ ] **ALPHACOMPLEX** and **INDIGOBRIEF**: see "Alpha Complex".
- [ ] **RESUME**: see "Resume" above.

### Dungeoneer: light on the Apple

DUNGEONEER.com is its own site, so on the Apple it stays a link plus doors:

- [ ] The generators as programs or BBS doors, asking their questions at the
      prompt. See "Discord-style tools" below.
- Armoria, the fantasy maps and the gaming interstitials are Dungeoneer's
  own, so they aren't on the Apple's disk (nor is VDO). The plain menu and
  the gopher hole still list them.

## Bugs

- [ ] On-screen keys do nothing when clicked or tapped (see Keyboard).
- [ ] Ctrl-S to pause output, as on the real machine.

## Phone mode

- [x] The keys a phone keyboard lacks: a strip along the bottom of the
      screen with `ESC`, `CTRL-C` and the four arrows. Each presses a real
      key on the page, so a program's highlight bar, a listing that needs
      breaking and a real //e all take them; holding an arrow repeats it;
      the ones nothing is listening for are dimmed. Tried only in an
      emulated phone viewport, not on a phone or an iPad.
- [ ] Every program that takes arrow keys should still take something typed
      (a line's number, `N` and `P`, `+` and `-`), as they all do now.
- [ ] Check on real devices: iPhone Safari, Android Chrome with Gboard (which
      composes whole words before sending them), an iPad with and without a
      keyboard attached. This includes typing into the //e, and going on with
      a paused `CATALOG`, both only tested in an emulated phone viewport or
      not at all.
- [ ] The text is small on a phone held upright (about 10px): 40 columns at
      that width is the limit.

## Keyboard that looks like a IIe

Match a reference photo (the Wikipedia image linked in the README). The current
keyboard is the CodePen original's: a 15-column grid, mixed-case Verdana
small-caps labels, and some keys a IIe didn't have.

- [ ] Real IIe rows, key widths and legends: ESC, DELETE, TAB, CONTROL, RETURN,
      SHIFT, CAPS LOCK, the open- and closed-apple keys, and the arrow keys in
      a row at the bottom right.
- [ ] Keycap colour and legend font.
- [ ] A working CAPS LOCK. Most IIe owners left it down, so DOS commands came
      out in capitals.
- [ ] Clicking or tapping a key types it, in the menu and on the //e.

## Managing the disks

Everything is one flat list in `command-data.json` today, and `CATALOG` shows
it as a single disk. That disk couldn't exist: Zork alone is 340 sectors, and a
real one holds 560. Some entries aren't really disks at all.

- [ ] Decide what each entry is:
  - **A file** on the menu's disk (`RESUME`, `JOBPOST`).
  - **A disk** you insert and boot (`EAMON`, `PRODOS`, `ZORK`).
  - **A place you connect to** (`GOPHER`, `SEARCH`, the character tools,
    Alpha Complex). These belong on the BBS or the gopher hole, reached
    through the modem instead of `BRUN`.
- [ ] A disk box (design B): one data file listing every disk with its title,
      image file, format, source and licence, so what we may share is
      recorded next to it. In the mockup the box rests on the Disk II;
      floppies must never hang in the air.
- [ ] Inserting disks: click the Disk II drive to choose one, with the door and
      the IN USE light responding. A second drive for `CATALOG,D2` and
      two-disk programs.
- [ ] Each disk has its own `CATALOG` and volume number.
- [x] Eamon keeps its changes (your character): its disk is saved to the
      browser every 20 seconds and at power off, and boots from the saved
      copy next time. Not yet tried with a real character saved and loaded.
- [ ] A way to start Eamon fresh, throwing the saved copy away.
- [ ] More Eamon adventures in drive 2 (`#master|adventure`).
- [ ] Image the Apple II floppies at home and add the Eamon adventures written
      on them. See the tools listed under "Getting disks" in INSTALLATION.md.
- [ ] The ProDOS 2.4.3 disk also carries third-party utilities, including Copy
      II Plus 8.4, a commercial program. Consider a disk with just ProDOS and
      BASIC.SYSTEM.

## The gopher hole

The hole is Dungeoneer's: `gopher/gophermap` is a short top menu linking
`/dungeoneer` and a few other holes, and `/dungeoneer` is the character
app's own `gopher/` folder, which that app writes (deploy/dungeoneer-gopher.md
is its instructions). Served by `tools/gopher-server.py`, a small
standard-library gopher server written because Ubuntu 20.04 doesn't package
Gophernicus (INSTALLATION.md section 3). Tested locally; not deployed.

- [x] **Dungeoneer's hole** (`~/src/character/gopher/`) is reachable from
      the Apple: dial 555-0130 (`DIALUP` or `PR#2`; Hellhound's BBS gives
      the number) for DUNGEONEER, or pick it from `BRUN GOPHER`'s home menu.
      Off port 70 the proxy reaches it only when named in
      `GOPHER_EXTRA_HOLES`; it leaves out profiles' DM-only parts. Tested against a stand-in hole;
      the real one isn't public yet.
- [x] Dungeoneer in the site's hole: `--mount dungeoneer=<folder>`, with
      `PATH_INFO` for its programs; the units name the character app's
      folders; 555-0130's address is per environment (local, uat, prod).
- [ ] The character app writing its `gopher/` folder on deploy
      (deploy/dungeoneer-gopher.md). Its work, in its repository.
- [ ] A public name for the holes: `gopher.thoughtrights.com`, one DNS
      record pointing at the EC2 host. The units and the phone book use it;
      Each vhost names its hole in `GOPHER_EXTRA_HOLES` (CI-CD-PLAN.md).
- [x] A gopher server that runs on Ubuntu 20.04: `tools/gopher-server.py`,
      with systemd units in `deploy/systemd/` and tests that run it.
- [ ] Deploy it, twice: prod on port 70 and UAT on port 7070, each
      serving its build's `gopher/` and Dungeoneer's folder
      (CI-CD-PLAN.md). Needs your go-ahead.
- [ ] The server itself: Ubuntu 20.04 left standard support in May 2025,
      and "20.04.1" suggests it hasn't had a full upgrade since 2020. Plan
      an upgrade (24.04 would also package Gophernicus).
- [x] Let `BRUN GOPHER` reach and list each environment's own hole:
      `GOPHER_EXTRA_HOLES`, set in each vhost.
- [ ] `BRUN GOPHER`: choosing a web link (type `h`) prints `FILE TYPE
      MISMATCH`. It should show the address and offer to open it (`http` and
      `https` only). The remote program protocol needs a way to ask the page
      to open a URL.
- [ ] Check whether the gophermap's `!` title line prints twice through the
      proxy, as the proposals report.
- [x] Our own hole on `BRUN GOPHER`'s home menu, under THIS SITE, once
      the vhost names it.
- [x] Link out to other gopher holes (Floodgap, SDF), so ours is part of
      gopherspace rather than a dead end.
- [ ] The hole stays Dungeoneer's and gopher-only: the web pages are on the
      web server. Anything else added has to be gopher-native.

## Dial-up modem and the BBS

Simulate a Hayes-compatible modem on a serial card in slot 2. This is how you
reach the BBS and the other "places you connect to".

- [ ] `PR#2` / `IN#2` to talk to it, then `AT` commands: `ATZ`,
      `ATDT 555-1212`, `ATH`, `+++`.
- [ ] Sounds made with Web Audio rather than samples: dial tone, DTMF digits,
      ringing, the handshake screech.
- [ ] `CONNECT 300` / `CONNECT 1200`, then output throttled to the baud rate
      (about 30 characters a second at 300 baud).
- [ ] `BUSY`, `NO CARRIER`, `NO DIALTONE` for numbers that don't answer.
- [ ] A phone book of numbers in a data file. Each number is a BBS or service.
      Nobody gives you the numbers: they turn up in files on the disk, in the
      job post, on a BBS.
- [x] `RUN DEMONDIAL`: sweeps 555-0100 to 555-0199 and logs what answers
      in `DEMONDIAL LOG`, a file that appears in `CATALOG` (kept in the
      browser). Now part of `RUN DIALUP`. What's out there so far, in
      `assets/phone-book.json`: Hellhound Software's BBS (555-0127, 1200
      baud: a game company, Dungeoneer in development, leave the sysop a
      message), a line of modem noise (555-0139), daemous (555-0147),
      MAXWELL (555-0158), two faxes, a weather line and people who pick up.
- [ ] More behind the numbers, as they're written: the BBS growing doors, a
      second game company, a number that only answers late at night.
- [ ] Reaching the modem from inside the //e: a simulated serial card in
      apple2js, so a BASIC program can dial out too.
- [ ] Maybe real telnet BBSes that still run. That needs a long-lived
      connection, which the stateless CGI proxy can't hold.

### WOPR: a computer that wants to play

An homage to *WarGames* (1983): what its hero does is what this Apple is
becoming. The war computer is **Protovision** (555-0166): its name, its back
door (`joshua`, in any case) and the titles in its library are the film's.
What it says, and each game as played here, is this site's own; the film's
dialogue stays in the film.

1. **Wardial** the 555-01xx block (the numbers set aside for fiction) and
   find a carrier that isn't on any list.
2. **Dial it.** An old research computer, with a name of its own, asks for a
   logon. Guesses fail.
3. **The backdoor** is something personal to the person who built it. The
   clues are scattered across this disk, the BBS and the gopher hole:
   nobody tells you, you research.
4. **Games:** its own list, ordinary 1980s games beside war-sounding
   simulations. Some playable, some only tempting.
5. **The war simulation:** a big board in hi-res, a vector map, tracks and
   countdowns, narrated in a synthesized voice (the browser's speech).
6. **The lesson:** a game nobody can win, which the computer plays against
   itself faster and faster until it reaches its own conclusion. It can lead
   into the WOPR interstitials page.

- [x] The modem (`PR#2`: dial, go online, `+++`, `ATO`, `ATH`, `ATDL`) and
      `RUN DEMONDIAL`.
- [x] `RUN DIALUP`: a dialing directory with the demon dialer built in. It
      starts with a few numbers (`"dialup": true` in the phone book:
      Protovision, Dungeoneer, the weather, a fax, a busy line) and lists
      everything that answers, not only computers. Every line is numbered:
      type its number to call it (a phone or tablet has no arrow keys), with
      `N` and `P` to page; or arrow keys and RETURN, or type any phone
      number. `D` demon dials on from where it left off and stops
      at the next computer; back at the directory when the line drops, with
      the system now listed by name. `RUN DEMONDIAL` is the same program,
      already dialing. `tests/play_dialup.js` runs it with no browser.
- [x] Fair ways in: every logon takes `guest` (a smaller area that hints at
      the rest), `help` (says what the accounts are) and `admin` (asks for
      the password, which opens everything). Three wrong answers and the line
      drops. This is an exploration, not a hacking puzzle.
- [x] **daemous** (555-0147): the mind from the brain scan, all lowercase.
      Guests may talk; it tells them it looks different upside down. The
      admin password is its name turned upside down, `snowaep`, which also
      works at the logon. Inside, it answers who, how and why, and admin
      gets its memories: drafts to rewrite.
- [x] **MAXWELL** (555-0158): an old research computer, named for Maxwell's
      demon. Its banner says to log on as guest; the guest notes explain the
      demon, list other lines that answer, and say its namesake's first name
      opens the rest (`james`). Admin reads a short research log. Drafts.
- [x] **Protovision** (555-0166, `js/apple-IIe-protovision.js`): the war
      computer. `HELP`, `HELP GAMES` and `LIST GAMES` answer anyone at the
      logon; `joshua` gets in. Inside you can talk to it or type a game's
      name, and all fifteen titles play, on a few shared engines: one deck
      for Black Jack, Poker (five-card draw) and Gin Rummy; one trick table
      for Hearts and Bridge (no auction: the contract is dealt); Checkers and
      Chess with a look-ahead opponent; Falken's Maze; and one engine of
      orders and outcomes for the six war titles.
- [x] The big board: Global Thermonuclear War on a hi-res map of the world.
      Pick a side and targets; naming none is the only way nobody loses.
- [x] The unwinnable game: Tic-Tac-Toe with no players plays itself, then
      every opening of the big game, and draws its own conclusion.
- [ ] The trail of clues to the back door, across the disk, the BBS and
      gopher. Today only the logon's `GUEST` reply hints at it (a back door
      named for the designer's son), so it takes knowing the film.
- [ ] Its voice (the browser's speech). Left out for now: speech isn't
      silenced by the sound button the way tones are.
- [ ] Bridge has no auction and Hearts no passing; Chess always queens a
      pawn and has no draw by repetition. Add them if they're missed.
- Tests: `tests/play_protovision.js` plays every game with seeded dice
  and checks the chess rules against published move counts. Try other
  seeds after changing a game.

### The Thoughtrights BBS

A main menu after the login banner and the new-caller agreement (the site's
copyright notice, which already mentions bulletin boards):

```
THOUGHTRIGHTS BBS    EST. 1995    NODE 1

 [F] FILE AREA        [D] DOORS
 [B] BULLETINS        [W] WEATHER
 [P] POETRY CORNER    [C] TRAFFIC CAMS
 [O] ONE-LINERS       [G] GOODBYE

45 MINUTES LEFT.  COMMAND?
```

- [ ] The shell: login banner (Daemous's skull as hi-res art), menus,
      time left, a sysop.
- [ ] **File area:** each project's README as plain text, `RESUME.TXT`, the
      Selfeyes essay.
- [ ] **Bulletins** from the git history (a phlog on the gopher side).
- [ ] **Doors:** the generators, gopher, search, Zork.
- [ ] **Weather:** the forecast from `/weather/weather.api` as text, and its
      MP3 announcer.
- [ ] **Traffic cams:** browse `/cam/config.json` by borough or street.
      Whether the city's camera server lets a page read its images wasn't
      checked; drawing a frame may need a proxy.
- [ ] **Poetry corner:** the spoken-word pieces as a tape deck. Their texts
      are needed; they only exist as audio.
- [ ] `FINGER WIZ` prints a `.plan` of current projects.
- [ ] The 1995 job post (`OPEN JOBPOST`) in a `tin`-style newsreader.
- [ ] One-liners: visitors' writing, so it needs moderation. Left out unless
      that's worth it.
- Suggested order: WOPR (no new content), weather, then the baseball door.

## Emulated programs

Programs written for the menu that behave like 1980s software, as opposed to
real disks running on the //e. They need no ROMs and no licences, run on phones
without an emulator, and can be anything. All original work, in the style of
the period: real titles stay copyrighted.

- [ ] A word processor and a small spreadsheet, using the line editing and
      cursor movement the terminal doesn't have yet.
- [ ] Applesoft BASIC in the menu, so `LIST`, `RUN` and typing in your own
      program work. Check the licence of any interpreter used.
- [ ] Small original games: text adventures, number games.
- [ ] Zork's status line (room, score, moves) isn't shown.

### Discord-style tools from `~/src/character`

The character system's APIs already return generated content as JSON for the
Discord bot's slash commands. Each could be a program or BBS door, asking its
questions at the prompt the way a 1983 program would:

```
]RUN TAVERN
HERITAGE (ELF, DWARF, HUMAN...)? DWARF
QUALITY (1-5)? 3
```

- Candidates: `character.api`, `tavern.api`, `name.api`, `story.api`,
  `potion.api`, `heraldry.api` (a blazon reads well as text), `rumors.api`,
  `traps.api`.
- Cross-origin: `traps`, `rumors`, `story`, `describe` and `heraldry` send
  `Access-Control-Allow-Origin: *` in the CGI code, so the Apple page on
  thoughtrights.com can call them directly. `character.api`, `tavern.api` and
  the rest would need `www.thoughtrights.com` allowed. Not checked against the
  live servers.
- Output needs wrapping to 40/80 columns, ASCII only, and printing at listing
  speed.

### Alpha Complex

`BRUN ALPHACOMPLEX` redirected to drow@bin.sh's version until 2026-11-11, when
it and `OPEN INDIGOBRIEF` came off the disk. That version no longer works:
`alpha.cgi` refuses requests (403), and the game text isn't in any page still
reachable. It is a solo Paranoia adventure by Sam Shirley from Space
Gamer/Fantasy Gamer No. 77, which bin.sh describes as public domain and not to
be sold or used for profit. (The Paranoia artwork is West End Games' and
shouldn't come along.)

Pinned (2026-11-11): you may write to drow@bin.sh once this project's
framework is further along. It's an art project, which is how to put it to
him. Three places the text may still be:

- **Doug Rau**, who still runs bin.sh: whether the CGI's data survives.
- **The magazine:** Space Gamer/Fantasy Gamer No. 77 (Jan/Feb 1987) is
  scanned on the Internet Archive
  (archive.org/download/space-gamer-77/Space_Gamer_77_text.pdf). Its
  contents list a Paranoia mini solo adventure on page 16; the issue's own
  byline would confirm Sam Shirley. Not downloaded or read yet.
- **The Wayback Machine,** if it captured `alpha.cgi` section by section.
  Not checked: it's at web.archive.org/web/*/bin.sh/gaming/alpha/*.

Before it goes up, two things to settle: what the author actually allowed
(bin.sh's "public domain, not for profit" is bin.sh's account), and that the
setting itself (Alpha Complex, the Computer) belongs to Paranoia's owners;
a free, credited, non-commercial homage is the usual footing, not a licence.

To bring it back inside the terminal:

- [ ] Get the source text, from one of the three above.
- [ ] Store the sections and choices as data and play them with one small
      program: numbered choices, six clones, "not selecting an option is
      treason".
- [ ] Bring back `OPEN INDIGOBRIEF` with it, keeping its non-commercial
      terms and credits (its text is in `assets/command-data.json` in git
      history, up to 2026-11-11).

## The real //e

- [ ] Decide whether to keep shipping Apple's //e ROMs. They are inside
      apple2js's chunks (`dist/524.bundle.js`, `685.bundle.js`), as on every
      Apple II emulator site: tolerated by Apple, never licensed.
- [ ] Mirror the //e's drive light on the menu's floppy drive (apple2js exports
      `driveLights`).
- [ ] Apply the screen flicker to the //e. It only runs on the menu's text.
- [ ] apple2js has no Mockingboard card, so programs that need one are silent
      or won't run.
- [ ] Desktop emulators to compare against: MAME (`apple2e`) and microM8 on
      Ubuntu and macOS; MII and AppleWin's Linux port on Ubuntu; Virtual ][,
      Mariani and Clock Signal on macOS.

## The internet, through the terminal

Instead of redirects, show a small allowed set of sites as text inside the
screen, like Lynx on a shell account in 1995.

- [ ] Best reached through the modem: dial a number, get a login, then a text
      browser.
- [ ] Pages reduced to text, wrapped to 40 or 80 columns, ASCII only (the IIe
      character set), links numbered `[1]`, `[2]` and followed by typing the
      number. Images become `[IMAGE]`.
- [ ] Text arrives at modem speed.
- [ ] Your own pages (resume, Barzy, spoken word) are same-origin and need no
      proxy.
- [ ] Anything else goes through a proxy on the EC2 server (like `gopher.cgi`),
      because browsers block cross-origin fetches: fetch only allowlisted URLs,
      strip them to text and cache them, so it can't be used as an open proxy.

Decided against, so nobody has to research these again:

- **Google:** its terms forbid automated access to search pages, it answers
  scrapers with CAPTCHAs, and its Custom Search JSON API is closed to new
  customers and shuts down on January 1, 2027. Paid search APIs are ruled out
  (no fees beyond the EC2 hosting). Search is Wikipedia (`BRUN SEARCH`) and
  gopher's own searches (`BRUN GOPHER`).
- **WAIS:** no public servers are known to be running.

## Making it feel special

- [ ] A backdrop to replace the grey gradient. Rejected: desk-and-wall rooms.
      Proposed, no decision: Studio sweep (warm off-white, close to today),
      Phosphor (near-black with a green glow, like the rest of the site), and
      Sage (muted green). The CSS for each is in the proposals'
      `mockup-scripts/backdrops.json`.
- [ ] Sounds: the power-on beep, the bell (Ctrl-G) on errors, key clicks.
      Done: the drive whirs and its head ticks while the IN USE light is on,
      and knocks against track 0 at power on.
- [ ] Boot in 40 columns and switch to 80 with `PR#3`.
- [ ] Ctrl-Reset.
- [ ] More files to find on the disk, and files that only appear after you've
      found something else.

## Groundwork

The code grew from a 3D model into a UI. Before the bigger features (the
baseball browser and Barzy need the first three):

- [ ] A "current program" that owns the screen and the keys: the DOS
      prompt, the modem, the BBS, the browser, a game, each exiting back to
      the one before. Started: a program can take the arrow and page keys
      (`key()`), redraw the screen at once, and show inverse lines.
- [x] The graphics layer: a canvas over the text, lined up with its cells
      (7x8 dots each; on 80 columns a hi-res dot is two canvas pixels wide).
      `picture()` for dithered photos, `screen(rows)` for a dot buffer drawn
      every frame over the top rows (mixed mode), `bitmap()` for sprites.
- [ ] Sound with Web Audio: started (`machine.sound`, playing samples, used
      by Barzy), and the Disk II made on the spot. Still to come: the modem's
      tones.
- [ ] One input function that every source (physical keys, on-screen keys,
      phone field) feeds into.
- [ ] One output queue with a speed setting (normal, 300 baud, 1200 baud) and
      cancellation. `CATALOG`'s pause would move into it.
- [ ] Remove the stray `html/menu/assets/command-data.json~` from the repository.

## Deployment (CI/CD)

Pull requests are checked by GitHub Actions (`.github/workflows/checks.yml`);
deploys are by hand, and the live site has none of this year's work. The plan
is in [CI-CD-PLAN.md](CI-CD-PLAN.md): deploy from your machine with
`./deploy/deploy.sh uat|prod`, like the character app, rsyncing to a build
directory on the EC2 host that Apache serves at `/menu-uat/` or `/menu/`,
each with its own gopher hole (ports 7070 and 70). Uncommitted changes may
go to prod, stamped `-dirty`.

- [x] `deploy/deploy.sh uat|prod`, with `deploy/README.md` and a test that
      runs it against a temporary directory. Not yet run against the server.
- [ ] First-time server setup, by hand, once: the two `Alias` blocks, the
      proxy's cache directories and the two gopher holes. Needs your
      go-ahead.
- [ ] Require the checks to pass before merging to `master`.
- [ ] A browser smoke test in CI.
