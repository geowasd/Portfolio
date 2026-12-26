# The look

**One day over a mill city, told like a game menu.** Swiping the cards moves the clock from morning to midnight, and everything follows it.

Inspired by the Persona games. Take the energy (tilted shapes, cut-out letters, bold flat color), never the characters, logos or layouts.

## Promises
- Everything reacts to the time of day: sky, clock, windows, water, music.
- Every section is its own scene, not a stack of boxes.
- Everything is drawn in code. No photos and no stock art.

## Color
Each stop has one sky color, set in `frontend/js/content.js`. The `tone`, `deep` and `pale` classes are shades of it.

| Stop | Card | Color |
| --- | --- | --- |
| Morning | About | `#ffcf1a` |
| Afternoon | Projects | `#ff8014` |
| Sunset | Experience | `#e81c34` |
| Night | Skills | `#682cd6` |
| Midnight | Contact | `#163ee2` |

Ink is `#0a0608`, paper is white, and lamp light is `#ffe27a`. Lamp light is only for things that are lit.

## Shape, type and depth
- Shapes look cut from paper by hand: uneven edges, a second layer showing underneath.
- Titles use Anybody, italic and heavy. Section titles are cut-out letters. Reading text uses Zen Kaku Gothic New.
- Dots, burst lines and outlined stars fill the back. Far buildings fade towards the sky, and near ones are ink.

## Motion and sound
- Swiping blows wind with one big sound word. Tapping a card says Yoink. The Notes API desk may shout too, because a fight needs a Bonk.
- Cards hold still until you tap one. Then the character leaps up, grabs it and pulls it right at you. The picture tears off on the way, the real page is already in the card's frame, and the card grows until it is the page. No cut and no fade. On About and Contact, which show the card's picture, he pulls the page up instead and the card drops into its place and plays. It takes under a second. Links and the back button use the bands instead.
- Pictures inside a section play one short animation when you reach them, then hold still on the exact drawing. Nothing loops.
- The city is alive without being touched: a Lowell trolley crosses about every 15 seconds, also in the street under a section. Its lights come on in the evening, and it ruffles the character as it passes.
- The card you are on has a torn white strip wiped onto its name. Only one card has it.
- Changing screens: three bands sweep, then two white slashes shoot across and snap shut.
- A movement is one curve from start to finish. It winds up, overshoots a little and settles, and parts go one after another, never all at once.
- Hide a change behind an effect: the notes are sorted while the fight cloud covers them.
- With reduced motion, things change without moving.
- Music and sound effects each have their own switch. The first time the music goes on, the effects join in.
- Music is calm and never starts before a click. It gets softer towards midnight.
- The music, wind, paper and page turn are picked by ear and final. Don't change them.

## The character
Big round curly hair, squarish glasses, mustache and beard, hoodie. Seen from behind with a backpack on the home page, on every card. The character leans from the feet when the day moves, and nothing ever jumps.

## Never add
- Spiky hair, or circles and rings for curls.
- A nose ring.
- Plain stretched boxes.
- Windows lighting up in columns or rows. They come on at random.
- The photo the character was drawn from.
- A phone number, also not in the résumé PDF.
- A GPA in the site's own text. It's on the résumé, and that's enough.

## Always keep
- Cards in order: About, Projects, Experience, Skills, Contact.
- Experience in time order, ending at a new grad role in 2028. geo is also looking for internships in 2027, so say both.
- The Woooosh and wind as they are. geo likes them.
- Card drawings that are clear at a glance: portrait, laptop, bus with a driver, toolbox, phone.
- Only facts that are true in the code or the resume.
