import './style.css'

// --- MOCK DATA ---
const JOBS = [
  { id: 1, title: 'Software Engineer', company: 'Google', location: 'Mountain View, CA', type: 'Full-time', salary: '$150k - $200k' },
  { id: 2, title: 'Frontend Developer', company: 'Meta', location: 'Remote', type: 'Full-time', salary: '$130k - $180k' },
  { id: 3, title: 'Backend Developer', company: 'Amazon', location: 'Seattle, WA', type: 'Full-time', salary: '$140k - $190k' },
  { id: 4, title: 'Data Scientist', company: 'Netflix', location: 'Los Gatos, CA', type: 'Full-time', salary: '$160k - $220k' },
  { id: 5, title: 'UX Designer', company: 'Apple', location: 'Cupertino, CA', type: 'Full-time', salary: '$120k - $170k' },
  { id: 6, title: 'DevOps Engineer', company: 'Microsoft', location: 'Redmond, WA', type: 'Full-time', salary: '$145k - $195k' },
];

const PREP_CONTENT = {
  aptitude: [
    { title: 'Quantitative Aptitude', desc: 'Number systems, Algebra, Geometry, and more.' },
    { title: 'Logical Reasoning', desc: 'Puzzles, Syllogisms, and Critical Thinking.' },
    { title: 'Verbal Ability', desc: 'Grammar, Vocabulary, and Comprehension.' }
  ],
  dsa: [
    { title: 'Data Structures', desc: 'Arrays, Linked Lists, Trees, Graphs, and Heaps.' },
    { title: 'Algorithms', desc: 'Sorting, Searching, Dynamic Programming, and Greedy Algorithms.' },
    { title: 'Problem Solving', desc: 'Leetcoding patterns and optimization techniques.' }
  ],
  c: [
    { title: 'Basics of C', desc: 'Data types, Loops, and Control structures.' },
    { title: 'Pointers & Memory', desc: 'Dynamic memory allocation and Pointer arithmetic.' },
    { title: 'File Handling', desc: 'Reading and writing files in C.' }
  ],
  java: [
    { title: 'OOP Principles', desc: 'Inheritance, Polymorphism, Abstraction, and Encapsulation.' },
    { title: 'Java Collections', desc: 'List, Set, Map, and Queue frameworks.' },
    { title: 'Multithreading', desc: 'Concurrency and synchronization in Java.' }
  ]
};

const COMPANIES = [
  {
    name: 'Google',
    ceo: 'Sundar Pichai',
    photo: 'https://m.media-amazon.com/images/M/MV5BMjI0NmU2NjYtN2VlYS00ZmE5LTg2OTQtYzE1MTI4Y2Y0NThkXkEyXkFqcGc@._V1_QL75_UX280_CR0,31,280,280_.jpg',
    pattern: '5-6 Technical Rounds + Googleyness',
    syllabus: 'DSA (Highly focused), System Design, Googlyness',
    eligibility: '7.5+ CGPA, No active backlogs'
  },
  {
    name: 'Amazon',
    ceo: 'Andy Jassy',
    photo: 'https://m.media-amazon.com/images/S/amzn-author-media-prod/itk7l1qg48qov7n323it3v6b4c._SY600_.jpg',
    pattern: 'Online Assessment + 3-4 Rounds',
    syllabus: 'DSA, Leadership Principles, System Design',
    eligibility: '6.5+ CGPA, B.Tech/M.Tech/MCA'
  },
  {
    name: 'Microsoft',
    ceo: 'Satya Nadella',
    photo: 'https://m.media-amazon.com/images/M/MV5BMzdmMTI1NDItMDU3Zi00YmU4LWIwNjItZWE0OTljNmQxNmM5XkEyXkFqcGc@._V1_QL75_UX280_CR0,32,280,280_.jpg',
    pattern: '4-5 Rounds (DSA + System Design)',
    syllabus: 'Problem Solving, DS Fundamentals, Culture Fit',
    eligibility: '7.0+ CGPA, Excellent Coding Skills'
  },
  {
    name: 'TCS',
    ceo: 'K. Krithivasan',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/TCS_Logo.svg',
    pattern: 'NQT (Aptitude + Coding) + Interview',
    syllabus: 'Aptitude, Verbal, Programming Logic, Coding',
    eligibility: '60% throughout in 10th, 12th, and Degree'
  }
];

// --- UTILITIES ---
function render(content) {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <nav class="navbar">
      <div class="container nav-content">
        <div class="logo-text">CareerPulse</div>
        <div class="nav-links">
          <a class="nav-link" data-link="home">Home</a>
          <a class="nav-link" data-link="jobs">Jobs</a>
          <a class="nav-link" data-link="prep">Preparation</a>
          <a class="nav-link" data-link="companies">Companies</a>
        </div>
      </div>
    </nav>
    <main class="container">
      ${content}
    </main>
    <footer style="padding: 4rem 0; text-align: center; color: var(--text-muted); border-top: 1px solid var(--glass-border); margin-top: 4rem;">
      <div class="container">
        <p>&copy; 2026 CareerPulse. All-in-one platform for your success.</p>
        <div style="margin-top: 1rem; display: flex; justify-content: center; gap: 2rem; font-size: 0.8rem;">
          <a>Privacy Policy</a>
          <a>Terms of Service</a>
          <a>Contact Us</a>
        </div>
      </div>
    </footer>
  `;

  // Re-attach event listeners for navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const route = e.target.getAttribute('data-link');
      navigateTo(route);
    });
  });

  // Re-attach specific sub-event listeners if needed
  attachPageListeners();
}

function navigateTo(route) {
  window.location.hash = route;
  const content = routes[route] ? routes[route]() : routes['home']();
  render(content);

  // Update active link
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-link') === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top
  window.scrollTo(0, 0);
}

// --- PAGE GENERATORS ---
const routes = {
  home: () => `
    <section class="hero animate-in">
      <h1>Elevate Your Career <br><span style="color: var(--secondary)">Prepare. Apply. Succeed.</span></h1>
      <p>The comprehensive platform for tech enthusiasts to master skills and land their dream jobs at top companies.</p>
      <div style="display: flex; gap: 1rem; justify-content: center;">
        <button class="btn btn-primary" onclick="window.location.hash='jobs'">Explore Jobs</button>
        <button class="btn" style="border: 1px solid var(--primary); color: var(--primary);" onclick="window.location.hash='prep'">Start Prep</button>
      </div>
    </section>

    <section class="section animate-in" style="animation-delay: 0.1s">
      <h2 class="section-title">Why CareerPulse?</h2>
      <div class="grid">
        <div class="card">
          <div style="font-size: 2rem; margin-bottom: 1rem;">💼</div>
          <h3>Curated Jobs</h3>
          <p style="color: var(--text-muted); margin-top: 1rem;">Hand-picked opportunities from tech giants and innovative startups, updated daily.</p>
        </div>
        <div class="card">
          <div style="font-size: 2rem; margin-bottom: 1rem;">🧠</div>
          <h3>Skill Mastery</h3>
          <p style="color: var(--text-muted); margin-top: 1rem;">From core Aptitude to advanced DSA, master the topics that matter most in interviews.</p>
        </div>
        <div class="card">
          <div style="font-size: 2rem; margin-bottom: 1rem;">🏢</div>
          <h3>Company Insights</h3>
          <p style="color: var(--text-muted); margin-top: 1rem;">Demystify the hiring process. Know the rounds, syllabus, and eligibility beforehand.</p>
        </div>
      </div>
    </section>
  `,

  jobs: () => `
    <section class="section animate-in">
      <h1 class="section-title">Latest Job Openings</h1>
      <div class="grid">
        ${JOBS.map(job => `
          <div class="card">
            <span class="job-tag">${job.type}</span>
            <h3>${job.title}</h3>
            <p style="color: var(--secondary); font-weight: 600;">${job.company}</p>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0.5rem 0 1.5rem;">${job.location} • ${job.salary}</p>
            <button class="btn btn-primary" style="width: 100%;">Apply Now</button>
          </div>
        `).join('')}
      </div>
    </section>
  `,

  prep: () => {
    const activeTab = window.currPrepTab || 'aptitude';
    return `
      <section class="section animate-in">
        <h1 class="section-title">Master the Technical Skills</h1>
        <div class="tabs">
          ${['aptitude', 'dsa', 'c', 'java'].map(tab => `
            <button class="tab-btn ${activeTab === tab ? 'active' : ''}" data-tab="${tab}">${tab.toUpperCase()}</button>
          `).join('')}
        </div>
        <div class="grid" id="prep-grid">
          ${PREP_CONTENT[activeTab].map(item => `
            <div class="card">
              <h3>${item.title}</h3>
              <p style="color: var(--text-muted); margin-top: 1rem;">${item.desc}</p>
              <button class="btn" style="margin-top: 1.5rem; background: rgba(255,255,255,0.05); width: 100%;">Browse Topics</button>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  },

  companies: () => `
    <section class="section animate-in">
      <h1 class="section-title">Company Hiring Guides</h1>
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        ${COMPANIES.map(comp => `
          <div class="card" style="text-align: left; border-left: 4px solid var(--primary); display: flex; flex-direction: column; gap: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 2rem;">
              <img src="${comp.photo}" alt="${comp.name}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);">
              <div>
                <h2 style="color: var(--text-main); margin-bottom: 0.25rem;">${comp.name}</h2>
                <p style="color: var(--secondary); font-weight: 500;">CEO: ${comp.ceo}</p>
              </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 0.5rem;">
              <div>
                <h4 style="color: var(--primary); margin-bottom: 0.75rem; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em;">Exam Pattern</h4>
                <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5;">${comp.pattern}</p>
              </div>
              <div>
                <h4 style="color: var(--primary); margin-bottom: 0.75rem; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em;">Syllabus</h4>
                <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5;">${comp.syllabus}</p>
              </div>
              <div>
                <h4 style="color: var(--primary); margin-bottom: 0.75rem; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em;">Eligibility</h4>
                <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5;">${comp.eligibility}</p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `
};

function attachPageListeners() {
  // Prep tab listeners
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      window.currPrepTab = e.target.getAttribute('data-tab');
      navigateTo('prep');
    });
  });
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  const initialRoute = window.location.hash.replace('#', '') || 'home';
  navigateTo(initialRoute);
});

window.addEventListener('hashchange', () => {
  const route = window.location.hash.replace('#', '') || 'home';
  navigateTo(route);
});
