import{j as e,R as m}from"./react-bgbWjeFE.js";import{a as l}from"./metal-fx-6BnWPRvl.js";const p=[["/media/shin.jpg","/media/hahah.jpg"],["/media/sriranga.jpg","/media/neorutam.jpg","/media/rutam.jpg"]];function g(a){var r;if(!((r=a==null?void 0:a.gallery)!=null&&r.length))return p;const n=[[],[]];return a.gallery.forEach((s,t)=>n[t%2].push(s)),n}function u({project:a,onBack:n}){if(!a)return null;const r=(a.title||a.alt||"").split(`
`),s=g(a);return e.jsxs("div",{className:"project-detail",children:[e.jsx("style",{children:`
        @keyframes expandIn {
          from { opacity: 0; transform: translateY(30px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .project-detail > header {
          height: 100vh;
          height: 100svh;
        }
        .project-detail .slider-meta {
          margin-top: calc(-9vh - 7.1375rem);
        }
        .project-detail .mfx-visit-mobile-wrap {
          display: none;
        }
        .mfx-visit.metal-fx-root {
          background: transparent !important;
        }
        .overlay-visit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          white-space: nowrap;
          font-family: var(--font-body);
          font-size: var(--type-label);
          font-weight: 600;
          letter-spacing: 0.22em;
          line-height: 1.75;
          text-transform: uppercase;
          color: #F2EEE7;
          text-decoration: none;
          padding: 0.7rem 1.4rem;
          background: transparent;
          border: none;
          border-radius: 999px;
          transition: background 0.3s ease;
        }
        .overlay-visit:hover {
          background: rgba(242, 238, 231, 0.08);
        }
        @media (max-width: 720px) {
          .project-detail-header-content {
            padding-bottom: max(5vh, env(safe-area-inset-bottom)) !important;
          }
          .project-detail .mfx-visit-mobile-wrap {
            display: flex !important;
          }
          .project-detail .mfx-visit-desktop {
            display: none !important;
          }
          .project-detail .slider-meta {
            top: 0 !important;
            margin-top: calc(1.2rem - max(5vh, env(safe-area-inset-bottom))) !important;
            justify-content: flex-start !important;
          }
          .project-detail .project-detail-meta-inner {
            width: 100% !important;
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: flex-start !important;
          }
          .project-detail .project-detail-meta-row {
            width: 100% !important;
            justify-content: space-between !important;
            align-items: flex-start !important;
            gap: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .mfx-expand-section {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 6vh max(8vw, env(safe-area-inset-right)) max(12vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left)) !important;
          }
          .mfx-expand-body {
            position: static !important;
          }
          .mfx-masonry {
            margin-top: 1rem;
          }
          .mfx-masonry > div {
            grid-template-columns: 1fr !important;
          }
          .mfx-masonry .mfx-masonry-col {
            margin-top: 0 !important;
          }
        }
      `}),e.jsxs("header",{style:{position:"relative",overflow:"hidden",display:"flex",alignItems:"flex-end",boxSizing:"border-box"},children:[e.jsx("img",{src:a.src,alt:a.alt||"",draggable:!1,decoding:"async",fetchpriority:"high",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center",zIndex:0}}),e.jsx("div",{style:{position:"absolute",inset:0,zIndex:1,pointerEvents:"none",background:"linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 30%, transparent 55%, #000 100%)"}}),e.jsxs("div",{className:"project-detail-header-content",style:{position:"relative",zIndex:2,width:"100%",padding:"0 max(8vw, env(safe-area-inset-right)) max(9vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left))",boxSizing:"border-box"},children:[e.jsx("span",{style:{display:"block",fontSize:"var(--type-label)",fontWeight:600,letterSpacing:"0.22em",lineHeight:1.75,textTransform:"uppercase",color:"rgba(242,238,231,0.75)",margin:"0 0 1.2rem"},children:a.category}),e.jsx("h1",{style:{fontFamily:"var(--font-display)",fontWeight:400,fontSize:"var(--type-heading)",lineHeight:1.05,letterSpacing:"0.01em",margin:0,color:"#F2EEE7",animation:"expandIn 0.5s 0.2s cubic-bezier(0.22, 1, 0.36, 1) both"},children:r.map((t,i)=>e.jsxs(m.Fragment,{children:[i>0&&e.jsx("br",{}),t]},i))}),e.jsx("div",{className:"mfx-visit-mobile-wrap",style:{justifyContent:"center",marginTop:"1.2rem"},children:e.jsx(l,{className:"mfx-visit",preset:"gold",theme:"dark",variant:"button",strength:.9,style:{width:"max-content"},children:e.jsxs("a",{className:"overlay-visit",href:a.url||"#",onClick:t=>{a.url||t.preventDefault()},children:[a.urlLabel||"Visit site"," →"]})})})]})]}),e.jsx("div",{className:"slider-meta",style:{position:"relative",top:"-1rem",zIndex:2,display:"flex",justifyContent:"flex-end",padding:"0 max(8vw, env(safe-area-inset-right)) 0 max(8vw, env(safe-area-inset-left))"},children:e.jsxs("div",{className:"project-detail-meta-inner",style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:"1.5rem"},children:[e.jsx(l,{className:"mfx-visit mfx-visit-desktop",preset:"gold",theme:"dark",variant:"button",strength:.9,style:{width:"100%"},children:e.jsxs("a",{className:"overlay-visit",href:a.url||"#",onClick:t=>{a.url||t.preventDefault()},children:[a.urlLabel||"Visit site"," →"]})}),e.jsx("div",{className:"project-detail-meta-row",style:{display:"flex",alignItems:"flex-end",gap:"5vw"},children:[{label:"Year",value:a.year},{label:"Role",value:a.role}].map(t=>e.jsxs("div",{className:`project-detail-meta-${t.label.toLowerCase()}`,style:{display:"flex",flexDirection:"column",gap:"0.3rem"},children:[e.jsx("span",{style:{fontSize:"var(--type-label)",fontWeight:600,letterSpacing:"0.22em",lineHeight:1.75,textTransform:"uppercase",color:"rgba(242,238,231,0.6)"},children:t.label}),e.jsx("span",{style:{fontSize:"var(--type-label)",fontWeight:600,letterSpacing:"0.22em",lineHeight:1.75,textTransform:"uppercase",color:"#F2EEE7"},children:t.value})]},t.label))})]})}),e.jsxs("section",{className:"mfx-expand-section",style:{position:"relative",zIndex:2,display:"grid",gridTemplateColumns:"minmax(0, 1.2fr) minmax(0, 2fr)",gap:"4vw",alignItems:"start",padding:"10vh max(8vw, env(safe-area-inset-right)) max(18vh, env(safe-area-inset-bottom)) max(8vw, env(safe-area-inset-left))",boxSizing:"border-box"},children:[e.jsxs("div",{className:"mfx-expand-body",style:{maxWidth:"60ch",boxSizing:"border-box",position:"sticky",top:"14vh"},children:[e.jsx("p",{style:{fontSize:"var(--type-body)",lineHeight:1.75,fontWeight:400,color:"#F2EEE7",margin:"0 0 3rem"},children:a.lede}),(a.text||[]).map((t,i)=>e.jsx("p",{style:{fontSize:"var(--type-label)",fontWeight:600,letterSpacing:"0.22em",lineHeight:1.75,textTransform:"uppercase",color:"rgba(242,238,231,0.78)",margin:"0 0 1.5rem"},children:t},i)),e.jsx("a",{href:"/work.html",onClick:t=>{t.preventDefault(),n()},style:{display:"inline-flex",alignItems:"center",gap:"0.6rem",marginTop:"2rem",fontSize:"var(--type-label)",fontWeight:600,letterSpacing:"0.22em",lineHeight:1.75,textTransform:"uppercase",color:"#F2EEE7",textDecoration:"none"},children:"← Back to projects"})]}),e.jsx("div",{className:"mfx-masonry",children:e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"1rem",alignItems:"start"},children:s.map((t,i)=>e.jsx("div",{className:"mfx-masonry-col",style:{display:"flex",flexDirection:"column",gap:"1.2rem",marginTop:i===1?"9vh":0},children:t.map((o,d)=>e.jsx("img",{src:o,alt:"",draggable:!1,loading:"lazy",decoding:"async",style:{width:"100%",height:"auto",objectFit:"cover",display:"block",borderRadius:4}},d))},i))})})]})]})}const c=[{slug:"sriranga",src:"/media/sriranga.jpg",alt:"Sriranga Organics",title:`Sriranga
Organics`,category:"Branding · Organic Foods",year:"2026",role:"Brand Identity",client:"Sriranga Organics",url:"https://sriranga-organics.vercel.app/",gallery:["/media/sriranga-1.png","/media/sriranga-2.png","/media/sriranga-3.png","/media/sriranga-4.png","/media/sriranga-5.png","/media/sriranga-6.png","/media/sriranga-7.png"],lede:"A heritage organic foods brand reimagined for a new generation of conscious shoppers.",text:["Sriranga Organics is rooted in generational farming practice. The identity reaches back into that lineage while speaking to a modern retail shelf — a wordmark drawn with warmth, a paper-forward packaging system, and a colour story drawn from the land itself.","Every touchpoint is designed to feel hand-considered, never industrial."]},{slug:"rutam",src:"/media/hahah.jpg",alt:"Rutam Naturals",title:`Rutam
Naturals`,category:"Branding · Natural Products",year:"2026",role:"Brand Identity",client:"Rutam Naturals",url:"https://neo-rutam-87uz.vercel.app/",gallery:["/media/rutam-1.png","/media/rutam-2.png","/media/rutam-3.png","/media/rutam-4.png","/media/rutam-5.png"],lede:"A natural-products brand built on restraint, texture, and an honest material story.",text:["Rutam Naturals needed a brand that could carry across soaps, oils, and botanicals without losing itself. We built a system around a single drawn mark and a quietly confident typographic voice.","The packaging uses uncoated stock and a restrained palette so the product itself does the talking."]},{slug:"shin",src:"/media/shin.jpg",alt:"SHIN",title:"SHIN",category:"AI · Memory Layer",year:"2026",role:"—",client:"Mugen Studio",url:"https://the-shin-experience.vercel.app/",gallery:["/media/shin-1.png","/media/shin-2.png","/media/shin-3.png","/media/shin-4.png"],lede:"A persistent memory layer for autonomous agents — built in-house at Mugen Studio.",text:["SHIN is an in-house research effort: a memory substrate that lets agents recall, reconcile, and reason across long horizons. The product surface is designed to make an inherently abstract system feel legible.","Identity, product UI, and documentation were designed together as a single conversation."]},{slug:"alphapro",src:"/media/alphapro-cover.png",alt:"AlphaPro Fitness",title:"AlphaPro",category:"Branding · Fitness",year:"2026",role:"Brand Identity",client:"AlphaPro Fitness",url:"https://alphaprofitness.in/",gallery:["/media/alphapro-1.png","/media/alphapro-2.png","/media/alphapro-3.png","/media/alphapro-4.png","/media/alphapro-5.png","/media/alphapro-6.png"],lede:"A high-energy fitness brand built around one promise: train like a pro, build like an alpha.",text:["AlphaPro Fitness needed an identity that could carry the force of a 4,500 sq.ft training floor and the discipline of eight foundational pillars of fitness. The system pairs an assertive wordmark with a direct, no-excuses voice.","From the first free hour to membership, every touchpoint is built to make the next step feel obvious."]},{slug:"emperorlegacy",src:"/media/emperorlegacy-cover.png",alt:"Emperor Legacy",title:`Emperor
Legacy`,category:"Branding · Digital Marketing",year:"2026",role:"Brand & Social",client:"Emperor Legacy",url:"https://www.instagram.com/emperorlegacy__/?hl=en",urlLabel:"View Instagram",gallery:["/media/emperorlegacy-1.png","/media/emperorlegacy-2.png","/media/emperorlegacy-3.png"],lede:"A complete brand and social presence built to be recognised in the feed before a word is read.",text:["For Emperor Legacy we handled branding, graphic design, and the full social system — post creation, grid design, influencer collaborations, and digital marketing.","Every asset is built to hold together as one visual language across the feed, from a single post to the whole grid."]},{slug:"sanjivani",src:"/media/sanjivani-cover.png",alt:"Project Sanjivani",title:`Project
Sanjīvani`,category:"Product · Social Impact",year:"2026",role:"Product Design",client:"Project Sanjīvani",url:"https://project-sanjivani.vercel.app/",gallery:["/media/sanjivani-1.png","/media/sanjivani-2.png","/media/sanjivani-3.png","/media/sanjivani-4.png","/media/sanjivani-5.png","/media/sanjivani-6.png","/media/sanjivani-7.png","/media/sanjivani-8.png","/media/sanjivani-9.png"],lede:"Making health a life skill — a student-led initiative that helps young people read, respond, and decide with confidence.",text:["Project Sanjīvani turns health information into something young people can actually use: clear awareness, practical readiness, and guidance they can carry into real situations.","The site is built around the stuff they don’t teach you — community, education, and honest conversations with healthcare professionals."]}];function y(a){return c.find(n=>n.slug===a)||null}export{u as P,y as g,c as p};
