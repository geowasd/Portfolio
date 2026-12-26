// Everything you'd normally edit lives here: one entry per card, in order.
//
//   id       used in the link, e.g. yoursite.com/#projects
//   part     label for that time of day
//   minutes  time on the clock, in minutes after midnight
//   sky      page colour as [red, green, blue]
//   art      the drawing on the card (class "tone" takes the sky colour)
//   body     what shows when the card is opened
//
// Boxes with class "todo" are placeholders. Replace them before going live.

// Sample notes for the Notes API demo, in the messy order they start in.
const DEMO_NOTES = [
  { text: 'gym if there\'s time', time: '5:30 PM' },
  { text: 'finish lab report!!', time: '9:00 AM' },
  { text: 'call mom', time: '7:00 PM' },
  { text: 'fix login bug', time: '1:00 PM' },
  { text: 'lunch', time: '12:00 PM' },
];

const STOPS = [
  {
    id: 'projects',
    name: 'Projects',
    part: 'Morning',
    minutes: 495,
    sky: [255, 207, 26],
    art: `
      <path d="M40 52L166 40L160 128L36 134Z"/>
      <path class="tone" d="M50 62L155 52L150 118L47 123Z"/>
      <path d="M16 140L178 132L188 150L8 160Z"/>
      <path d="M62 76L78 86L62 98M88 99L112 97" fill="none" stroke="#0a0608" stroke-width="7"/>
    `,
    body: `
      <article class="slab">
        <h3 class="big">Notes API</h3>
        <p>Write down what's on your plate and get back a planned-out day.</p>
        <div class="demo">
          <ul id="demo-notes"></ul>
          <button id="demo-run">Plan my day</button>
          <p>A small demo with sample notes. The real one asks Gemini.</p>
        </div>
        <h4>The accounts</h4>
        <p>People sign up and log in. Passwords are hashed with bcrypt, and a JWT keeps each session to 30 minutes.</p>
        <h4>The notes</h4>
        <p>Every note belongs to its owner, so nobody can read or delete someone else's.</p>
        <h4>The planner</h4>
        <p>Google Gemini turns a note into a schedule with time blocks, priorities and the reasoning behind them.</p>
        <p class="tags">Python, FastAPI, SQLAlchemy, SQLite, Gemini</p>
        <a href="https://github.com/geowasd/notes-api">See the code on GitHub</a>
      </article>
      <article class="slab dark">
        <h3 class="big">This site</h3>
        <p>A portfolio that plays like a game menu. Drag the cards and a day passes over the city.</p>
        <ul>
          <li>Plain HTML, CSS and JavaScript</li>
          <li>Served with Node and Express</li>
        </ul>
        <a href="https://github.com/geowasd/portfolio">See the code on GitHub</a>
      </article>
      <article class="slab">
        <h3 class="big">Next one</h3>
        <p class="todo">Room for a third project. Which one should go here?</p>
      </article>
    `
  },
  {
    id: 'experience',
    name: 'Experience',
    part: 'Afternoon',
    minutes: 760,
    sky: [255, 128, 20],
    art: `
      <path class="tone" d="M0 128L200 96V160H0Z"/>
      <path d="M26 44L166 30L176 116L36 130Z"/>
      <path fill="#fff" d="M38 56L90 51L94 84L42 89ZM102 50L156 45L160 78L106 83Z"/>
      <path d="M42 98L164 87L165 96L43 107Z" class="tone"/>
      <circle cx="62" cy="132" r="13"/>
      <circle cx="146" cy="124" r="13"/>
    `,
    body: `
      <article class="slab">
        <h3 class="big">UMass Lowell</h3>
        <p class="todo">Your degree, major and graduation date go here.</p>
      </article>
      <article class="slab dark">
        <h3 class="big">Work</h3>
        <p class="todo">Jobs, internships or campus roles go here, newest first.</p>
      </article>
    `
  },
  {
    id: 'about',
    name: 'About',
    part: 'Sunset',
    minutes: 1080,
    sky: [232, 28, 52],
    art: `
      <circle class="tone" cx="104" cy="84" r="70"/>
      <path d="M80 36H130L138 76L130 98L112 114H98L80 98L72 76Z"/>
      <circle cx="72" cy="62" r="13"/>
      <circle cx="76" cy="46" r="13"/>
      <circle cx="88" cy="34" r="14"/>
      <circle cx="105" cy="29" r="14"/>
      <circle cx="122" cy="34" r="14"/>
      <circle cx="134" cy="46" r="13"/>
      <circle cx="138" cy="62" r="13"/>
      <circle cx="70" cy="77" r="9"/>
      <circle cx="140" cy="77" r="9"/>
      <path d="M72 58a7 7 0 1 1 10 5M84 41a7 7 0 1 1 10 5M103 36a7 7 0 1 1 9 6M121 42a7 7 0 1 1 8 7M133 58a6 6 0 1 1 7 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 160L48 120L84 106H124L162 120L182 160Z"/>
      <path fill="#fff" d="M84 74L98 78L97 84L84 82ZM128 74L114 78L115 84L128 82Z"/>
    `,
    body: `
      <article class="slab">
        <h3 class="big">Hi, I'm Geovanni</h3>
        <p>I'm a software developer at UMass Lowell. I build APIs in Python and interfaces that feel like games.</p>
        <p class="todo">Two or three lines in your own words go here.</p>
      </article>
      <article class="slab dark">
        <h3 class="big">Off the clock</h3>
        <p class="todo">What you play, watch and make when you're not coding.</p>
      </article>
    `
  },
  {
    id: 'skills',
    name: 'Skills',
    part: 'Night',
    minutes: 1270,
    sky: [104, 44, 214],
    art: `
      <path d="M14 26L186 16V34L14 44ZM14 134L186 124V142L14 152Z"/>
      <g stroke="#0a0608" stroke-width="6">
        <path d="M34 40V136M58 39V134M82 37V133M106 36V131M130 34V130M154 33V128"/>
      </g>
      <path class="tone" d="M22 66L178 57V74L22 83ZM22 98L178 89V106L22 115Z"/>
      <path d="M92 58L172 50L186 62L172 74L92 80L78 70Z"/>
    `,
    body: `
      <article class="slab">
        <h3 class="big">Python</h3>
        <p>Used in Notes API.</p>
        <ul>
          <li>FastAPI</li>
          <li>SQLAlchemy and SQLite</li>
          <li>JWT and bcrypt</li>
          <li>Google Gemini API</li>
        </ul>
      </article>
      <article class="slab dark">
        <h3 class="big">JavaScript</h3>
        <p>Used in this site.</p>
        <ul>
          <li>Node and Express</li>
          <li>HTML and CSS</li>
          <li>Web animation</li>
        </ul>
      </article>
      <article class="slab">
        <h3 class="big">More</h3>
        <p class="todo">Other languages, tools and coursework go here.</p>
      </article>
    `
  },
  {
    id: 'contact',
    name: 'Contact',
    part: 'Midnight',
    minutes: 1440,
    sky: [22, 62, 226],
    art: `
      <path d="M66 16L142 22L132 158L56 150Z"/>
      <path class="tone" d="M74 32L132 37L125 134L66 129Z"/>
      <path fill="#fff" d="M82 52L122 55L120 74L98 73L88 82L90 72L81 71ZM78 92L116 95L115 112L77 109Z"/>
      <path d="M158 44L182 34M160 66L190 68M42 104L16 112M44 82L12 78" stroke="#0a0608" stroke-width="7"/>
    `,
    body: `
      <article class="slab">
        <h3 class="big">GitHub</h3>
        <p>Code for everything on this site.</p>
        <a href="https://github.com/geowasd">github.com/geowasd</a>
      </article>
      <article class="slab dark">
        <h3 class="big">Say hello</h3>
        <p class="todo">Email, LinkedIn and resume links go here.</p>
      </article>
    `
  }
];
