// Everything you'd normally edit lives here: one entry per card, in order.
//
//   id       used in the link, e.g. yoursite.com/#projects
//   part     label for that time of day
//   minutes  time on the clock, in minutes after midnight
//   sky      page colour as [red, green, blue]
//   art      the drawing on the card (classes tone, deep and pale
//            are shades of the sky colour)
//   body     what shows when the card is opened
//
// Named parts of a drawing (class="bus", "lamp", "phone") are moved by js/pictures.js
// when you land on the card. They always end exactly where they are drawn here.

// Sample notes for the Notes API demo, in the messy order they start in.
const DEMO_NOTES = [
  { text: 'gym if there\'s time', time: '5:30 PM' },
  { text: 'finish lab report!!', time: '9:00 AM' },
  { text: 'call mom', time: '7:00 PM' },
  { text: 'fix login bug', time: '1:00 PM' },
  { text: 'lunch', time: '12:00 PM' },
];

// The bus drives past these, so the drawing uses them twice, side by side.
const SKYLINE = '<path class="deep" d="M0 160V92H26V74H50V92H74V110L92 96L110 110V84H118L121 38H129L132 84H156V66H200V160Z"/><path d="M8 104h8v12h-8zM24 104h8v12h-8zM56 104h8v12h-8zM164 78h8v12h-8zM180 78h8v12h-8zM164 98h8v12h-8z" opacity=".55"/>';

const STOPS = [
  {
    id: 'about',
    wind: 'Fwoosh',
    name: 'About',
    part: 'Morning',
    minutes: 495,
    sky: [255, 207, 26],
    art: `
      <path class="deep" d="M0 0H200V276H0Z"/><path d="M0 0H200V130L0 60Z" fill="url(#dots)" opacity=".45"/>
      <circle class="paper" cx="102" cy="92" r="88"/><path class="tone" d="M15 104H189L187 114H17ZM20 124H184L180 132H24ZM30 142H174L168 148H36Z"/><path class="pale" d="M102 4A88 88 0 0 1 190 92L150 92Z"/>
      <g class="nod"><g transform="translate(101 160) scale(.93) translate(-101 -160)"><path d="M172.7 66.0A7.7 7.7 0 0 1 167.7 75.0A7.6 7.6 0 0 1 165.0 84.7A6.0 6.0 0 0 1 158.5 93.4A9.4 9.4 0 0 1 150.4 102.2A6.2 6.2 0 0 1 141.3 108.4A7.9 7.9 0 0 1 130.7 115.3A4.4 4.4 0 0 1 125.6 118.9A8.3 8.3 0 0 1 114.9 118.0A8.9 8.9 0 0 1 101.7 123.0A9.1 9.1 0 0 1 90.3 120.4A9.1 9.1 0 0 1 77.3 117.5A5.0 5.0 0 0 1 69.3 117.7A6.0 6.0 0 0 1 61.7 111.9A4.4 4.4 0 0 1 55.9 107.0A5.6 5.6 0 0 1 47.7 101.4A5.9 5.9 0 0 1 40.2 94.8A4.5 4.5 0 0 1 41.2 88.6A7.8 7.8 0 0 1 32.4 84.4A5.3 5.3 0 0 1 36.5 76.3A6.8 6.8 0 0 1 30.3 65.7A8.4 8.4 0 0 1 30.9 55.2A5.9 5.9 0 0 1 38.2 50.4A7.2 7.2 0 0 1 38.2 39.2A4.5 4.5 0 0 1 44.5 35.2A6.9 6.9 0 0 1 50.4 27.3A6.1 6.1 0 0 1 58.3 25.6A3.6 3.6 0 0 1 62.8 22.4A8.0 8.0 0 0 1 73.6 16.6A4.7 4.7 0 0 1 79.2 10.2A7.4 7.4 0 0 1 88.3 12.7A8.0 8.0 0 0 1 102.2 8.6A9.3 9.3 0 0 1 116.2 8.9A6.7 6.7 0 0 1 124.9 10.8A7.9 7.9 0 0 1 136.2 18.8A7.2 7.2 0 0 1 144.8 23.8A8.7 8.7 0 0 1 153.9 29.9A5.4 5.4 0 0 1 160.1 34.3A8.9 8.9 0 0 1 162.6 46.0A6.4 6.4 0 0 1 170.2 54.2A7.9 7.9 0 0 1 172.7 66.0Z"/><path d="M168.0 67.0A5.2 5.2 0 0 1 168.7 76.3A9.5 9.5 0 0 1 160.6 91.1A4.9 4.9 0 0 1 153.2 96.8A8.3 8.3 0 0 1 142.3 106.0A5.3 5.3 0 0 1 138.3 114.5A7.0 7.0 0 0 1 126.7 116.7A11.4 11.4 0 0 1 107.5 119.1A7.8 7.8 0 0 1 96.7 123.3A10.9 10.9 0 0 1 81.4 119.0A7.5 7.5 0 0 1 68.3 115.3A7.9 7.9 0 0 1 56.3 109.5A6.9 6.9 0 0 1 49.5 98.8A5.9 5.9 0 0 1 43.5 91.9A11.1 11.1 0 0 1 34.1 79.0A5.0 5.0 0 0 1 37.6 70.8A6.5 6.5 0 0 1 33.6 61.7A4.9 4.9 0 0 1 39.3 55.3A5.1 5.1 0 0 1 39.1 45.5A7.5 7.5 0 0 1 45.4 36.0A10.0 10.0 0 0 1 57.1 23.5A7.0 7.0 0 0 1 68.4 17.9A6.0 6.0 0 0 1 78.4 16.3A6.4 6.4 0 0 1 89.7 15.5A11.2 11.2 0 0 1 108.6 15.3A5.6 5.6 0 0 1 117.9 14.6A9.0 9.0 0 0 1 132.2 19.4A7.2 7.2 0 0 1 141.0 27.0A9.2 9.2 0 0 1 155.9 33.2A5.8 5.8 0 0 1 160.2 43.0A7.5 7.5 0 0 1 166.8 55.4A6.3 6.3 0 0 1 168.0 67.0Z"/><path d="M46.6 37.1C41.5 33.3 36.1 34.2 33.9 39.4M73.5 19.3C70.5 13.7 72.1 8.5 77.6 7.0M124.4 17.8C127.0 12.0 124.9 7.0 119.4 5.9M155.4 37.1C160.5 33.3 165.9 34.2 168.1 39.4M165.9 65.9C172.2 66.1 176.2 62.4 175.1 56.8M165.1 73.3C171.4 74.0 174.8 78.3 173.0 83.6M157.7 91.9C163.1 95.2 168.4 93.9 170.2 88.6M154.2 95.1C159.6 98.5 160.8 103.8 156.8 107.8M47.8 95.1C42.4 98.5 41.2 103.8 45.2 107.8M44.3 91.9C38.9 95.2 33.6 93.9 31.8 88.6M36.9 73.3C30.6 74.0 27.2 78.3 29.0 83.6M36.1 65.9C29.8 66.1 25.8 62.4 26.9 56.8" fill="none" stroke="#0a0608" stroke-width="3.5" stroke-linecap="round"/></g></g>
      <g transform="translate(0 9)"><path d="M8 216Q14 166 60 154L84 144H120L146 154Q190 168 194 216V276H8Z"/>
      <path class="deep" d="M60 154L84 144L102 178L120 144L146 154Q134 190 102 192Q70 190 60 154Z"/><path d="M60 154Q70 190 102 192Q134 190 146 154L138 150Q128 178 102 181Q76 178 68 150Z"/>
      <path d="M8 216Q14 166 60 154L62 160Q40 180 38 216Z" fill="#fff" opacity=".16"/>
      <path d="M88 184l-3 22M116 184l4 19" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path class="tone" d="M83 122H119V152L101 170L83 152Z"/><path d="M83 144Q104 156 119 132V152L101 170L83 152Z" opacity=".5"/></g>
      <g class="nod"><g transform="translate(101 160) scale(.93) translate(-101 -160)"><path class="sheen fine" d="M85.5 60.7C83.2 56.5 85.3 53.9 89.2 56.3S95.5 55.8 92.3 51.6M132.6 62.6C135.7 60.5 137.8 62.0 136.2 65.1S137.1 70.0 140.1 67.3M60.3 33.4C62.1 29.2 65.3 29.3 65.6 33.6S69.7 38.0 71.0 33.3M100.3 34.0C100.3 31.5 101.9 30.9 103.0 33.0S106.0 34.3 105.6 31.7M119.0 42.3C122.4 38.7 125.6 40.0 124.4 44.5S126.9 50.6 129.9 46.2M83.0 23.0C83.8 18.3 87.0 17.7 88.4 21.9S93.6 25.4 93.7 20.3M45.6 79.7C47.9 78.4 49.3 79.6 48.0 81.7S48.4 85.2 50.6 83.4M77.6 50.0C78.9 46.8 81.3 46.8 81.7 50.1S84.9 53.4 85.8 49.7M47.8 41.6C51.1 37.7 54.5 38.8 53.5 43.5S56.5 49.6 59.3 44.9M134.2 27.4C136.0 25.1 137.9 25.8 137.4 28.4S139.1 31.7 140.7 29.1M130.5 46.4C132.5 44.3 134.5 45.0 133.7 47.8S135.3 51.4 137.1 48.7M109.1 56.2C110.5 54.1 112.2 54.4 112.0 56.8S113.8 59.5 114.9 57.1M90.5 39.1C95.0 36.5 97.9 38.8 95.2 43.0S95.9 50.0 100.4 46.5M38.9 65.5C39.0 62.9 40.7 62.3 41.8 64.4S44.9 65.9 44.5 63.1M146.7 79.4C146.8 74.2 150.3 73.0 152.4 77.4S158.6 80.4 158.0 74.8M115.9 28.4C115.2 25.3 117.1 24.1 119.0 26.4S123.1 27.3 122.0 24.1M108.2 45.8C107.2 42.8 109.0 41.4 111.1 43.5S115.4 44.0 113.9 40.9M153.0 63.5C157.5 60.8 160.4 63.1 157.7 67.3S158.4 74.3 162.9 70.8M145.8 42.3C149.4 40.4 151.6 42.3 149.4 45.5S149.8 50.8 153.3 48.2M46.6 60.2C45.5 55.6 48.3 53.8 51.2 57.1S57.3 58.3 55.4 53.6M117.1 73.2C116.3 70.8 117.7 69.7 119.4 71.4S122.8 71.7 121.6 69.3M149.7 62.1C148.3 58.6 150.3 56.8 153.0 59.1S158.1 59.3 156.0 55.7M71.7 70.6C73.5 66.6 76.6 66.8 76.8 71.0S80.7 75.3 82.0 70.8M55.7 67.5C58.1 66.1 59.6 67.4 58.2 69.6S58.4 73.3 60.8 71.5M54.3 81.2C53.7 78.2 55.5 77.0 57.4 79.3S61.5 80.2 60.3 77.0M72.0 22.3C74.6 20.6 76.3 21.9 74.9 24.4S75.5 28.5 78.0 26.3M94.4 55.5C92.7 51.0 95.2 48.8 98.6 51.8S105.0 52.1 102.4 47.6M65.8 59.5C66.2 55.8 68.7 55.2 70.0 58.4S74.3 60.8 74.1 56.8M78.8 36.6C78.1 34.1 79.5 33.1 81.2 34.8S84.5 35.3 83.4 32.8M52.8 97.7C52.7 95.0 54.5 94.2 55.8 96.5S59.2 97.9 58.6 94.9"/>
      <path class="tone" stroke="#0a0608" stroke-width="3" stroke-linejoin="round" d="M67 82L68 118Q71 140 86 153Q101 162 116 153Q131 140 134 118L135 82Q120 63 101 65Q82 63 67 82Z"/>
      <path d="M134 82V118Q131 140 116 153Q110 157 104 158Q121 136 120 72Z" opacity=".4"/>
      <path class="pale" d="M69 112Q72 134 84 148Q76 130 76 114Z"/>
      <path d="M66 92Q66 72 84 69Q101 64 118 69Q136 72 136 92L141 70L101 54L61 70Z"/>
      <path class="brows" d="M70 90Q80 82 94 87L93 91.5Q81 88 71 93ZM109 87Q122 82 132 90L131 93Q121 88 110 91.5Z"/>
      <g class="blink"><path class="paper" d="M75 106Q82 99 90 105Q83 111 75 106ZM112 105Q120 99 127 106Q119 111 112 105Z"/><circle cx="83.5" cy="104.5" r="3.4"/><circle cx="118.5" cy="104.5" r="3.4"/><path d="M74 105Q82 98 91 104M111 104Q120 98 128 105" fill="none" stroke="#0a0608" stroke-width="2.5" stroke-linecap="round"/></g>
      <g class="glasses"><path d="M66 96.5Q80 93 95.5 97V110Q94 119 82 119Q68 119 66.5 109ZM107 97Q122 93 136 96.5L135.5 109Q134 119 120 119Q108 119 107 110Z" fill="#fff" fill-opacity=".3" stroke="#0a0608" stroke-width="2"/>
      <path d="M62 95Q80 90 97 95.5Q101 98 105 95.5Q122 90 140 95V99L136 100Q122 96 108 100Q101 102 94 100Q80 96 66 100L62 99Z"/><path class="paper" d="M71 114L79 100H84L75 117ZM112 115L121 100H124L115 117Z" opacity=".85"/></g>
      <path d="M104 108Q107 118 110 121Q107 126 101 125Q95 126 92 121" fill="none" stroke="#0a0608" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M79 132Q88 126 100 129Q101 131 102 129Q114 126 123 133Q114 134 102 133H100Q88 133 79 132Z"/>
      <path d="M86 137Q101 146 117 137" fill="none" stroke="#0a0608" stroke-width="2.8" stroke-linecap="round"/><path class="deep" d="M91 140Q101 145 111 140Q102 149 91 140Z"/>
      <path d="M80 146Q88 152 101 153Q114 152 122 146Q117 158 101 160Q85 158 80 146Z"/></g></g>
      <path class="paper spark" opacity="0" d="M137 72l4 13l13 4l-13 4l-4 13l-4 -13l-13 -4l13 -4z"/>
    `,
    body: `
      <div class="profile">
        <div class="portrait in-turn"><!-- The About card's drawing goes here --></div>
        <div>
          <div class="slab speech in-turn">
            <h3 class="big">Hi, I'm Geovanni</h3>
            <p>I study computer science at UMass Lowell, with a concentration in data science.</p>
            <p>I build APIs for everyday use. I keep them easy to pick up, so people can use them as they are or build them into something of their own. I want the wider community to get something out of them too.</p>
            <p>I started out in IT support, fixing whatever broke for whoever needed it. That's still how I think about software: it should make someone's day easier.</p>
            <a href="resume/Geovanni-Arias-Resume.pdf" target="_blank">Open my résumé</a>
          </div>
          <dl class="facts in-turn">
            <div><dt>Studying</dt><dd class="big">CS and data science</dd></div>
            <div><dt>Graduating</dt><dd class="big">December 2027</dd></div>
            <div><dt>Open to</dt><dd class="big">Internships in 2027, new grad roles in 2028</dd></div>
          </dl>
          <div class="slab dark in-turn">
            <h3 class="big">Vice President, ACM</h3>
            <p>I help lead UMass Lowell's chapter of more than 20 members. We run AI-focused hackathons, where members build solutions to real problems.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'projects',
    wind: 'Wooosh',
    name: 'Projects',
    part: 'Afternoon',
    minutes: 760,
    sky: [255, 128, 20],
    art: `
      <path class="tone" d="M0 0H200V276H0Z"/>
      <path class="pale" d="M20 0H92L150 200H0V96Z"/><path class="paper" d="M60 0H74L128 200H100Z" opacity=".6"/>
      <path class="deep" d="M0 152L200 140V276H0Z"/><path d="M0 152L200 140V146L0 158Z"/>
      <path d="M0 176L200 160V276H0Z" fill="url(#dots)" opacity=".5"/>
      <g stroke="#0a0608" stroke-width="3"><g class="memo"><path class="paper" stroke="none" d="M150 26l28 -4l4 28l-28 4z"/><path d="M156 34l16 -2M157 42l12 -2"/></g><g class="memo second"><path class="paper" stroke="none" d="M140 62l24 3l-3 24l-24 -3z"/><path d="M145 72l12 2M144 79l9 1"/></g></g>
      <path d="M36 54L148 42L154 134L44 142Z"/><path class="pale" d="M44 62L141 51L146 126L51 133Z"/><path class="paper" d="M44 62L88 57L58 132L51 133Z" opacity=".5"/>
      <g stroke="#0a0608" fill="none" transform="rotate(-5 90 90)"><path class="typed" style="--i: 0" d="M58 76l9 7l-9 7" stroke-width="5"/><path class="typed" style="--i: 1" d="M74 91h12" stroke-width="5"/><path class="typed" style="--i: 2" d="M100 78h28" stroke-width="4"/><path class="typed" style="--i: 3" d="M100 88h18" stroke-width="4"/><path class="typed" style="--i: 4" d="M58 104h26" stroke-width="4"/><path class="typed" style="--i: 5" d="M90 104h34" stroke-width="4"/><path class="typed" style="--i: 6" d="M66 114h40" stroke-width="4"/><path class="typed" style="--i: 7" d="M112 114h10" stroke-width="4"/></g>
      <path d="M22 158L158 146L182 166L14 180Z"/><path class="deep" d="M40 160L148 151L156 158L36 168Z"/><path d="M52 160l8 6M70 158l8 7M88 157l8 7M106 155l8 7M124 154l8 7M38 164l114 -9" stroke="#0a0608" stroke-width="2"/>
      <path class="paper" d="M166 118h20v26h-20zM186 123q12 8 0 15v-4q5 -4 0 -7z"/><path d="M166 118h20v5h-20zM170 144h20" stroke="#0a0608" stroke-width="2"/><path class="steam" d="M172 112q-5 -6 0 -11t0 -11M181 112q-5 -6 0 -11" fill="none" stroke="#fff" stroke-width="3"/>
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
            <g class="host"><path d="M92 220q4 -34 32 -38q30 2 38 36l3 62l-70 6z"/><circle class="paper" cx="124" cy="150" r="24"/><path d="M100 146q0 -26 25 -27q26 2 24 28q-10 -14 -24 -13t-25 12z"/>
            <g class="item"><path class="paper" d="M138 206l34 -22l12 18l-34 24z" stroke="#0a0608" stroke-width="3"/><path d="M160 190q2 -14 12 -7" fill="none" stroke="#0a0608" stroke-width="3"/></g></g>
            <path class="paper" d="M60 66l52 -4v20l-51 4z"/><circle class="live-dot" cx="72" cy="75" r="5"/><path d="M82 75l22 -2" stroke="#0a0608" stroke-width="5"/>
            <g class="buyer" stroke="#0a0608"><path class="paper" stroke-width="4" d="M228 48L418 38L414 92L232 100Z"/><circle stroke="none" cx="256" cy="73" r="15"/><path class="spent" stroke-width="10" d="M282 66l110 -5"/><path stroke-width="5" opacity=".5" d="M282 84l60 -3"/></g>
            <g class="buyer" stroke="#0a0608"><path class="paper" stroke-width="4" d="M236 116L396 110L392 160L240 166Z"/><circle stroke="none" cx="262" cy="140" r="14"/><path class="spent" stroke-width="10" d="M288 133l80 -3"/><path stroke-width="5" opacity=".5" d="M288 150l44 -2"/></g>
            <g class="buyer" stroke="#0a0608"><path class="paper" stroke-width="4" d="M244 182L372 178L369 224L247 229Z"/><circle stroke="none" cx="268" cy="205" r="12"/><path class="spent" stroke-width="10" d="M292 199l56 -2"/><path stroke-width="5" opacity=".5" d="M292 215l30 -1"/></g>
            <path class="paper heart" stroke="#0a0608" stroke-width="4" d="M238 256q-14 -16 -24 -2q-6 14 24 34q30 -20 24 -34q-10 -14 -24 2z"/><path class="paper heart" stroke="#0a0608" stroke-width="4" d="M296 268q-9 -10 -16 -1q-4 9 16 23q20 -14 16 -23q-7 -9 -16 1z"/>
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
            <g fill="none" stroke="#0a0608" stroke-width="26"><path d="M78 120V196H230M200 104V196M322 112V196H214M214 196V240"/></g><g class="flow" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 10"><path d="M78 130V196H214M200 120V196M322 124V196H214V236"/></g>
            <g stroke="#0a0608" stroke-width="5"><path class="paper" d="M38 40h80v86h-80zM160 26h80v86h-80zM282 34h80v86h-80z"/><path class="pale liquid" d="M38 84h80v42h-80z"/><path class="deep liquid" d="M160 58h80v54h-80z"/><path class="tone liquid" d="M282 92h80v28h-80z"/></g>
            <path d="M32 32h92v12h-92zM154 18h92v12h-92zM276 26h92v12h-92zM50 56h18v6h-18zM172 42h18v6h-18zM294 50h18v6h-18z"/><path d="M38 40h22v86h-22zM160 26h22v86h-22zM282 34h22v86h-22z" fill="#fff" opacity=".35"/>
            <path d="M120 316a94 94 0 0 1 188 0z"/><path class="paper" d="M132 312a82 82 0 0 1 164 0z"/><path class="tone" d="M132 312a82 82 0 0 1 24 -58l22 22a51 51 0 0 0 -15 36z"/><path class="deep" d="M296 312a82 82 0 0 0 -24 -58l-22 22a51 51 0 0 1 15 36z"/><path class="needle" d="M208 314l50 -56l-40 62z" stroke="#0a0608" stroke-width="3"/><circle cx="214" cy="312" r="13"/>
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
            <circle class="paper" cx="110" cy="142" r="48"/><path class="minute-hand" d="M110 142V104" stroke="#0a0608" stroke-width="5"/><path class="hour-hand" d="M110 142l26 14" stroke="#0a0608" stroke-width="5"/>
            <path d="M34 290V232H96V214H104L118 184L132 214H140V246H196V226L214 214L232 226L250 214V246H300V204H350V240H410V290Z"/><g fill="#ffe27a"><path class="lit" d="M326 220h8v10h-8z"/><path class="lit" d="M62 246h8v10h-8z"/><path class="lit" d="M310 240h8v10h-8z"/><path class="lit" d="M46 246h8v10h-8z"/><path class="lit" d="M326 240h8v10h-8z"/><path class="lit" d="M78 246h8v10h-8z"/><path class="lit" d="M310 220h8v10h-8z"/></g>
            <g class="tile"><path class="paper" stroke="#0a0608" stroke-width="4" d="M176 96l70 -6l5 104l-72 5z"/><path d="M178 168l72 -5l1 31l-72 5z"/><path class="tone" d="M184 104l54 -5l2 56l-54 4z"/></g>
            <g class="tile"><path class="paper" stroke="#0a0608" stroke-width="4" d="M268 102l56 4l-5 86l-57 -3z"/><path d="M264 166l56 3l-1 23l-57 -3z"/><path class="tone" d="M274 110l42 3l-3 46l-42 -2z"/></g>
            <g class="tile"><path class="paper" stroke="#0a0608" stroke-width="4" d="M346 108l46 5l-6 72l-46 -4z"/><path d="M343 164l45 4l-2 17l-46 -4z"/><path class="tone" d="M352 116l33 3l-3 38l-33 -3z"/></g>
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
    wind: 'Woooosh',
    name: 'Experience',
    part: 'Sunset',
    minutes: 1080,
    sky: [232, 28, 52],
    art: `
      <path class="tone" d="M0 0H200V276H0Z"/><path class="pale" d="M0 60L200 6V50L0 116Z"/><circle class="paper" cx="48" cy="46" r="24"/><circle cx="48" cy="46" r="24" fill="url(#dots)" opacity=".22"/>
      <g class="skyline">${SKYLINE}<g transform="translate(200)">${SKYLINE}</g></g>
      <path d="M0 158L200 126V276H0Z"/><path class="road" d="M-6 204l66 -11M84 189l66 -11M174 174l66 -11M264 159l66 -11M354 144l66 -11M444 129l66 -11M534 114l66 -11" stroke="#fff" stroke-width="5"/>
      <path class="deep" d="M0 158L200 126V131L0 164Z"/>
      <g class="bus"><path d="M22 66L160 46L180 56V146L34 170L20 160Z" stroke="#fff" stroke-width="3"/><path class="tone" d="M26 124L176 100V113L28 138Z"/><path class="paper" d="M27 126L176 102V104L27 129Z"/>
      <path class="pale" d="M30 84L60 79.5V115L30 119.5ZM66 78.5L96 74V109L66 113.5ZM102 73L132 68.5V103.5L102 108ZM138 67L177 61V94.5L138 100.5Z"/>
      <path d="M36 118q0 -15 5 -17a7 7 0 1 1 8 -1q6 2 7 15zM72 112q0 -15 5 -17a7 7 0 1 1 8 -1q6 2 7 15z"/>
      <path class="paper" d="M50 81L58 79.8L45 117.2L36 118.6ZM122 70L130 68.8L116 105.9L107 107.2Z" opacity=".75"/>
      <g class="driver"><path d="M141 100Q142 87 151 86L159 85Q165 87 166 96Z"/><path class="paper" stroke="#0a0608" stroke-width="1.6" d="M149 71.5L161 69.7L163 76L161 83L154 85L149 82Z"/><path d="M147 74L148 66Q154 60 161 64L162.5 68L169 69.5L163 71.5Z"/><circle cx="159.5" cy="75" r="1.4"/><path d="M156 80.5l4.5 -.8" stroke="#0a0608" stroke-width="1.5"/><path d="M158 91L170 87.5" stroke="#0a0608" stroke-width="4.5" stroke-linecap="round"/><path d="M168 95.5L173.5 81" stroke="#0a0608" stroke-width="3" stroke-linecap="round"/><path class="tone" d="M148.3 68.5L162 66.2L162.5 68L148 70.3Z"/></g>
      <path class="paper" d="M34 70L98 61V71L34 80Z"/><path d="M42 74.5l12 -2M60 72l20 -3M86 68l6 -1" stroke="#0a0608" stroke-width="4"/>
      <path class="paper" d="M170 118l8 -1v10l-8 1z"/><path d="M178 122L200 112V140Z" fill="#fff" opacity=".45"/></g>
      <g class="wheel"><circle cx="62" cy="163" r="15" stroke="#fff" stroke-width="3"/><circle class="tone" cx="62" cy="163" r="6"/><path d="M62 152v4M62 170v4M51 163h4M69 163h4" stroke="#fff" stroke-width="2.5"/></g><g class="wheel front"><circle cx="146" cy="149" r="15" stroke="#fff" stroke-width="3"/><circle class="tone" cx="146" cy="149" r="6"/><path d="M146 138v4M146 156v4M135 149h4M153 149h4" stroke="#fff" stroke-width="2.5"/></g>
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
              <li>Set up new computers across several teams, so new hires could start on time</li>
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
              <li>Led a device data migration for more than 50 people, with a new secure cloud transfer that cut each one from about 20 minutes to 5</li>
              <li>Wrote C# scripts and SQL queries for quarterly compliance audits, in line with NIST protocols</li>
              <li>Resolved 40 to 80 tickets a day, most severe first, and met response targets</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn here">
          <p class="year big">2025</p>
          <div class="slab">
            <h3 class="big">Esports Center</h3>
            <p class="when">Support Staff at UMass Lowell, September 2025 to now</p>
            <ul>
              <li>Keep the gaming PCs running and fix hardware and network problems for students</li>
              <li>Log the gear students check out and return</li>
              <li>Host weekly events and support tournaments and team practices</li>
            </ul>
          </div>
        </li>
        <li class="stop-row in-turn ahead">
          <p class="year big">2027</p>
          <div class="slab">
            <h3 class="big">Internship, then graduation</h3>
            <p>I'm looking for an internship in 2027, before I graduate in December.</p>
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
    id: 'skills',
    wind: 'Swooosh',
    name: 'Skills',
    part: 'Night',
    minutes: 1270,
    sky: [104, 44, 214],
    art: `
      <path class="deep" d="M0 0H200V276H0Z"/><path class="tone" d="M0 0H200V60L0 120Z"/><path d="M0 120L200 60V130L0 176Z" fill="url(#dots)" opacity=".5"/>
      <g class="lamp"><path class="pale" d="M84 38H116L190 190H10Z" opacity=".55"/><path class="paper" d="M92 38H108L140 190H60Z" opacity=".35"/>
      <path d="M98 0H102V20H98ZM76 40L90 18H110L124 40Z"/><path d="M88 40H112Q110 50 100 50T88 40Z" fill="#ffe27a"/></g>
      <g stroke="#0a0608" stroke-width="4" stroke-linejoin="round">
        <path class="deep" d="M30 92L170 84L166 140H34Z"/>
        <path class="paper tool" style="--i: 0" d="M53 142L45 90Q34 86 33 74L36 63L45 74L54 72L57 59Q66 65 64 77Q63 84 57 88L65 140Z"/>
        <g class="tool" style="--i: 1"><path class="tone" d="M70 74L112 69L116 116L74 120Z"/><path transform="translate(93 95) rotate(-5.8)" d="M-5 -14q-6 0 -6 6v3q0 5 -5 5q5 0 5 5v3q0 6 6 6M5 -14q6 0 6 6v3q0 5 5 5q-5 0 -5 5v3q0 6 -6 6" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g class="tool" style="--i: 2"><path class="paper" d="M121 82Q121 74 136 74T151 82V122Q151 130 136 130T121 122Z"/><path d="M121 83Q122 91 136 91T151 83M121 97Q122 105 136 105T151 97M121 111Q122 119 136 119T151 111" fill="none"/></g>
        <g class="tool" style="--i: 3"><path class="pale" d="M158 68L170 66L173 92L161 94Z"/><path class="paper" d="M165 93L170 92L172 142H166Z"/></g>
      </g>
      <path d="M0 182L200 172V276H0Z"/><path d="M0 182L200 172" stroke="#fff" stroke-width="3"/>
      <path d="M26 128H174L168 192H32Z" stroke="#fff" stroke-width="3.5"/><path class="tone" d="M32 134H168L166.5 150H33.5Z"/><path d="M32 134H168L166.5 150H33.5Z" fill="url(#dots)" opacity=".45"/>
      <path class="paper" d="M52 144H68V162H52ZM132 144H148V162H132Z"/><path d="M56 152H64M136 152H144" stroke="#0a0608" stroke-width="3"/>
      <path class="paper badge" d="M100 146L105 157L117 158L108 166L111 178L100 171L89 178L92 166L83 158L95 157Z"/>
      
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
      <path class="paper star" style="--i: 0" d="M30 26l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3z"/><path class="paper star" style="--i: 1" d="M98 14l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z"/><path class="paper star" style="--i: 2" d="M182 104l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z"/><path class="paper star" style="--i: 3" d="M20 92l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z"/>
      <path d="M0 276V184H22V172H44V190H66V276ZM134 276V176H152V160H176V182H200V276Z"/><path d="M8 194h7v9h-7zM22 194h7v9h-7zM36 194h7v9h-7zM144 188h7v9h-7zM158 188h7v9h-7zM172 188h7v9h-7z" fill="#ffe27a"/>
      <g class="phone"><path class="pale" d="M42 210L58 34L152 42L142 214Z" opacity=".35"/>
      <path d="M62 38L146 45L134 206L50 196Z" stroke="#fff" stroke-width="3"/><path class="tone" d="M70 54L138 59L128 186L60 178Z"/><path class="pale" d="M70 54L104 56.5L62 158Z" opacity=".6"/><path d="M92 47l20 2" stroke="#fff" stroke-width="3"/>
      <g class="message" style="--i: 0"><path class="paper" stroke="#0a0608" stroke-width="3" d="M78 68L126 72L124 96L100 94L88 106L90 93L76 92Z"/><path d="M84 77l34 3M84 85l22 2" stroke="#0a0608" stroke-width="4"/></g>
      <g class="message" style="--i: 1"><path class="paper" stroke="#0a0608" stroke-width="3" d="M74 116L112 119L110 136L72 133Z"/><path d="M80 124l24 2" stroke="#0a0608" stroke-width="4"/></g>
      <g class="message" style="--i: 2"><path d="M92 146L126 149L124 166L118 166L120 176L108 165L90 163Z"/><path d="M98 155l20 2" stroke="#fff" stroke-width="4"/></g></g>
      <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path class="ring" d="M158 84q10 12 4 28M36 88q-10 10 -8 26"/><path class="ring outer" d="M170 74q16 20 7 46M24 76q-16 18 -12 44"/></g>
    `,
    body: `
      <div class="profile">
        <div class="portrait in-turn"><!-- The Contact card's drawing goes here --></div>
        <div class="chat">
          <p class="bubble in-turn">Hey Geovanni, are you looking for work?</p>
          <p class="bubble mine in-turn">Yes! I'm looking for software and data internships in 2027, and new grad roles starting in 2028.</p>
          <p class="bubble in-turn">Where can I reach you?</p>
          <a class="bubble mine link in-turn" href="mailto:ariasg1214@gmail.com"><b class="big">Email</b>ariasg1214@gmail.com</a>
          <a class="bubble mine link in-turn" href="https://www.linkedin.com/in/geoa"><b class="big">LinkedIn</b>linkedin.com/in/geoa</a>
          <a class="bubble mine link in-turn" href="https://github.com/geowasd"><b class="big">GitHub</b>github.com/geowasd</a>
          <p class="bubble in-turn">Can you send me your résumé?</p>
          <a class="bubble mine link in-turn" href="resume/Geovanni-Arias-Resume.pdf" target="_blank"><b class="big">Résumé</b>Open the PDF</a>
        </div>
      </div>
    `
  },
];
