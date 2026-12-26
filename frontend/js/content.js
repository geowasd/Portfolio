// Everything you'd normally edit lives here: one entry per card, in order.
//
//   id       used in the link, e.g. yoursite.com/#projects
//   part     label for that time of day
//   minutes  time on the clock, in minutes after midnight
//   sky      page colour as [red, green, blue]
//   art      the drawing on the card (classes tone, deep and pale
//            are shades of the sky colour)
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
    wind: 'Fwoosh',
    name: 'Projects',
    part: 'Morning',
    minutes: 495,
    sky: [255, 207, 26],
    art: `
      <path class="tone" d="M0 0H200V276H0Z"/>
      <path class="pale" d="M20 0H92L150 200H0V96Z"/><path class="paper" d="M60 0H74L128 200H100Z" opacity=".6"/>
      <path class="deep" d="M0 152L200 140V276H0Z"/><path d="M0 152L200 140V146L0 158Z"/>
      <path d="M0 176L200 160V276H0Z" fill="url(#dots)" opacity=".5"/>
      <path class="paper" d="M150 26l28 -4l4 28l-28 4zM140 62l24 3l-3 24l-24 -3z"/><path d="M156 34l16 -2M157 42l12 -2M145 72l12 2M144 79l9 1" stroke="#0a0608" stroke-width="3"/>
      <path d="M36 54L148 42L154 134L44 142Z"/><path class="pale" d="M44 62L141 51L146 126L51 133Z"/><path class="paper" d="M44 62L88 57L58 132L51 133Z" opacity=".5"/>
      <g stroke="#0a0608" fill="none" transform="rotate(-5 90 90)"><path d="M58 76l9 7l-9 7M74 91h12" stroke-width="5"/><path d="M58 104h26M90 104h34M66 114h40M112 114h10M100 78h28M100 88h18" stroke-width="4"/></g>
      <path d="M22 158L158 146L182 166L14 180Z"/><path class="deep" d="M40 160L148 151L156 158L36 168Z"/><path d="M52 160l8 6M70 158l8 7M88 157l8 7M106 155l8 7M124 154l8 7M38 164l114 -9" stroke="#0a0608" stroke-width="2"/>
      <path class="paper" d="M166 118h20v26h-20zM186 123q12 8 0 15v-4q5 -4 0 -7z"/><path d="M166 118h20v5h-20zM170 144h20" stroke="#0a0608" stroke-width="2"/><path d="M172 112q-5 -6 0 -11t0 -11M181 112q-5 -6 0 -11" fill="none" stroke="#fff" stroke-width="3"/>
    `,
    body: `
      <article class="project in-turn">
        <div class="picture">
  <div class="demo">
            <ul id="demo-notes"></ul>
            <button id="demo-run">Plan my day</button>
            <p>A small demo with sample notes. The real one asks Gemini.</p>
          </div>
        </div>
        <div class="slab">
            <h3 class="big">Notes API</h3>
            <p class="lead">Write down what's on your plate and get back a planned-out day.</p>
            <h4>The accounts</h4>
            <p>People sign up and log in. Passwords are hashed with bcrypt, and a JWT keeps each session to 30 minutes.</p>
            <h4>The notes</h4>
            <p>Every note belongs to its owner, so nobody can read or delete someone else's.</p>
            <h4>The planner</h4>
            <p>Google Gemini turns a note into a schedule with time blocks, priorities and the reasoning behind them.</p>
            <p class="tags">Python, FastAPI, SQLAlchemy, SQLite, Gemini</p>
            <a href="https://github.com/geowasd/notes-api">See the code on GitHub</a>
        </div>
      </article>
      <article class="project in-turn">
        <div class="picture">
          <svg viewBox="0 0 440 330" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Drawing of a livestream beside a ranked list of buyers">
            <path class="tone" d="M0 0H440V330H0Z"/><path class="pale" d="M0 0H190L70 330H0Z"/><path d="M200 330L440 90V330Z" fill="url(#dots)" opacity=".4"/>
            <path d="M34 40L196 26L206 292L46 304Z"/><path class="deep" d="M46 54L184 42L194 278L58 290Z"/><path class="pale" d="M46 54L110 48L60 200L52 200Z" opacity=".5"/>
            <path d="M92 220q4 -34 32 -38q30 2 38 36l3 62l-70 6z"/><circle class="paper" cx="124" cy="150" r="24"/><path d="M100 146q0 -26 25 -27q26 2 24 28q-10 -14 -24 -13t-25 12z"/>
            <path class="paper" d="M138 206l34 -22l12 18l-34 24z" stroke="#0a0608" stroke-width="3"/><path d="M160 190q2 -14 12 -7" fill="none" stroke="#0a0608" stroke-width="3"/>
            <path class="paper" d="M60 66l52 -4v20l-51 4z"/><circle cx="72" cy="75" r="5"/><path d="M82 75l22 -2" stroke="#0a0608" stroke-width="5"/>
            <g stroke="#0a0608" stroke-width="4"><path class="paper" d="M228 48L418 38L414 92L232 100Z"/><path class="paper" d="M236 116L396 110L392 160L240 166Z"/><path class="paper" d="M244 182L372 178L369 224L247 229Z"/></g>
            <circle cx="256" cy="73" r="15"/><circle cx="262" cy="140" r="14"/><circle cx="268" cy="205" r="12"/>
            <path d="M282 66l110 -5M288 133l80 -3M292 199l56 -2" stroke="#0a0608" stroke-width="10"/><path d="M282 84l60 -3M288 150l44 -2M292 215l30 -1" stroke="#0a0608" stroke-width="5" opacity=".5"/>
            <path class="paper" stroke="#0a0608" stroke-width="4" d="M238 256q-14 -16 -24 -2q-6 14 24 34q30 -20 24 -34q-10 -14 -24 2zM296 268q-9 -10 -16 -1q-4 9 16 23q20 -14 16 -23q-7 -9 -16 1z"/>
          </svg>
        </div>
        <div class="slab dark">
            <h3 class="big">Livlis</h3>
            <p class="lead">Helps Whatnot sellers know who is buying while a stream is still live. In development.</p>
            <h4>The live view</h4>
            <p>Ranks buyers during a stream by what they've spent that session, next to their lifetime total and favorite brands.</p>
            <h4>The import</h4>
            <p>Sellers upload an order export, and an AI model turns messy rows into clean purchases.</p>
            <h4>The backend</h4>
            <p>A FastAPI service with a relational database of sellers, buyers, streams, purchases and brands.</p>
            <p class="tags">Python, FastAPI, SQLAlchemy, PostgreSQL, Next.js, Llama</p>
            <a href="https://geowasd.github.io/livlis-demo/">See the design demo</a>
        </div>
      </article>
      <article class="project in-turn">
        <div class="picture">
          <svg viewBox="0 0 440 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of three tanks piped into one gauge">
            <path class="tone" d="M0 0H440V330H0Z"/><path class="deep" d="M0 250L440 210V330H0Z"/><path class="pale" d="M250 0H440V120Z"/><path d="M0 0H180L0 190Z" fill="url(#dots)" opacity=".35"/>
            <g fill="none" stroke="#0a0608" stroke-width="26"><path d="M78 120V196H230M200 104V196M322 112V196H214M214 196V240"/></g><g fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 10"><path d="M78 130V196H214M200 120V196M322 124V196H214V236"/></g>
            <g stroke="#0a0608" stroke-width="5"><path class="paper" d="M38 40h80v86h-80zM160 26h80v86h-80zM282 34h80v86h-80z"/><path class="pale" d="M38 84h80v42h-80z"/><path class="deep" d="M160 58h80v54h-80z"/><path class="tone" d="M282 92h80v28h-80z"/></g>
            <path d="M32 32h92v12h-92zM154 18h92v12h-92zM276 26h92v12h-92zM50 56h18v6h-18zM172 42h18v6h-18zM294 50h18v6h-18z"/><path d="M38 40h22v86h-22zM160 26h22v86h-22zM282 34h22v86h-22z" fill="#fff" opacity=".35"/>
            <path d="M120 316a94 94 0 0 1 188 0z"/><path class="paper" d="M132 312a82 82 0 0 1 164 0z"/><path class="tone" d="M132 312a82 82 0 0 1 24 -58l22 22a51 51 0 0 0 -15 36z"/><path class="deep" d="M296 312a82 82 0 0 0 -24 -58l-22 22a51 51 0 0 1 15 36z"/><path d="M208 314l50 -56l-40 62z" stroke="#0a0608" stroke-width="3"/><circle cx="214" cy="312" r="13"/>
          </svg>
        </div>
        <div class="slab">
            <h3 class="big">Customer health pipeline</h3>
            <p class="lead">Shows which customers are about to leave, from data that usually sits in three different places.</p>
            <h4>The pipeline</h4>
            <p>pandas cleans simulated sales, support and finance data and joins it into one view of each customer.</p>
            <h4>The score</h4>
            <p>A weighted model looks at failed payments, open tickets and account status, and a Plotly dashboard shows who is at risk.</p>
            <p class="tags">Python, pandas, Plotly</p>
            <a href="https://github.com/geowasd/autura-data-demo">See the code on GitHub</a>
        </div>
      </article>
      <article class="project in-turn">
        <div class="picture">
          <svg viewBox="0 0 440 330" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Drawing of this site, with its cards over the city">
            <path class="deep" d="M0 0H440V330H0Z"/><path d="M0 0H440V200Z" fill="url(#dots)" opacity=".4"/><path d="M24 34H420V300H24Z"/><path class="tone" d="M34 62H410V290H34Z"/><path class="pale" d="M34 180L410 90V130L34 236Z"/>
            <circle class="paper" cx="48" cy="48" r="5"/><circle class="tone" cx="66" cy="48" r="5"/><path d="M90 48H280" stroke="#fff" stroke-width="7"/>
            <circle class="paper" cx="110" cy="142" r="48"/><path d="M110 142V104M110 142l26 14" stroke="#0a0608" stroke-width="5"/>
            <path d="M34 290V232H96V214H104L118 184L132 214H140V246H196V226L214 214L232 226L250 214V246H300V204H350V240H410V290Z"/><path d="M46 246h8v10h-8zM62 246h8v10h-8zM78 246h8v10h-8zM310 220h8v10h-8zM326 220h8v10h-8zM310 240h8v10h-8zM326 240h8v10h-8z" fill="#ffe27a"/>
            <g stroke="#0a0608" stroke-width="4"><path class="paper" d="M176 96l70 -6l5 104l-72 5zM268 102l56 4l-5 86l-57 -3zM346 108l46 5l-6 72l-46 -4z"/></g><path d="M178 168l72 -5l1 31l-72 5zM264 166l56 3l-1 23l-57 -3zM343 164l45 4l-2 17l-46 -4z"/><path class="tone" d="M184 104l54 -5l2 56l-54 4zM274 110l42 3l-3 46l-42 -2zM352 116l33 3l-3 38l-33 -3z"/>
          </svg>
        </div>
        <div class="slab dark">
            <h3 class="big">This site</h3>
            <p class="lead">A portfolio that plays like a game menu. Drag the cards and a day passes over the city.</p>
            <h4>The day</h4>
            <p>One number, how far you have scrolled, sets the sky, the clock, the moon and every window.</p>
            <h4>The art</h4>
            <p>All of it is drawn in code. There are no image files.</p>
            <p class="tags">HTML, CSS, JavaScript, SVG, Node, Express</p>
            <a href="https://github.com/geowasd/portfolio">See the code on GitHub</a>
        </div>
      </article>
    `
  },
  {
    id: 'experience',
    wind: 'Wooosh',
    name: 'Experience',
    part: 'Afternoon',
    minutes: 760,
    sky: [255, 128, 20],
    art: `
      <path class="tone" d="M0 0H200V276H0Z"/><path class="pale" d="M0 60L200 6V50L0 116Z"/><circle class="paper" cx="48" cy="46" r="24"/><circle cx="48" cy="46" r="24" fill="url(#dots)" opacity=".22"/>
      <path class="deep" d="M0 150V92H26V74H50V92H74V110L92 96L110 110V84H118L121 38H129L132 84H156V66H200V150Z"/>
      <path d="M8 104h8v12h-8zM24 104h8v12h-8zM56 104h8v12h-8zM164 78h8v12h-8zM180 78h8v12h-8zM164 98h8v12h-8z" opacity=".55"/>
      <path d="M0 158L200 126V276H0Z"/><path d="M-6 204L60 193M84 189L150 178M172 174L210 168" stroke="#fff" stroke-width="5"/>
      <path class="deep" d="M0 158L200 126V131L0 164Z"/>
      <path d="M22 66L160 46L180 56V146L34 170L20 160Z" stroke="#fff" stroke-width="3"/><path class="tone" d="M26 124L176 100V113L28 138Z"/><path class="paper" d="M27 126L176 102V104L27 129Z"/>
      <path class="pale" d="M30 84L64 79V114L30 119ZM70 78L104 73V108L70 113ZM110 72L144 67V102L110 107ZM150 66L174 62V94L150 98Z"/>
      <path class="paper" d="M44 82L56 80L40 117L30 119V114ZM86 76L96 74L80 111L70 113V110ZM126 70L136 68L120 105L110 107V104Z" opacity=".75"/>
      <path d="M50 118q0 -14 7 -15t8 13zM88 112q0 -14 7 -15t8 13z"/>
      <path class="paper" d="M34 70L98 61V71L34 80Z"/><path d="M42 74.5l12 -2M60 72l20 -3M86 68l6 -1" stroke="#0a0608" stroke-width="4"/>
      <g stroke="#fff" stroke-width="3"><circle cx="62" cy="163" r="15"/><circle cx="146" cy="149" r="15"/></g><circle class="tone" cx="62" cy="163" r="6"/><circle class="tone" cx="146" cy="149" r="6"/>
      <path class="paper" d="M170 118l8 -1v10l-8 1z"/><path d="M178 122L200 112V140Z" fill="#fff" opacity=".45"/>
    `,
    body: `
      <ol class="route">
        <li class="stop-row in-turn">
          <p class="year big">2023</p>
          <div class="slab">
            <h3 class="big">Axcelis</h3>
            <p class="when">IT Support Intern in Danvers, MA, June to September</p>
            <ul>
              <li>Managed Active Directory accounts for more than 50 people</li>
              <li>Redesigned ticket approvals so they needed fewer manual follow-ups</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn">
          <p class="year big">2024</p>
          <div class="slab">
            <h3 class="big">HP Hood</h3>
            <p class="when">IT Technician Intern in Lynnfield, MA, June to December</p>
            <ul>
              <li>Led a device data migration for more than 50 people and cut each transfer from about 20 minutes to 5</li>
              <li>Wrote C# scripts and SQL queries for quarterly compliance audits</li>
              <li>Resolved 40 to 80 tickets a day while meeting response targets</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn here">
          <p class="year big">2025</p>
          <div class="slab">
            <h3 class="big">Esports Center</h3>
            <p class="when">Support Staff at UMass Lowell, September 2025 to now</p>
            <ul>
              <li>Keep 51 gaming PCs running and fix hardware and network problems</li>
              <li>Host weekly events and support tournaments and team practices</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn ahead">
          <p class="year big">2027</p>
          <div class="slab">
            <h3 class="big">Graduation</h3>
            <p class="when">BS in Computer Science, Data Science concentration, UMass Lowell, December</p>
            <ul>
              <li>Data and Algorithms</li>
              <li>Computer Architecture</li>
              <li>Organization of Programming Languages</li>
              <li>Artificial Intelligence</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn ahead last">
          <p class="year big">2028</p>
          <div class="slab dark">
            <h3 class="big">Next stop: your team</h3>
            <p>I'm open to new grad roles starting in 2028.</p>
            <a href="#contact">Get in touch</a>
          </div>
        </li>
      </ol>
    `
  },
  {
    id: 'about',
    wind: 'Woooosh',
    name: 'About',
    part: 'Sunset',
    minutes: 1080,
    sky: [232, 28, 52],
    art: `
      <path class="deep" d="M0 0H200V276H0Z"/><path d="M0 0H200V130L0 60Z" fill="url(#dots)" opacity=".45"/>
      <circle class="paper" cx="102" cy="92" r="82"/><path class="tone" d="M21 104H183L181 114H23ZM26 124H178L174 132H30ZM36 142H168L162 148H42Z"/><path class="pale" d="M102 10A82 82 0 0 1 184 92L150 92Z"/>
      <path d="M8 216Q14 166 60 154L84 144H120L146 154Q190 168 194 216V276H8Z"/>
      <path class="deep" d="M60 154L84 144L102 178L120 144L146 154Q134 190 102 192Q70 190 60 154Z"/><path d="M60 154Q70 190 102 192Q134 190 146 154L138 150Q128 178 102 181Q76 178 68 150Z"/>
      <path d="M8 216Q14 166 60 154L62 160Q40 180 38 216Z" fill="#fff" opacity=".16"/>
      <path d="M88 184l-3 22M116 184l4 19" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path class="tone" d="M84 122H118V152L101 170L84 152Z"/><path d="M84 136L118 128V152L101 170L84 152Z" opacity=".45"/>
      <path class="tone" stroke="#0a0608" stroke-width="3" d="M66 80L69 108L80 128L96 140H108L123 128L133 108L136 80L100 56Z"/>
      <path d="M136 80L133 108L123 128L108 140H100Q122 122 120 84Z" opacity=".5"/><path class="pale" d="M69 104l5 14l8 10l-3 -14z"/>
      <path class="paper" stroke="#0a0608" stroke-width="2.5" d="M74 93Q83 85 93 93Q84 100 74 93ZM108 93Q118 85 127 93Q118 100 108 93Z"/><circle cx="84" cy="92.5" r="4"/><circle cx="117.5" cy="92.5" r="4"/>
      <path d="M72 84Q82 77 94 83M107 83Q119 77 129 84" fill="none" stroke="#0a0608" stroke-width="4" stroke-linecap="round"/>
      <path d="M100 94L96 111L104 112M88 121Q101 130 116 119" fill="none" stroke="#0a0608" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(101 -9) scale(1.1 1) translate(-101 0)">
        <ellipse cx="101" cy="57" rx="45" ry="34"/><ellipse cx="143" cy="64" rx="7" ry="14"/>
      <path d="M88.4 82.6Q88.5 89.7 81.8 86.9T75.8 90.8Q73.7 98.6 78.5 102.6M88.5 77.3Q85.2 70.6 79.4 75.6T71.1 74.2Q65.1 67.7 68.3 62.1M91.6 72.7Q93.0 65.3 85.2 65.7T79.4 59.4Q78.6 50.4 84.5 48.0M96.9 70.0Q101.6 64.4 94.5 61.5T92.4 53.9Q95.8 46.0 102.1 46.4M103.1 70.0Q110.7 69.5 108.8 61.7T114.0 54.2Q122.7 50.9 126.3 56.3M108.4 72.7Q106.9 65.8 114.0 67.2T119.0 62.2Q119.5 54.2 113.9 51.2M111.5 77.3Q115.5 83.6 121.1 78.1T129.7 78.9Q136.5 85.0 133.7 90.7M111.6 82.6Q111.3 90.3 119.3 89.2T126.2 95.2Q128.6 104.3 122.8 107.3M80.8 80.8Q80.4 88.4 72.7 86.5T65.4 91.7Q62.4 100.5 67.8 104.0M82.0 74.2Q77.6 68.4 73.6 74.7T66.0 75.1Q59.4 70.1 61.0 64.0M86.1 68.5Q80.8 73.3 78.2 66.4T71.1 64.5Q63.7 68.1 64.0 74.4M92.4 64.7Q97.4 59.4 90.6 56.1T88.9 48.4Q92.7 40.7 99.0 41.4M100.0 63.4Q92.3 61.8 94.8 54.0T90.1 45.5Q81.5 40.9 77.4 46.0M107.6 64.7Q105.9 57.4 113.7 57.4T119.3 50.8Q119.8 41.8 113.8 39.7M113.9 68.5Q112.9 61.6 119.8 63.6T125.2 59.1Q126.2 51.2 121.0 47.8M118.0 74.2Q120.0 67.0 126.7 71.0T134.5 68.0Q139.2 60.5 135.0 55.6M119.2 80.8Q121.7 88.0 128.4 84.0T136.8 86.8Q142.1 94.4 137.9 99.3M74.3 85.7Q67.4 82.7 65.9 90.4T58.3 94.6Q49.2 93.4 48.3 87.1M73.6 78.2Q72.7 85.7 65.3 83.1T57.8 87.6Q54.3 96.0 59.3 99.9M75.7 70.8Q71.1 77.4 64.7 72.0T54.7 73.1Q46.9 79.4 50.1 85.0M80.5 64.5Q73.8 67.3 73.6 59.9T67.4 55.7Q59.2 56.7 57.4 62.8M87.4 59.9Q80.6 63.4 78.4 55.7T70.2 52.0Q61.2 53.8 60.8 60.2M95.6 57.4Q101.8 53.5 96.0 48.7T96.3 40.9Q102.0 34.5 107.9 36.8M104.4 57.4Q111.4 55.4 107.4 49.0T110.0 41.5Q117.4 36.9 122.3 40.9M112.6 59.9Q112.0 52.1 120.1 52.7T126.8 46.2Q128.8 36.8 122.8 34.2M119.5 64.5Q120.6 57.2 127.6 60.4T134.9 56.7Q138.5 48.8 133.9 44.4M124.3 70.8Q129.9 75.1 131.6 68.1T138.1 65.5Q145.6 68.5 146.0 74.7M126.4 78.2Q131.7 83.9 136.8 77.6T146.2 77.1Q154.4 82.0 152.2 88.2M125.7 85.7Q133.2 84.0 133.6 92.0T140.7 97.7Q150.1 98.3 152.0 92.1M66.5 83.5Q66.4 90.9 59.1 88.6T52.5 93.1Q50.0 101.4 55.2 105.1M66.5 76.0Q61.6 81.8 56.7 75.6T47.8 75.3Q40.1 80.5 42.2 86.5M68.9 68.7Q63.7 73.3 61.6 66.4T55.1 64.4Q48.0 67.9 47.9 74.1M73.3 62.1Q67.6 67.7 62.3 61.3T52.3 60.6Q43.5 65.3 45.7 71.5M79.5 56.8Q77.1 50.1 71.6 54.9T64.4 53.2Q59.6 46.5 62.8 41.2M87.1 53.0Q79.9 52.1 83.2 45.3T79.6 38.3Q71.8 34.8 67.4 39.4M95.6 51.1Q101.1 46.6 94.6 43.4T93.7 36.5Q98.2 30.0 104.4 31.0M104.4 51.1Q100.6 44.7 108.0 42.7T111.2 35.2Q109.0 26.7 102.6 26.3M112.9 53.0Q120.7 54.1 120.8 45.9T128.0 39.4Q137.6 38.0 139.8 44.2M120.5 56.8Q127.6 60.0 130.1 52.2T138.7 48.0Q148.4 49.3 148.7 55.8M126.7 62.1Q126.5 54.6 134.1 56.4T140.8 51.2Q143.1 42.6 137.6 39.2M131.1 68.7Q136.3 62.9 141.4 69.1T150.7 69.6Q158.8 64.6 156.6 58.5M133.5 76.0Q137.0 69.5 142.5 74.8T150.6 73.8Q156.8 67.6 153.9 61.9M133.5 83.5Q139.8 79.5 142.1 86.9T149.8 89.9Q158.3 87.5 158.4 81.1" fill="none" stroke="#0a0608" stroke-width="10" stroke-linecap="round"/>
      <g class="sheen"><path d="M66 58q4 -10 14 -10t14 -9M108 42q10 0 13 9t11 9M84 60q7 -6 15 -2M58 80q-3 -8 3 -13M142 78q3 -8 -3 -14"/></g>
      </g>
    `,
    body: `
      <div class="profile">
        <div class="portrait in-turn"><!-- The About card's drawing goes here --></div>
        <div>
          <div class="slab speech in-turn">
            <h3 class="big">Hi, I'm Geovanni</h3>
            <p>I study computer science at UMass Lowell, with a concentration in data science. I build APIs, data tools and interfaces that feel like games.</p>
            <p>I started out in IT support, fixing whatever broke for whoever needed it. That's still how I think about software: it should make someone's day easier.</p>
          </div>
          <dl class="facts in-turn">
            <div><dt>Studying</dt><dd class="big">CS and data science</dd></div>
            <div><dt>Graduating</dt><dd class="big">December 2027</dd></div>
            <div><dt>Open to</dt><dd class="big">New grad roles, 2028</dd></div>
          </dl>
          <div class="slab dark in-turn">
            <h3 class="big">Vice President, ACM</h3>
            <p>I help lead UMass Lowell's chapter of more than 20 members. We run monthly workshops and the occasional hackathon, where students learn by building.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'skills',
    wind: 'Swooosh',
    name: 'Skills',
    part: 'Night',
    minutes: 1270,
    sky: [104, 44, 214],
    art: `
      <path class="deep" d="M0 0H200V276H0Z"/><path class="tone" d="M0 0H200V90L0 40Z"/><path d="M0 40L200 90V130L0 90Z" fill="url(#dots)" opacity=".5"/>
      <g stroke="#0a0608" stroke-width="2"><path class="pale" d="M28 20h20v30h-20z"/><path class="paper" d="M66 16h20v30h-20z"/><path class="tone" d="M104 13h20v30h-20z"/><path class="pale" d="M142 9h20v30h-20z"/></g>
      <path d="M24 14l28 -2v7l-28 2zM24 50l28 -2v6l-28 2zM62 10l28 -2v7l-28 2zM62 46l28 -2v6l-28 2zM100 7l28 -2v7l-28 2zM100 43l28 -2v6l-28 2zM138 3l28 -2v7l-28 2zM138 39l28 -2v6l-28 2zM10 58L190 46V54L10 66Z"/>
      <path d="M30 28l16 5M30 35l16 5M68 24l16 5M68 31l16 5M106 21l16 5M106 28l16 5M144 17l16 5M144 24l16 5" stroke="#0a0608" stroke-width="1.5"/>
      <path d="M30 62V140M38 62V140M46 61V140M54 61V140M62 60V140M70 60V140M78 59V140M86 59V140M94 58V140M102 58V140M110 57V140M118 57V140M126 56V140M134 56V140M142 55V140M150 55V140M158 54V140M166 54V140" stroke="#fff" stroke-width="2.5"/>
      <path class="paper" d="M24 134H174V276H24Z"/><path class="tone" d="M24 142l12.5 12l12.5 -12l12.5 12l12.5 -12l12.5 12l12.5 -12l12.5 12l12.5 -12l12.5 12l12.5 -12l12.5 12l12.5 -12v14l-12.5 12l-12.5 -12l-12.5 12l-12.5 -12l-12.5 12l-12.5 -12l-12.5 12l-12.5 -12l-12.5 12l-12.5 -12l-12.5 12l-12.5 -12z"/>
      <path d="M24 178H174V184H24ZM24 188H174V191H24Z"/><path class="deep" d="M36 200l12 -8l12 8l-12 8zM74 200l12 -8l12 8l-12 8zM112 200l12 -8l12 8l-12 8zM150 200l12 -8l12 8l-12 8z"/><path d="M24 134H174V276H24Z" fill="url(#hatch)" opacity=".12"/>
      <path d="M8 40H22V276H8ZM178 32H192V276H178ZM4 126L196 120V132L4 138Z"/><path d="M12 48V200M182 42V200" stroke="#fff" stroke-width="2" opacity=".6"/>
      <path d="M58 108L70 98H132L148 106L134 116H72Z" stroke="#fff" stroke-width="3"/><path class="pale" d="M82 103H122V111H82Z"/><path d="M148 106Q170 100 178 88" fill="none" stroke="#fff" stroke-width="2.5"/>
    `,
    body: `
      <ul class="threads">
        <li class="in-turn">
          <h3>Languages</h3>
          <p class="big"><span>Python</span> <span>C++</span> <span>C#</span> <span>SQL</span> <span>JavaScript</span></p>
        </li>
        <li class="in-turn">
          <h3>Data</h3>
          <p class="big"><span>pandas</span> <span>NumPy</span> <span>scikit-learn</span> <span>PostgreSQL</span> <span>MongoDB</span> <span>Redis</span></p>
        </li>
        <li class="in-turn">
          <h3>Web</h3>
          <p class="big"><span>FastAPI</span> <span>SQLAlchemy</span> <span>Node.js</span> <span>React</span> <span>Redux</span></p>
        </li>
        <li class="in-turn">
          <h3>AI</h3>
          <p class="big"><span>Claude API</span> <span>Gemini API</span> <span>LLM apps</span> <span>MCP</span></p>
        </li>
        <li class="in-turn">
          <h3>Tools</h3>
          <p class="big"><span>Git</span> <span>GitHub</span> <span>Linux</span></p>
        </li>
      </ul>
    `
  },
  {
    id: 'contact',
    wind: 'Whoooo',
    name: 'Contact',
    part: 'Midnight',
    minutes: 1440,
    sky: [22, 62, 226],
    art: `
      <path class="tone" d="M0 0H200V276H0Z"/><path class="deep" d="M0 90L200 30V276H0Z"/><path d="M0 0H200V70L0 130Z" fill="url(#dots)" opacity=".32"/>
      <path class="paper" d="M160 12A28 28 0 1 0 186 52A24 24 0 1 1 160 12Z"/>
      <path class="paper" d="M30 26l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3zM98 14l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2zM20 92l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2zM182 104l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z"/>
      <path d="M0 276V184H22V172H44V190H66V276ZM134 276V176H152V160H176V182H200V276Z"/><path d="M8 194h7v9h-7zM22 194h7v9h-7zM36 194h7v9h-7zM144 188h7v9h-7zM158 188h7v9h-7zM172 188h7v9h-7z" fill="#ffe27a"/>
      <path class="pale" d="M42 210L58 34L152 42L142 214Z" opacity=".35"/>
      <path d="M62 38L146 45L134 206L50 196Z" stroke="#fff" stroke-width="3"/><path class="tone" d="M70 54L138 59L128 186L60 178Z"/><path class="pale" d="M70 54L104 56.5L62 158Z" opacity=".6"/><path d="M92 47l20 2" stroke="#fff" stroke-width="3"/>
      <path class="paper" stroke="#0a0608" stroke-width="3" d="M78 68L126 72L124 96L100 94L88 106L90 93L76 92ZM74 116L112 119L110 136L72 133Z"/><path d="M84 77l34 3M84 85l22 2M80 124l24 2" stroke="#0a0608" stroke-width="4"/>
      <path d="M92 146L126 149L124 166L118 166L120 176L108 165L90 163Z"/><path d="M98 155l20 2" stroke="#fff" stroke-width="4"/>
      <path d="M158 84q10 12 4 28M170 74q16 20 7 46M36 88q-10 10 -8 26M24 76q-16 18 -12 44" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    `,
    body: `
      <div class="profile">
        <div class="portrait in-turn"><!-- The Contact card's drawing goes here --></div>
        <div class="chat">
          <p class="bubble in-turn">Hey Geovanni, are you looking for work?</p>
          <p class="bubble mine in-turn">Yes! I'm open to new grad roles in software and data starting in 2028.</p>
          <p class="bubble in-turn">Where can I reach you?</p>
          <a class="bubble mine link in-turn" href="https://www.linkedin.com/in/geoa"><b class="big">LinkedIn</b>linkedin.com/in/geoa</a>
          <a class="bubble mine link in-turn" href="https://github.com/geowasd"><b class="big">GitHub</b>github.com/geowasd</a>
        </div>
      </div>
    `
  }
];
