import"../global-CKYDHAvZ.js";/* empty css                         */import{p as n,c as $}from"../project-data-Bsm4Qxju.js";document.addEventListener("DOMContentLoaded",()=>{const c=new URLSearchParams(window.location.search).get("id");if(!c){console.error("No project ID specified"),window.location.href="../index.html";return}const o=n.find(r=>r&&r.id===c);if(!o){document.getElementById("projectContent").innerHTML=`
            <div class="container" style="padding: 100px 0; text-align: center;">
                <h2>Project Not Found</h2>
                <p>The project you are looking for does not exist.</p>
                <a href="../index.html" class="btn btn-outline" style="margin-top: 20px;">Return Home</a>
            </div>`;return}x(o)});function x(t){const c=document.getElementById("projectContent"),o=new URLSearchParams(window.location.search),r=$[t.categoryId]||"Project";document.title=`${t.title} | Design Studio 16`;let a=[],g=[];t.content&&t.content.length>0&&t.content.forEach(e=>{e.type==="image"?a.push(e):e.type==="text"&&g.push(e)});const h=n.findIndex(e=>e&&e.id===t.id);let v=null,p=null;if(h!==-1){const e=(h-1+n.length)%n.length,s=(h+1)%n.length;v=n[e],p=n[s]}let f=`
        <section class="project-hero">
            <div class="project-hero-image-container">
                <img src="${t.image}" alt="${t.title}" class="project-hero-image">
                <div class="project-hero-overlay"></div>
                <div class="project-hero-content">
                    <div class="container">
                        <span class="project-category-badge">${r}</span>
                        <h1 class="project-title">${t.title}</h1>
                        <div class="project-meta">
                            <span class="status-tag ${(t.status||"").toLowerCase()}">${t.status||"Ongoing"}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="project-info-section">
            <div class="container-wide">
                <div class="project-content-split">
                    
                    <!-- Left Column: Gallery Grid -->
                    <div class="project-gallery-grid ${a.length===1?"single-image-gallery":""}">
                        ${a.map((e,s)=>`
                            <div class="gallery-item ${a.length===1?"full-width":""}">
                                <img src="${e.src}" alt="${t.title} Gallery ${s+1}" loading="lazy">
                            </div>
                        `).join("")}
                        ${a.length>1&&a.length%2!==0?`
                            <div class="gallery-item placeholder-item">
                                <div class="placeholder-content">
                                    <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                        <polyline points="21 15 16 10 5 21"></polyline>
                                    </svg>
                                    <span>More images coming soon</span>
                                </div>
                            </div>
                        `:""}
                    </div>

                    <!-- Right Column: Description -->
                    <div class="project-description-column">
                        
                        <!-- NEW Project Info Box -->
                        <div class="project-info-box">
                            <h3 class="info-box-title">Project Details</h3>
                            <div class="info-grid">
                                <div class="info-item">
                                    <span class="info-label">Project Name</span>
                                    <span class="info-value">${t.projectName||"- -"}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Client Name</span>
                                    <span class="info-value">${t.builder||"- -"}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Size</span>
                                    <span class="info-value">${t.size||"- -"}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Location</span>
                                    <span class="info-value">${t.location||"- -"}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Status</span>
                                    <span class="info-value">${t.status||"- -"}</span>
                                </div>
                            </div>
                        </div>

                        ${g.length>0?g.map(e=>`
                            <div class="description-block">
                                ${e.title?`<h3>${e.title}</h3>`:""}
                                <p>${e.text}</p>
                            </div>
                        `).join(""):`
                            <div class="description-block">
                                <h3>About the Project</h3>
                                <p>${t.title} is a ${(t.status||"").toLowerCase()} project in the ${r} category.</p>
                            </div>
                        `}
                    </div>
                </div>

                <!-- Navigation Section (Footer: Back to Index Only) -->
                <div class="project-navigation-controls" style="justify-content: center;">
                    ${(()=>{const e=o.get("source");let s="../index.html",i="Back to Index";if(e==="home")s="../index.html#our-projects",i="Back to Home";else if(e==="category"){const d=o.get("cat");d&&(s=`./category-detail.html?id=${d}`,i="Back to Category")}else e==="ongoing"?(s="../pages/ongoing-projects.html",i="Back to Ongoing"):e==="past-works"&&(s="../pages/past-works.html",i="Back to Projects");return`<a href="${s}" class="btn btn-outline">${i}</a>`})()}
                </div>

                <!-- FIXED SIDE NAVIGATION (Previous / Next) -->
                ${(()=>{const e=i=>{const d=new URLSearchParams(o);return d.set("id",i.id),`?${d.toString()}`};let s="";return v&&(s+=`
                            <a href="${e(v)}" class="nav-fixed prev" aria-label="Previous Project: ${v.title}">
                                <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg>
                            </a>
                        `),p&&(s+=`
                            <a href="${e(p)}" class="nav-fixed next" aria-label="Next Project: ${p.title}">
                                <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg>
                            </a>
                        `),s})()}

            </div>
        </section>
    `;c.innerHTML=f,c.classList.remove("project-content-loading");const l=document.querySelectorAll(".nav-fixed");let m;function u(){l.forEach(e=>e.classList.add("visible")),clearTimeout(m),m=setTimeout(()=>{Array.from(l).some(s=>s.matches(":hover"))?m=setTimeout(()=>{Array.from(l).some(i=>i.matches(":hover"))||l.forEach(i=>i.classList.remove("visible"))},1e3):l.forEach(s=>s.classList.remove("visible"))},2500)}l.length>0&&["mousemove","scroll","touchstart","click","keydown"].forEach(e=>{document.addEventListener(e,u,{passive:!0})})}
