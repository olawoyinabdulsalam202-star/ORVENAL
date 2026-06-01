/* ============================================
   ORVENAL — Main JavaScript
   Handles: Nav, Scroll animations, GitHub team,
            Blog system, Newsletter, Contact, FAQ
   ============================================ */

// ─────────────────────────────────────────────
// CONFIGURATION — Edit these to customise the site
// ─────────────────────────────────────────────

// Set your GitHub organisation name here
// e.g. "orvenal" or "your-org-username"
const GITHUB_ORG = "";

// Blog posts — add new posts here.
// When the backend is ready, replace this array
// with a fetch() call to your API.
const BLOG_POSTS = [
  {
    id: 1,
    title: "Why most digital transformation projects fail before they start",
    date: "2025-05-20",
    tag: "strategy",
    author: "Orvenal Team",
    excerpt: "The word 'transformation' is thrown around in boardrooms like confetti. Here's what we've learned about why the planning phase is usually where it all breaks down.",
    content: `
      <p>Walk into any large organisation in 2025 and someone is probably working on a "digital transformation strategy." Slide decks have been made. Consultants have been paid. A roadmap exists somewhere in a shared drive that hasn't been opened in four months.</p>

      <p>This is not a cynical observation — it's a pattern we've seen enough times to take seriously. And understanding why it happens is the first step toward actually doing something different.</p>

      <h3>The planning-execution gap</h3>
      <p>Most transformation efforts fail not because the idea is bad but because the organisation isn't set up to act on it. The people responsible for the strategy are rarely the people who will live with the consequences of the technology decisions.</p>

      <p>This creates a fundamental misalignment. Strategy teams optimise for what looks good on paper. Engineering teams optimise for what's buildable. The customer ends up somewhere between the two — usually frustrated.</p>

      <h3>What actually works</h3>
      <p>The organisations we've seen do this well share one thing in common: they start smaller than feels right. Not because they lack ambition, but because they understand that a working prototype with real users is worth more than a perfect plan with none.</p>

      <p>Start with one problem. Solve it properly. Learn from that. Then expand. It's slower to say and faster to do.</p>
    `
  },
  {
    id: 2,
    title: "We're hiring: Backend Engineer (Node.js / Python)",
    date: "2025-05-28",
    tag: "recruitment",
    author: "Orvenal Team",
    excerpt: "We're looking for a backend engineer who cares about clean systems and clear communication. Remote-first. Here's what the role looks like.",
    content: `
      <p>We're growing and we need someone who can own the backend of projects end-to-end. Not just write code — but think carefully about architecture, ask the right questions before building, and communicate clearly with the rest of the team.</p>

      <h3>What you'll work on</h3>
      <p>You'll be embedded on client projects, building APIs, designing data models, setting up infrastructure, and making sure things actually work when they go live. Some projects will be greenfield, some will involve inheriting existing codebases and improving them.</p>

      <h3>What we're looking for</h3>
      <p>Strong fundamentals in Node.js or Python (or both). You understand databases — SQL and NoSQL — and can make sensible decisions about which to use when. You've built and consumed REST APIs. You know what makes a system easy to maintain and you care about it.</p>

      <p>Beyond the technical: you communicate well in writing, you take ownership of your work, and you're comfortable saying "I don't know, but I'll find out."</p>

      <h3>How to apply</h3>
      <p>Send an email to <strong>hello@orvenal.com</strong> with the subject line "Backend Engineer — [your name]". Tell us a bit about what you've built, why this role interests you, and link to any work you're proud of. No template CV required.</p>
    `
  },
  {
    id: 3,
    title: "The case for boring technology in startup infrastructure",
    date: "2025-05-15",
    tag: "engineering",
    author: "Orvenal Team",
    excerpt: "New frameworks are exciting. Postgres and a good deployment pipeline are not. Here's why we keep recommending the latter.",
    content: `
      <p>Every six months there's a new way to build the backend. A new ORM, a new framework, a new paradigm that promises to solve every problem you've ever had. The engineering community gets excited. Blog posts are written. Twitter explodes.</p>

      <p>We've learned — slowly, through experience — to be less excited about new things and more interested in what's proven.</p>

      <h3>Why boring tech wins</h3>
      <p>Postgres has been around since 1996. It handles more use cases than most engineers will ever need. There are decades of documentation, Stack Overflow answers, and people who know how to fix it when something goes wrong. That's not a limitation — it's an asset.</p>

      <p>When you're building for a startup, your constraints are time and reliability. You need to ship fast and you need things not to break at 2am. A boring, well-understood stack gives you both. A new, exciting stack gives you neither until you've spent six months learning it.</p>

      <h3>When to break the rule</h3>
      <p>We're not saying never use new things. Sometimes the problem genuinely requires it. But that decision should be made deliberately, with full awareness of the tradeoffs — not because something looked interesting on Hacker News last week.</p>
    `
  },
  {
    id: 4,
    title: "What good product design actually looks like from the inside",
    date: "2025-04-30",
    tag: "design",
    author: "Orvenal Team",
    excerpt: "Design isn't about how things look. It's about the decisions that don't show up in the final product — the ones that made it work.",
    content: `
      <p>Most discussions about design focus on the output — the screens, the colours, the typography. This is understandable but slightly backwards. The output is the least interesting part of the process.</p>

      <p>What actually determines whether a product feels well designed is the quality of the decisions made before any pixels were placed. The questions that were asked. The assumptions that were challenged. The things that were removed.</p>

      <h3>The real work of design</h3>
      <p>Good design is mostly about reduction. Every feature you don't build is one fewer thing that can go wrong and one fewer thing the user has to understand. The best designers we've worked with are almost obsessive about this — they treat simplicity as a constraint, not an aesthetic preference.</p>

      <p>This applies to visual design too. The spaces that feel generous and intentional are usually the result of removing things, not adding them. White space isn't emptiness — it's breathing room.</p>

      <h3>How we approach it</h3>
      <p>We start every design engagement with questions about the person using the product, not the product itself. What are they actually trying to do? What do they already know? Where are they when they're using this? The answers to those questions shape everything that follows.</p>
    `
  },
  {
    id: 5,
    title: "Building culture deliberately in a remote-first team",
    date: "2025-04-12",
    tag: "culture",
    author: "Orvenal Team",
    excerpt: "Culture doesn't happen by accident in a distributed team. Here's what we've tried, what worked, and what we're still figuring out.",
    content: `
      <p>Remote work has been normalised but remote culture is still something a lot of teams are figuring out. The default — don't think about it and see what happens — tends to produce a team that communicates efficiently but doesn't really know each other.</p>

      <p>We don't have all the answers on this. But we've learned a few things worth sharing.</p>

      <h3>Intentional communication</h3>
      <p>The biggest shift in a remote team is that communication becomes a first-class concern. You can't rely on hallway conversations, chance encounters, or the ambient information that comes from sharing a physical space. Everything has to be deliberate.</p>

      <p>This means writing things down, sharing context people didn't ask for but probably need, and over-communicating on things that would be obvious in person. It feels strange at first. After a while it becomes second nature.</p>

      <h3>Making space for the non-work parts</h3>
      <p>The strongest remote teams we've seen carve out space for conversations that have nothing to do with work. Not as a forced team-building exercise — just as a natural part of how people relate to each other. A dedicated channel for whatever people are interested in. An optional end-of-week call where work isn't the main topic. Small things that build up over time.</p>
    `
  }
];


// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────

(function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  if (!nav) return;

  // Scroll state
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile toggle
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });

    // Close on link click
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
      });
    });
  }
})();


// ─────────────────────────────────────────────
// SCROLL REVEAL
// ─────────────────────────────────────────────

(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback for old browsers
    els.forEach(function (el) { el.classList.add('visible'); });
  }
})();


// ─────────────────────────────────────────────
// COUNTER ANIMATION
// ─────────────────────────────────────────────

(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }
})();


// ─────────────────────────────────────────────
// NEWSLETTER FORM
// ─────────────────────────────────────────────

function handleNewsletter(event) {
  event.preventDefault();
  var form    = event.target;
  var success = form.querySelector('.form-success');
  var btn     = form.querySelector('button[type="submit"]');

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Subscribing...';
  }

  // Simulate async — replace with real fetch() when backend is ready
  setTimeout(function () {
    form.querySelector('.form-row').style.display = 'none';
    form.querySelector('.form-note').style.display = 'none';
    if (success) success.style.display = 'flex';
  }, 900);
}


// ─────────────────────────────────────────────
// CONTACT FORM
// ─────────────────────────────────────────────

function handleContact(event) {
  event.preventDefault();
  var form    = event.target;
  var success = document.getElementById('contactSuccess');
  var btn     = form.querySelector('button[type="submit"]');

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Sending...';
  }

  // Simulate async — replace with real fetch() when backend is ready
  setTimeout(function () {
    form.querySelectorAll('.form-group').forEach(function (g) {
      g.style.display = 'none';
    });
    btn.style.display = 'none';
    if (success) success.style.display = 'flex';
  }, 1000);
}


// ─────────────────────────────────────────────
// FAQ ACCORDION
// ─────────────────────────────────────────────

function toggleFaq(btn) {
  var answer = btn.nextElementSibling;
  var isOpen = btn.classList.contains('open');

  // Close all others in the same container
  var parent = btn.closest('.contact-faq');
  if (parent) {
    parent.querySelectorAll('.faq-q.open').forEach(function (openBtn) {
      openBtn.classList.remove('open');
      openBtn.nextElementSibling.classList.remove('open');
    });
  }

  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}


// ─────────────────────────────────────────────
// GITHUB TEAM
// ─────────────────────────────────────────────

function renderMemberCard(member) {
  return `
    <div class="member-card reveal">
      <img
        class="member-avatar"
        src="${member.avatar_url || ''}"
        alt="${member.login}"
        onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 80 80\\'><rect width=\\'80\\' height=\\'80\\' fill=\\'%23112240\\'/><text x=\\'40\\' y=\\'48\\' text-anchor=\\'middle\\' font-size=\\'28\\' fill=\\'%2360a5fa\\'>${(member.login[0] || '?').toUpperCase()}</text></svg>'"
      />
      <div class="member-name">${member.name || member.login}</div>
      ${member.bio ? `<div class="member-bio">${member.bio}</div>` : ''}
      <div class="member-links">
        <a href="${member.html_url}" target="_blank" rel="noopener" class="member-link" aria-label="GitHub profile">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
        </a>
        ${member.blog ? `
          <a href="${member.blog.startsWith('http') ? member.blog : 'https://' + member.blog}" target="_blank" rel="noopener" class="member-link" aria-label="Personal website">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/>
            </svg>
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

async function loadGithubTeam() {
  var orgInput   = document.getElementById('githubOrgInput');
  var teamGrid   = document.getElementById('teamGrid');
  var teamCount  = document.getElementById('teamCount');
  var teamError  = document.getElementById('teamError');
  var errorMsg   = document.getElementById('teamErrorMsg');

  if (!teamGrid) return;

  var org = (orgInput && orgInput.value.trim()) || GITHUB_ORG;

  if (!org) {
    if (teamError) {
      teamError.style.display = 'block';
      if (errorMsg) errorMsg.textContent = 'Please enter a GitHub organisation name above.';
    }
    if (teamGrid) teamGrid.innerHTML = '';
    if (teamCount) teamCount.textContent = 'No organisation configured yet.';
    return;
  }

  // Show skeletons
  teamGrid.innerHTML = Array(6).fill('<div class="member-skeleton"></div>').join('');
  if (teamError) teamError.style.display = 'none';
  if (teamCount) teamCount.textContent = 'Loading team members...';

  try {
    var response = await fetch('https://api.github.com/orgs/' + encodeURIComponent(org) + '/members?per_page=50', {
      headers: { 'Accept': 'application/vnd.github.v3+json' }
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Organisation "' + org + '" not found on GitHub. Double-check the name.');
      } else if (response.status === 403) {
        throw new Error('GitHub API rate limit reached. Try again in a few minutes, or add a personal access token.');
      } else {
        throw new Error('GitHub API error (' + response.status + '). Please try again.');
      }
    }

    var members = await response.json();

    if (!members.length) {
      teamGrid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1">No public members found in this organisation. Members may have their membership set to private.</p>';
      if (teamCount) teamCount.textContent = '0 public members found';
      return;
    }

    // Fetch detailed profiles for each member (limited to 12 for performance)
    var limited = members.slice(0, 24);

    var profiles = await Promise.all(
      limited.map(function (m) {
        return fetch('https://api.github.com/users/' + encodeURIComponent(m.login))
          .then(function (r) { return r.json(); })
          .catch(function () { return m; });
      })
    );

    teamGrid.innerHTML = profiles.map(renderMemberCard).join('');
    if (teamCount) teamCount.textContent = profiles.length + ' team member' + (profiles.length !== 1 ? 's' : '') + ' from @' + org;

    // Re-run reveal for new cards
    setTimeout(function () {
      document.querySelectorAll('.member-card.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
    }, 100);

  } catch (err) {
    teamGrid.innerHTML = '';
    if (teamError) {
      teamError.style.display = 'block';
      if (errorMsg) errorMsg.textContent = err.message || 'Could not load team. Please check the organisation name and try again.';
    }
    if (teamCount) teamCount.textContent = 'Error loading team.';
  }
}

// Auto-load on team page
if (document.getElementById('teamGrid')) {
  window.addEventListener('DOMContentLoaded', function () {
    // Pre-fill org input if GITHUB_ORG is configured
    var orgInput = document.getElementById('githubOrgInput');
    if (orgInput && GITHUB_ORG) {
      orgInput.value = GITHUB_ORG;
      loadGithubTeam();
    }
  });
}


// ─────────────────────────────────────────────
// BLOG SYSTEM
// ─────────────────────────────────────────────

function formatDate(dateStr) {
  var date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function renderBlogCard(post, clickable) {
  var tagClass = post.tag ? post.tag.toLowerCase() : '';
  return `
    <div class="blog-card reveal" ${clickable !== false ? 'onclick="openPost(' + post.id + ')"' : ''}>
      <span class="blog-card-tag ${tagClass}">${post.tag || 'article'}</span>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <div class="blog-card-meta">
        <span>${post.author}</span>
        <span class="sep">·</span>
        <span>${formatDate(post.date)}</span>
      </div>
    </div>
  `;
}

function openPost(id) {
  var post = BLOG_POSTS.find(function (p) { return p.id === id; });
  if (!post) return;

  var modal   = document.getElementById('postModal');
  var content = document.getElementById('postModalContent');

  if (!modal || !content) return;

  var tagClass = post.tag ? post.tag.toLowerCase() : '';
  content.innerHTML = `
    <span class="post-tag ${tagClass}">${post.tag || 'article'}</span>
    <h2>${post.title}</h2>
    <div class="post-meta">
      <span>${post.author}</span>
      <span>·</span>
      <span>${formatDate(post.date)}</span>
    </div>
    <div class="post-body">${post.content}</div>
  `;

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closePost() {
  var modal = document.getElementById('postModal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closePost();
});

// Render full blog grid
function renderBlogGrid(tag) {
  var grid  = document.getElementById('blogGrid');
  var empty = document.getElementById('blogEmpty');
  if (!grid) return;

  var filtered = tag === 'all' || !tag
    ? BLOG_POSTS
    : BLOG_POSTS.filter(function (p) { return p.tag === tag; });

  // Sort newest first
  filtered = filtered.slice().sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });

  if (!filtered.length) {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (empty) empty.style.display = 'none';
  grid.innerHTML = filtered.map(function (p) { return renderBlogCard(p); }).join('');

  // Trigger reveals
  setTimeout(function () {
    grid.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }, 80);
}

// Render home blog preview (3 latest)
function renderHomeBlogGrid() {
  var grid = document.getElementById('homeBlogGrid');
  if (!grid) return;

  var latest = BLOG_POSTS.slice().sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  }).slice(0, 3);

  grid.innerHTML = latest.map(function (p) { return renderBlogCard(p); }).join('');

  setTimeout(function () {
    grid.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }, 80);
}

// Blog filter buttons
(function initBlogFilters() {
  var filters = document.getElementById('blogFilters');
  if (!filters) return;

  renderBlogGrid('all');

  filters.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filters.querySelectorAll('.filter-btn').forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    renderBlogGrid(btn.getAttribute('data-tag'));
  });

  // Check URL for tag filter (e.g. blog.html?tag=recruitment)
  var params = new URLSearchParams(window.location.search);
  var tagParam = params.get('tag');
  if (tagParam) {
    var targetBtn = filters.querySelector('[data-tag="' + tagParam + '"]');
    if (targetBtn) {
      targetBtn.click();
    }
  }
})();

// Home page blog grid
if (document.getElementById('homeBlogGrid')) {
  window.addEventListener('DOMContentLoaded', renderHomeBlogGrid);
}