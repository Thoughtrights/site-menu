/* Runs RUN DIALUP (in html/menu/js/apple-IIe-programs.js) with no browser:
 * the directory it starts with, the demon dialer finding the rest, a call
 * to a system and back, and the log it keeps. Fails if anything throws, a
 * number goes missing, or a screen doesn't fit 40 columns and 23 rows.
 * Run by tests/test_site.py:
 *
 *     node tests/play_dialup.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const MENU = path.join(__dirname, '..', 'html', 'menu');
const COLUMNS = 40;
const ROWS = 22;            // lines of a screen, above the prompt
const LOG = 'DEMONDIAL LOG';
const ROW = /^>? ?\d+ (\d{3}-\d{4})  (.*)$/;
const READY = 'NUMBER, OR RETURN TO DIAL? ';
const book = JSON.parse(fs.readFileSync(path.join(MENU, 'assets', 'phone-book.json'), 'utf8'));
const listed = Object.keys(book).filter((number) => book[number].dialup);
const computers = Object.keys(book).filter((number) => book[number].answers === 'computer');

const context = vm.createContext({
    console,
    URL,
    document: { baseURI: 'http://localhost/menu/' },
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(book) }),
});
for (const script of ['apple-IIe-programs.js', 'apple-IIe-protovision.js']) {
    vm.runInContext(fs.readFileSync(path.join(MENU, 'js', script), 'utf8'), context);
}
const PROGRAMS = vm.runInContext('PROGRAMS', context);

let failures = 0;
const fail = (message) => {
    failures++;
    console.error('FAIL: ' + message);
};
const expect = (ok, message) => ok || fail(message);
const settle = () => new Promise((resolve) => setImmediate(resolve));

function computer(disk) {
    // An Apple with a disk of text files, a screen to read, and a speaker
    // that can be made to hold a note (so something can happen meanwhile).
    const apple = { screen: [], prompt: '', held: null, running: true };
    const draw = (lines) => {
        apple.screen = lines.map((line) => line.replace(/^\x01/, '>'));
        for (const line of lines) {
            expect(line.replace(/^\x01/, '').trimEnd().length <= COLUMNS, 'wider than ' + COLUMNS + ': "' + line + '"');
        }
        expect(lines.length <= ROWS, lines.length + ' rows:\n' + lines.join('\n'));
        return Promise.resolve();
    };
    const sound = () => apple.hold ? new Promise((resolve) => { apple.held = resolve; }) : Promise.resolve();
    apple.machine = {
        columns: () => COLUMNS,
        rows: () => ROWS + 1,
        running: () => apple.running,
        setPrompt: (text) => { apple.prompt = text; },
        wait: (promise) => promise,
        show: draw,
        redraw: draw,
        print: (lines) => { apple.screen = apple.screen.concat(lines); return Promise.resolve(); },
        inverse: (text) => '\x01' + text,
        exit: () => { apple.running = false; },
        readFile: (name) => disk[name] || null,
        saveFile: (name, lines) => { disk[name] = lines; },
        graphics: { clear() {} },
        sound: { tone: sound, pause: sound, noise: sound, say: sound },
    };
    apple.numbers = () => apple.screen.map((line) => ROW.exec(line))
        .filter(Boolean).map((found) => found[1]);
    apple.bar = () => {
        // The line under the bar, without its line number.
        const found = ROW.exec(apple.screen.find((line) => line.startsWith('>')) || '');
        return found ? found[1] + '  ' + found[2].trim() : '';
    };
    return apple;
}

async function everyNumber(apple, program) {
    // Pages down the directory from the top, collecting what it lists.
    const seen = new Map();
    for (let page = 0; page < 12; page++) {
        await program.key('PageUp');
    }
    for (let page = 0; page < 12; page++) {
        for (const line of apple.screen) {
            const found = ROW.exec(line);
            if (found) {
                seen.set(found[1], found[2].trim());
            }
        }
        await program.key('PageDown');
    }
    return seen;
}

async function main() {
    // A new disk: the directory is the numbers the phone book says it has.
    const disk = {};
    let apple = computer(disk);
    let program = PROGRAMS.dialup(apple.machine);
    await program.start();
    expect(apple.prompt === READY, 'starts at the directory, not "' + apple.prompt + '"');
    expect(apple.numbers().join() === listed.sort().join(), 'starts with ' + listed + ', not ' + apple.numbers());
    expect(apple.screen.some((line) => /555-0166  CARRIER 1200  PROTOVISION/.test(line)), 'Protovision is named');
    expect(!(LOG in disk), 'nothing is written until something is dialed');

    // The demon dialer stops at the first computer nobody listed.
    const first = computers.filter((number) => !book[number].dialup).sort()[0];
    await program.input('D');
    await settle();
    expect(apple.prompt === READY, 'the demon dialer stops by itself');
    expect(apple.bar().startsWith(first), 'the bar is on ' + first + ', not "' + apple.bar() + '"');
    expect(apple.screen.some((line) => line.startsWith(first) && /RETURN CALLS IT/.test(line)), 'says RETURN calls it');
    expect((disk[LOG] || []).includes('DIALED 555-0100 TO ' + first), 'the log says how far it got: ' + disk[LOG]);
    expect(!/[A-Z]{4,}$/.test(apple.bar().replace(/CARRIER \d+/, '')), 'not named until called: ' + apple.bar());

    // RETURN calls it; +++ comes back, and now it has a name.
    await program.input('');
    expect(apple.prompt !== READY, 'connected to ' + first);
    await program.input('+++');
    expect(apple.prompt === READY, 'back at the directory after +++');
    const name = (book[first].name || book[first].system).toUpperCase();
    expect(apple.bar().endsWith(name), 'now named ' + name + ': "' + apple.bar() + '"');

    // RETURN stops it part way, and that number is dialed again later.
    apple.hold = true;
    await program.input('D');
    await settle();
    expect(apple.prompt === 'RETURN TO STOP ', 'dialing: "' + apple.prompt + '"');
    const before = disk[LOG].join('\n');
    await program.input('');
    expect(apple.prompt === READY && apple.screen.some((line) => /^STOPPED AT 555-0\d{3}\.$/.test(line)), 'stopped');
    apple.hold = false;
    apple.held();
    await settle();
    expect(disk[LOG].join('\n') === before, 'a stopped call is not counted');

    // D again and again finds everything, and then has nothing left to do.
    for (let i = 0; i < computers.length + 2; i++) {
        await program.input('D');
        await settle();
    }
    expect(disk[LOG].includes('DIALED 555-0100 TO 555-0199'), 'dialed the whole block: ' + disk[LOG][1]);
    expect(apple.screen.some((line) => /^DIALED ALL OF/.test(line)), 'says it is done');
    const all = await everyNumber(apple, program);
    for (const number of Object.keys(book).filter((n) => !n.startsWith('_'))) {
        expect(all.has(number), number + ' is in the directory');
    }
    expect([...all.values()].includes('BUSY') && [...all.values()].includes('VOICE'), 'not just the good ones');
    expect(all.size > ROWS, 'more numbers than fit a screen (' + all.size + '), so it scrolls');

    // With no arrow keys: N and P page, and a line's number dials it.
    for (let page = 0; page < 6; page++) {
        await program.input('P');
    }
    const top = apple.numbers().join();
    await program.input('N');
    expect(apple.numbers().join() !== top, 'N pages on');
    await program.input('P');
    expect(apple.numbers().join() === top, 'P pages back');
    expect(apple.screen.some((line) => /N NEXT {2}P BACK/.test(line)), 'the help says so');
    const line = [...all.keys()].indexOf('555-0166') + 1;
    await program.input('N');
    await program.input('N');
    expect(apple.screen.some((row) => new RegExp('^>? ?' + line + ' 555-0166 ').test(row)), 'line ' + line + ' is Protovision');
    await program.input(String(line));
    expect(apple.prompt === 'LOGON: ', 'typing ' + line + ' calls Protovision: "' + apple.prompt + '"');
    await program.input('+++');
    await program.input('99');
    expect(apple.prompt === READY && apple.screen.includes('?NO LINE 99'), 'no line 99');

    // The same disk next time: the same directory, names and all.
    apple = computer(disk);
    program = PROGRAMS.dialup(apple.machine);
    await program.start();
    const again = await everyNumber(apple, program);
    expect(JSON.stringify([...again]) === JSON.stringify([...all]), 'the directory is kept');
    await program.input('Q');
    expect(!apple.running, 'Q quits');

    // A log from the old RUN DEMONDIAL still reads: it got as far as its
    // last find, and what it found is listed.
    apple = computer({ [LOG]: [LOG, '555-0100 TO 555-0199', ' ', '555-0113  FAX', '555-0127  CARRIER 1200', ' '] });
    program = PROGRAMS.dialup(apple.machine);
    await program.start();
    expect((await everyNumber(apple, program)).has('555-0127'), 'an old log is read');
    expect(!apple.screen.join('\n').includes('555-0139'), 'and no further than it got');

    // RUN DEMONDIAL is the same program, already dialing.
    apple = computer({});
    program = PROGRAMS.demondial(apple.machine);
    await program.start();
    await settle();
    expect(apple.bar().startsWith(first), 'RUN DEMONDIAL dials straight away');
}

main().then(() => {
    if (failures) {
        process.exit(1);
    }
    console.log('dialup: ok');
}, (error) => {
    console.error(error);
    process.exit(1);
});
