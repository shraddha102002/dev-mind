require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── In-memory store (replace with DB in production) ──────────────────────────
const waitlist = [];
const contacts = [];

// ─── API: Waitlist signup ──────────────────────────────────────────────────────
app.post('/api/waitlist', (req, res) => {
  const { email, name, role } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  if (waitlist.find(w => w.email === email)) {
    return res.status(409).json({ error: 'Already on waitlist' });
  }
  const entry = { email, name: name || '', role: role || '', joinedAt: new Date().toISOString(), position: waitlist.length + 1 };
  waitlist.push(entry);

  // Persist to file
  fs.writeFileSync(path.join(__dirname, 'data', 'waitlist.json'), JSON.stringify(waitlist, null, 2));

  res.json({ success: true, position: entry.position, message: `You're #${entry.position} on the waitlist!` });
});

// ─── API: Get waitlist count ───────────────────────────────────────────────────
app.get('/api/waitlist/count', (req, res) => {
  res.json({ count: waitlist.length + 2400 }); // base count
});

// ─── API: Contact form ────────────────────────────────────────────────────────
app.post('/api/contact', (req, res) => {
  const { name, email, company, message, plan } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required' });
  }
  const entry = { name, email, company: company || '', message, plan: plan || 'general', submittedAt: new Date().toISOString() };
  contacts.push(entry);
  fs.writeFileSync(path.join(__dirname, 'data', 'contacts.json'), JSON.stringify(contacts, null, 2));
  res.json({ success: true, message: 'Message received. We will reach out within 24 hours.' });
});

// ─── API: Pricing plans ───────────────────────────────────────────────────────
app.get('/api/pricing', (req, res) => {
  res.json([
    {
      id: 'solo', name: 'Solo Dev', price: 499, period: 'month',
      description: 'Perfect for freelancers and individual developers',
      features: ['Unlimited code generation', 'VS Code & JetBrains plugin', 'PR review (10/month)', 'Hindi/English prompts', 'Community support'],
      cta: 'Get Started', highlighted: false
    },
    {
      id: 'startup', name: 'Startup Team', price: 4999, period: 'month',
      description: 'For fast-moving startup engineering teams',
      features: ['Everything in Solo', 'Unlimited PR reviews', 'Codebase indexing & RAG', 'Slack & Jira integrations', 'Priority support', 'Team analytics dashboard'],
      cta: 'Start Free Trial', highlighted: true
    },
    {
      id: 'scale', name: 'Scale', price: 19999, period: 'month',
      description: 'For growing companies with large engineering teams',
      features: ['Everything in Startup', 'Custom model fine-tuning', 'SSO & SAML', 'Advanced security controls', 'Dedicated account manager', 'SLA guarantee'],
      cta: 'Contact Sales', highlighted: false
    },
    {
      id: 'enterprise', name: 'Enterprise', price: null, period: 'custom',
      description: 'For banks, BFSI, and regulated industries',
      features: ['On-premise deployment', 'Air-gapped for BFSI/Govt', 'Private model fine-tuning', 'RBI & SEBI compliance', '24/7 dedicated support', 'Custom integrations'],
      cta: 'Talk to Us', highlighted: false
    }
  ]);
});

// ─── API: Features list ───────────────────────────────────────────────────────
app.get('/api/features', (req, res) => {
  res.json([
    { id: 1, icon: '⚡', tag: 'Core AI', title: 'Code Generation', description: 'Write entire features from plain English or Hinglish prompts. Works with any language or framework.' },
    { id: 2, icon: '🔍', tag: 'Core AI', title: 'PR Review Bot', description: 'Auto-reviews every pull request. Flags bugs, security issues, and style violations before merge.' },
    { id: 3, icon: '📚', tag: 'Core AI', title: 'Codebase Explainer', description: 'Explains any codebase in plain language. New devs ramp up in days, not months.' },
    { id: 4, icon: '🧪', tag: 'Core AI', title: 'Test Generator', description: 'Generates unit tests, integration tests, and edge cases for any function automatically.' },
    { id: 5, icon: '🏛️', tag: 'India-first', title: 'Legacy Migration', description: 'Convert old PHP, Java Spring, and COBOL to modern frameworks. Critical for Indian enterprises.' },
    { id: 6, icon: '🗣️', tag: 'India-first', title: 'Hinglish Support', description: 'Prompt in Hindi, English, or Hinglish. DevMind understands how Indian developers think.' },
    { id: 7, icon: '🔒', tag: 'Enterprise', title: 'On-Premise Deploy', description: 'Full on-premise deployment for banks. Your code never leaves your servers. RBI-compliant.' },
    { id: 8, icon: '🎯', tag: 'Enterprise', title: 'Custom Fine-Tuning', description: 'Train DevMind on your own codebase. Suggestions that feel written by a dev who knows your product.' },
    { id: 9, icon: '🔌', tag: 'Integrations', title: 'Works Everywhere', description: 'VS Code, JetBrains, GitHub, GitLab, Jira, Slack. Zero friction setup in minutes.' }
  ]);
});

// ─── Load existing data ───────────────────────────────────────────────────────
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

['waitlist.json', 'contacts.json'].forEach(f => {
  const fp = path.join(dataDir, f);
  if (!fs.existsSync(fp)) fs.writeFileSync(fp, '[]');
  else {
    try {
      const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
      if (f === 'waitlist.json') waitlist.push(...data);
      if (f === 'contacts.json') contacts.push(...data);
    } catch(e) {}
  }
});

// ─── Serve all HTML pages ─────────────────────────────────────────────────────
['/', '/features', '/pricing', '/docs', '/contact', '/about'].forEach(route => {
  app.get(route, (req, res) => {
    const page = route === '/' ? 'index' : route.slice(1);
    const filePath = path.join(__dirname, 'public', `${page}.html`);
    if (fs.existsSync(filePath)) res.sendFile(filePath);
    else res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
});

app.listen(PORT, () => console.log(`DevMind running on http://localhost:${PORT}`));
