/* Localized Grimaldelli pages; no cookies or external translation API. */
window.GrimaldelliI18N={render:function renderLocalized(lang,path,C){
  const L=window.GRIMALDELLI_LOCALES[lang];
  if(!L)return false;
  const {app,photo,hero,eyebrow,top,action,sol,products,by,image,heroPhoto,otherPhoto,sedePhoto,solutionsCards,tile,socialLinks,coverage,wireGallery,pressEditorial}=C;
  const e=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const header=(type,title,lead,img=heroPhoto,num="01")=>hero(type,title,lead,img,num);
  const head=(k,t,d="",dark=false)=>top(k,t,d,dark);
  const media=(slug,index,caption)=>photo(image(slug,index),caption);
  const card=(name,pic,href,idx)=>`<a class="feature-tile reveal" href="${href}"><div class="feature-image">${photo(pic,name)}</div><div class="feature-title"><h3>${e(name)}</h3><span>&#8599;</span></div></a>`;
  const mail="info@glcgrimaldelli.com";
  const socialBar=`<div class="social-links compact">${socialLinks()}</div>`;
  const ticker={
    en:["Steel fabrication","Livestock facilities","Biogas","Photovoltaics","Engineering"],
    fr:["Construction métallique","Équipements d’élevage","Biogaz","Photovoltaïque","Conception"],
    de:["Stahlbau","Stalleinrichtungen","Biogas","Photovoltaik","Planung"]
  }[lang]||[];
  const band={
    en:["DESIGNED FOR PEOPLE AND ANIMALS","Build better.","Work better.","Our approach"],
    fr:["CONCEVOIR POUR LES PERSONNES ET LES ANIMAUX","Mieux construire.","Mieux travailler.","Notre démarche"],
    de:["FÜR MENSCHEN UND TIERE PLANEN","Besser bauen.","Besser arbeiten.","Unser Ansatz"]
  }[lang]||[];
  const galleryLabels={
    en:["Livestock buildings","Steel fabrication","Livestock equipment","Roofs and structures","Animal comfort","Barn management"],
    fr:["Bâtiments d'élevage","Construction métallique","Équipements d'élevage","Structures et couvertures","Confort animal","Gestion des étables"],
    de:["Stallgebäude","Stahlbau","Stalleinrichtungen","Konstruktionen und Dächer","Tierkomfort","Stallmanagement"]
  }[lang]||[];
  if(path==="/"){
    const featured=["stalle","strutture-industriali","autocatture","battifianco","abbeveratoi","raschiatori-asporta-letame"].map(by).filter(Boolean);
    app.innerHTML=`
    <section class="hero hero-salvirola">${photo(sedePhoto,"Grimaldelli headquarters in Salvirola","hero-image","eager")}<div class="hero-shade"></div><div class="hero-grid"></div>
      <div class="hero-content"><div class="hero-pre">${eyebrow(L.home.eyebrow,true)}</div><h1>${L.home.hero.map((x,i)=>`<span class="mask-text"><span class="${i===2?"serif":""}">${e(x)}</span></span>`).join("")}</h1>
      <div class="hero-bottom"><p>${e(L.home.lead)}</p>${action(L.common.explore,"#/?settori=1")}${action(L.common.projects,"#/realizzazioni","button-ghost")}</div></div>
      <div class="hero-counter">SALVIROLA / CREMONA <span>${e(L.common.more)}</span></div><div class="hero-side">GRIMALDELLI / SALVIROLA (CR) / ITALIA</div></section>
    <div class="marquee-strap"><div class="marquee-track">${Array(2).fill(ticker.map(x=>'<span>'+e(x)+'</span><b>+</b>').join('')).join('')}</div></div>
    <section class="section intro-section"><div class="section-container intro-layout"><div class="intro-copy reveal">${eyebrow(L.home.identity)}<h2>${e(L.home.introTitle)}</h2><p>${e(L.home.introText)}</p><a href="#/azienda" class="text-link">${e(L.common.history)} <span aria-hidden="true">&#8599;</span></a></div><div class="intro-image reveal delay-1">${photo(otherPhoto,"Grimaldelli steelwork")}<div class="intro-index"><b>1921</b><small>${e(L.since)}</small></div></div></div></section>
    <section class="section sede-section"><div class="section-container sede-layout"><div class="sede-copy reveal">${eyebrow("SALVIROLA / CREMONA")}<h2>${e(L.home.headquarters)}</h2><p>${e(L.home.headquartersText)}</p><div class="sede-meta"><div><small>${e(L.common.address)}</small><strong>Strada Provinciale 20<br>26010 Salvirola (CR)</strong></div><div><small>${e(L.common.contact)}</small><strong><a href="tel:+39037372435">+39 0373 72435</a><br><a href="mailto:${mail}">${mail}</a></strong></div></div>${action(L.nav[6],"#/contatti","button-outline")}</div><div class="sede-visual reveal delay-1"><div class="sede-photo-frame">${photo(sedePhoto,"Grimaldelli Salvirola")}<span>SALVIROLA / CREMONA</span></div></div></div></section>
    <section class="section solutions-section" id="settori"><div class="section-container">${head(L.home.areasTitle,L.solutions.title,L.home.areasText,true)}${solutionsCards()}</div></section>
    <section class="section feature-section"><div class="section-container">${head(L.nav[3],L.products.title,L.products.lead)}<div class="feature-grid">${featured.map((p,i)=>card(p.title,p.images?.[0]?.src||heroPhoto,"#/prodotto/"+p.slug,i)).join("")}</div><div class="more-row reveal">${action(L.common.catalog,"#/prodotti","button-outline")}</div></div></section>
    <section class="editorial-band">${photo(image("stalle",11),e(L.projects.items[0]))}<div class="section-container reveal">
    ${eyebrow(band[0],true)}<h2>${e(band[1])}<br><span class="serif">${e(band[2])}</span></h2>${action(band[3],"#/azienda","button-ghost")}</div></section>
    <section class="section projects-section"><div class="section-container">${head(L.nav[4],L.projects.title,L.projects.galleryText)}<div class="projects-grid">${[["stalle",0,L.projects.items[0]],["strutture-industriali",0,L.projects.items[1]]].map((x,i)=>`<a class="project-item reveal" href="#/realizzazioni"><div class="photo">${media(x[0],x[1],x[2])}</div><div class="project-title"><div><small>0${i+1}</small><h3>${e(x[2])}</h3></div><span class="project-icon">&#8599;</span></div></a>`).join("")}</div><div class="more-row reveal">${action(L.common.projects,"#/realizzazioni","button-outline")}</div></div></section>
    <section class="career-teaser"><div class="section-container career-teaser-inner"><div class="reveal">${eyebrow(L.nav[7],true)}<h2>${e(L.careers.headline)}</h2></div><div class="reveal delay-1"><p>${e(L.careers.text)}</p>${action(L.nav[7],"#/lavora-con-noi","button-ghost")}</div></div></section>
    <section class="section social-teaser-section"><div class="section-container">${head(L.common.follow,L.home.socialTitle,L.home.socialText)}<div class="social-teaser-layout"><div class="social-teaser-image reveal">${media("stalle",2,L.projects.items[0])}</div><div class="social-teaser-copy reveal delay-1"><h3>${e(L.home.socialTitle)}</h3><p>${e(L.home.socialText)}</p>${socialBar}${action(L.nav[5],"#/dicono-di-noi","button-outline")}</div></div></div></section>`;
  } else if(path==="/azienda"){
    C.company();
    window.GrimaldelliCompany?.translate(lang,app);
  } else if(path.startsWith("/soluzione/")){
    const slug=path.slice("/soluzione/".length),s=sol.find(x=>x.slug===slug);
    if(!s)return false;
    const isEnergy=s.type==="concept";const group=slug==="strutture"?"strutture":"zootecnia";
    const list=products.filter(p=>p.group===group).slice(0,6);
    app.innerHTML=`${header(L.solutions.eyebrow,s.name,e(s.desc),s.img,s.idx)}
    <section class="section solution-detail"><div class="section-container detail-hero"><div class="reveal">${eyebrow(L.solutions.detailTitle)}<h2>${s.name}</h2><p>${e(s.desc)} ${e(L.solutions.detailText)}</p><div class="solution-detail-actions">${action(isEnergy?L.common.info:L.common.catalog,isEnergy?"#/contatti":`#/prodotti?gruppo=${group}`)}${action(L.common.projects,`#/realizzazioni?settore=${slug}`,"button-outline")}</div></div>${photo(s.img,s.label,"","eager")}</div>
    ${!isEnergy?`<div class="section-container detail-copy">${head(L.nav[3],L.products.title)}<div class="feature-grid">${list.map(p=>card(p.title,p.images?.[0]?.src||heroPhoto,"#/prodotto/"+p.slug)).join("")}</div></div>`:""}</section>`;
  } else if(path==="/prodotti"){
    const groups=[["tutti",L.common.all],["strutture",L.common.metal],["zootecnia",L.common.livestock],["modelli",L.common.models],["biogas",products.find(p=>p.group==="biogas")?.title||"Biogas"],["fotovoltaico",products.find(p=>p.group==="fotovoltaico")?.title||"Photovoltaics"]];
    app.innerHTML=`${header(L.products.eyebrow,L.products.title,L.products.lead,image("abbeveratoi",0),"04")}
    <section class="catalog-section"><div class="section-container"><div class="filterbar"><div class="filter-pills">${groups.map(([v,n],i)=>`<button class="filter-pill ${i===0?"active":""}" type="button" data-filter="${v}">${e(n)}</button>`).join("")}</div>
    <input id="catalog-search" class="search-field" type="search" aria-label="${e(L.common.search)}" placeholder="${e(L.common.search)}"></div><p id="catalog-count" style="font-size:11px;color:#77817a;margin:10px 0 36px"></p><div id="catalog-grid" class="catalog-grid"></div></div></section>`;
    const requestedGroup=new URLSearchParams((location.hash.split("?")[1]||"")).get("gruppo");
    let selected=groups.some(([v])=>v===requestedGroup)?requestedGroup:"tutti",query="";
    const out=()=>{
      let list=products.filter(p=>selected==="tutti"?p.group!=="archivio"&&p.group!=="modelli":p.group===selected);
      if(query)list=list.filter(p=>(p.title+" "+p.summary).toLowerCase().includes(query));
      app.querySelector("#catalog-grid").innerHTML=list.map(p=>`<a href="${e(p.catalogUrl||`#/prodotto/${encodeURIComponent(p.slug)}`)}" class="catalog-card reveal"><div class="crop">${photo(p.images?.[0]?.src||heroPhoto,p.title)}</div><div class="name">${e(p.title)}</div><div class="meta">${e(p.catalogMeta|| (p.group==="strutture"?L.common.metal:p.group==="modelli"?L.common.models:L.common.livestock))}</div></a>`).join("")||`<p>${e(L.common.search)}: 0</p>`;
      app.querySelector("#catalog-count").textContent=`${list.length} ${L.products.count}`;
    };
    app.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{selected=button.dataset.filter;app.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b===button));out();}));
    app.querySelector("#catalog-search").addEventListener("input",evt=>{query=evt.target.value.toLowerCase().trim();out();});
    app.querySelectorAll('[data-filter]').forEach(button=>button.classList.toggle('active',button.dataset.filter===selected));
    out();
  } else if(path.startsWith("/prodotto/")){
    const slug=decodeURIComponent(path.slice("/prodotto/".length)),p=by(slug);
    if(!p)return false;
    const images=(p.images||[]).map((im,i)=>({src:im.src,caption:p.title+" "+(i+1)}));
    app.innerHTML=`${header(L.products.eyebrow,p.title,p.summary,p.images?.[0]?.src||heroPhoto,"04")}
      <section class="section product-detail"><div class="section-container"><div class="detail-hero"><div class="reveal"><div class="detail-meta">${e(L.nav[3])}</div><h2>${e(p.title)}</h2><p>${e(p.summary)} ${e(L.products.detailIntro)}</p>${action(L.common.info,"#/contatti")}</div>${photo(p.images?.[0]?.src||heroPhoto,p.title,"","eager")}</div>
      <div class="detail-copy">${head(L.common.gallery,L.common.photos)}<div class="product-gallery">${images.map((im,i)=>`<figure><button type="button" class="gallery-photo" data-gallery="${i}" aria-label="${e(L.common.photos)} ${i+1}">${photo(im.src,im.caption)}</button><figcaption>${e(im.caption)}</figcaption></figure>`).join("")}</div></div><a class="text-link" href="#/prodotti">&#8592; ${e(L.common.back)}</a></div></section>`;
    wireGallery(images);
  } else if(path==="/realizzazioni"){
    app.innerHTML=`${header(L.projects.eyebrow,L.projects.title,L.projects.lead,image("stalle",11),"05")}<div id="p10-projects-content" class="p10-projects-content"><div id="p10-projects-social-slot"></div><div id="p10-projects-energy-slot"></div></div>`;
  } else if(path==="/dicono-di-noi"){
    const pressHtml=pressEditorial();
    app.innerHTML=`${header(L.press.eyebrow,L.press.title,L.press.lead,image("strutture-industriali",2),"08")}${pressHtml}
    <section class="section social-gallery-section"><div class="section-container">
    ${head(L.common.photos,L.press.social,L.press.socialText)}
    <div class="social-photo-wall">
      ${[["stalle",2],["strutture-industriali",2],["autocatture",4],["pensiline",1],["battifianco",5],["raschiatori-asporta-letame",4]].map((x,i)=>
       '<a class="social-photo-tile" href="#/prodotto/'+x[0]+'" aria-label="'+e(galleryLabels[i])+'">'+
       '<img loading="lazy" src="'+image(x[0],x[1])+'" alt="'+e(galleryLabels[i])+'">'+
       '<span>0'+(i+1)+' <small>'+e(galleryLabels[i])+'</small><b>&#8599;</b></span></a>').join('')}
    </div><div class="social-gallery-bottom"><div><strong>${e(L.press.social)}</strong><p>${e(L.press.socialText)}</p></div>${socialBar}</div>
    </div></section>
    <section class="section social-reviews-section"><div class="section-container"><div class="social-review-panel reveal">
    ${eyebrow(L.common.follow)}<div><h2>${e(L.press.title)}</h2><p>${e(L.press.lead)}</p>
    <a href="https://www.facebook.com/grimaldelli" target="_blank" rel="noopener noreferrer" class="text-link">Facebook &#8599;</a></div></div></div></section>`;
    if(!window.GrimaldelliPressParity?.apply(lang,app,coverage))console.warn("Press localization incomplete");
  } else if(path==="/contatti"){
    app.innerHTML=`${header(L.contact.eyebrow,L.contact.title,L.contact.lead,"","06")}
    <section class="section"><div class="section-container contact-grid"><div class="contact-copy reveal">${eyebrow(L.contact.visit)}<h2>${e(L.contact.visit)}</h2>
    <div class="contact-record"><small>${e(L.common.address)}</small><p>Strada Provinciale 20<br>26010 Salvirola (CR), Italia</p></div>
    <div class="contact-record"><small>${e(L.common.phone)}</small><a href="tel:+39037372435">+39 0373 72435</a></div>
    <div class="contact-record"><small>E-mail</small><a href="mailto:${mail}">${mail}</a></div>
    <div class="contact-record"><small>PEC</small><a href="mailto:grimaldelli@posta.insiemebusiness.it">grimaldelli@posta.insiemebusiness.it</a></div>
    <div class="contact-record"><small>${e(L.nav[7])}</small><a href="#/lavora-con-noi">${e(L.nav[7])} &#8599;</a></div></div>
    <div class="contact-form reveal delay-1"><h3>${e(L.contact.write)}</h3><p>${e(L.contact.writeText)}</p><p style="font-size:19px;margin:28px 0"><a href="mailto:${mail}">${mail}</a></p>
    ${action(L.common.email,"mailto:"+mail)}<p class="form-note" style="margin-top:22px"><a href="privacy-sito-${lang}.html">${e(L.common.privacy)}</a></p></div></div></section>`;
  } else if(path==="/lavora-con-noi"){
    app.innerHTML=`${header(L.careers.eyebrow,L.careers.title,L.careers.lead,"","07")}
    <section class="section"><div class="section-container career-about"><div class="reveal">${eyebrow(L.nav[7])}<h2>${e(L.careers.headline)}</h2><p>${e(L.careers.text)}</p>
    ${L.careers.steps.map((x,i)=>`<div class="career-card"><b>0${i+1}</b><span>${e(x)}</span></div>`).join("")}</div><div class="photo reveal delay-1">${media("strutture-industriali",0,L.projects.items[1])}</div></div></section>
    <section class="career-form-section" id="candidatura"><div class="section-container career-form-grid"><div class="career-form-intro reveal">${eyebrow(L.nav[7])}<h2>${e(L.careers.call)}</h2><p>${e(L.careers.callText)}</p></div>
    <div class="contact-form reveal delay-1"><h3>${e(L.careers.box)}</h3><p>${e(L.careers.boxText)}</p>${action(L.common.emailcareer,"mailto:"+mail+"?subject="+encodeURIComponent(L.nav[7]))}
    <p class="form-note" style="margin-top:22px"><a href="privacy-sito-${lang}.html">${e(L.common.privacy)}</a></p></div></div></section>`;
  } else {
    app.innerHTML=`${header(L.common.notfound,L.common.notfound,L.common.unavailable,"","00")}<section class="section"><div class="section-container">${action(L.nav[0],"#/")}</div></section>`;
  }
  return true;
},footer:function footerLocalized(lang,C){
  const L=window.GRIMALDELLI_LOCALES?.[lang];
  if(lang!=="it"&&!L)return;
  const {siteFooter,eyebrow,action,photo,socialLinks}=C;
  const e=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const prefix=lang==="it"?"":"-"+lang;
  const locales={
    it:{cta:"REALIZZIAMO INSIEME",headline:'Un progetto<br><span class="serif accent">da immaginare?</span>',contact:"Contattaci",brand:"Carpenteria metallica, attrezzature zootecniche e lavorazioni per il settore energetico.",explore:"Esplora",nav:["Azienda","Soluzioni","Prodotti","Realizzazioni","Dicono di noi","Lavora con noi"],documents:"Documenti e trasparenza",legal:"Area legale",certifications:"Certificazioni",corporate:"Dati societari",phone:"Tel.",email:"Email",vat:"P. IVA",privacy:"Privacy Policy",cookies:"Cookie Policy",rea:"Numero REA",sdi:"Codice SDI",register:"Registro Imprese di Cremona n.",follow:"SEGUICI",rights:"Tutti i diritti riservati"},
    en:{cta:L?.common.footerTop,headline:L?.common.footerTitle,contact:L?.nav[6],brand:L?.home.lead,explore:L?.common.more,nav:[L?.nav[1],L?.nav[2],L?.nav[3],L?.nav[4],L?.nav[5],L?.nav[7]],documents:"Legal documents",legal:"Legal information",certifications:"Certifications",corporate:"Company details",phone:"Tel.",email:"Email",vat:"VAT No.",privacy:L?.common.privacy,cookies:L?.common.cookies,rea:L?.common.rea,sdi:L?.common.sdi,register:L?.common.register,follow:L?.common.follow,rights:L?.common.rights},
    fr:{cta:L?.common.footerTop,headline:L?.common.footerTitle,contact:L?.nav[6],brand:L?.home.lead,explore:L?.common.more,nav:[L?.nav[1],L?.nav[2],L?.nav[3],L?.nav[4],L?.nav[5],L?.nav[7]],documents:"Documents et transparence",legal:"Informations légales",certifications:"Certifications",corporate:"Informations sociétaires",phone:"Tél.",email:"E-mail",vat:"N° TVA",privacy:L?.common.privacy,cookies:L?.common.cookies,rea:L?.common.rea,sdi:L?.common.sdi,register:L?.common.register,follow:L?.common.follow,rights:L?.common.rights},
    de:{cta:L?.common.footerTop,headline:L?.common.footerTitle,contact:L?.nav[6],brand:L?.home.lead,explore:L?.common.more,nav:[L?.nav[1],L?.nav[2],L?.nav[3],L?.nav[4],L?.nav[5],L?.nav[7]],documents:"Dokumente und Transparenz",legal:"Rechtliche Informationen",certifications:"Zertifizierungen",corporate:"Unternehmensdaten",phone:"Tel.",email:"E-Mail",vat:"USt-IdNr.",privacy:L?.common.privacy,cookies:L?.common.cookies,rea:L?.common.rea,sdi:L?.common.sdi,register:L?.common.register,follow:L?.common.follow,rights:L?.common.rights}
  };
  const t=locales[lang]||locales.it;
  const navPaths=["azienda","soluzioni","prodotti","realizzazioni","dicono-di-noi","lavora-con-noi"];
  siteFooter.className="footer";
  siteFooter.innerHTML=`<div class="section-container">
    <div class="footer-top"><div>${eyebrow(t.cta,true)}<h2>${t.headline}</h2></div>${action(t.contact,"#/contatti","button-ghost")}</div>
    <div class="footer-main-grid">
      <div class="footer-brand">
        <a href="#/" class="footer-logo-panel"><img src="assets/grimaldelli-logo-trasparente.png" alt="Grimaldelli" width="398" height="86" loading="lazy" decoding="async"></a>
        <p>${e(t.brand)}</p>
      </div>
      <nav class="footer-navigation" aria-label="${e(t.explore)}">
        <h3>${e(t.explore)}</h3>
        ${t.nav.map((label,n)=>`<a href="#/${navPaths[n]}">${e(label)}</a>`).join("")}
      </nav>
      <nav class="footer-navigation footer-documents" aria-label="${e(t.documents)}">
        <h3>${e(t.documents)}</h3>
        <div class="footer-document-links">
          <a href="area-legale${prefix}.html?v=p10-logo-legale-dark-20261204">${e(t.legal)}</a>
          <a href="certificazioni${prefix}.html?v=p10-logo-legale-dark-20261204">${e(t.certifications)}</a>
          <a href="privacy-sito${prefix}.html?v=p10-logo-legale-dark-20261204">${e(t.privacy)}</a>
          <a href="privacy-cookie${prefix}.html?v=p10-logo-legale-dark-20261204">${e(t.cookies)}</a>
        </div>
      </nav>
      <div class="footer-contact">
        <h3>${e(t.contact)}</h3>
        <div class="footer-contact-identity">
          <strong>Grimaldelli S.r.l.</strong>
          <address>Strada Provinciale 20<br>26010 Salvirola (CR), Italia</address>
        </div>
        <dl class="footer-contact-details">
          <div><dt>${e(t.phone)}</dt><dd><a href="tel:+39037372435">+39 0373 72435</a></dd></div>
          <div><dt>${e(t.email)}</dt><dd><a href="mailto:info@glcgrimaldelli.com">info@glcgrimaldelli.com</a></dd></div>
          <div><dt>PEC</dt><dd><a href="mailto:grimaldelli@posta.insiemebusiness.it">grimaldelli@posta.insiemebusiness.it</a></dd></div>
        </dl>
        <div class="footer-corporate">
          <h4>${e(t.corporate)}</h4>
          <dl class="footer-corporate-details">
            <div><dt>${e(t.vat)} / ${e(t.register)}</dt><dd>01190000198</dd></div>
            <div><dt>${e(t.rea)}</dt><dd>0149980</dd></div>
            <div><dt>${e(t.sdi)}</dt><dd>VI83O83</dd></div>
          </dl>
        </div>
      </div>
    </div>
    <div class="footer-social-row"><span class="social-caption">${e(t.follow)}</span><div class="social-links">${socialLinks()}</div></div>
    <div class="footer-line"><span>&copy; 2026 Grimaldelli S.r.l. · ${e(t.rights)}</span></div>
  </div>`;
},shell:function shellLocalized(lang,path){
  const langs=["it","en","fr","de"],nav=document.querySelector(".nav-desktop"),mobile=document.querySelector(".mobile-menu-inner"),selector=document.querySelector(".language-switcher");
  if(selector){selector.querySelectorAll("a[data-lang]").forEach(a=>{const code=a.getAttribute("data-lang");a.setAttribute("href",location.pathname+"?lang="+code+"#"+(path||"/"));if(code===lang){a.setAttribute("aria-current","true");a.setAttribute("title",code.toUpperCase());}else a.removeAttribute("aria-current");});}
  document.documentElement.lang=lang;
  if(lang==="it"){
    const titles={"/":"Soluzioni che prendono forma","/azienda":"Azienda","/soluzioni":"Soluzioni","/prodotti":"Prodotti","/realizzazioni":"Realizzazioni","/dicono-di-noi":"Dicono di noi","/contatti":"Contatti","/lavora-con-noi":"Lavora con noi"};
    const heading=document.querySelector('#app h1')?.textContent.replace(/\s+/g,' ').trim()||"Grimaldelli";
    document.title="Grimaldelli | "+(titles[path]||heading);
    return;
  }
  const L=window.GRIMALDELLI_LOCALES?.[lang];if(!L)return;
  const paths=["/","/azienda","/soluzioni","/prodotti","/realizzazioni","/dicono-di-noi","/contatti"];
  paths.forEach((p,i)=>{const a=nav?.querySelector(`a[data-nav="${p}"]`);if(a){if(p==="/contatti"){const chevron=a.querySelector(".chevron");a.textContent=L.nav[i]+" ";if(chevron)a.appendChild(chevron);}else a.textContent=L.nav[i];}});
  nav?.querySelectorAll(".nav-contact-menu .drop-menu a").forEach((a,i)=>a.textContent=L.links[i]||a.textContent);
  const label=nav?.querySelector(".nav-solutions-label-text");if(label)label.textContent=L.nav[2];
   const sectorNames=(L.sols||[]).map(row=>String(row[0]).replace(/<br\s*\/?>/gi," "));
   document.querySelectorAll('[data-sector-link]').forEach(link=>{const ix=Number(link.getAttribute('data-sector-link'));if(sectorNames[ix])link.textContent=sectorNames[ix];});
   mobile?.querySelectorAll('[data-mobile-nav]').forEach(a=>{const ix=Number(a.getAttribute('data-mobile-nav'));if(L.nav[ix])a.textContent=L.nav[ix];});
   const mobileTitle=mobile?.querySelector(".mobile-solutions-title");if(mobileTitle)mobileTitle.textContent=L.nav[2];
  const band=document.querySelector(".preview-label");if(band){const s=band.querySelectorAll("span");if(s.length>=3){s[1].textContent="GRIMALDELLI / "+L.lang.toUpperCase();s[2].textContent="SALVIROLA / ITALIA";}}
  const routeIndex=paths.indexOf(path);
  const routeName=routeIndex>=0?L.nav[routeIndex]:path==="/lavora-con-noi"?L.nav[7]:path.startsWith("/prodotto/")?L.nav[3]:path.startsWith("/soluzione/")?L.nav[2]:L.nav[0];
  document.title="Grimaldelli | "+routeName;
}};
