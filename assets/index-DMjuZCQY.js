(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const l=[{number:"01",name:"Blood",detail:"Fresh, dried, arterial and atmospheric blood systems built for camera."},{number:"02",name:"Bones",detail:"Cranial fragments, exposed anatomy and sculpted evidence with physical weight."},{number:"03",name:"Wounds",detail:"Scars, stabs, burns, abrasions and bullet holes with believable skin texture."},{number:"04",name:"Beard making",detail:"Hand-laid facial hair, ageing texture and character-specific grooming details."},{number:"05",name:"Character & mask creation",detail:"Original masks, prosthetic characters and transformations developed from concept to set."},{number:"06",name:"Zombies",detail:"Decay, lesions, pallor, dirt, blood and full undead character design."},{number:"07",name:"Avant-garde",detail:"Editorial makeup, sculptural skin studies and experimental material-led looks."},{number:"08",name:"Medical body pieces",detail:"Body pieces and simulated injuries for medical, educational and narrative productions."},{number:"09",name:"Sugar skull makeup",detail:"Detailed ceremonial-inspired face design with graphic colour and texture."},{number:"10",name:"Full-body character makeup",detail:"Head-to-toe transformations with continuity, texture and camera-ready finish."}],d=[{id:"CC-01",title:"Porcelain wound study",image:"/craniumandclay-pages/assets/cranium-clay-wound-study.png",tag:"prosthetic / skin"},{id:"CC-02",title:"The wrapped form",image:"/craniumandclay-pages/assets/cranium-clay-wrapped-form.png",tag:"bandage / clay"},{id:"CC-03",title:"Material evidence",image:"/craniumandclay-pages/assets/cranium-clay-materials-flatlay.png",tag:"tools / pigment"},{id:"CC-04",title:"Application protocol",image:"/craniumandclay-pages/assets/cranium-clay-bandage-hands.png",tag:"process / set"}],p=[{title:"SOLDIER IN TRANSIT",artist:"Short-form production / practical SFX",role:"DIY blood, self-made scabs, wounds and prosthetic effects created for the shoot."},{title:"MONSTER",artist:"Nasty C · Blackie · KindlyNxsh",role:"DIY blood, cuts, wounds and prosthetic effects created for the music-video production."},{title:"CASE FILE 03",artist:"Approved production slot",role:"Additional approved stills, director credits and production details will be added here."},{title:"CASE FILE 04",artist:"Future collaboration slot",role:"Portfolio details will appear here once the production grants approval."}],u=document.querySelector("#app");u.innerHTML=`
  <div class="site-shell">
    <div class="lab-frame" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <header class="site-header">
      <a class="wordmark" href="#top" aria-label="Cranium and Clay Studios home">
        <span class="seal"><img src="/craniumandclay-pages/assets/cranium-clay-profile-mark.png" alt="" /></span>
        <span><b>CRANIUM</b><i>&</i><b>CLAY</b><small>STUDIOS / JHB</small></span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#studio">The studio</a>
        <a href="#services">Services</a>
        <a href="#work">Selected work</a>
        <a class="nav-cta" href="#contact">Open a case file</a>
      </nav>
      <button class="menu-toggle" aria-label="Open navigation"><span></span><span></span></button>
    </header>

    <main id="top">
      <section class="hero section-pad" aria-labelledby="hero-title">
        <div class="hero-copy reveal">
          <p class="eyebrow"><span class="signal"></span> Practical effects / Johannesburg / SA-011</p>
          <p class="hero-kicker">Welcome to the specimen room</p>
          <h1 id="hero-title">The body<br /><em>is the canvas.</em></h1>
          <p class="hero-intro">Cranium & Clay builds the evidence of another life: wounds with memory, creatures with a pulse, and characters that hold up under a close-up.</p>
          <div class="hero-actions"><a class="button button-dark" href="#work">Enter the archive <span>↘</span></a><a class="text-link" href="#studio">Read the case notes <span>→</span></a></div>
        </div>
        <div class="mask-stage" aria-label="Rotating handmade prosthetic wound specimen" role="img">
          <div class="scan-rings"></div><div class="mask-shadow"></div>
          <div class="mask-3d prosthetic-3d">
            <div class="specimen-tray"><img src="/craniumandclay-pages/assets/hero-prosthetic-wound.webp" alt="Handmade prosthetic wound piece with a clay border, gauze and surgical tool" /><span class="glass-reflection"></span></div>
          </div>
          <span class="callout callout-top">PROSTHETIC / 001</span><span class="callout callout-side">CLAY EDGE / SILICONE SKIN<br />REAL MATERIAL / REAL LIGHT</span><span class="callout callout-bottom">SPECIMEN ROTATION <i></i></span>
        </div>
        <div class="hero-foot"><span>01 — Entrance</span><span>Scroll to inspect ↓</span><span>24° 11' S / 28° 02' E</span></div>
      </section>

      <section id="studio" class="studio section-pad">
        <div class="section-tag"><span>02</span><span>Studio notes</span></div>
        <div class="studio-grid">
          <div class="studio-title reveal"><p class="eyebrow">The founder / the hand behind the evidence</p><h2>Skin deep.<br /><em>Story true.</em></h2></div>
          <div class="studio-copy reveal"><p class="lead">Cranium & Clay Studios was founded by <strong>Linah Marakalala</strong>, a practical SFX makeup and prosthetics artist based in Johannesburg.</p><p>Trained through Camelot International and Face 2 Face Makeup and Prosthetics, Linah fell in love with the quiet science of skin: its pores, pressure points, bruises and imperfections.</p><p>Inspired by the practical worlds of <em>American Horror Story</em>, <em>The Hills Have Eyes</em> and <em>The Texas Chainsaw Massacre</em>, the studio makes horror physical. Every bullet hole, scar, stab and creature detail is sculpted, painted and built to bring a character to life.</p><a class="text-link" href="#contact">Request a collaboration dossier <span>→</span></a></div>
        </div>
        <div class="quote-line"><span>CASE NOTE / 001</span><blockquote>“If the camera can see it, the skin should remember it.”</blockquote><span>— L.M.</span></div>
      </section>

      <section id="services" class="services section-pad">
        <div class="section-tag"><span>03</span><span>Available procedures</span></div>
        <div class="service-heading"><div><p class="eyebrow">What we make</p><h2>Build the<br /><em>character.</em></h2></div><p>From a quiet abrasion to a full craniofacial transformation, each effect is developed for the story, the lens and the light.</p></div>
        <div class="service-list">${l.map(e=>`<article class="service-row reveal"><span class="service-number">${e.number}</span><h3>${e.name}</h3><p>${e.detail}</p><span class="service-arrow">↗</span></article>`).join("")}</div>
        <p class="service-note">All services are quoted upon request. The final quote depends on the design, materials, number of performers, application time, travel and production requirements.</p>
      </section>

      <section class="casting section-pad" id="casting">
        <div class="section-tag"><span>04</span><span>Casting & moulds / mini lab note</span></div>
        <div class="casting-grid">
          <div><p class="eyebrow">Material protocol</p><h2>Cast the<br /><em>evidence.</em></h2></div>
          <div class="casting-copy"><p class="lead">Bigger character pieces begin with a reliable form.</p><p><strong>Alginate</strong> is used for detailed negative impressions when a body or facial casting is required. It captures surface detail quickly, including contours and natural texture.</p><p><strong>Yellow stone</strong> is poured into the impression to create a hard positive model for sculpting, refining, mould-making and prosthetic fabrication.</p><p>Each casting process is planned around the performer, the body area, the materials and the production schedule. Skin-safe materials, proper release methods and experienced supervision are required for any body or face casting.</p></div>
        </div>
        <div class="casting-note"><span>BOOKING NOTE / 002</span><p>Pieces are made fresh from the time of booking. Larger character builds may require us to cast the model’s natural body pieces and set moulds for approximately 24 hours. Please book larger characters, masks and full-body work well in advance.</p></div>
      </section>

      <section class="specimen-section section-pad" aria-labelledby="specimen-title">
        <div class="section-tag"><span>05</span><span>Glass cabinet / active studies</span></div>
        <div class="specimen-heading"><div><p class="eyebrow">Physical evidence</p><h2>Made by hand.<br /><em>Held under glass.</em></h2></div><p>Temporary studies from the Cranium & Clay lab. Real portfolio imagery and approved production stills will be added to each case file.</p></div>
        <div class="specimen-grid" id="specimen-title">${d.map(e=>`<article class="specimen-card reveal"><div class="glass-case"><div class="case-label"><span>${e.id}</span><span>ARCHIVE / 2026</span></div><img src="${e.image}" alt="${e.title}" /><span class="case-ref">${e.tag}</span></div><h3>${e.title}</h3><p>Study / tactile material language</p></article>`).join("")}</div>
      </section>

      <section id="work" class="work section-pad">
        <div class="section-tag"><span>06</span><span>Selected production files</span></div>
        <div class="work-intro"><p class="eyebrow">Music videos / collaborations / set work</p><h2>Characters<br /><em>in motion.</em></h2><p>Selected productions will be added here after the relevant artist, director, producer, label or production company approves the images and credits for portfolio use.</p></div>
        <div class="production-list">${p.map((e,s)=>`<article class="production-row reveal"><span class="production-index">0${s+1}</span><div><h3>${e.title}</h3><p>${e.artist}</p></div><p class="production-role">${e.role}</p><span class="production-open">View file ↗</span></article>`).join("")}</div>
      </section>

      <section id="contact" class="contact section-pad">
        <div class="contact-card"><div class="contact-mark"><img src="/craniumandclay-pages/assets/cranium-clay-profile-mark.png" alt="Cranium and Clay Studios mark" /></div><div><p class="eyebrow">Open a case file</p><h2>Bring us the<br /><em>character.</em></h2><p>Music video. Film. Fashion. Editorial. Send the brief, the references and the date. We will build the evidence.</p><a class="button button-light" href="mailto:Linahmarakalala142@gmail.com">Start an enquiry <span>↗</span></a></div><div class="contact-meta"><span>Johannesburg, South Africa</span><span>Linahmarakalala142@gmail.com</span><span>Instagram / @dj_pulse007</span></div></div>
      </section>
    </main>
    <footer class="site-footer"><span>© 2026 Cranium & Clay Studios</span><span>Practical SFX / Prosthetics / Character Design</span><span>Built from skin, clay & light</span></footer>
  </div>
`;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=document.querySelector(".mask-3d");if(!c){let e=0,s=0;window.addEventListener("pointermove",t=>{e=(t.clientX/window.innerWidth-.5)*10,s=(t.clientY/window.innerHeight-.5)*-6,o.style.setProperty("--pointer-x",`${e}deg`),o.style.setProperty("--pointer-y",`${s}deg`)})}document.querySelectorAll('a[href^="#"]').forEach(e=>e.addEventListener("click",s=>{const t=document.querySelector(e.getAttribute("href"));t&&(s.preventDefault(),t.scrollIntoView({behavior:c?"auto":"smooth"}))}));const m=new IntersectionObserver(e=>e.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")}),{threshold:.12});document.querySelectorAll(".reveal").forEach(e=>m.observe(e));
