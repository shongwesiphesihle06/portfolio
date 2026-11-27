/* Single source of truth for both portfolios. Edit text here and both sites update. */
window.D = {
  name: 'Siphesihle Shongwe', first: 'Siphesihle',
  role: 'Business Information Technology Student',
  tag: 'I build practical systems, lead technical teams and turn ideas into working software.',
  avail: 'Open to internship · 1 Feb – 30 Apr 2027',
  email: 'shongwesiphesihle63@gmail.com',
  phones: [['+268 7835 3594', '+26878353594'], ['+268 7929 9667', '+26879299667']],
  wa: 'https://wa.me/26878353594',
  loc: 'Dark City, Sidvwashini North, MR3 Highway Road, Mbabane, Eswatini',
  cv: 'cv/Siphesihle_Shongwe_CV.pdf', letter: 'cv/Internship_Request_Letter.pdf',
  uni: 'Limkokwing University of Creative Technology Eswatini',
  about: [
    'I’m a final-year Business Information Technology student at Limkokwing University of Creative Technology Eswatini. I like technology that solves real problems: stock that never runs out unnoticed, stores that actually sell, websites that feel good to use.',
    'Between lectures I lead teams, research with Enactus and build projects end to end, from the database to the screen. I’m looking for an internship where I can contribute from day one, learn fast and grow into a dependable IT professional.'
  ],
  fun: 'Beyond tech: she took part in World Gold Cultures in Mozambique (2024), which sharpened her stage presence and confidence with people.',
  why: [
    ['🏅', 'Proven leader', 'Stepped up as Technical Lead of TechFix and ran live tech help desks.'],
    ['🛠️', 'Builds, not just studies', 'Four working projects across web, databases, e-commerce and mobile.'],
    ['🔎', 'Research-minded team player', '20+ months in Enactus Limkokwing’s IT Department.'],
    ['📅', 'Ready from February', 'Final-year, university-insured, available 1 Feb – 30 Apr 2027, longer if possible.']
  ],
  stats: [[4, '', 'Projects built'], [20, '+', 'Months with Enactus'], [2, '', 'Roles held'], [2, '+', 'Months as Tech Lead']],
  edu: {
    title: 'Associate Degree in Business Information Technology', org: 'Limkokwing University of Creative Technology Eswatini', when: 'Final year · 2026/27',
    areas: ['Programming fundamentals', 'Web design & development', 'Database management', 'Systems analysis & design', 'Computer networking', 'Hardware & maintenance', 'IT project management', 'E-commerce', 'Information security', 'Business analysis', 'Multimedia & creative technology', 'Entrepreneurship', 'Professional communication']
  },
  exp: [
    { org: 'TechFix', role: 'Technical Lead', when: 'Sep 2026 – 17 Nov 2026', ref: 'Reference: Temacusi Shongwe, Chairperson',
      pts: ['Led the technical team and coordinated tasks and members.', 'Set up and ran tech help desks at campus events, supporting students with their devices and questions.', 'Solved problems live, in front of people, under time pressure.'],
      imgs: ['techfix-team', 'techfix-desk', 'techfix-help', 'techfix-laptops'] },
    { org: 'Enactus Limkokwing', role: 'IT Department · Researcher', when: 'Mar 2024 – Nov 2025', ref: 'Reference: Tengetile Dlakubi, Communications Manager',
      pts: ['Researched technology and community needs for the IT Department.', 'Joined community clean-ups, student recruitment drives and innovation showcases.', 'Worked in a team whose Re-Tile project was featured in the Eswatini Observer.'],
      imgs: ['enactus-press', 'enactus-cleanup', 'enactus-booth', 'enactus-outreach', 'enactus-workshop', 'enactus-campus'] }
  ],
  projects: [
    { id: 'pharm', t: 'Olives Pharmacy', k: 'Inventory Control System', s: ['PHP', 'MySQL', 'JavaScript', 'phpMyAdmin'], c: ['#2f8f64', '#0c2a1d'], e: '💊',
      b: 'A stock-and-sales system for a pharmacy. Staff sign in, see live stock value and sales, and get warned before medicines run out or expire.',
      f: ['Secure staff sign-in', 'Dashboard: units in stock, stock value, today’s sales', 'Reorder alerts for low and out-of-stock medicines', 'Batch tracking with expiry warnings', 'New-sale screen, receipts and sales history', 'Suppliers, categories and CSV stock export'],
      i: ['inv-dash', 'inv-sale', 'inv-meds', 'inv-batches', 'inv-suppliers', 'inv-login'] },
    { id: 'prime', t: 'Prime Digital', k: 'Business IT Website', s: ['WordPress', 'PHP', 'MySQL', 'CSS'], c: ['#19d3a5', '#0a1530'], e: '🌐',
      b: 'A modern website for an IT services company in Eswatini: bold dark design, clear services, a filterable work section and a contact page with a WhatsApp shortcut.',
      f: ['Custom dark theme with animated network hero', 'Services: websites, IT support, workflow, cloud', 'Filterable “Our work” case studies', '“What do you need?” starting points', 'Floating WhatsApp button for instant enquiries'],
      i: ['wp-home', 'wp-needs', 'wp-work', 'wp-services', 'wp-contact'] },
    { id: 'shop', t: 'iMbali Art Gallery', k: 'Online Store', s: ['OpenCart', 'PHP', 'MySQL', 'Twig & CSS'], c: ['#e0529f', '#3a0d33'], e: '🎨',
      b: 'An e-commerce store for handmade African art, fashion and crafts, with a custom-styled storefront and a managed product catalogue.',
      f: ['Clay Art, Clothing, Painting Art, Photography, Wood Art', 'Custom storefront theme in the theme editor', 'Product catalogue with prices and stock', 'Cart, checkout and customer accounts', 'Database managed in phpMyAdmin'],
      i: ['shop-store', 'shop-category', 'shop-admin', 'shop-theme'] },
    { id: 'app', t: 'iMbali Art Gallery', k: 'Android Shopping App', s: ['Android', 'Mobile UI'], c: ['#9b2a74', '#220a20'], e: '📱', phone: 1,
      b: 'The mobile companion to the store: browse, save favourites and order handmade art and fashion straight from a phone.',
      f: ['Splash and home with featured artwork', 'Category shortcuts and shop filters', 'Wishlist with add-to-cart', 'Cart with subtotal, shipping and total', 'Account sign-in and quick links'],
      i: ['app-splash', 'app-home', 'app-shop', 'app-wishlist', 'app-cart', 'app-account'] }
  ],
  skills: [
    ['Web & software', '💻', ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'OpenCart', 'Android apps', 'UI design basics']],
    ['Data & systems', '🗄️', ['MySQL', 'phpMyAdmin', 'Database design', 'Systems analysis', 'Inventory systems', 'E-commerce']],
    ['Infrastructure & support', '🧰', ['Networking basics', 'Troubleshooting', 'Windows', 'Help desk', 'Cybersecurity awareness', 'Cloud basics']],
    ['Business & people', '🤝', ['IT project management', 'Business analysis', 'Research', 'Presentation', 'Leadership', 'Teamwork', 'Entrepreneurship']]
  ],
  refs: [['Tengetile Dlakubi', 'Communications Manager, Enactus Limkokwing'], ['Temacusi Shongwe', 'Chairperson, TechFix']]
};
D.a = f => '../assets/' + f + '.webp';
D.cap = {'techfix-team':'The TechFix team','techfix-desk':'TechFix help desk','techfix-help':'Helping students on the spot','techfix-laptops':'Hands-on support','enactus-press':'Re-Tile project in the Eswatini Observer, Innovators Corner','enactus-cleanup':'Community clean-up','enactus-booth':'Student recruitment booth','enactus-outreach':'Team outreach','enactus-workshop':'Workshop session','enactus-campus':'Campus activity'};
D.gal = ['techfix-team','enactus-press','enactus-cleanup','techfix-desk','enactus-booth','enactus-outreach','techfix-help','enactus-workshop','enactus-campus','techfix-laptops'];
