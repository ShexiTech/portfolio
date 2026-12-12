import React from 'react';

const email = 'dev.shahzad.hussain@gmail.com';
const media = name => (process.env.PUBLIC_URL || '') + '/media/' + name + '.webp';
const projects = [
  ['Billionaire Suit','Shopify theme development','I turned a Figma design into a working Shopify storefront using the Dawn theme.','suiting'],
  ['Online Beauty Essentials','Beauty e-commerce','My Shopify work on a beauty storefront, with custom theme development and app integrations.','beauty'],
  ['Aninu','Shopify integrations','I built the store for the client and connected it to external services through APIs.','aninu'],
  ['Testing Color Vision','Web application','I built version two of the colour vision testing website using CodeIgniter and MySQL.','vision'],
  ['Excelsior Cars','Booking application','I built a booking website that uses Google Maps routes and mileage to calculate a fare.','booking']
];
function ProjectList() {
  return <div className="archive">{projects.map(([name,type,description,image]) =>
    <details key={name}><summary><span>{name}</span><small>{type}</small></summary>
      <div className="expanded"><img loading="lazy" src={media(image)} alt={name+' project screenshot'} /><p>{description}</p></div>
    </details>)}</div>;
}
export default function Portfolio(){
  return <><a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap bar"><a className="brand" href="#main">Shahzad Hussain<span>.</span></a>
    <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></div></header>
    <main id="main">
    <section className="wrap hero" aria-labelledby="headline"><div><p className="byline">Shahzad Hussain</p><h1 id="headline">Full Stack Developer<br/><em>&amp; AI Engineer.</em></h1>
    <p className="intro">I build storefronts and software that handle real transactions, from quoting a custom sign to turning a plain-language brief into an invoice.</p>
    <div className="actions"><a className="button" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a className="textlink" href={'mailto:'+email}>Email me ↗</a></div></div>
    <img className="portrait" src={media('portrait')} width="840" height="1050" alt="Portrait of Shahzad Hussain" /></section>
    <section className="work" id="work"><div className="wrap"><h2>Selected work</h2>
    <article className="feature"><div className="shot"><img src={media('oodie')} alt="The Oodie storefront showing its seasonal collection and promotional campaign" loading="lazy"/></div><div className="featuretext"><p className="label">Shopify Plus · Davie Group</p><h3>The Oodie</h3><p>I worked with The Oodie’s internal team on development tasks for its Shopify Plus storefront. The project brought together Liquid, JavaScript, Laravel and API integrations.</p></div></article>
    <div className="pair"><article><p className="label">Custom signage · Website development</p><h3>Signage.com</h3><p>I built the complete website for a custom sign business. Visitors can explore products by sign type or industry, request a quote and access the Sign Studio.</p><a className="textlink" href="https://signage.com/">Visit Signage.com ↗</a></article>
    <article><p className="label">Sign manufacturing · Website development</p><h3>QuickSignage</h3><p>I built the complete website for a sign manufacturer. Its catalogue helps buyers compare storefront, interior and illuminated signs and see how the products are made.</p><a className="textlink" href="https://quicksignage.com/">Visit QuickSignage ↗</a></article></div>
    <h2 className="sub">AI applications</h2>
    <div className="ai"><article><h3>AI Project Manager</h3><p>I built an AI application for project management.</p></article>
    <article><h3>AI-Powered Invoice Generator</h3><p>I built PromptToInvoice to turn a description of completed work into an editable invoice. Users review the customer, rate, tax and payment terms before saving.</p></article>
    <article><h3>AI Call Studio</h3><p>I built an AI application for call workflows.</p></article></div>
    <h2 className="sub">More projects</h2><ProjectList/></div></section>
    <section id="experience" className="wrap history"><div><h2>Experience</h2><p>My background spans backend engineering, e-commerce and full stack delivery.</p></div><div>
    <article><small>Joined August 2019</small><h3>Senior Software Engineer</h3><strong>YooshaySoft Technologies</strong><p>Developed systems with Laravel, CodeIgniter and Shopify, including payment and database integrations.</p></article>
    <article><small>December 2018 – July 2019</small><h3>Web Application Developer</h3><strong>Bluecascade Pvt Ltd</strong><p>Worked with Laravel, PostgreSQL, REST APIs and Chrome extensions.</p></article>
    <article><small>September 2017 – November 2018</small><h3>Junior Backend Developer</h3><strong>Tasveeq IT Solution</strong><p>Built backend functionality for web applications, including Umrahcab.com.</p></article>
    <article><h3>Education</h3><p>Bachelor’s in Information Technology, Bahauddin Zakariya University, Multan · 2017</p><p>Diploma of Associate Engineering in Civil Technology, Multan Polytechnic Institute · 2012</p></article></div></section>
    <section id="contact" className="contact"><div className="wrap"><h2>Have a project in mind?</h2><p>Tell me what you’re building, what you need help with and when you’d like to launch.</p><a className="email" href={'mailto:'+email}>{email} ↗</a><footer><span>Shahzad Hussain</span><div><a href="https://github.com/shexitech">GitHub ↗</a><a href="https://www.linkedin.com/in/shexitech/">LinkedIn ↗</a></div></footer></div></section></main></>;
}
