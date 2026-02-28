const CHECK_ICON = "./assets/check.svg";
  const X_ICON     = "./assets/x.png";

  const FEATURES = [
    "Monthly Theme (video + PDF)",
    "Weekly Growth Challenges",
    "Digital Habit Tracker",
    "Private Community Access",
    "Audio Mindset Sessions",
    "Creator Bonus Content",
    "Monthly Live Session (Zoom on Replay)",
    "Member Recognition / Badge System",
    "Personal Coaching Drop or Q&A Clip",
    { label: "Elite Badge", badge: true }
  ];

  
  const PLANS = [
    { name:"ESSENCE", level:"LEVEL 1", enabledCount: 3 },
    { name:"CORE",    level:"LEVEL 2", enabledCount: 4 },
    { name:"RISE",    level:"LEVEL 3", enabledCount: 8 },
    { name:"ELITE",   level:"LEVEL 4", enabledCount: 10 }
  ];

  const grid = document.getElementById("membershipGrid");

  function featureRow(isEnabled, feature){
    const li = document.createElement("li");

    const img = document.createElement("img");
    img.className = "icon-img" + (isEnabled ? "" : " disabled-icon");
    img.src = isEnabled ? CHECK_ICON : X_ICON;
    img.alt = isEnabled ? "check" : "x";

    const text = document.createElement("span");
    if (!isEnabled) text.classList.add("disabled");

    if (typeof feature === "string") {
      text.textContent = feature;
    } else {
      const label = document.createElement("span");
      label.textContent = feature.label;
      if (!isEnabled) label.classList.add("disabled");
      text.appendChild(label);

      if (feature.badge) {
        const badge = document.createElement("span");
      
       
        text.appendChild(badge);
      }
    }

    li.appendChild(img);
    li.appendChild(text);
    return li;
  }

  function buildCard(plan){
    const card = document.createElement("div");
    card.className = "member-card";

    const header = document.createElement("div");
    header.className = "plan-header";

    const left = document.createElement("div");
    const name = document.createElement("div");
    name.className = "plan-name";
    name.textContent = plan.name;

    left.appendChild(name);

    const level = document.createElement("div");
    level.className = "plan-level";
    level.textContent = plan.level;

    header.appendChild(left);
    header.appendChild(level);

    const ul = document.createElement("ul");
    ul.className = "plan-features";

    FEATURES.forEach((f, idx) => {
      const enabled = (idx + 1) <= plan.enabledCount;
      ul.appendChild(featureRow(enabled, f));
    });

    const coming = document.createElement("div");
    coming.className = "coming-soon";
    coming.textContent = "Coming soon...";

    const btn = document.createElement("button");
   
    btn.addEventListener("click", () => {
      alert(`${plan.name} selected`);
    });

    card.appendChild(header);
    card.appendChild(ul);
    card.appendChild(coming);
  

    return card;
  }

  PLANS.forEach(p => grid.appendChild(buildCard(p)));

const revealEls = document.querySelectorAll("section, .feature-card, .info-card, .step-card, .member-card, .pdf-card, .hero-content, .section-header, .vision-text, .founder-card");
revealEls.forEach(el => el.classList.add("reveal"));

const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
},{threshold:0.12});

document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

const openMenu = () => mobileMenu.classList.add("open");
const hideMenu = () => mobileMenu.classList.remove("open");

if(burgerBtn && mobileMenu && closeMenu){
  burgerBtn.addEventListener("click", openMenu);
  closeMenu.addEventListener("click", hideMenu);
  mobileMenu.addEventListener("click", (e)=>{ if(e.target === mobileMenu) hideMenu(); });
  document.querySelectorAll(".mLink").forEach(a=>a.addEventListener("click", hideMenu));
  document.addEventListener("keydown",(e)=>{ if(e.key==="Escape") hideMenu(); });
}