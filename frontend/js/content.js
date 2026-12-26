// Everything you'd normally edit lives here: one entry per card, in order.
//
//   id       used in the link, e.g. yoursite.com/#projects
//   part     label for that time of day
//   minutes  time on the clock, in minutes after midnight
//   sky      page colour as [red, green, blue]
//   art      the drawing on the card (class "tone" takes the sky colour)
//   body     what shows when the card is opened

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
        <h3 class="big">Livlis</h3>
        <p>Helps Whatnot sellers know who is buying while a stream is still live. In development.</p>
        <h4>The live view</h4>
        <p>Ranks buyers during a stream by what they've spent that session, next to their lifetime total and favorite brands.</p>
        <h4>The import</h4>
        <p>Sellers upload an order export, and an AI model turns messy rows into clean purchases.</p>
        <h4>The backend</h4>
        <p>A FastAPI service with a relational database of sellers, buyers, streams, purchases and brands.</p>
        <p class="tags">Python, FastAPI, SQLAlchemy, PostgreSQL, Next.js, Llama</p>
        <a href="https://geowasd.github.io/livlis-demo/">See the design demo</a>
      </article>
      <article class="slab">
        <h3 class="big">Customer health pipeline</h3>
        <p>Shows which customers are about to leave, from data that usually sits in three different places.</p>
        <h4>The pipeline</h4>
        <p>pandas cleans simulated sales, support and finance data and joins it into one view of each customer.</p>
        <h4>The score</h4>
        <p>A weighted model looks at failed payments, open tickets and account status, and a Plotly dashboard shows who is at risk.</p>
        <p class="tags">Python, pandas, Plotly</p>
        <a href="https://github.com/geowasd/autura-data-demo">See the code on GitHub</a>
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
        <h3 class="big">Esports Center</h3>
        <p class="when">Support Staff at UMass Lowell<br>September 2025 to now</p>
        <ul>
          <li>Keep 51 gaming PCs running and fix hardware and network problems</li>
          <li>Host weekly events and support tournaments and team practices</li>
        </ul>
      </article>
      <article class="slab dark">
        <h3 class="big">HP Hood</h3>
        <p class="when">IT Technician Intern in Lynnfield, MA<br>June to December 2024</p>
        <ul>
          <li>Led a device data migration for more than 50 people and cut each transfer from about 20 minutes to 5</li>
          <li>Wrote C# scripts and SQL queries for quarterly compliance audits</li>
          <li>Resolved 40 to 80 tickets a day while meeting response targets</li>
        </ul>
      </article>
      <article class="slab">
        <h3 class="big">Axcelis</h3>
        <p class="when">IT Support Intern in Danvers, MA<br>June to September 2023</p>
        <ul>
          <li>Managed Active Directory accounts for more than 50 people</li>
          <li>Redesigned ticket approvals so they needed fewer manual follow-ups</li>
        </ul>
      </article>
      <article class="slab dark">
        <h3 class="big">UMass Lowell</h3>
        <p class="when">BS in Computer Science, Data Science concentration<br>Graduating December 2027</p>
        <ul>
          <li>Object-Oriented Programming in C++</li>
          <li>Data and Algorithms</li>
          <li>Computer Architecture</li>
          <li>Organization of Programming Languages</li>
          <li>Artificial Intelligence</li>
        </ul>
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
        <p>I study computer science at UMass Lowell, with a concentration in data science. I build APIs, data tools and interfaces that feel like games.</p>
        <p>I started out in IT support, fixing whatever broke for whoever needed it. That's still how I think about software: it should make someone's day easier.</p>
      </article>
      <article class="slab dark">
        <h3 class="big">ACM chapter</h3>
        <p class="when">Vice President, UMass Lowell<br>2025 to now</p>
        <p>I help lead a chapter of more than 20 members. We run monthly workshops and the occasional hackathon, where students learn by building.</p>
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
        <h3 class="big">Languages</h3>
        <ul>
          <li>Python</li>
          <li>C++</li>
          <li>C#</li>
          <li>SQL</li>
          <li>JavaScript</li>
        </ul>
      </article>
      <article class="slab dark">
        <h3 class="big">Frameworks</h3>
        <ul>
          <li>FastAPI and SQLAlchemy</li>
          <li>Node.js</li>
          <li>React and Redux</li>
          <li>pandas and NumPy</li>
          <li>scikit-learn</li>
        </ul>
      </article>
      <article class="slab">
        <h3 class="big">Tools and data</h3>
        <ul>
          <li>Git and GitHub</li>
          <li>Linux</li>
          <li>PostgreSQL</li>
          <li>MongoDB</li>
          <li>Redis</li>
        </ul>
      </article>
      <article class="slab dark">
        <h3 class="big">AI</h3>
        <ul>
          <li>Claude API</li>
          <li>Google Gemini API</li>
          <li>Building LLMs into apps</li>
          <li>MCP</li>
        </ul>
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
        <h3 class="big">LinkedIn</h3>
        <p>The best place to reach me about work.</p>
        <a href="https://www.linkedin.com/in/geoa">linkedin.com/in/geoa</a>
      </article>
      <article class="slab dark">
        <h3 class="big">GitHub</h3>
        <p>Code for my projects, including this site.</p>
        <a href="https://github.com/geowasd">github.com/geowasd</a>
      </article>
    `
  }
];
