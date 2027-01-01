import { useLocation } from "@tanstack/react-router";
import { useState } from "react";
import "./professional.css";

export type Language = "en" | "de";
type Page = "home" | "about" | "portfolio" | "publications" | "contact";
const domain = "https://dr-ephraim-mpofu.com";
const portrait = "/images/Dr Ephraim.webp";
const orcid = "https://orcid.org/0000-0002-9333-4338";
const email = "ephmpofu@gmail.com";
const paths: Record<Page, string> = { home: "/", about: "/about", portfolio: "/portfolio", publications: "/publications", contact: "/contact" };
const labels = {
  en: { home: "Home", about: "Experience", portfolio: "Selected work", publications: "Publications", contact: "Contact" },
  de: { home: "Startseite", about: "Erfahrung", portfolio: "Projekte", publications: "Publikationen", contact: "Kontakt" },
};
const title = {
  en: "Programme & Project Management Specialist",
  de: "Spezialist für Programm- und Projektmanagement",
};
const description = {
  en: "Landscape governance, conservation and climate resilience. International development, research and evidence-led programme delivery.",
  de: "Landschaftsgovernance, Naturschutz und Klimaresilienz. Internationale Entwicklung, Forschung und evidenzbasierte Programmumsetzung.",
};
export function profileHead(page: Page, lang: Language) {
  const pageTitle = page === "home" ? `Dr. Ephraim Mpofu | ${title[lang]}` : `${labels[lang][page]} | Dr. Ephraim Mpofu`;
  const path = paths[page];
  const href = (l: Language) => domain + (l === "de" ? "/de" : "") + (path === "/" && l === "de" ? "/" : path);
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description[lang] },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description[lang] },
      { property: "og:type", content: "website" },
      { property: "og:url", content: href(lang) },
      { property: "og:image", content: domain + "/images/Dr%20Ephraim.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: href(lang) },
      { rel: "alternate", hrefLang: "en", href: href("en") },
      { rel: "alternate", hrefLang: "de", href: href("de") },
      { rel: "alternate", hrefLang: "x-default", href: href("en") },
    ],
  };
}
function href(page: Page, lang: Language) {
  return lang === "de" ? "/de" + (page === "home" ? "" : paths[page]) : paths[page];
}
export function useProfileLanguage(): Language {
  const { pathname } = useLocation();
  return pathname === "/de" || pathname.startsWith("/de/") ? "de" : "en";
}
export function ProfileNav({ page, lang }: { page: Page; lang: Language }) {
  const [open, setOpen] = useState(false);
  return <header className="pf-header">
    <div className="pf-nav-inner">
      <a className="pf-brand" href={href("home", lang)}><span className="pf-monogram" aria-hidden="true">EM</span><span>Dr. Ephraim Mpofu<small>Dr.nat.techn. · Vienna</small></span></a>
      <button className="pf-menu" type="button" aria-expanded={open} aria-controls="pf-nav" onClick={() => setOpen(!open)}>{open ? (lang === "de" ? "Schließen" : "Close") : (lang === "de" ? "Menü" : "Menu")}</button>
      <nav id="pf-nav" aria-label={lang === "de" ? "Hauptnavigation" : "Main navigation"} className={open ? "pf-nav pf-nav-open" : "pf-nav"}>
        {(Object.keys(paths) as Page[]).map(p => <a key={p} href={href(p, lang)} aria-current={p === page ? "page" : undefined}>{labels[lang][p]}</a>)}
        <div className="pf-languages"><a href={href(page, "en")} lang="en" aria-current={lang === "en" ? "true" : undefined}>EN</a><span aria-hidden="true">/</span><a href={href(page, "de")} lang="de" aria-current={lang === "de" ? "true" : undefined}>DE</a></div>
      </nav>
    </div>
  </header>;
}
export function ProfileFooter({ lang }: { lang: Language }) {
  return <footer className="pf-footer"><div className="pf-container pf-footer-inner"><div><strong>Dr. Ephraim Mpofu</strong><p>{lang === "en" ? "Vienna, Austria · International development and research" : "Wien, Österreich · Internationale Entwicklung und Forschung"}</p></div><div className="pf-footer-links"><a href={href("publications",lang)}>{labels[lang].publications}</a><a href={orcid} target="_blank" rel="noopener noreferrer">ORCID</a><a href={"mailto:"+email}>{labels[lang].contact}</a></div></div></footer>;
}
const content = {
 en: {
  tagline: "Landscape governance, conservation & climate resilience",
  intro: "I bring over eight years of experience across international development, environmental research and infrastructure planning. My work connects programme delivery, policy analysis and stakeholder engagement.",
  location: "Based in Vienna, Austria",
  work: "Explore my work", experience: "View experience",
  metrics: [["4 years","Cross-border research programme"],["3 countries","Southern African research coverage"],["103 participants","Community conservation research"],["8 publications","Published research outputs"]],
  expertiseTitle: "Areas of expertise",
  expertise: [
   ["Programme & project management", "Project cycle management, work plans, budgeting, resource mobilisation, procurement, reporting and implementation monitoring."],
   ["Environmental governance", "Transboundary conservation, biodiversity policy, landscape planning, climate resilience and natural resource management."],
   ["Research & evaluation", "Research design, monitoring and evaluation, qualitative and quantitative analysis, policy synthesis and scientific grant assessment."],
   ["Partnerships & capacity development", "Government and community engagement, institutional coordination, workshop facilitation, teaching and knowledge exchange."],
   ["Spatial & digital methods", "GIS, remote sensing, statistical modelling, R, Python, SQL, Power BI and responsible digital tools for research and programme delivery."],
   ["Infrastructure & compliance", "Land-use planning, site feasibility, permitting, regulatory compliance, risk assessment and coordination with technical teams."]
  ],
  selected: "Selected work",
  selectedIntro: "Examples of my contribution to programmes, research and implementation, supported by documented outputs and published studies.",
  more: "See selected projects", paper: "View publication",
  profile: "Professional profile",
  experienceIntro: "My experience combines applied research, regional development, programme coordination and infrastructure planning. I work across institutions and disciplines to translate evidence into practical decisions.",
  qualifications: "Education & professional contributions", education: "Education", peer: "Scientific review & networks",
  contactTitle: "Get in touch", contactIntro: "For programme and project management, research collaboration, policy analysis or environmental governance enquiries, contact me by email.",
  emailAction: "Email me", orcidAction: "ORCID research profile", locationLabel: "Location",
  publications: "Publications", publicationsIntro: "Published research on landscape governance, biodiversity, climate, water resources and sustainability education. Read the original articles through their DOI links.",
 },
 de: {
  tagline: "Landschaftsgovernance, Naturschutz & Klimaresilienz",
  intro: "Ich verfüge über mehr als acht Jahre Erfahrung in der internationalen Entwicklung, Umweltforschung und Infrastrukturplanung. Meine Arbeit verbindet Programmumsetzung, Politikanalyse und die Zusammenarbeit mit Stakeholdern.",
  location: "Mit Sitz in Wien, Österreich",
  work: "Projekte entdecken", experience: "Berufserfahrung ansehen",
  metrics: [["4 Jahre","Grenzüberschreitendes Forschungsprogramm"],["3 Länder","Forschung im südlichen Afrika"],["103 Teilnehmende","Forschung zum gemeinschaftlichen Naturschutz"],["8 Publikationen","Veröffentlichte Forschungsarbeiten"]],
  expertiseTitle: "Fachgebiete",
  expertise: [
   ["Programm- und Projektmanagement", "Projektzyklusmanagement, Arbeitspläne, Budgetierung, Ressourcenmobilisierung, Beschaffung, Berichterstattung und Umsetzungsmonitoring."],
   ["Umweltgovernance", "Grenzüberschreitender Naturschutz, Biodiversitätspolitik, Landschaftsplanung, Klimaresilienz und Management natürlicher Ressourcen."],
   ["Forschung und Evaluation", "Forschungsdesign, Monitoring und Evaluation, qualitative und quantitative Analysen, Politikanalyse und wissenschaftliche Begutachtung."],
   ["Partnerschaften und Kapazitätsentwicklung", "Zusammenarbeit mit Behörden und Gemeinden, institutionelle Koordination, Workshops, Lehre und Wissensaustausch."],
   ["Räumliche und digitale Methoden", "GIS, Fernerkundung, statistische Modellierung, R, Python, SQL, Power BI und verantwortungsvolle digitale Werkzeuge."],
   ["Infrastruktur und Compliance", "Landnutzungsplanung, Standortprüfung, Genehmigungen, regulatorische Anforderungen, Risikobewertung und technische Koordination."]
  ],
  selected: "Ausgewählte Projekte",
  selectedIntro: "Beispiele meiner Beiträge zu Programmen, Forschung und Umsetzung auf Grundlage dokumentierter Ergebnisse und veröffentlichter Studien.",
  more: "Alle Projekte ansehen", paper: "Publikation ansehen",
  profile: "Berufsprofil", experienceIntro: "Meine Erfahrung verbindet angewandte Forschung, regionale Entwicklung, Programmkoordination und Infrastrukturplanung. Ich arbeite institutions- und fachübergreifend, um Forschungserkenntnisse für praktische Entscheidungen nutzbar zu machen.",
  qualifications: "Ausbildung und fachliches Engagement", education: "Ausbildung", peer: "Wissenschaftliche Begutachtung und Netzwerke",
  contactTitle: "Kontakt", contactIntro: "Für Anfragen zu Programm- und Projektmanagement, Forschungskooperationen, Politikanalyse oder Umweltgovernance erreichen Sie mich per E-Mail.",
  emailAction: "E-Mail schreiben", orcidAction: "ORCID-Forschungsprofil", locationLabel: "Standort",
  publications: "Publikationen", publicationsIntro: "Veröffentlichte Forschung zu Landschaftsgovernance, Biodiversität, Klima, Wasserressourcen und Nachhaltigkeitsbildung. Die Originalartikel sind über ihre DOI-Links erreichbar.",
 }
};
const roles = {
 en: [
  { date:"2026 – present", title:"Independent Research and Programme Management Consultant", org:"Vienna, Austria", items:["Develop technical and financial funding proposals, research frameworks and project work plans.","Apply qualitative and quantitative methods to programme design, policy briefs, technical reporting and evaluation."] },
  { date:"2021 – 2025", title:"Researcher and Assistant Lecturer", org:"BOKU University · Institute of Landscape Planning, Vienna", items:["Led a four-year Great Limpopo transboundary research project in South Africa, Mozambique and Zimbabwe, coordinating a six-person team.","Published three first-author journal articles. Evaluated two cross-border management plans through 20 institutional interviews.","Investigated stakeholder perspectives with 103 participants across four communities, identifying seven conservation governance perspectives. Managed operational budgets, logistics and milestones. Contributed to third-party research proposals and teaching across three master's-level courses."] },
  { date:"2021 – 2022", title:"Environmental Analyst Consultant", org:"World Bank IBRD · Southern African Drought Resilience Initiative", items:["Developed procurement terms of reference for donor-funded water and agricultural land capability work packages.","Prepared a technical brief on a 12,293 km² transboundary aquifer spanning three countries.","Validated a regional stakeholder workshop summary, developed a stakeholder database and supported programme reporting and climate policy analysis."] },
  { date:"2020 – 2021", title:"Urban and Regional Planner", org:"On Time Telecommunication · Huawei assignment, South Africa", items:["Coordinated land-use agreements, town planning applications, site feasibility, permitting and municipal approvals.","Received a statutory risk-assessor appointment across company operations and sites. Supported materials planning, quality, safety and progress tracking."] },
  { date:"2018 – 2020", title:"University Research Assistant", org:"University of Johannesburg, South Africa", items:["Contributed to funding acquisition and research methods for an NRF-funded community conservation study involving 56 households and eight key informants.","Co-authored geospatial and hydrological research. Undertook a research exchange at Beijing Normal University, China, in 2019."] },
 ],
 de: [
  { date:"2026 – heute", title:"Selbstständiger Forschungs- und Programmmanagementberater", org:"Wien, Österreich", items:["Erarbeitung technischer und finanzieller Förderanträge, Forschungsrahmen und Projektarbeitspläne.","Qualitative und quantitative Methoden für Programmdesign, Politikberichte, technische Berichte und Evaluation."] },
  { date:"2021 – 2025", title:"Wissenschaftlicher Mitarbeiter und Lehrassistent", org:"BOKU University · Institut für Landschaftsplanung, Wien", items:["Leitung eines vierjährigen Forschungsprojekts im Great Limpopo in Südafrika, Mosambik und Simbabwe mit einem sechsköpfigen Team.","Drei Erstautor-Publikationen; Evaluation zweier Managementpläne anhand von 20 institutionellen Interviews.","Untersuchung von Stakeholder-Perspektiven mit 103 Teilnehmenden in vier Gemeinden; sieben Governance-Perspektiven identifiziert. Verwaltung von Projektbudgets, Logistik und Meilensteinen. Mitwirkung an Drittmittelanträgen und Lehre in drei Master-Lehrveranstaltungen."] },
  { date:"2021 – 2022", title:"Berater für Umweltanalysen", org:"Weltbank IBRD · Southern African Drought Resilience Initiative", items:["Erarbeitung von Leistungsbeschreibungen für geberfinanzierte Arbeitspakete zu Wasser und landwirtschaftlicher Flächeneignung.","Technischer Bericht zu einem grenzüberschreitenden Aquifer von 12.293 km² in drei Ländern.","Validierung einer Workshop-Zusammenfassung und Aufbau einer Stakeholder-Datenbank. Mitwirkung an Programmberichten und Klimapolitikanalysen."] },
  { date:"2020 – 2021", title:"Stadt- und Regionalplaner", org:"On Time Telecommunication · Huawei-Auftrag, Südafrika", items:["Koordination von Landnutzungsvereinbarungen, Planungsanträgen, Standortprüfungen und kommunalen Genehmigungen.","Bestellung zum gesetzlichen Risikobewerter für Unternehmensstandorte und -tätigkeiten. Mitwirkung an Materialplanung, Qualität, Sicherheit und Fortschrittskontrolle."] },
  { date:"2018 – 2020", title:"Wissenschaftlicher Assistent", org:"University of Johannesburg, Südafrika", items:["Mitwirkung an Fördermittelakquise und Forschungsmethoden für eine NRF-finanzierte Naturschutzstudie mit 56 Haushalten und acht Schlüsselpersonen.","Mitautor räumlicher und hydrologischer Forschung. Forschungsaustausch an der Beijing Normal University, China, 2019."] },
 ]
};
const projects = {
 en: [
  { org:"BOKU University · 2021–2025", title:"Great Limpopo transboundary conservation", metric:"4 years · 3 countries", detail:"Coordinated a six-person research team across South Africa, Mozambique and Zimbabwe. Published three first-author papers on landscape governance, institutional coordination and stakeholder perspectives.", link:"https://doi.org/10.1007/s10531-023-02720-w" },
  { org:"BOKU University · 2025", title:"Community perspectives and governance", metric:"103 participants · 4 communities", detail:"Applied Q-methodology and factor analysis to identify seven perspectives on conservation governance. Evaluated two cross-border management plans through 20 institutional interviews.", link:"https://doi.org/10.5751/ES-15729-300109" },
  { org:"World Bank IBRD · SADRI", title:"Regional drought resilience", metric:"12,293 km² · 3 countries", detail:"Prepared a groundwater evidence brief and identified gaps in cross-border monitoring. Developed procurement terms of reference and supported regional stakeholder coordination." },
  { org:"University of Johannesburg", title:"Community conservation in Gonarezhou", metric:"56 households · 8 key informants", detail:"Co-developed research methods and contributed to funding acquisition for an NRF-funded study of community perceptions, ecosystem services and livelihoods.", link:"https://doi.org/10.3390/su12114610" },
  { org:"On Time Telecommunication · Huawei assignment", title:"Infrastructure planning and regulatory compliance", metric:"Statutory risk-assessor appointment", detail:"Coordinated land-use documentation, town planning, site feasibility and municipal approvals. Supported site engineering, safety and implementation tracking." },
  { org:"Beijing Normal University · Research collaboration", title:"Rainfall, runoff and watershed analysis", metric:"82 watersheds", detail:"Co-authored comparative hydrological research that documented lower runoff coefficients in 87% of the watersheds studied. This was an observed research finding.", link:"https://doi.org/10.1029/2019JD032053" },
 ],
 de: [
  { org:"BOKU University · 2021–2025", title:"Grenzüberschreitender Naturschutz im Great Limpopo", metric:"4 Jahre · 3 Länder", detail:"Koordination eines sechsköpfigen Forschungsteams in Südafrika, Mosambik und Simbabwe. Drei Erstautor-Publikationen zu Landschaftsgovernance, institutioneller Koordination und Stakeholder-Perspektiven.", link:"https://doi.org/10.1007/s10531-023-02720-w" },
  { org:"BOKU University · 2025", title:"Gemeindeperspektiven und Governance", metric:"103 Teilnehmende · 4 Gemeinden", detail:"Q-Methodologie und Faktorenanalyse identifizierten sieben Perspektiven auf Naturschutzgovernance. Evaluation zweier grenzüberschreitender Managementpläne durch 20 institutionelle Interviews.", link:"https://doi.org/10.5751/ES-15729-300109" },
  { org:"Weltbank IBRD · SADRI", title:"Regionale Dürreresilienz", metric:"12.293 km² · 3 Länder", detail:"Erstellung eines Grundwasserberichts mit aufgezeigten Lücken im grenzüberschreitenden Monitoring. Leistungsbeschreibungen für Beschaffung und regionale Stakeholder-Koordination." },
  { org:"University of Johannesburg", title:"Gemeinschaftlicher Naturschutz in Gonarezhou", metric:"56 Haushalte · 8 Schlüsselpersonen", detail:"Mitentwicklung der Forschungsmethoden und Mitwirkung an der Fördermittelakquise für eine NRF-finanzierte Studie zu Ökosystemleistungen und Lebensgrundlagen.", link:"https://doi.org/10.3390/su12114610" },
  { org:"On Time Telecommunication · Huawei-Auftrag", title:"Infrastrukturplanung und regulatorische Anforderungen", metric:"Gesetzliche Risikobewerter-Bestellung", detail:"Koordination von Landnutzungsdokumentation, Stadtplanung, Standortprüfungen und kommunalen Genehmigungen. Mitwirkung an technischer Umsetzung, Sicherheit und Fortschrittskontrolle." },
  { org:"Beijing Normal University · Forschungskooperation", title:"Niederschlag, Abfluss und Einzugsgebiete", metric:"82 Einzugsgebiete", detail:"Mitautor einer hydrologischen Vergleichsstudie, die niedrigere Abflusskoeffizienten in 87 % der untersuchten Einzugsgebiete feststellte. Dies war ein Forschungsergebnis.", link:"https://doi.org/10.1029/2019JD032053" },
 ]
};
export type Publication = { title: string; authors: string; journal: string; year: number; doi: string; doiUrl: string; url: string };
function Projects({ lang, limit }: { lang: Language; limit?: number }) {
 return <div className="pf-project-grid">{projects[lang].slice(0,limit ?? projects[lang].length).map(p => <article className="pf-project" key={p.title}><p className="pf-eyebrow">{p.org}</p><h3>{p.title}</h3><div className="pf-project-metric">{p.metric}</div><p>{p.detail}</p>{p.link && <a className="pf-text-link" href={p.link} target="_blank" rel="noopener noreferrer">{content[lang].paper} <span aria-hidden="true">↗</span></a>}</article>)}</div>;
}
export function ProfessionalSite({ page, publications = [] }: { page: Page; publications?: Publication[] }) {
 const lang = useProfileLanguage();
 const t = content[lang];
 return <div className="professional-site">
  <ProfileNav page={page} lang={lang}/>
  <main className="pf-main">
   {page === "home" && <>
    <section className="pf-container pf-hero"><div className="pf-hero-text"><p className="pf-eyebrow">{t.location}</p><h1>Dr. Ephraim<br/>Mpofu<span>.</span></h1><h2>{title[lang]}</h2><p className="pf-tagline">{t.tagline}</p><p className="pf-intro">{t.intro}</p><div className="pf-actions"><a className="pf-button" href={href("portfolio",lang)}>{t.work} <span aria-hidden="true">↗</span></a><a className="pf-button pf-outline" href={href("about",lang)}>{t.experience}</a></div></div><div className="pf-portrait"><img src={portrait} alt="Dr. Ephraim Mpofu" fetchPriority="high"/><div className="pf-photo-caption">Dr. Ephraim Mpofu <span>Dr.nat.techn. · BOKU Vienna</span></div></div></section>
    <section className="pf-metrics"><div className="pf-container pf-metric-grid">{t.metrics.map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div></section>
    <section className="pf-container pf-section"><h2>{t.expertiseTitle}</h2><div className="pf-expertise-grid">{t.expertise.map(([name,detail])=><article key={name}><h3>{name}</h3><p>{detail}</p></article>)}</div></section>
    <section className="pf-work-section"><div className="pf-container pf-section"><h2>{t.selected}</h2><p className="pf-section-intro">{t.selectedIntro}</p><Projects lang={lang} limit={3}/><a className="pf-button pf-outline" href={href("portfolio",lang)}>{t.more} <span aria-hidden="true">↗</span></a></div></section>
   </>}
   {page === "about" && <div className="pf-container pf-page"><h1>{t.profile}</h1><p className="pf-lede">{t.experienceIntro}</p><section className="pf-section"><h2>{labels[lang].about}</h2><div className="pf-timeline">{roles[lang].map(role=><article key={role.title}><time>{role.date}</time><div><h3>{role.title}</h3><p className="pf-org">{role.org}</p><ul>{role.items.map(item=><li key={item}>{item}</li>)}</ul></div></article>)}</div></section><section className="pf-section"><h2>{t.qualifications}</h2><div className="pf-qualification-grid"><article><h3>{t.education}</h3><ul><li>Dr.nat.techn., cum laude (PhD) · BOKU University, Vienna</li><li>Master of Sustainable Urban Planning and Development · University of Johannesburg</li><li>BSc Honours, Environmental Science and Health · NUST, Zimbabwe</li><li>{lang === "de" ? "Sprachen: Englisch fließend; Deutsch B1 (ÖIF)" : "Languages: English fluent; German B1 (ÖIF)"}</li></ul></article><article><h3>{t.peer}</h3><ul><li>{lang==="de"?"Eingeladener externer wissenschaftlicher Gutachter":"Invited External Scientific Reviewer"} · Biodiversa+ BiodivTransform (2025)</li><li>{lang==="de"?"Wissenschaftliche Begutachtung":"Research manuscript review"} · Elsevier</li><li>COST Action CA23118 (FOGOS)</li><li>Transitions to Sustainability Doctoral School · BOKU University</li><li>IALE congresses · Nairobi (2023), Bratislava (2025)</li></ul></article></div></section><a className="pf-button" href={href("portfolio",lang)}>{t.work} ↗</a></div>}
   {page === "portfolio" && <div className="pf-container pf-page"><h1>{t.selected}</h1><p className="pf-lede">{t.selectedIntro}</p><Projects lang={lang}/><a className="pf-button" href={href("publications",lang)}>{labels[lang].publications} ↗</a></div>}
   {page === "publications" && <div className="pf-container pf-page"><h1>{t.publications}</h1><p className="pf-lede">{t.publicationsIntro}</p><a className="pf-button pf-outline" href={orcid} target="_blank" rel="noopener noreferrer">{t.orcidAction} ↗</a><div className="pf-publications">{publications.map(p=><article key={p.doi}><div className="pf-pub-year">{p.year}</div><div><p className="pf-eyebrow">{p.journal}</p><h2>{p.title}</h2><p>{p.authors}</p><a className="pf-text-link" href={p.doiUrl} target="_blank" rel="noopener noreferrer">DOI: {p.doi} ↗</a></div></article>)}</div></div>}
   {page === "contact" && <div className="pf-container pf-page pf-contact"><h1>{t.contactTitle}</h1><p className="pf-lede">{t.contactIntro}</p><div className="pf-contact-card"><h2>{t.locationLabel}</h2><p>{lang==="de"?"Wien, Österreich":"Vienna, Austria"}</p><h2>Email</h2><p><a href={"mailto:"+email}>{email}</a></p><div className="pf-actions"><a className="pf-button" href={"mailto:"+email}>{t.emailAction} ↗</a><a className="pf-button pf-outline" href={orcid} target="_blank" rel="noopener noreferrer">{t.orcidAction} ↗</a></div></div></div>}
  </main><ProfileFooter lang={lang}/>
 </div>;
}
