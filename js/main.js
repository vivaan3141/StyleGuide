
"use strict";
var TEMPLATES=[
{id:"retro",name:"Retro Terminal",tag:"games",aa:"Aa",aaFont:"'VT323',monospace",
 tagline:"A dark pixel world with a ruler running down it.",
 kicker:"RARE-ANSWER TRIVIA",previewTitle:"MAKE YOUR OWN GAME",previewBtn:"START THE DIVE",
 fonts:{display:"VT323",body:"VT323 (minimum 19px)",mono:"VT323"},
 palette:[{name:"--bg",hex:"#050A14",role:"page"},{name:"--surface",hex:"#0A1323",role:"panels"},{name:"--text",hex:"#D9F2FF",role:"text"},{name:"--dim",hex:"#7FA6BD",role:"labels"},{name:"--accent",hex:"#37E0FF",role:"primary action"},{name:"--accent-2",hex:"#FF5D8F",role:"rare highlights"},{name:"--border",hex:"#24405E",role:"borders"}],
 radius:"0px square everywhere",shadow:"Hard offset only: 5px 5px 0 #000. Pressed = translate(3px,3px).",
 density:"balanced",corners:"square",motion:"lively",
 signature:"Pixel sprites animate in two-frame stepped swaps, bubbles rise, a depth ruler tracks progress down the right edge. CRT scanlines at low opacity.",
 bans:["No emojis — draw pixel sprites","No rounded corners, soft shadows or glass","No paragraph under every heading"],
 preview:{bg:"linear-gradient(180deg,#0B2A44,#050A14)",ink:"#D9F2FF",muted:"#7FA6BD",accent:"#37E0FF",btnInk:"#03141C",font:"'VT323',monospace",radius:"0",border:"#24405E",scan:true,cursor:true}},
{id:"drafting",name:"Drafting Table",tag:"dev tools",aa:"Aa",aaFont:"'Archivo',sans-serif",
 tagline:"A marked-up proof sheet: graph paper, rulers, red pencil.",
 kicker:"SPECIMEN NO. 01",previewTitle:"Decide before you prompt",previewBtn:"Build my prompt",
 fonts:{display:"Archivo (800–900)",body:"Archivo (400–600)",mono:"IBM Plex Mono"},
 palette:[{name:"--paper",hex:"#E9EDF0",role:"page"},{name:"--surface",hex:"#FBFCFD",role:"panels"},{name:"--ink",hex:"#10161F",role:"text, borders"},{name:"--accent",hex:"#1D3FBF",role:"primary action"},{name:"--highlight",hex:"#FFD23F",role:"highlighter, sparingly"},{name:"--red-pencil",hex:"#D93A2B",role:"annotations only"}],
 radius:"0px sharp; hairline rules, not cards",shadow:"Hard offset on one object per screen: 6px 6px 0 ink.",
 density:"balanced",corners:"square",motion:"subtle",
 signature:"A red-pencil line draws itself across the cliché being crossed out; a highlighter stroke sweeps behind the one phrase that matters.",
 bans:["No purple, decorative gradients or glow blobs","No rounded-card grid","No cream-and-serif editorial look"],
 preview:{bg:"#E9EDF0",ink:"#10161F",muted:"#3A4453",accent:"#1D3FBF",btnInk:"#FFFFFF",font:"'Archivo',sans-serif",radius:"0",border:"#10161F",grid:true}},
{id:"swiss",name:"Swiss Grid",tag:"portfolios",aa:"Aa",aaFont:"'Archivo',sans-serif",
 tagline:"Grotesque type, red and black, everything on the grid.",
 kicker:"EST. 2026",previewTitle:"Form follows the grid",previewBtn:"View work",
 fonts:{display:"Archivo (700–900)",body:"Archivo (400–500)",mono:"IBM Plex Mono"},
 palette:[{name:"--bg",hex:"#FFFFFF",role:"page"},{name:"--ink",hex:"#111111",role:"text"},{name:"--accent",hex:"#E30613",role:"red, rationed"},{name:"--grey",hex:"#6B6B6B",role:"secondary"},{name:"--wash",hex:"#F2F2F2",role:"rare fill"}],
 radius:"0px; flush left, nothing centred",shadow:"None. Space, alignment, one heavy rule.",
 density:"airy",corners:"square",motion:"none",
 signature:"An oversized numeral or red bar is the only graphic event, sliding in on the grid — never fading, never bouncing.",
 bans:["No serif newspaper columns","No shadows, rounded corners or centred hero","Red is rationed: two red things means one is wrong"],
 preview:{bg:"#FFFFFF",ink:"#111111",muted:"#6B6B6B",accent:"#E30613",btnInk:"#FFFFFF",font:"'Archivo',sans-serif",radius:"0",border:"#111111",bar:true}},
{id:"workshop",name:"Warm Workshop",tag:"maker tools",aa:"Aa",aaFont:"'Zilla Slab',serif",
 tagline:"Wood, paper and ink. Made by a person.",
 kicker:"FROM THE WORKBENCH",previewTitle:"Built by hand, kept by habit",previewBtn:"Start today",
 fonts:{display:"Zilla Slab (600–700)",body:"IBM Plex Sans (400–600)",mono:"IBM Plex Mono"},
 palette:[{name:"--paper",hex:"#F3EDE2",role:"page"},{name:"--surface",hex:"#FCF8F0",role:"panels"},{name:"--ink",hex:"#26221C",role:"text"},{name:"--accent",hex:"#2F5D3A",role:"primary action"},{name:"--wood",hex:"#8A5A33",role:"rules, marks"},{name:"--line",hex:"#D8CBB4",role:"hairlines"}],
 radius:"6px controls, 10px panels",shadow:"One warm soft shadow under floating panels; buttons get a 2px bottom edge.",
 density:"balanced",corners:"slight",motion:"subtle",
 signature:"A stamped mark or hand-drawn underline appears on completion — a pencil tick in a notebook.",
 bans:["No terracotta-on-cream editorial look","No stock illustrations","No fake testimonials"],
 preview:{bg:"#F3EDE2",ink:"#26221C",muted:"#6E6252",accent:"#2F5D3A",btnInk:"#FCF8F0",font:"'Zilla Slab',serif",radius:"8px",border:"#D8CBB4"}},
{id:"pixel",name:"Pixel World",tag:"retro games",aa:"Aa",aaFont:"'Silkscreen',monospace",
 tagline:"Limited palette, chunky borders, stepped everything.",
 kicker:"INSERT COIN",previewTitle:"A tiny world, fully committed",previewBtn:"PLAY",
 fonts:{display:"Silkscreen (700)",body:"IBM Plex Mono (400–600)",mono:"IBM Plex Mono"},
 palette:[{name:"--bg",hex:"#1A1C2C",role:"page"},{name:"--surface",hex:"#29366F",role:"panels"},{name:"--text",hex:"#F4F4F4",role:"text"},{name:"--accent",hex:"#FFCD75",role:"primary action"},{name:"--accent-2",hex:"#B13E53",role:"danger, rare marks"},{name:"--green",hex:"#38B764",role:"success"}],
 radius:"0px; chunky 3px borders",shadow:"Hard offset: 4px 4px 0 #000.",
 density:"balanced",corners:"square",motion:"lively",
 signature:"Sprites swap in two frames on stepped timing; screens change like levels; the score ticks digit by digit.",
 bans:["No smooth easing — stepped only","No colours outside the palette","No emoji sprites — draw the sprite"],
 preview:{bg:"#1A1C2C",ink:"#F4F4F4",muted:"#94B0C2",accent:"#FFCD75",btnInk:"#1A1C2C",font:"'Silkscreen',monospace",radius:"0",border:"#000000",checker:true}},
{id:"quiet",name:"Quiet Product",tag:"dashboards",aa:"Aa",aaFont:"'IBM Plex Sans',sans-serif",
 tagline:"Restraint with a point of view.",
 kicker:"OVERVIEW — 30 DAYS",previewTitle:"The numbers, without the noise",previewBtn:"Export report",
 fonts:{display:"IBM Plex Sans (600–700)",body:"IBM Plex Sans (400–500)",mono:"IBM Plex Mono, tabular"},
 palette:[{name:"--bg",hex:"#F7F7F5",role:"page"},{name:"--surface",hex:"#FFFFFF",role:"panels"},{name:"--ink",hex:"#1C1E21",role:"text"},{name:"--muted",hex:"#65676B",role:"secondary"},{name:"--border",hex:"#E4E4E0",role:"hairlines"},{name:"--accent",hex:"#0F766E",role:"primary action only"}],
 radius:"8px controls, 12px panels",shadow:"Only on things that float. Hairlines elsewhere.",
 density:"dense",corners:"slight",motion:"subtle",
 signature:"Numbers tick to new values with tabular figures; the one chart is drawn from real data.",
 bans:["No gradients, card soup or icon-in-a-box rows","No fake sparklines or stats","No purple button — restraint is not the default"],
 preview:{bg:"#F7F7F5",ink:"#1C1E21",muted:"#65676B",accent:"#0F766E",btnInk:"#FFFFFF",font:"'IBM Plex Sans',sans-serif",radius:"10px",border:"#E4E4E0"}}
];
var STANDARD_BANS=[
"Purple, indigo or blue-to-violet gradients — on buttons, heroes or text",
"Inter, Roboto or Arial as the unnamed default font",
"A centred hero with two buttons, a logo strip, then three identical feature cards",
"A rounded card around every section, and cards inside cards",
"Emoji as icons or bullets; generic bolt / shield / rocket / sparkle icons",
"Glowing blurred blobs, glassmorphism, neon glow as decoration",
"An ALL-CAPS eyebrow label above every heading",
"Fake stats, fake testimonials, generated avatar rows",
"The same spacing everywhere, so nothing is grouped and nothing stands apart",
"Everything fading and sliding up on scroll; an arrow on every button",
"Copy that could sell anything: supercharge, seamless, elevate, unlock, all-in-one platform for modern teams",
"Cream background + high-contrast serif + terracotta, or near-black + one neon accent (the newer defaults)"];
var TYPE_INFO={
game:{label:"a game",action:"start playing — the first screen is playable or one tap from it",
 layout:["Title / start screen — the world, the name, one big start action","Setup — the few choices that matter, as chunky selectable options","Play screen — the game fills the screen; score and progress always visible","Result / reveal — the payoff, then play-again or share"],
 signature:"The score moment: stamp the result on screen (scale 2.1 → 1, slight rotation, ~450ms, spring) and move the progress marker in the same beat.",
 states:"Name win, lose, tie, time-up and invalid-move states. Timers pause while anything loads."},
tool:{label:"a tool",action:"do the main job — primary input and live result on the first screen, no marketing hero in front",
 layout:["The tool itself — input one side, live result the other (stacked on phone)","Presets — one tap fills the form so it works immediately","Output actions — copy, download, share, each confirmed visibly","Supporting sections below — supporting, not leading"],
 signature:"The result updates live as input changes; the changed line flashes once so the eye lands on it.",
 states:"Output is never blank: show a sensible example by default. Copy confirms in place."},
dashboard:{label:"a dashboard",action:"read the state of things at a glance — the key number is the biggest thing on screen",
 layout:["Header strip — what this is, time range, one primary action","Key numbers — three to five, tabular, each with change and period","Main table or chart — real data, no decorative sparklines","Detail view — a row opens the thing itself"],
 signature:"On refresh, numbers tick with tabular figures so nothing jitters; changed rows mark once, briefly.",
 states:"Empty = one sentence + one action. Loading = skeletons shaped like the data. Errors say what to do next."},
landing:{label:"a landing page",action:"understand the offer and take the one action — single job, single primary button",
 layout:["Opening — the product itself, working or pictured for real, one plain sentence","Proof — real screenshots, numbers, names; none yet means leave it out","How it works — numbered steps with specifics","Price / terms — plainly, table if comparing","Final action — the same primary button, no gradient banner"],
 signature:"The opening shows the actual product doing its job, not an illustration of people pointing at charts.",
 states:"Every button does what its label says. Forms validate inline in plain words."},
portfolio:{label:"a portfolio",action:"judge the work fast — strongest project visible without scrolling, contact never hidden",
 layout:["Opening — name, one plain sentence, contact links, strongest work","Project index — a ruled list; name, year, one specific line each","Project detail — what it is, how it works, real screenshots or code","About / record — awards and roles as a plain dated list"],
 signature:"Hovering a project row previews its real screenshot beside the index. No carousel.",
 states:"Every link goes somewhere real. No placeholder projects or skill-bar percentages."},
store:{label:"a store",action:"find a product and buy it — price, photo and buy action never more than one tap apart",
 layout:["Product index — real photos, name, price, one line of specifics","Product page — photos, price, options, delivery and returns in plain words","Cart — line items, totals including delivery, no surprise fees","Checkout — fewest fields possible, errors named inline"],
 signature:"Add-to-cart moves the item into the cart count with short physical motion; total updates in the same beat.",
 states:"Out of stock shows on the index, not at checkout."},
other:{label:"an app",action:"do the main thing on the first screen, not after a tour",
 layout:["Main screen — primary action and its result, above everything","Supporting screens — one job each, plain names","Settings / about — last, small, honest"],
 signature:"One concrete moment with timing, repeated every time the main action completes. Pick it now.",
 states:"Empty, loading, error, hover, focus and disabled for every interactive element."}};
var TOOL_INFO={
lovable:{name:"Lovable",framing:function(t){return["You are building the whole app in Lovable.","Before any screen, save the visual system in section 2 as project Knowledge (or design.md) and follow it everywhere. Do not substitute your defaults for anything it names.","Pages, in order: "+t.layout.map(function(s){return s.split(" — ")[0];}).join(" → ")+". For each, say what data it needs and where it lives before building it.","One page at a time; show me each before continuing. Re-read the visual system whenever you start a new area."];}},
cursor:{name:"Cursor",framing:function(){return["You are working in this repo in Cursor. Read the existing global stylesheet, tokens and components first; reuse what exists.","Put section 2 into the global stylesheet as CSS custom properties, then build against those variables only. No raw hex in components, no new colours without asking.","Do not create a second button, card or input if one exists. Keep changes small enough to review as one diff."];}},
v0:{name:"v0",framing:function(t){return["You are building in v0, one screen at a time. Start with the main screen only: "+t.layout[0].split(" — ")[0]+".","Stack: React + Tailwind. Define section 2 colours as CSS variables and fonts by name in code before styling. Do not blend in your default palette.","Treat this brief as the design system for every generation; I will paste it again for the next screen."];}},
bolt:{name:"Bolt",framing:function(){return["You are building in Bolt. Front end first, with realistic local state, so design can be judged alone.","List separately what genuinely needs a backend (accounts, saved data, payments). Do not fake one; do not add auth before the main screen works.","Keep section 2 in one tokens file and reference it by name in every later prompt."];}},
Muse:{name:"Muse",framing:function(){return["Build this as one complete, working piece. Section 2 is the brief, not decoration.","Before reporting done: screenshot desktop and phone, click every control, check against section 2 and section 6. Fix what you find; report what you verified by clicking versus reading code.","Where this brief conflicts with your defaults, this brief wins."];}},
replit:{name:"Replit",framing:function(t){return["You are building the whole app in Replit with a live preview.","Keep section 2 in one tokens/theme file. Pages, in order: "+t.layout.map(function(s){return s.split(" — ")[0];}).join(" → ")+".","Check phone width after every screen. No horizontal scrolling; tap targets at least 44px."];}},
generic:{name:"your builder",framing:function(){return["Lock section 2 as named tokens before any screen. Do not substitute defaults for anything it names.","Main screen first, show it, then continue. Re-read this brief for every new area — long conversations drift."];}}};
var CORNERS={square:"Square corners (0px) everywhere — buttons, inputs, panels, images. No exceptions.",
slight:"Slightly rounded by role: 8px controls, 12px panels. Two radii total, never pill cards.",
pill:"Pill controls (999px), square or 12px panels. Pills are for buttons and tags only."};
var DENSITY={airy:"Airy. Large type, few elements per screen, space separates. If a section needs a box, the layout is wrong.",
balanced:"Balanced. Space between groups clearly larger than space inside them. Scale only: 4, 8, 12, 16, 24, 32, 48.",
dense:"Dense but calm. Tables and lists over cards. Scale only: 4, 8, 12, 16, 24, 32. Tap targets stay 44px+."};
var MOTION={none:"No decorative motion. Instant state changes; only the signature moment moves. Respect prefers-reduced-motion.",
subtle:"Subtle and physical: 150–250ms, one spring easing cubic-bezier(.34,1.45,.64,1). No fade-and-slide on scroll. Respect prefers-reduced-motion.",
lively:"Lively but purposeful: spring easing, stepped timing where the world calls for it, motion shows cause and effect. Respect prefers-reduced-motion."};
var TONE={plain:"Plain and specific. Buttons say what they do. Every number real or removed.",
playful:"Playful but concrete. Jokes allowed; filler is not. Buttons still say exactly what they do.",
technical:"Technical and exact. Real names, units, state. No marketing words, including empty states.",
warm:"Warm and human, like the person who made it explaining it. Still specific."};
var PRESETS={
business:{what:"a website for a local plumbing company — online booking, upfront prices, service area, reviews from real customers",
 rough:"make a website for my plumbing business with online booking, modern and clean",
 type:"landing",tool:"lovable",style:"workshop",audience:"homeowners with a leak deciding who to call in two minutes",
 density:"balanced",corners:"slight",motion:"subtle",tone:"warm"},
store:{what:"an online store for handmade candles — small batches, scent notes, gift wrapping, a subscription option",
 rough:"online store for my candle brand, minimal aesthetic, product grid and checkout",
 type:"store",tool:"bolt",style:"swiss",audience:"gift buyers who want it to look considered, not mass-produced",
 density:"airy",corners:"square",motion:"subtle",tone:"plain"},
app:{what:"a landing page for a budgeting app — waitlist signup, pricing, screenshots of the actual app doing its job",
 rough:"landing page for my budgeting app, modern SaaS design with a pricing section",
 type:"tool",tool:"cursor",style:"quiet",audience:"people burned by three budgeting apps that nagged them daily",
 density:"balanced",corners:"slight",motion:"subtle",tone:"plain"}};
var TELLS=[
{t:"Purple or indigo gradient",fix:"Replace every gradient with one flat accent from a locked palette of four hex values. Energy comes from type size or a real image."},
{t:"Default font everywhere",fix:"Name a display typeface with a voice plus one plain body face. Headings at least 2.5x body size."},
{t:"Centred hero, two buttons, logo strip",fix:"Open with the product itself — working, pictured, or interactive — left-aligned, one sentence, one action. Delete fake logo strips."},
{t:"Three identical feature cards",fix:"Break the grid: numbered prose list, asymmetric 2+1, or a table. Weight matches importance."},
{t:"A rounded card around everything",fix:"Separate with space and hairline rules. Panels only for genuine single objects. Shadows only on things that float."},
{t:"Emoji or generic icons",fix:"Remove them. Draw the specific mark, use a real screenshot, or type alone."},
{t:"Copy that could sell anything",fix:"Rewrite headlines to say what this does, for whom. Buttons say what they do. Delete sentences that fit another product."},
{t:"Fake stats or testimonials",fix:"Remove them. Real numbers, a named real quote, or nothing."},
{t:"Glowing blobs or glassmorphism",fix:"Delete the decoration. Put visual interest in one chosen place: colour block, huge number, real image, drawn scene."},
{t:"ALL-CAPS eyebrow above every heading",fix:"Number sections, label in the margin, or drop labels. One device with intent, not a reflex."},
{t:"Same spacing everywhere",fix:"Spacing scale 4, 8, 12, 16, 24, 32, 48. Space between groups larger than space inside them."},
{t:"Everything fades up on scroll",fix:"Motion only for cause and effect: hover, pressed, one signature moment. Remove scroll reveals and decorative arrows."}];
var RULES=["Decide before you prompt","Adjectives are not direction","Name the typeface","One accent, used rarely","Ban the defaults out loud","A card is for one object","Generic copy sells nothing","Pick one world. Stay in it","Specify states, not screens","Audit against your decisions"];

var state={what:"",rough:"",type:"game",tool:"lovable",style:"retro",audience:"",density:"balanced",corners:"square",motion:"lively",tone:"playful"};
function tpl(){for(var i=0;i<TEMPLATES.length;i++)if(TEMPLATES[i].id===state.style)return TEMPLATES[i];return TEMPLATES[0];}
function $(id){return document.getElementById(id);}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}

function visualSystem(t){
 var L=["Direction: "+t.name+" — "+t.tagline,
 "Type: display \""+t.fonts.display+"\"; body \""+t.fonts.body+"\"; mono/labels \""+t.fonts.mono+"\". Headings 2.5x+ body size, tight display tracking, tabular numbers.",
 "Colour tokens — only these, as CSS custom properties. No new colours; ask first:"];
 t.palette.forEach(function(c){L.push("  "+c.name+": "+c.hex+"  ("+c.role+")");});
 L.push("Accent rule: under a tenth of any screen — primary action and key number only.");
 L.push("Corners: "+CORNERS[state.corners]);
 L.push("Shadow: "+t.shadow);
 L.push("Density: "+DENSITY[state.density]);
 L.push("Motion: "+MOTION[state.motion]);
 return L.join("\n");}
function styleBlock(t){
 return "STYLE BLOCK — "+t.name.toUpperCase()+"\nPaste at the start of a build, or save as design.md / project Knowledge. Do not substitute defaults for anything it names.\n\n"+
 visualSystem(t)+"\n\nSignature: "+t.signature+"\n\nNever use:\n"+
 STANDARD_BANS.concat(t.bans).map(function(b){return "- "+b;}).join("\n")+
 "\n\nCopy: "+TONE[state.tone]+"\nPhone: stack in order, primary action reachable, no horizontal scrolling, 44px+ tap targets.\nAudit before done: screenshot desktop + phone, compare against these tokens, list defaults that crept back, fix that list.";}
function buildPrompt(){
 var t=tpl(),info=TYPE_INFO[state.type],tool=TOOL_INFO[state.tool];
 var what=state.what.trim(),rough=state.rough.trim(),aud=state.audience.trim(),out=[];
 out.push("Build "+(what||"[one plain sentence: the thing itself, not adjectives about it]")+".");
 out.push("");
 tool.framing(info).forEach(function(l){out.push(l);});
 if(rough){out.push("");out.push("MY IDEA, IN MY WORDS (keep this intent):");out.push("\""+rough+"\"");}
 out.push("");out.push("1. PURPOSE");
 out.push("- What it is: "+(what||"[one plain sentence]")+" — "+info.label+".");
 out.push("- Who it is for: "+(aud||"[name the actual people — \"everyone\" is how filler starts]")+".");
 out.push("- Main action: "+info.action+".");
 out.push("- Features that don't serve that action go below the fold or get cut. Ask before adding unrequested features.");
 out.push("");out.push("2. VISUAL SYSTEM — lock before any screen");out.push(visualSystem(t));
 out.push("");out.push("3. LAYOUT — in order, one job each");
 info.layout.forEach(function(s,i){out.push((i+1)+". "+s+".");});
 out.push("Phone: stack in the same order, primary action thumb-reachable, no horizontal scrolling, 44px+ tap targets, labels never cover content.");
 out.push("");out.push("4. BEHAVIOUR AND STATES");
 out.push("- Every control does what its label says, immediately. No decorative buttons, dead links or fake success.");
 out.push("- Empty: one plain sentence + the one action that fills it.");
 out.push("- Loading: progress in the shape of the thing loading; words if it takes over a couple of seconds. Never a blank screen.");
 out.push("- Errors: what failed + what to do next, beside the thing that failed. Inline form validation.");
 out.push("- Hover, focus-visible, pressed, disabled on everything interactive. Visible focus ring.");
 out.push("- "+info.states);
 out.push("");out.push("5. SIGNATURE MOMENT");
 out.push(info.signature);
 out.push("In this world: "+t.signature);
 out.push("One signature moment, repeated. Not five competing effects.");
 out.push("");out.push("6. NEVER USE — banned by name");
 STANDARD_BANS.concat(t.bans).forEach(function(b){out.push("- "+b+".");});
 out.push("Banning one default slides you to the next, so this list is complete on purpose. Reaching for a look not in section 2? Use section 2.");
 out.push("");out.push("7. COPY RULES");
 out.push(TONE[state.tone]);
 out.push("Write actual headings, buttons, empty states and errors. No lorem ipsum, placeholder testimonials or invented statistics. Missing real content = marked slot + tell me, never invent it.");
 out.push("");out.push("8. AUDIT BEFORE DONE");
 out.push("Screenshot desktop and phone. Compare token by token: fonts "+t.fonts.display.split(" (")[0]+" + "+t.fonts.body.split(" (")[0]+", only the listed hex values, corner rule held, accent under a tenth.");
 out.push("Check section 6 item by item; list what crept back; fix it before showing me. Click every control. Report verified-by-clicking separately from read-in-code.");
 return out.join("\n");}
function counts(tx){return tx.trim().split(/\s+/).filter(Boolean).length+" words · "+tx.length+" chars";}
var flashTimer=null;
function refresh(){
 var p=buildPrompt();
 $("promptOut").textContent=p;var cEl=$("counts");if(cEl)cEl.textContent=counts(p);
 var panel=$("outPanel");
 if(panel&&!flashTimer){panel.classList.add("flash");flashTimer=setTimeout(function(){panel.classList.remove("flash");flashTimer=null;},320);}
}
function copyText(text,btn,noteEl){
 function done(){var old=btn.textContent;btn.textContent="Copied ✓";btn.classList.add("copied");
  if(noteEl)noteEl.textContent="paste into "+TOOL_INFO[state.tool].name;
  setTimeout(function(){btn.textContent=old;btn.classList.remove("copied");if(noteEl)noteEl.textContent="";},2200);}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fb();});}else fb();
 function fb(){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");done();}catch(e){if(noteEl)noteEl.textContent="copy it manually";}
  document.body.removeChild(ta);}
}

/* style picker + templates */
function renderStylePick(){
 $("stylePick").innerHTML=TEMPLATES.map(function(t){
  return '<button type="button" class="style-opt" data-style="'+t.id+'" aria-pressed="'+(state.style===t.id)+'">'+
  '<span class="aa" style="font-family:'+t.aaFont+'">'+t.aa+'</span><span class="nm">'+t.name+'</span>'+
  '<span class="dots">'+t.palette.slice(0,4).map(function(c){return '<i style="background:'+c.hex+'"></i>';}).join("")+'</span></button>';}).join("");
 Array.prototype.forEach.call($("stylePick").querySelectorAll("[data-style]"),function(b){
  b.addEventListener("click",function(){setStyle(b.getAttribute("data-style"),true);});});
}
function previewHTML(t){
 var p=t.preview,deco="";
 if(p.scan)deco='<span style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px);pointer-events:none"></span>';
 if(p.grid)deco='<span class="pv-gridbg" style="position:absolute;inset:0;background:linear-gradient(rgba(29,63,191,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(29,63,191,.13) 1px,transparent 1px);background-size:22px 22px;pointer-events:none"></span>';
 if(p.bar)deco='<span class="pv-bar" style="position:absolute;left:0;top:0;bottom:0;width:14px;background:#E30613"></span>';
 if(p.checker)deco='<span class="pv-checker" style="position:absolute;right:16px;top:16px;width:52px;height:52px;background:repeating-conic-gradient(#FFCD75 0% 25%,#B13E53 0% 50%) 0 0/18px 18px;border:3px solid #000"></span>';
 return '<div class="tpl-preview anim-'+t.id+'" style="background:'+p.bg+';color:'+p.ink+'">'+deco+
 '<div style="position:relative;'+(p.bar?'padding-left:16px':'')+'">'+
 ''+
 '<div class="pv-title" style="font-family:'+p.font+'">'+t.previewTitle+(p.cursor?'<span class="pv-cursor" style="background:'+p.accent+'"></span>':'')+'</div>'+
 '<div class="pv-line" style="background:'+p.ink+';width:72%"></div>'+
 '<div class="pv-line" style="background:'+p.ink+';width:52%"></div>'+
 '<span class="pv-btn" style="background:'+p.accent+';color:'+p.btnInk+';border-radius:'+p.radius+';font-family:'+p.font+';border:2px solid '+p.border+'">'+t.previewBtn+'</span>'+
 '</div></div>';}
function renderTemplates(){
 $("tplGrid").innerHTML=TEMPLATES.map(function(t,i){
  return '<article class="tpl" style="animation-delay:'+(i*80)+'ms">'+previewHTML(t)+
  '<div class="tpl-body"><h3>'+t.name+'</h3><span class="tpl-tag">'+t.tag+'</span>'+'<p class="tpl-type">'+t.fonts.display.split(" (")[0]+' / '+t.fonts.body.split(" (")[0]+'</p>'+
  '<div class="swatches">'+t.palette.map(function(c){return '<span class="sw"><i style="background:'+c.hex+'"></i>'+c.hex+'</span>';}).join("")+'</div>'+
  '<div class="tpl-actions"><button type="button" class="btn btn-primary btn-small" data-use="'+t.id+'">Use</button>'+
  '<button type="button" class="btn btn-small" data-copytpl="'+t.id+'">Copy</button></div></div></article>';}).join("");
 Array.prototype.forEach.call($("tplGrid").querySelectorAll("[data-use]"),function(b){
  b.addEventListener("click",function(){
   setStyle(b.getAttribute("data-use"),true);
   location.hash="#/";
   setTimeout(function(){$("improver").scrollIntoView({behavior:"smooth"});},60);
  });});
 Array.prototype.forEach.call($("tplGrid").querySelectorAll("[data-copytpl]"),function(b){
  b.addEventListener("click",function(){
   var t=TEMPLATES.filter(function(x){return x.id===b.getAttribute("data-copytpl");})[0];
   var saved=state.style;state.style=t.id;copyText(styleBlock(t),b,null);state.style=saved;});});
}
function setStyle(id,defaults){
 state.style=id;
 if(defaults){var t=tpl();state.density=t.density;state.corners=t.corners;state.motion=t.motion;syncSegs();}
 renderStylePick();refresh();}
function syncSegs(){
 Array.prototype.forEach.call(document.querySelectorAll("[data-seg]"),function(seg){
  var key=seg.getAttribute("data-seg");
  Array.prototype.forEach.call(seg.querySelectorAll("button"),function(b){
   b.setAttribute("aria-pressed",String(b.getAttribute("data-val")===state[key]));});});}
function syncForm(animate){
 $("fWhat").value=state.what;$("fRough").value=state.rough;
 $("fType").value=state.type;$("fTool").value=state.tool;$("fAudience").value=state.audience;
 syncSegs();renderStylePick();refresh();
 if(animate){Array.prototype.forEach.call($("improverForm").querySelectorAll(".field"),function(f,i){
  setTimeout(function(){f.classList.remove("flash");void f.offsetWidth;f.classList.add("flash");},i*70);});}
}
function loadPreset(name){
 var p=PRESETS[name];if(!p)return;
 state.what=p.what;state.rough=p.rough;state.type=p.type;state.tool=p.tool;state.style=p.style;
 state.audience=p.audience;state.density=p.density;state.corners=p.corners;state.motion=p.motion;state.tone=p.tone;
 Array.prototype.forEach.call(document.querySelectorAll("[data-preset]"),function(b){
  b.setAttribute("aria-pressed",String(b.getAttribute("data-preset")===name));});
 syncForm(true);}

/* rules */
function renderRules(){
 $("rulesList").innerHTML=RULES.map(function(r,i){
  return '<div class="rule rv"><span class="rn">'+String(i+1).padStart(2,"0")+'</span><h3>'+r+'.</h3></div>';}).join("");}

/* audit */
function renderTells(){
 $("tells").innerHTML=TELLS.map(function(t,i){
  return '<label class="tell"><input type="checkbox" data-tell="'+i+'" aria-label="'+t.t+'"><span>'+t.t+'</span></label>';}).join("");
 $("meter").innerHTML=TELLS.map(function(){return "<i></i>";}).join("");
 Array.prototype.forEach.call($("tells").querySelectorAll("input"),function(c){
  c.addEventListener("change",refreshAudit);});}
function fixPrompt(ticked){
 var out=["Redesign this so it does not look AI-generated. Keep every feature and all content. Change only design and copy.","",
 "Decide first, instead of reaching for defaults:",
 "- One plain sentence: what this is, who it is for. That drives everything.",
 "- One visual world from this product's subject (a place, a material, a tool it resembles), committed on every screen.",
 "- Lock tokens before screens: bg, surface, ink, muted, border, one accent as hex; named display + body typefaces; one corner rule; one shadow rule; spacing 4, 8, 12, 16, 24, 32, 48. Accent under a tenth of any screen.","",
 "Fix these tells, which the current build has:"];
 ticked.forEach(function(t,i){out.push((i+1)+". "+t.t+" — "+t.fix);});
 out.push("");out.push("Never use, anywhere:");
 STANDARD_BANS.forEach(function(b){out.push("- "+b+".");});
 out.push("");
 out.push("Copy: plain and specific. Buttons say what they do. Numbers real or removed. No supercharge, seamless, elevate, unlock.");
 out.push("States: empty, loading, error, hover, focus, disabled. Phone stacks in order, 44px+ targets, no horizontal scrolling.");
 out.push("");
 out.push("Audit before done: screenshot desktop and phone, confirm each tell above is gone, then ask — would another AI, given no direction, build this exact screen? If yes, one decision is still unmade. Make it.");
 return out.join("\n");}
var shownScore=0,scoreAnim=null;
function refreshAudit(){
 var ticked=[];
 Array.prototype.forEach.call($("tells").querySelectorAll("input"),function(c){
  if(c.checked)ticked.push(TELLS[Number(c.getAttribute("data-tell"))]);});
 var n=ticked.length;
 if(scoreAnim)cancelAnimationFrame(scoreAnim);
 var from=shownScore,start=null;
 function step(ts){if(!start)start=ts;var k=Math.min(1,(ts-start)/320);
  shownScore=Math.round(from+(n-from)*k);$("scoreNum").textContent=shownScore;
  if(k<1)scoreAnim=requestAnimationFrame(step);}
 scoreAnim=requestAnimationFrame(step);
 var verdict,cls,color;
 if(n===0){verdict="Tick what yours has";cls="";color="var(--ink)";}
 else if(n<=2){verdict="Probably fine";cls="on1";color="var(--cobalt)";}
 else if(n<=5){verdict="Reads AI-assisted";cls="on2";color="#8A6D00";}
 else if(n<=8){verdict="Clearly vibe-coded";cls="on3";color="var(--red)";}
 else{verdict="Full vibe-coded";cls="on3";color="var(--red)";}
 if($("verdict").textContent!==verdict){$("verdict").classList.remove("flip");void $("verdict").offsetWidth;$("verdict").classList.add("flip");}$("verdict").textContent=verdict;$("verdict").style.color=color;
 Array.prototype.forEach.call($("meter").children,function(seg,i){seg.className=i<n?cls:"";});
 var btn=$("copyFixBtn");
 if(n===0){$("fixOut").textContent="Tick a tell. The fix writes itself.";var fc=$("fixCounts");if(fc)fc.textContent="";
  btn.disabled=true;btn.style.opacity=".45";}
 else{var p=fixPrompt(ticked);$("fixOut").textContent=p;var fc2=$("fixCounts");if(fc2)fc2.textContent=counts(p);
  btn.disabled=false;btn.style.opacity="1";}}

/* router */
var PAGES=["home","templates","examples","customizer","rules","audit"],currentPage=null;
function route(){
 var h=location.hash.replace(/^#\/?/,"").split("?")[0];
 var legacy={improver:"home","before-after":"examples"};
 if(legacy[h])h=legacy[h];
 if(PAGES.indexOf(h)<0)h="home";
 var dir=(currentPage&&PAGES.indexOf(h)<PAGES.indexOf(currentPage))?"from-left":"";
 PAGES.forEach(function(p){
  var el=$("page-"+p),on=p===h;
  el.classList.toggle("active",on);
  el.classList.toggle("from-left",on&&dir==="from-left");});
 Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"),function(a){
  var on=a.getAttribute("data-nav")===h;
  a.classList.toggle("on",on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 var fp=$("footPage");if(fp)fp.textContent=h.toUpperCase();
 var act=document.querySelector('[data-nav="'+h+'"]'),ink=$("navInk");
 if(act&&ink){ink.style.width=act.offsetWidth+"px";ink.style.transform="translateX("+act.offsetLeft+"px)";}
 if(h!==currentPage)window.scrollTo(0,0);
 currentPage=h;
 observeReveals();}

var io=null;
function observeReveals(){
 if(!io)return;
 Array.prototype.forEach.call(document.querySelectorAll(".rv:not(.in)"),function(el){io.observe(el);});}

function init(){
 /* depth ruler ticks */
 var ruler=$("depthRuler"),html="";
 [["6%","0m"],["26%","1k"],["46%","2k"],["66%","4k"],["86%","6k"],["97%","7k"]].forEach(function(d,i){
  html+='<i class="tick" style="top:'+d[0]+';animation-delay:'+(i*.3)+'s"></i>';});
 ruler.innerHTML=html+'<i class="depth-marker"></i>';

 renderTemplates();renderRules();renderTells();
 loadPreset("business");refreshAudit();

 if("IntersectionObserver" in window){
  io=new IntersectionObserver(function(entries){
   entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
  },{threshold:.1});
 }else{Array.prototype.forEach.call(document.querySelectorAll(".rv"),function(el){el.classList.add("in");});}

 window.addEventListener("hashchange",route);
 window.addEventListener("resize",function(){route();});
 route();

 $("heroCta").addEventListener("click",function(e){
  e.preventDefault();$("improver").scrollIntoView({behavior:"smooth"});});
 $("fWhat").addEventListener("input",function(e){state.what=e.target.value;refresh();});
 $("fRough").addEventListener("input",function(e){state.rough=e.target.value;refresh();});
 $("fAudience").addEventListener("input",function(e){state.audience=e.target.value;refresh();});
 $("fType").addEventListener("change",function(e){state.type=e.target.value;refresh();});
 $("fTool").addEventListener("change",function(e){state.tool=e.target.value;refresh();});
 Array.prototype.forEach.call(document.querySelectorAll("[data-seg]"),function(seg){
  var key=seg.getAttribute("data-seg");
  Array.prototype.forEach.call(seg.querySelectorAll("button"),function(b){
   b.addEventListener("click",function(){state[key]=b.getAttribute("data-val");syncSegs();refresh();});});});
 Array.prototype.forEach.call(document.querySelectorAll("[data-preset]"),function(b){
  b.addEventListener("click",function(){loadPreset(b.getAttribute("data-preset"));});});
 $("clearBtn").addEventListener("click",function(){
  state.what="";state.rough="";state.audience="";
  Array.prototype.forEach.call(document.querySelectorAll("[data-preset]"),function(b){b.setAttribute("aria-pressed","false");});
  syncForm(true);$("fWhat").focus();});
 $("copyPromptBtn").addEventListener("click",function(){copyText(buildPrompt(),this,$("copyNote"));});
 $("downloadBtn").addEventListener("click",function(){
  var blob=new Blob([buildPrompt()],{type:"text/markdown"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="styleguide-prompt.md";
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
  $("copyNote").textContent="downloaded";setTimeout(function(){$("copyNote").textContent="";},2200);});
 $("copyFixBtn").addEventListener("click",function(){
  var ticked=[];
  Array.prototype.forEach.call($("tells").querySelectorAll("input"),function(c){
   if(c.checked)ticked.push(TELLS[Number(c.getAttribute("data-tell"))]);});
  if(ticked.length)copyText(fixPrompt(ticked),this,$("fixNote"));});

 /* headline word cycle: banned adjectives, crossed out, landing on the real word */
 var cycleEl=$("cycleWord"),reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(cycleEl){
  if(reduced){cycleEl.textContent="AI-made.";cycleEl.classList.add("final");}
  else{
   var words=["modern.","clean.","premium."],wi=0;
   function cycleStep(){
    cycleEl.classList.add("struck");
    setTimeout(function(){
     cycleEl.classList.add("swap");
     setTimeout(function(){
      wi++;
      cycleEl.classList.remove("struck","swap");
      if(wi<words.length){cycleEl.textContent=words[wi];setTimeout(cycleStep,750);}
      else{cycleEl.textContent="AI-made.";cycleEl.classList.add("final");
       setTimeout(function(){wi=0;cycleEl.classList.remove("final");cycleEl.textContent=words[0];setTimeout(cycleStep,900);},5200);}
     },240);
    },620);
   }
   setTimeout(cycleStep,1100);
  }
 }
 /* scroll progress ruler */
 var prog=document.querySelector("#progress i"),progTick=false;
 window.addEventListener("scroll",function(){
  if(progTick)return;progTick=true;
  requestAnimationFrame(function(){
   var max=document.documentElement.scrollHeight-window.innerHeight;
   prog.style.transform="scaleY("+(max>0?Math.min(1,window.scrollY/max):0)+")";
   progTick=false;});
 },{passive:true});
 /* keyboard: / focuses Building, Cmd/Ctrl+Enter copies the prompt */
 document.addEventListener("keydown",function(e){
  var tag=(e.target&&e.target.tagName)||"";
  if((e.metaKey||e.ctrlKey)&&e.key==="Enter"&&currentPage==="home"){
   e.preventDefault();copyText(buildPrompt(),$("copyPromptBtn"),$("copyNote"));return;}
  if(e.key==="/"&&currentPage==="home"&&tag!=="INPUT"&&tag!=="TEXTAREA"&&tag!=="SELECT"){
   e.preventDefault();$("fWhat").focus();$("fWhat").select();}
 });
}
document.addEventListener("DOMContentLoaded",init);



/* ===== Extracted script block separator ===== */


(function(){
 var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var fine=window.matchMedia("(pointer:fine)").matches;
 var ORDER=["home","templates","examples","customizer","rules","audit"],lastPage="home";
 var wipe=document.getElementById("paintWipe");
 window.addEventListener("hashchange",function(){
  var h=location.hash.replace(/^#\/?/,"").split("?")[0]||"home";
  if(ORDER.indexOf(h)<0)h="home";
  if(!reduced&&wipe&&h!==lastPage){
   wipe.classList.toggle("rev",ORDER.indexOf(h)<ORDER.indexOf(lastPage));
   wipe.classList.remove("go");void wipe.offsetWidth;wipe.classList.add("go");
  }
  lastPage=h;
 });
 /* irregular splat on press */
 var COLS=["#FF6B5E","#FFC53D","#1FA8A0","#FF8FB5","#2451E6"];
 document.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest(".btn,.chip-btn,.style-opt"):null;
  if(!b||reduced)return;
  var d=document.createElementNS("http://www.w3.org/2000/svg","svg");
  d.setAttribute("viewBox","0 0 100 100");d.classList.add("splat-pop");
  var sz=52+Math.random()*30;
  d.style.cssText="width:"+sz+"px;height:"+sz+"px;left:"+(e.clientX-sz/2)+"px;top:"+(e.clientY-sz/2)+"px;color:"+COLS[Math.floor(Math.random()*COLS.length)];
  d.innerHTML='<use href="#splatShape"></use>';
  document.body.appendChild(d);setTimeout(function(){d.remove();},740);
 });
 if(reduced)return;
 /* ---- spring-smoothed depth: hero tilt + parallax, ocean diorama ---- */
 var hero=document.getElementById("heroZone"),sel=document.getElementById("selBox");
 var stage=document.getElementById("baStage");
 var heroLayers=hero?Array.prototype.slice.call(hero.querySelectorAll("[data-depth]")):[];
 var oceanLayers=stage?Array.prototype.slice.call(stage.querySelectorAll("[data-depth]")):[];
 var ht={x:0,y:0},hc={x:0,y:0},ot={x:0,y:0},oc={x:0,y:0},raf=null,lastMove=Date.now();
 function loop(){
  var t=Date.now(),idle=(t-lastMove>2600);
  var tx=ht.x,ty=ht.y;
  if(idle&&fine){tx=Math.sin(t/2400)*.45;ty=Math.cos(t/3100)*.35;}
  hc.x+=(tx-hc.x)*.075;hc.y+=(ty-hc.y)*.075;
  oc.x+=(ot.x-oc.x)*.07;oc.y+=(ot.y-oc.y)*.07;
  if(sel){
   sel.style.transform="rotateY("+(hc.x*9).toFixed(2)+"deg) rotateX("+(-hc.y*8).toFixed(2)+"deg) translateZ(26px)";
   sel.style.setProperty("--shx",(-hc.x*22+10)+"px");sel.style.setProperty("--shy",(-hc.y*16+16)+"px");
  }
  heroLayers.forEach(function(el){
   var d=parseFloat(el.getAttribute("data-depth"))||10;
   el.style.translate=(-hc.x*d).toFixed(1)+"px "+(-hc.y*d*.72).toFixed(1)+"px";
  });
  oceanLayers.forEach(function(el){
   var d=parseFloat(el.getAttribute("data-depth"))||6;
   el.style.translate=(-oc.x*d).toFixed(1)+"px "+(-oc.y*d*.6).toFixed(1)+"px";
  });
  if(Math.abs(tx-hc.x)>.002||Math.abs(ty-hc.y)>.002||Math.abs(ot.x-oc.x)>.002||Math.abs(ot.y-oc.y)>.002||idle&&fine&&document.getElementById("page-home").classList.contains("active")){
   raf=requestAnimationFrame(loop);
  }else raf=null;
 }
 function kick(){if(!raf)raf=requestAnimationFrame(loop);}
 if(hero&&fine){
  hero.addEventListener("pointermove",function(e){
   var r=hero.getBoundingClientRect();
   ht.x=((e.clientX-r.left)/r.width-.5)*2;ht.y=((e.clientY-r.top)/r.height-.5)*2;
   lastMove=Date.now();kick();
  });
  hero.addEventListener("pointerleave",function(){ht.x=0;ht.y=0;lastMove=Date.now();kick();});
 }
 if(stage&&fine){
  stage.addEventListener("pointermove",function(e){
   var r=stage.getBoundingClientRect();
   ot.x=((e.clientX-r.left)/r.width-.5)*2;ot.y=((e.clientY-r.top)/r.height-.5)*2;kick();
  });
  stage.addEventListener("pointerleave",function(){ot.x=0;ot.y=0;kick();});
 }
 /* template tilt + gloss */
 document.addEventListener("pointermove",function(e){
  if(!fine)return;
  var card=e.target.closest?e.target.closest(".tpl"):null;
  document.querySelectorAll(".tpl.tilting").forEach(function(c){if(c!==card){c.classList.remove("tilting");c.style.transform="";}});
  if(!card)return;
  var r=card.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  card.classList.add("tilting");
  card.style.setProperty("--gx",(x*100)+"%");card.style.setProperty("--gy",(y*100)+"%");
  card.style.transform="rotateY("+((x-.5)*20).toFixed(2)+"deg) rotateX("+((.5-y)*16).toFixed(2)+"deg) translateY(-6px) translateZ(24px)";
  card.style.boxShadow=((.5-x)*26+7)+"px "+((.5-y)*20+14)+"px 0 rgba(22,24,29,.85),"+((.5-x)*40)+"px 30px 44px rgba(22,24,29,.22)";
 });
 document.addEventListener("pointerleave",function(){
  document.querySelectorAll(".tpl.tilting").forEach(function(c){c.classList.remove("tilting");c.style.transform="";c.style.boxShadow="";});
 },true);
 /* mobile: scroll-driven depth */
 if(!fine){
  var ticking=false;
  window.addEventListener("scroll",function(){
   if(ticking)return;ticking=true;
   requestAnimationFrame(function(){
    ticking=false;
    var vh=window.innerHeight;
    if(sel){var r=sel.getBoundingClientRect();var k=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/(vh/2)));
     sel.style.transform="rotateX("+(k*7).toFixed(2)+"deg) translateZ(18px)";}
    heroLayers.forEach(function(el){var d=parseFloat(el.getAttribute("data-depth"))||10;
     el.style.translate="0px "+(Math.sin(window.scrollY/420+d)*d*.32).toFixed(1)+"px";});
    if(stage&&document.getElementById("page-examples").classList.contains("active")){
     var sr=stage.getBoundingClientRect();var ok=Math.max(-1,Math.min(1,(sr.top+sr.height/2-vh/2)/(vh/2)));
     oceanLayers.forEach(function(el){var d=parseFloat(el.getAttribute("data-depth"))||6;
      el.style.translate="0px "+(-ok*d).toFixed(1)+"px";});
    }
    document.querySelectorAll(".tpl").forEach(function(c){
     var cr=c.getBoundingClientRect();if(cr.bottom<0||cr.top>vh)return;
     var ck=Math.max(-1,Math.min(1,(cr.top+cr.height/2-vh/2)/(vh/2)));
     c.style.transform="rotateX("+(ck*8).toFixed(2)+"deg) translateZ(10px)";
    });
   });
  },{passive:true});
 }
 /* ---- cursor paint ribbon: spring lag, speed width, drying fade ---- */
 if(hero&&fine){
  var cv=document.createElement("canvas");cv.id="trailCanvas";cv.setAttribute("aria-hidden","true");
  hero.appendChild(cv);
  var ctx=cv.getContext("2d"),W=0,H=0;
  function size(){var r=hero.getBoundingClientRect();var dpr=Math.min(1.5,window.devicePixelRatio||1);
   W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  size();window.addEventListener("resize",size);
  var PAL=[[255,107,94],[255,197,61],[56,183,100],[31,168,160],[36,81,230],[255,143,181]];
  function colAt(t,a){var n=PAL.length;var i=Math.floor(t)%n,j=(i+1)%n,f=t-Math.floor(t);
   var r=Math.round(PAL[i][0]+(PAL[j][0]-PAL[i][0])*f),g=Math.round(PAL[i][1]+(PAL[j][1]-PAL[i][1])*f),b=Math.round(PAL[i][2]+(PAL[j][2]-PAL[i][2])*f);
   return "rgba("+r+","+g+","+b+","+a+")";}
  var pts=[],head=null,target=null,hue=0,running=false,lastT=0;
  hero.addEventListener("pointermove",function(e){
   var r=hero.getBoundingClientRect();
   target={x:e.clientX-r.left,y:e.clientY-r.top};
   if(!head)head={x:target.x,y:target.y};
   if(!running){running=true;lastT=performance.now();requestAnimationFrame(draw);}
  });
  hero.addEventListener("pointerleave",function(){target=null;});
  function draw(now){
   var dt=Math.min(50,now-lastT);lastT=now;
   ctx.clearRect(0,0,W,H);
   if(target&&head){
    var px=head.x,py=head.y;
    head.x+=(target.x-head.x)*.32;head.y+=(target.y-head.y)*.32;
    var sp=Math.hypot(head.x-px,head.y-py);
    if(sp>.4){
     hue+=dt/2600;
     var w=Math.max(2.2,Math.min(13,15-sp*1.15));
     pts.push({x:head.x,y:head.y,w:w,h:hue,age:0});
     if(pts.length>90)pts.shift();
    }
   }
   pts.forEach(function(p){p.age+=dt;});
   pts=pts.filter(function(p){return p.age<1150;});
   ctx.lineCap="round";ctx.lineJoin="round";
   for(var i=1;i<pts.length;i++){
    var a=pts[i-1],b=pts[i];
    var fade=Math.max(0,1-b.age/1150);
    var taper=Math.min(1,i/7)*Math.min(1,(pts.length-i)/5+.25);
    ctx.strokeStyle=colAt(b.h,.5*fade);
    ctx.lineWidth=Math.max(.6,b.w*taper);
    ctx.beginPath();ctx.moveTo(a.x,a.y);
    var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
    ctx.quadraticCurveTo(a.x,a.y,mx,my);ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,"+(.16*fade)+")";
    ctx.lineWidth=Math.max(.4,b.w*taper*.34);
    ctx.beginPath();ctx.moveTo(a.x-1.4,a.y-1.4);ctx.lineTo(mx-1.4,my-1.4);ctx.stroke();
   }
   if(pts.length||target){requestAnimationFrame(draw);}
   else{running=false;head=null;}
  }
 }
 kick();
})();


/* ===== Extracted script block separator ===== */


/* ===== Page Customizer: describe it, the page generates =====
   Local generation engine: topic, layout, palette, type and copy are
   composed from the description. No network model is called. */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function escA(s){return esc(s).replace(/"/g,"&quot;");}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function clone(o){return JSON.parse(JSON.stringify(o));}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function hash(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h);}
function pick(arr,seed){return arr[seed%arr.length];}

var FONTS={
 studio:{name:"Archivo",display:"Archivo",body:"IBM Plex Sans",dcss:"'Archivo',sans-serif",bcss:"'IBM Plex Sans',sans-serif"},
 editorial:{name:"Zilla Slab",display:"Zilla Slab",body:"IBM Plex Sans",dcss:"'Zilla Slab',serif",bcss:"'IBM Plex Sans',sans-serif"},
 retro:{name:"VT323",display:"VT323",body:"VT323",dcss:"'VT323',monospace",bcss:"'VT323',monospace"},
 pixel:{name:"Silkscreen",display:"Silkscreen",body:"IBM Plex Sans",dcss:"'Silkscreen',monospace",bcss:"'IBM Plex Sans',sans-serif"},
 drafting:{name:"Archivo",display:"Archivo",body:"Archivo",dcss:"'Archivo',sans-serif",bcss:"'Archivo',sans-serif"},
 swiss:{name:"Archivo",display:"Archivo",body:"Archivo",dcss:"'Archivo',sans-serif",bcss:"'Archivo',sans-serif"},
 workshop:{name:"Zilla Slab",display:"Zilla Slab",body:"IBM Plex Sans",dcss:"'Zilla Slab',serif",bcss:"'IBM Plex Sans',sans-serif"},
 quiet:{name:"IBM Plex Sans",display:"IBM Plex Sans",body:"IBM Plex Sans",dcss:"'IBM Plex Sans',sans-serif",bcss:"'IBM Plex Sans',sans-serif"},
 mono:{name:"IBM Plex Mono",display:"IBM Plex Mono",body:"IBM Plex Mono",dcss:"'IBM Plex Mono',monospace",bcss:"'IBM Plex Mono',monospace"}
};
var PALETTES={
 coralcream:{name:"coral on cream",bg:"#FFF9EE",ink:"#16181D",muted:"#62666E",accent:"#FF6B5E",accent2:"#FFC53D",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 tealcream:{name:"teal on cream",bg:"#FFF9EE",ink:"#14201E",muted:"#5A6E6A",accent:"#1FA8A0",accent2:"#FFC53D",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 cobaltpaper:{name:"cobalt on drafting paper",bg:"#E9EDF0",ink:"#10161F",muted:"#3A4453",accent:"#1D3FBF",accent2:"#FFD23F",surface:"#FBFCFD",btnInk:"#FFFFFF",dark:false},
 darkcyan:{name:"cyan on deep sea",bg:"#050A14",ink:"#D9F2FF",muted:"#7FA6BD",accent:"#37E0FF",accent2:"#FF5D8F",surface:"#0A1323",btnInk:"#03141C",dark:true},
 warm:{name:"forest on warm paper",bg:"#F3EDE2",ink:"#26221C",muted:"#6E6252",accent:"#2F5D3A",accent2:"#C46A2B",surface:"#FCF8F0",btnInk:"#FCF8F0",dark:false},
 bakery:{name:"toasted orange on cream",bg:"#FFF6E9",ink:"#3B2314",muted:"#8A6A52",accent:"#D96C33",accent2:"#FFC53D",surface:"#FFFDF8",btnInk:"#FFFFFF",dark:false},
 monored:{name:"Swiss red on white",bg:"#FFFFFF",ink:"#111111",muted:"#6B6B6B",accent:"#E30613",accent2:"#111111",surface:"#F2F2F2",btnInk:"#FFFFFF",dark:false},
 forest:{name:"forest green",bg:"#EEF5EC",ink:"#17301F",muted:"#5A7263",accent:"#2F7D4F",accent2:"#FFC53D",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 pinkpop:{name:"pink pop",bg:"#FFF0F5",ink:"#2A1220",muted:"#7A5568",accent:"#FF5D8F",accent2:"#1FA8A0",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 charcoal:{name:"sun yellow on charcoal",bg:"#14161A",ink:"#F4F1EA",muted:"#A8ADB6",accent:"#FFC53D",accent2:"#FF6B5E",surface:"#1D2129",btnInk:"#16181D",dark:true},
 sky:{name:"sky blue",bg:"#EAF4FF",ink:"#0E2A47",muted:"#54708C",accent:"#2470C9",accent2:"#FF8A5B",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 sandink:{name:"clay on sand",bg:"#EFE7D8",ink:"#1E1B16",muted:"#6E6252",accent:"#B5502A",accent2:"#2F5D3A",surface:"#FAF5EA",btnInk:"#FFFFFF",dark:false},
 pixel:{name:"pixel night",bg:"#1A1C2C",ink:"#F4F4F4",muted:"#94B0C2",accent:"#FFCD75",accent2:"#B13E53",surface:"#29366F",btnInk:"#1A1C2C",dark:true},
 quiet:{name:"quiet teal",bg:"#F7F7F5",ink:"#1C1E21",muted:"#65676B",accent:"#0F766E",accent2:"#E8A33D",surface:"#FFFFFF",btnInk:"#FFFFFF",dark:false},
 mono:{name:"black and white",bg:"#FFFFFF",ink:"#111111",muted:"#666666",accent:"#111111",accent2:"#111111",surface:"#F2F2F2",btnInk:"#FFFFFF",dark:false},
 monodark:{name:"white on black",bg:"#0E0E10",ink:"#F5F5F2",muted:"#A3A3A3",accent:"#F5F5F2",accent2:"#F5F5F2",surface:"#1A1A1E",btnInk:"#0E0E10",dark:true}
};
var COLOR_NAMES={coral:"#FF6B5E",teal:"#1FA8A0",yellow:"#FFC53D",sun:"#FFC53D",pink:"#FF8FB5",blue:"#2451E6",cobalt:"#2451E6",
 green:"#38B764",black:"#16181D",white:"#FFFFFF",red:"#D93A2B",purple:"#7C5CD6",orange:"#F08A2E",cream:"#FFF9EE",ink:"#16181D",cyan:"#37E0FF"};
var BG_NAMES={coral:"#FFD2C2",teal:"#CDEEE9",yellow:"#FFE9A8",sun:"#FFE9A8",pink:"#FFC7DA",blue:"#DCE6FF",cobalt:"#DCE6FF",
 green:"#DDF3E4",purple:"#E6DEFF",orange:"#FFE3C2",red:"#FBDDD8",cream:"#FFF9EE",white:"#FFFFFF",black:"#111318",dark:"#111318",light:"#FFF9EE"};

/* ---------- topic copy banks ---------- */
var TOPICS={
 robotics:{keys:["robot","vex","frc","ftc","engineering team","mechatronics"],names:["PowerDrive","Torque","Gearhead","Servo Society"],
  headlines:["Built in a garage. Feared on the field.","We build robots that win matches","Autonomous first. Driver second. Excuses never.","47 pounds of spite and engineering"],
  subs:["A student robotics team designing, coding and driving competition robots — autonomous routines included, duct tape optional.",
   "We design it, machine it, code it, then drive it like we stole it. Follow the season, match by match."],
  cta:"Join the team",cta2:"See the robot",nav:"Robot  Matches  Team",visual:"This season's machine",art:"grid",palette:"cobaltpaper",font:"drafting",layout:"split",
  features:[["Autonomous routines","Scored before the driver touches the sticks."],["Built, not bought","Custom-machined parts, designed in CAD first."],["Open notebook","Every failure documented. Every fix explained."]],
  pricing:"Sponsor a season",pricingSub:"Parts, travel and entry fees — every dollar goes on the field."},
 bakery:{keys:["bakery","bread","pastry","cake","cafe","coffee","baking"],names:["Crumb & Craft","The Daily Loaf","Butterfield","Flour Hour"],
  headlines:["Baked at dawn. Gone by noon.","Real bread takes all night","Warm croissants, no shortcuts","The line starts before we open"],
  subs:["Small-batch loaves, laminated pastries and cakes made to order — mixed, proofed and baked in-house every single morning.",
   "Everything from scratch, everything same-day. When it's gone, it's gone — that's the deal."],
  cta:"Order ahead",cta2:"Today's menu",nav:"Menu  Orders  Visit",visual:"Out of the oven at 6am",art:"burst",palette:"bakery",font:"workshop",layout:"editorial",
  features:[["48-hour dough","Slow fermentation, deep flavour, proper crust."],["Baked in small batches","Twelve loaves at a time. Never yesterday's."],["Cakes to order","Tell us the occasion. We handle the rest."]],
  pricing:"Bread club, $18 a week",pricingSub:"A loaf and a pastry every Friday, reserved under your name."},
 photography:{keys:["photograph","photo","camera","portfolio","filmmaker","videograph"],names:["Mara Voss","Lens & Light","Frame by Frame","June Park"],
  headlines:["People, unposed.","I shoot what actually happened","Portraits with the polish left off","Light first. Everything else second."],
  subs:["Editorial and portrait photography for people who hate being photographed. Based anywhere the light is good.",
   "Ten years of weddings, bands and strangers on trains. One camera, no staging, no retouching theatre."],
  cta:"Book a shoot",cta2:"View gallery",nav:"Work  About  Contact",visual:"Selected work, 2024–26",art:"mountains",palette:"sandink",font:"editorial",layout:"bigtype",
  features:[["Editorial","Magazines, brands and album covers."],["Portraits","One hour, one location, zero cheese."],["Prints","Archival paper, signed, shipped worldwide."]],
  pricing:"Shoots from $350",pricingSub:"Half-day and full-day rates. Travel included within the city."},
 game:{keys:["game","trivia","puzzle","arcade","play"],names:["DiveMaker","Questline","Pixel Panic","Loot Loop"],
  headlines:["Make a game your friends actually finish","Seven prompts. Zero mercy.","The rarer the answer, the deeper you sink","Play it in the group chat tonight"],
  subs:["Pick a theme, write seven prompts, and sink your friends with answers nobody else thought of.",
   "A tiny game with a nasty scoring system: common answers float, strange ones dive."],
  cta:"Start building",cta2:"See examples",nav:"Games  Themes  Pricing",visual:"Rarer answer, deeper sink",art:"ocean",palette:"coralcream",font:"studio",layout:"split",
  features:[["Seven prompts","One round, seven chances to out-weird everyone."],["Rarity scores","Common answers float. Strange ones dive to 700."],["Share one link","Friends play in the browser. No accounts, no install."]],
  pricing:"Free to start. Pro is $4 a month.",pricingSub:"Unlimited games, private links, your own themes."},
 fitness:{keys:["fitness","gym","workout","habit","running","yoga","training","health"],names:["Streak","Form Check","Daily Rep","Pulse"],
  headlines:["Show up. That's the whole program.","Small reps, every day, no guilt","Train like it counts, because it does","Your streak is the coach"],
  subs:["A habit tracker that cares about one thing: did you show up today? Log it in five seconds and keep the chain alive.",
   "Short workouts, honest tracking, and a streak you won't want to break."],
  cta:"Start today",cta2:"See how it works",nav:"Program  Coaches  Pricing",visual:"Day 47 and counting",art:"waves",palette:"tealcream",font:"studio",layout:"cards",
  features:[["Five-second logging","Tap once. Done. Back to your life."],["Streaks that forgive","One rest day a week, built in."],["Real progress","Charts from your actual reps, not vibes."]],
  pricing:"Free forever. Pro is $6 a month.",pricingSub:"Custom programs, coach check-ins, offline mode."},
 music:{keys:["music","band","album","dj","song","concert","guitar"],names:["Static Bloom","The Night Tapes","Velvet Circuit","Low Chorus"],
  headlines:["New record. Loud rooms.","Songs for driving too fast at night","We play it like we mean it","Turn it up or go home"],
  subs:["Four people, one van, and a new album recorded in a garage that definitely wasn't soundproofed.",
   "Tour dates, new singles and the occasional demo that should have stayed a demo."],
  cta:"Listen now",cta2:"Tour dates",nav:"Music  Tour  Merch",visual:"Live, last winter",art:"rings",palette:"charcoal",font:"studio",layout:"bigtype",
  features:[["New album","Eleven tracks, zero skips, argue with us."],["On tour","Thirty cities this spring. Bring earplugs."],["Merch","Printed by hand, sold at the door."]],
  pricing:"Vinyl, $28",pricingSub:"180-gram, includes the demo tapes download."},
 store:{keys:["store","shop","clothing","fashion","brand","jewelry","candles","skincare","product"],names:["North Supply","Object 04","Field Goods","Made Slow"],
  headlines:["Fewer things, made properly","Buy it once. Keep it for years.","Designed here. Made to last.","No seasons. No sales. Just the good stuff."],
  subs:["A small catalogue of objects we use every day, made in short runs by people we know by name.",
   "Everything is repaired free, forever. If it breaks, we fix it — that's the warranty."],
  cta:"Shop the collection",cta2:"Our story",nav:"Shop  Story  Repairs",visual:"The current run",art:"arch",palette:"sandink",font:"editorial",layout:"cards",
  features:[["Short runs","When a run sells out, we make more — slowly."],["Free repairs","Forever. Send it back, we mend it."],["Honest pricing","Materials, labour, margin. Printed on the tag."]],
  pricing:"Free shipping over $75",pricingSub:"30-day returns, no questions, prepaid label included."},
 restaurant:{keys:["restaurant","food truck","diner","kitchen","chef","pizza","burger","sushi"],names:["Ember & Oak","Nonna's Table","Salt Line","The Corner Booth"],
  headlines:["Cooked over fire. Served without fuss.","Dinner the way it should taste","Book the table. We'll handle the rest.","Seasonal menu, stubborn standards"],
  subs:["A short menu that changes with the market, cooked over open flame and served family-style.",
   "No foam, no tweezers. Just very good ingredients treated with respect."],
  cta:"Book a table",cta2:"See the menu",nav:"Menu  Reservations  Find us",visual:"Tonight's fire",art:"burst",palette:"warm",font:"workshop",layout:"editorial",
  features:[["Open kitchen","Watch your dinner happen."],["Market menu","Written each morning, gone each night."],["Natural wine","Short list, honest pours."]],
  pricing:"Tasting menu, $65",pricingSub:"Five courses, Thursday to Sunday. Wine pairing +$35."},
 travel:{keys:["travel","trip","tour","hotel","adventure","hiking","camp"],names:["Waymark","Slow Miles","Basecamp","Off Season"],
  headlines:["Go further, slower","Trips planned by people who went","The map is not the territory. Go see.","Small groups. Big country."],
  subs:["Guided trips in groups of eight or fewer, led by locals who actually live there.",
   "No bus windows, no gift-shop stops. Just the good roads and the people who know them."],
  cta:"Plan my trip",cta2:"Browse routes",nav:"Trips  Guides  Stories",visual:"Last season, somewhere north",art:"mountains",palette:"sky",font:"studio",layout:"split",
  features:[["Eight people max","Small enough to change plans."],["Local guides","Paid properly, tipped generously."],["Carbon counted","Every trip's footprint, printed on the itinerary."]],
  pricing:"Trips from $890",pricingSub:"Guides, stays and ground transport included."},
 nature:{keys:["garden","plant","nature","farm","flowers","landscap"],names:["Wildroot","The Potting Shed","Meadow & Co","Fern House"],
  headlines:["Gardens that look after themselves","Plant it once. Watch it take over.","Native plants, zero fuss","Grow something stubborn"],
  subs:["Native plants and honest advice for gardens that survive holidays, droughts and neglect.",
   "We design, plant and then mostly leave it alone — that's the point."],
  cta:"Book a consult",cta2:"Plant list",nav:"Design  Plants  Care",visual:"Year three, no watering",art:"arch",palette:"forest",font:"workshop",layout:"split",
  features:[["Native first","Plants that belong here thrive here."],["Low water","Established gardens, rain only."],["Pollinator friendly","Bees approved, formally."]],
  pricing:"Design consult, $120",pricingSub:"Credited toward your first planting order."},
 tech:{keys:["app","tool","software","startup","saas","dashboard","ai ","platform","website builder"],names:["Northloop","Plaintext","Shipshape","Kernel"],
  headlines:["The tool that stays out of your way","Do the job. Skip the dashboard theatre.","Fast, plain, and finished","Software with a point of view"],
  subs:["One job, done properly, with every control where your hand expects it. No onboarding tour, no confetti.",
   "Built for people who have work to do: keyboard-first, offline-capable, honest about errors."],
  cta:"Try it free",cta2:"Read the docs",nav:"Product  Docs  Pricing",visual:"The whole interface",art:"grid",palette:"quiet",font:"quiet",layout:"split",
  features:[["Keyboard first","Every action has a shortcut. Every shortcut is listed."],["Works offline","Your data stays on your machine until you say so."],["No dark patterns","Cancel in two clicks. Export everything, always."]],
  pricing:"Free for one project. Pro is $9 a month.",pricingSub:"Unlimited projects, team seats, priority support."},
 education:{keys:["school","class","course","learn","tutor","study","students","club"],names:["Open Notebook","Study Hall","First Principles","The Workshop"],
  headlines:["Learn it by building it","No lectures. Just reps.","Hard topics, explained plainly","Bring questions. Leave with answers."],
  subs:["Weekly sessions where you build the thing instead of watching slides about the thing.",
   "Small groups, real projects, and feedback from people who do this for a living."],
  cta:"Join a session",cta2:"See the syllabus",nav:"Sessions  Projects  Mentors",visual:"Last week's build night",art:"rings",palette:"sky",font:"studio",layout:"cards",
  features:[["Build every week","A finished project each session, not homework."],["Mentors, not lecturers","Working professionals, small groups."],["Show your work","Demo night every month, open to all."]],
  pricing:"First session free",pricingSub:"Then $40 a month. Scholarships, no paperwork theatre."},
 generic:{keys:[],names:["Northline","The Studio","Fieldwork","Plain & Co"],
  headlines:["Made properly, on purpose","The thing you came for, done well","Less noise. More signal.","Built by people who care"],
  subs:["A small team doing one thing properly — with the details handled and the filler left out.",
   "Everything here earns its place. If it doesn't help you, it doesn't ship."],
  cta:"Get started",cta2:"Learn more",nav:"Work  About  Contact",visual:"The work itself",art:"arch",palette:"coralcream",font:"studio",layout:"split",
  features:[["Done properly","The details other people skip, handled."],["Plain pricing","What it costs, printed where you can see it."],["Real support","A person answers. Usually the person who built it."]],
  pricing:"Start free",pricingSub:"Upgrade when it earns it. Cancel in two clicks."}
};
var LAYOUTS=["split","centered","editorial","sidebar","bigtype","cards"];
var LAYOUT_NAMES={split:"split hero",centered:"centered hero",editorial:"editorial layout",sidebar:"sidebar layout",bigtype:"big-type layout",cards:"card-grid layout"};

/* ---------- spec ---------- */
function defaultSpec(){
 return {topic:"game",name:"DiveMaker",layout:"split",palette:"coralcream",font:"studio",pattern:"wash",
  headlineIdx:0,subIdx:0,radius:"pill",sticker:true,typeScale:1,density:"normal",decoration:1,
  noTiny:false,minimal:false,world:null,subject:"",headlineScale:1,hideFeats:false,oneAccent:false,rhythm:false,fixes:{}};
}
var spec=defaultSpec();
var state=null,selectedId=null,targetId=null,generated=false;
var versions=[],versionIdx=-1;
var board=$("czArtboard"),scale=1,editing=null;
var uid=100;
function el(o){o.id=o.id||("el"+(++uid));o.rot=o.rot||0;o.opacity=o.opacity==null?1:o.opacity;o.hidden=!!o.hidden;
 o.align=o.align||"left";o.bold=!!o.bold;o.radius=o.radius||0;o.color=o.color||"#16181D";o.bg=o.bg||"transparent";return o;}
function byId(id){if(!state)return null;for(var i=0;i<state.elements.length;i++)if(state.elements[i].id===id)return state.elements[i];return null;}
function sel(){return byId(selectedId);}
function nodeOf(id){return board.querySelector('[data-czid="'+id+'"]');}
function s(v){return (Math.round(v*scale*10)/10)+"px";}
function computeScale(){var w=board.clientWidth||760;
 scale=(w>=560)?clamp(w/760,.8,1.05):clamp(w/620,.54,.9);}

function copyFor(sp){
 var t=TOPICS[sp.topic]||TOPICS.generic;
 var head=t.headlines[sp.headlineIdx%t.headlines.length];
 var sub=t.subs[sp.subIdx%t.subs.length];
 if(sp.topic==="generic"&&sp.subject){
  var subj=sp.subject.replace(/\b\w/g,function(c){return c.toUpperCase();});
  var heads=[subj+", without the fuss","Meet "+subj,"A better "+sp.subject+", finally","This is "+subj];
  head=heads[sp.headlineIdx%heads.length];
  sub="Everything you need from a "+sp.subject+" — the details handled, the filler left out, and pricing printed where you can see it.";
 }
 return {t:t,head:head,sub:sub};
}
function radiusFor(sp,kind){
 if(sp.radius==="sharp")return 0;
 if(sp.radius==="pill")return kind==="button"?999:18;
 return kind==="button"?10:14;
}
function buildState(sp,preserve){
 var pal=PALETTES[sp.palette]||PALETTES.coralcream;
 var c=copyFor(sp),t=c.t,ts=sp.typeScale||1;
 var els=[];
 function E(o){o.fs=Math.round((o.fs||16)*ts);els.push(el(o));return o;}
 var navSub=sp.noTiny?"":t.nav;
 E({id:"nav",type:"nav",name:"Nav bar",text:sp.name,sub:navSub,cta:t.cta.split(" ")[0],x:4,y:2.2,w:92,z:5,fs:18,bold:true,color:pal.ink});
 var head={id:"headline",type:"headline",name:"Headline",text:c.head,z:4,bold:true,color:pal.ink};
 var sub={id:"sub",type:"sub",name:"Subline",text:c.sub,z:4,color:pal.muted};
 var btn1={id:"btn1",type:"button",name:"Main button",text:t.cta,z:5,fs:16,bold:true,align:"center",color:pal.btnInk,bg:pal.accent,radius:radiusFor(sp,"button"),accentBg:true};
 var btn2={id:"btn2",type:"button",name:"Second button",text:t.cta2,z:5,fs:16,bold:true,align:"center",color:pal.ink,bg:pal.surface,radius:radiusFor(sp,"button")};
 var visual={id:"visual",type:"visual",name:"Visual panel",text:sp.noTiny?"":t.visual,z:3,fs:17,bold:true,align:"center",color:"#FFFFFF",bg:pal.dark?pal.surface:pal.ink,icon:pal.accent,art:t.art,radius:radiusFor(sp,"panel")};
 var sticker={id:"sticker1",type:"shape",kind:"starburst",name:"Sticker",text:sp.topic==="bakery"?"fresh!":(sp.topic==="game"?"free!":"new!"),z:8,fs:17,bold:true,align:"center",color:pal.dark?"#16181D":"#7A4A00",bg:pal.accent2,rot:10};
 var feats=t.features.map(function(f,i){
  return {id:"feat"+(i+1),type:"feature",name:"Feature "+(i+1),text:f[0],sub:sp.noTiny?"":f[1],
   icon:[pal.accent,pal.accent2,pal.ink][i%3],z:3,fs:18,bold:true,color:pal.ink,bg:pal.surface,radius:radiusFor(sp,"panel"),plain:!!sp.minimal};
 });
 var pricing={id:"pricing",type:"pricing",name:"Pricing strip",text:t.pricing,sub:sp.noTiny?"":t.pricingSub,cta:"Start",z:3,fs:22,bold:true,color:pal.bg,bg:pal.ink,radius:radiusFor(sp,"panel")};
 var footer={id:"footer",type:"footer",name:"Footer",text:sp.name+" — made properly, on purpose",z:2,fs:13,align:"center",color:pal.muted};
 var showSticker=sp.sticker&&sp.decoration>1&&!sp.minimal;
 var showBtn2=!sp.minimal;
 var showFeats=!sp.hideFeats;
 function place(o,x,y,w,h,fs,align){o.x=x;o.y=y;o.w=w;if(h)o.h=h;if(fs)o.fs=fs;if(align)o.align=align;E(o);return o;}
 if(sp.layout==="centered"){
  place(head,14,9,72,null,56,"center");place(sub,24,27,52,null,18,"center");
  if(showBtn2){place(btn1,36,36,17);place(btn2,54.5,36,17);}else place(btn1,41.5,36,17);
  place(visual,27,45,46,200);
  if(showSticker)place(sticker,76,42,11,88);
  if(showFeats)feats.forEach(function(f,i){place(f,5+i*31,70,28);});
  if(!sp.noTiny)place(footer,5,92,90);
 }else if(sp.layout==="editorial"){
  place(head,5,9,90,null,62);
  E({id:"divider1",type:"divider",name:"Divider",text:"",x:5,y:30,w:90,z:2,fs:14,bg:pal.accent});
  place(sub,5,35,42,null,19);
  place(btn1,5,50,24);if(showBtn2)place(btn2,5,58.5,24);
  place(visual,56,35,39,310);
  if(showSticker)place(sticker,88,31,11,88);
  if(showFeats)feats.forEach(function(f,i){place(f,5+i*31,74,28);});
  if(!sp.noTiny)place(footer,5,93,90);
 }else if(sp.layout==="sidebar"){
  place(visual,4,9,30,640);
  place(head,40,13,55,null,52);
  place(sub,40,34,50,null,18);
  place(btn1,40,45,23);if(showBtn2)place(btn2,65,45,23);
  if(showSticker)place(sticker,86,8,11,88);
  if(showFeats){place(feats[0],40,57,55);place(feats[1],40,69,55);}
  place(pricing,40,82,55,null,19);
 }else if(sp.layout==="bigtype"){
  place(head,4,10,92,null,84);
  place(sub,5,43,44,null,18);
  place(btn1,5,54,24);if(showBtn2)place(btn2,5,62.5,24);
  place(visual,57,45,38,270);
  if(showSticker)place(sticker,88,40,11,88);
  if(showFeats)feats.forEach(function(f,i){place(f,5+i*31,80,28);});
 }else if(sp.layout==="cards"){
  place(head,5,9,62,null,50);
  place(sub,5,28,52,null,18);
  place(btn1,5,38,23);if(showBtn2)place(btn2,30,38,23);
  place(visual,68,9,27,250);
  if(showSticker)place(sticker,88,5.5,11,88);
  if(showFeats){place(feats[0],5,52,43);place(feats[1],52,52,43);place(feats[2],5,70,43);}
  place(pricing,52,70,43,null,18);
  if(!sp.noTiny)place(footer,5,90,90);
 }else{ /* split */
  place(head,5,10,52,null,54);
  place(sub,5,32.5,45,null,18);
  place(btn1,5,43,25);if(showBtn2)place(btn2,32,43,23);
  place(visual,60,10,35,335);
  if(showSticker)place(sticker,87,5.5,12,96);
  if(showFeats)feats.forEach(function(f,i){place(f,5+i*31,55,28);});
  place(pricing,5,73,90);
  if(!sp.noTiny)place(footer,5,91.5,90);
 }
 els.forEach(function(e){
  if(e.id==="headline")e.fs=Math.round(e.fs*(sp.headlineScale||1));
  if((sp.headlineScale||1)>1.08&&["split","centered","cards","sidebar"].indexOf(sp.layout)>=0
     &&["sub","btn1","btn2"].indexOf(e.id)>=0)
   e.y=clamp(e.y+((sp.headlineScale-1)*26),1,94);
  if(sp.oneAccent){if(e.type==="feature")e.icon=pal.accent;if(e.type==="shape")e.bg=pal.accent;if(e.type==="visual")e.icon=pal.accent;}
  if(sp.density==="airy"&&e.type!=="nav"&&e.y>20)e.y=clamp(48+(e.y-48)*1.07,1,94);
  if(sp.density==="dense"&&e.type!=="nav")e.y=clamp(48+(e.y-48)*.93,1,94);
 });
 if(sp.rhythm){
  els.forEach(function(e){
   if(e.id==="feat2")e.y=clamp(e.y+2.2,1,94);
   if(e.id==="feat3")e.y=clamp(e.y-1.4,1,94);
   if(e.id==="sub")e.y=clamp(e.y+1.2,1,94);
   if(e.id==="visual")e.y=clamp(e.y-1,1,94);
  });
 }
 var st={page:{bg:pal.bg,pattern:sp.minimal?"plain":sp.pattern,font:sp.font,accent:pal.accent,dark:pal.dark},elements:els};
 if(preserve){
  els.forEach(function(e){
   var old=preserve[e.id];
   if(old&&old.text!=null&&["headline","sub","btn1","btn2","nav","footer","pricing"].indexOf(e.id)>=0)e.text=old.text;
   if(old&&old.hidden)e.hidden=true;
  });
 }
 return st;
}
function copySnapshot(){
 var map={};if(state)state.elements.forEach(function(e){map[e.id]={text:e.text,hidden:e.hidden};});return map;
}

/* ---------- rendering ---------- */
function shapeInner(e){
 if(e.kind==="squiggle")return '<svg viewBox="0 0 200 40" style="width:100%;height:100%;display:block" aria-hidden="true"><path d="M4 22 Q28 4 52 22 T100 22 T148 22 T196 22" fill="none" stroke="'+e.bg+'" stroke-width="9" stroke-linecap="round"/></svg>';
 if(e.kind==="arrow")return '<svg viewBox="0 0 200 80" style="width:100%;height:100%;display:block" aria-hidden="true"><path d="M10 14 C70 58 130 66 178 48 M152 30 L180 47 L150 66" fill="none" stroke="'+e.bg+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 if(e.kind==="blob")return '<div style="width:100%;height:100%;background:'+e.bg+';border-radius:58% 42% 55% 45%/50% 58% 42% 50%;display:flex;align-items:center;justify-content:center;padding:'+s(12)+'"><span class="cz-text cz-disp" data-field="text">'+esc(e.text)+'</span></div>';
 return '<div style="width:100%;height:100%;background:'+e.bg+';display:flex;align-items:center;justify-content:center;padding:'+s(16)+';clip-path:polygon(50% 0,61% 12%,76% 5%,79% 20%,94% 20%,90% 35%,100% 45%,90% 55%,96% 70%,82% 73%,80% 89%,66% 83%,55% 97%,45% 85%,30% 93%,27% 78%,11% 79%,16% 64%,2% 55%,13% 44%,6% 29%,21% 27%,24% 11%,38% 17%)"><span class="cz-text cz-disp" data-field="text">'+esc(e.text)+'</span></div>';
}
function visualInner(e){
 var a=e.icon||"#FFC53D",art=e.art||"ocean",body="";
 if(art==="ocean"){
  body='<rect width="320" height="300" fill="#0B3D66"/><path d="M0 34 Q20 24 40 34 T80 34 T120 34 T160 34 T200 34 T240 34 T280 34 T320 34 L320 0 L0 0Z" fill="#8FE3FF" opacity=".55"/>'
  +'<g><path d="M196 8 L196 30 L220 30Z" fill="#FFF6E5"/><path d="M192 13 L192 30 L176 30Z" fill="#FF8FB5"/><path d="M166 34 h66 l-9 13 h-48Z" fill="#8A5A33"/></g>'
  +'<path d="M60 0 L96 0 L66 190 L40 190Z" fill="#BFEFFF" opacity=".16"/><path d="M150 0 L176 0 L160 210 L138 210Z" fill="#BFEFFF" opacity=".12"/>'
  +'<g><path d="M52 108 a20 18 0 0 1 40 0Z" fill="#FF8FB5" opacity=".9"/><path d="M60 108 q-3 14 2 22 M72 110 q-2 15 2 25 M84 108 q3 13 -1 21" fill="none" stroke="#FF8FB5" stroke-width="3.5" stroke-linecap="round"/></g>'
  +'<g><ellipse cx="228" cy="150" rx="26" ry="13" fill="#FFC53D"/><path d="M252 150 l18-10 v20Z" fill="#FFC53D"/><circle cx="216" cy="146" r="3" fill="#16181D"/></g>'
  +'<g><ellipse cx="110" cy="205" rx="20" ry="10" fill="#FF8FA3"/><path d="M128 205 l15-8 v16Z" fill="#FF8FA3"/><circle cx="100" cy="202" r="2.6" fill="#16181D"/></g>'
  +'<circle cx="270" cy="96" r="6" fill="none" stroke="#8FE3FF" stroke-width="2.5"/><circle cx="86" cy="160" r="5" fill="none" stroke="#8FE3FF" stroke-width="2.5"/>'
  +'<path d="M0 300 L0 272 Q60 256 130 268 T320 262 L320 300Z" fill="#020A16"/><path d="M44 282 q-5-24 3-38 M272 280 q-5-22 3-36" stroke="#1FA86B" stroke-width="5" fill="none" stroke-linecap="round"/>';
 }else if(art==="mountains"){
  body='<rect width="320" height="300" fill="'+e.bg+'"/><circle cx="248" cy="62" r="34" fill="'+a+'"/>'
  +'<path d="M-10 300 L110 110 L210 300Z" fill="#FFFFFF" opacity=".28"/><path d="M90 300 L215 70 L340 300Z" fill="#FFFFFF" opacity=".45"/>'
  +'<path d="M215 70 L240 108 L215 122 L192 106Z" fill="#FFFFFF"/><path d="M110 110 L130 140 L110 152 L92 138Z" fill="#FFFFFF" opacity=".9"/>'
  +'<path d="M36 64 q14-12 28 0 M76 46 q12-10 24 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
 }else if(art==="grid"){
  body='<rect width="320" height="300" fill="'+e.bg+'"/>';
  for(var gx=0;gx<8;gx++)for(var gy=0;gy<7;gy++){
   body+='<circle cx="'+(24+gx*40)+'" cy="'+(26+gy*40)+'" r="3" fill="#FFFFFF" opacity=".35"/>';
  }
  body+='<circle cx="160" cy="150" r="74" fill="none" stroke="'+a+'" stroke-width="10"/><circle cx="160" cy="150" r="34" fill="'+a+'"/>'
  +'<path d="M160 150 L238 84" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><circle cx="244" cy="78" r="13" fill="#FFFFFF"/>';
 }else if(art==="rings"){
  body='<rect width="320" height="300" fill="'+e.bg+'"/>';
  [118,92,66,42].forEach(function(r,i){body+='<circle cx="160" cy="150" r="'+r+'" fill="none" stroke="'+(i%2?a:"#FFFFFF")+'" stroke-width="9" opacity="'+(0.95-i*0.16)+'"/>';});
  body+='<circle cx="160" cy="150" r="16" fill="'+a+'"/><path d="M160 150 L262 62" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>';
 }else if(art==="burst"){
  body='<rect width="320" height="300" fill="'+e.bg+'"/>';
  for(var i=0;i<12;i++){var ang=i*30*Math.PI/180;
   body+='<path d="M160 150 L'+(160+Math.cos(ang)*190)+' '+(150+Math.sin(ang)*190)+' L'+(160+Math.cos(ang+.26)*190)+' '+(150+Math.sin(ang+.26)*190)+'Z" fill="'+a+'" opacity="'+(i%2?0.32:0.14)+'"/>';
  }
  body+='<circle cx="160" cy="150" r="58" fill="'+a+'"/><circle cx="160" cy="150" r="58" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="3 9"/>';
 }else if(art==="waves"){
  body='<rect width="320" height="300" fill="'+e.bg+'"/>';
  for(var w=0;w<6;w++){
   body+='<path d="M-10 '+(52+w*40)+' Q40 '+(28+w*40)+' 90 '+(52+w*40)+' T190 '+(52+w*40)+' T290 '+(52+w*40)+' T390 '+(52+w*40)+'" fill="none" stroke="'+(w%2?a:"#FFFFFF")+'" stroke-width="9" stroke-linecap="round" opacity="'+(0.95-w*0.11)+'"/>';
  }
 }else{ /* arch */
  body='<rect width="320" height="300" fill="'+e.bg+'"/><path d="M70 300 L70 130 A90 90 0 0 1 250 130 L250 300Z" fill="'+a+'"/>'
  +'<path d="M105 300 L105 150 A55 55 0 0 1 215 150 L215 300Z" fill="#FFFFFF" opacity=".85"/><circle cx="160" cy="128" r="26" fill="'+e.bg+'"/>';
 }
 return '<svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">'+body+'</svg>'
 +(e.text?'<span class="cz-text cz-disp" data-field="text" style="position:absolute;left:0;right:0;bottom:'+s(14)+';padding:0 '+s(14)+';text-shadow:2px 2px 0 rgba(0,0,0,.45)">'+esc(e.text)+'</span>':"");
}
function imageInner(e){
 return '<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">'
 +'<rect width="320" height="220" fill="#CDEEE9"/><circle cx="252" cy="52" r="30" fill="#FFC53D"/>'
 +'<path d="M0 220 L96 96 L168 220Z" fill="#1FA8A0"/><path d="M110 220 L210 76 L320 220Z" fill="#12736D"/>'
 +'<path d="M210 76 L232 104 L210 116 L190 102Z" fill="#FFFFFF"/></svg>'
 +(e.text?'<span class="cz-text" data-field="text" style="position:absolute;left:0;right:0;bottom:'+s(10)+';padding:0 '+s(12)+';font-weight:700">'+esc(e.text)+'</span>':"");
}
function innerHTML(e){
 var subFs=Math.max(11,Math.round(e.fs*.8));
 switch(e.type){
  case "nav":return '<div style="display:flex;align-items:center;gap:'+s(18)+';padding:'+s(8)+' 0;border-bottom:2px solid rgba(127,127,127,.35)">'
   +'<span class="cz-text cz-disp" data-field="text" style="letter-spacing:-.02em">'+esc(e.text)+'</span>'
   +(e.sub?'<span class="cz-text cz-nav-links" data-field="sub" style="margin-left:auto;font-size:'+s(14)+';font-weight:600;opacity:.75;white-space:pre">'+esc(e.sub)+'</span>':"")
   +'<span class="cz-text cz-disp" data-field="cta" style="margin-left:auto;background:'+state.page.accent+';color:'+(PALETTES[spec.palette]?PALETTES[spec.palette].btnInk:"#fff")+';border:2px solid rgba(22,24,29,.85);border-radius:'+s(radiusFor(spec,"button"))+';padding:'+s(6)+' '+s(16)+';font-size:'+s(14)+'">'+esc(e.cta||"Start")+'</span></div>';
  case "headline":case "heading":
   return '<div class="cz-text cz-disp" data-field="text" style="line-height:1.04;letter-spacing:-.025em">'+esc(e.text)+'</div>';
  case "sub":case "text":
   return '<div class="cz-text" data-field="text" style="line-height:1.5">'+esc(e.text)+'</div>';
  case "button":
   return '<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+s(e.radius)+';padding:'+s(13)+' '+s(18)+';'+(spec.minimal?"":"box-shadow:3.5px 3.5px 0 rgba(22,24,29,.55);")+'">'
   +'<span class="cz-text cz-disp" data-field="text">'+esc(e.text)+'</span></div>';
  case "visual":return '<div style="position:relative;height:100%;border:2px solid rgba(22,24,29,.85);border-radius:'+s(e.radius)+';overflow:hidden;'+(spec.minimal?"":"box-shadow:6px 6px 0 rgba(22,24,29,.45);")+'">'+visualInner(e)+'</div>';
  case "image":return '<div style="position:relative;height:100%;border:2px solid rgba(22,24,29,.85);border-radius:'+s(e.radius)+';overflow:hidden">'+imageInner(e)+'</div>';
  case "shape":return shapeInner(e);
  case "divider":return '<div style="height:'+s(5)+';background:'+e.bg+';border-radius:99px"></div>';
  case "feature":
   if(e.plain)return '<div style="padding:'+s(6)+' 0;height:100%">'
    +'<div class="cz-text cz-disp" data-field="text" style="line-height:1.15;margin-bottom:'+s(7)+'">'+esc(e.text)+'</div>'
    +(e.sub?'<div class="cz-text" data-field="sub" style="font-size:'+s(subFs)+';font-weight:500;line-height:1.5;opacity:.78">'+esc(e.sub)+'</div>':"")+'</div>';
   return '<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+s(e.radius)+';padding:'+s(18)+';box-shadow:4px 4px 0 rgba(22,24,29,.4);height:100%">'
   +'<span style="display:block;width:'+s(30)+';height:'+s(30)+';background:'+(e.icon||state.page.accent)+';border:2px solid #fff;box-shadow:0 0 0 1.5px rgba(22,24,29,.35);border-radius:52% 48% 55% 45%/48% 55% 45% 52%;margin-bottom:'+s(12)+'"></span>'
   +'<div class="cz-text cz-disp" data-field="text" style="line-height:1.15;margin-bottom:'+s(7)+'">'+esc(e.text)+'</div>'
   +(e.sub?'<div class="cz-text" data-field="sub" style="font-size:'+s(subFs)+';font-weight:500;line-height:1.5;opacity:.78">'+esc(e.sub)+'</div>':"")+'</div>';
  case "pricing":return '<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+s(e.radius)+';padding:'+s(20)+' '+s(24)+';'+(spec.minimal?"":"box-shadow:5px 5px 0 rgba(22,24,29,.4);")+'display:flex;align-items:center;gap:'+s(20)+';flex-wrap:wrap">'
   +'<div style="flex:1;min-width:'+s(180)+'"><div class="cz-text cz-disp" data-field="text" style="line-height:1.15">'+esc(e.text)+'</div>'
   +(e.sub?'<div class="cz-text" data-field="sub" style="font-size:'+s(subFs)+';font-weight:500;opacity:.8;margin-top:'+s(5)+'">'+esc(e.sub)+'</div>':"")+'</div>'
   +'<span class="cz-text cz-disp" data-field="cta" style="background:'+state.page.accent+';color:'+(PALETTES[spec.palette]?PALETTES[spec.palette].btnInk:"#fff")+';border:2px solid rgba(22,24,29,.85);border-radius:'+s(radiusFor(spec,"button"))+';padding:'+s(10)+' '+s(22)+';font-size:'+s(16)+'">'+esc(e.cta||"Start")+'</span></div>';
  case "footer":return '<div class="cz-text" data-field="text" style="line-height:1.45">'+esc(e.text)+'</div>';
 }
 return '<div class="cz-text" data-field="text">'+esc(e.text)+'</div>';
}
function elStyle(e){
 var st="left:"+e.x+"%;top:"+e.y+"%;width:"+e.w+"%;z-index:"+e.z+";opacity:"+e.opacity
  +";color:"+e.color+";text-align:"+e.align+";font-size:"+s(e.fs)+";font-weight:"+(e.bold?800:500)
  +";transform:rotate("+(e.rot||0)+"deg)";
 if(e.h)st+=";height:"+s(e.h);
 return st;
}
function renderCanvas(assemble){
 computeScale();
 var f=FONTS[state.page.font]||FONTS.studio;
 board.style.backgroundColor=state.page.bg;
 board.style.setProperty("--cz-dfont",f.dcss);
 board.style.setProperty("--cz-bfont",f.bcss);
 var overlay=$("czPaintOverlay");
 board.className="cz-artboard"+(board.classList.contains("phone")?" phone":"")+(state.page.pattern!=="plain"?" pat-"+state.page.pattern:"")+(assemble&&!reduced?" assembling":"");
 Array.prototype.slice.call(board.querySelectorAll(".cz-el")).forEach(function(n){n.remove();});
 state.elements.slice().sort(function(a,b){return a.z-b.z;}).forEach(function(e,i){
  var d=document.createElement("div");
  d.className="cz-el"+(e.hidden?" hidden-el":"")+(e.id===targetId?" targeted":"");
  d.setAttribute("data-czid",e.id);
  d.setAttribute("title","Click to ask about the "+e.name.toLowerCase());
  d.style.setProperty("--i",i);
  d.setAttribute("style",elStyle(e)+";--i:"+i);
  d.innerHTML=innerHTML(e);
  board.insertBefore(d,overlay);
 });
 $("czFrameName").textContent=spec.name;
 if(assemble&&!reduced)setTimeout(function(){board.classList.remove("assembling");},1400);
}
function splatAt(xPct,yPct,color){
 if(reduced)return;
 var d=document.createElementNS("http://www.w3.org/2000/svg","svg");
 d.setAttribute("viewBox","0 0 100 100");d.classList.add("cz-splat");
 var sz=74;
 d.style.cssText="width:"+sz+"px;height:"+sz+"px;left:calc("+xPct+"% - "+(sz/2)+"px);top:calc("+yPct+"% - "+(sz/2)+"px);color:"+(color||"#FFC53D");
 d.innerHTML='<use href="#splatShape"></use>';
 board.appendChild(d);setTimeout(function(){d.remove();},840);
}
function paintSweep(){
 if(reduced)return;
 var ov=$("czPaintOverlay"),pal=PALETTES[spec.palette]||PALETTES.coralcream;
 ov.innerHTML='<svg viewBox="0 0 120 100" preserveAspectRatio="none"><g filter="url(#roughSoft)">'
 +'<path d="M-6 6 C30 -2 70 12 104 4 L112 16 L104 30 L114 44 L105 58 L113 72 L104 86 L110 98 C70 104 30 92 -6 100Z" fill="'+pal.accent+'"/>'
 +'<path d="M-6 26 C34 18 72 32 106 24 L112 40 L104 54 L112 68 C72 78 32 66 -6 74Z" fill="'+pal.accent2+'" opacity=".9"/>'
 +'<path d="M2 16 C40 10 76 20 104 14 M2 58 C40 52 76 60 104 54" fill="none" stroke="#ffffff" stroke-width="1.1" opacity=".4"/></g></svg>';
 ov.classList.remove("on");void ov.offsetWidth;ov.classList.add("on");
 setTimeout(function(){ov.classList.remove("on");ov.innerHTML="";},680);
}

/* ---------- more topics (common AI-website jobs) ---------- */
TOPICS.service={keys:["plumb","salon","tutor","booking","cleaning","electrician","repair","landscap","dentist","clinic","barber","handyman","service business","small business","local business"],
 names:["Northline Services","Bright & Co","The Local Pros","Harbor Services"],
 headlines:["Booked in a minute. Done properly.","We answer the phone. Imagine that.","Local, licensed, and actually on time","The job done right, the first visit"],
 subs:["Book online in under a minute, get a text when we're on the way, and pay only when the work is done.",
  "Family-run since 2009. Upfront prices, tidy work, and a guarantee in writing."],
 cta:"Book now",cta2:"See prices",nav:"Services  Prices  Reviews",visual:"On the job, on time",art:"arch",palette:"sky",font:"studio",layout:"split",
 features:[["Upfront pricing","The price we quote is the price you pay."],["Same-week slots","Book today, sorted this week."],["Guaranteed work","If it breaks again, we fix it free."]],
 pricing:"Call-out from $49",pricingSub:"Credited toward the job. No surprise fees, ever."};
TOPICS.event={keys:["event","conference","festival","meetup","workshop event","gala","fundraiser dinner"],
 names:["Northlight Fest","The Annual Gathering","Open Doors","Signal Summit"],
 headlines:["One weekend. Everyone you know.","Tickets are live. Rooms will fill.","Come for the talks. Stay for the people.","The best weekend of the year, again"],
 subs:["Two days of talks, workshops and very good coffee — with the schedule published before you buy, not after.",
  "Early tickets include workshops and the opening night. Student pricing, no questions asked."],
 cta:"Get tickets",cta2:"See schedule",nav:"Schedule  Speakers  Venue",visual:"Last year, main hall",art:"burst",palette:"coralcream",font:"studio",layout:"centered",
 features:[["40+ speakers","Practitioners, not pitch decks."],["Workshops included","Hands-on sessions, materials provided."],["Student pricing","Half price with any student ID."]],
 pricing:"Early tickets $79",pricingSub:"Full price $129 from next month. Refunds until two weeks out."};
TOPICS.blog={keys:["blog","newsletter","writing","essays","publication","podcast"],
 names:["The Slow Post","Field Notes","Marginalia","Sunday Draft"],
 headlines:["One essay a week. No noise.","Read it with coffee. Think about it all week.","Notes on work, tools and paying attention","Short emails, long shelf life"],
 subs:["A weekly essay on how things get made — read by 12,000 people who still like email.",
  "No growth hacks, no thread-bait. One good piece of writing, every Sunday morning."],
 cta:"Subscribe free",cta2:"Read the archive",nav:"Essays  About  Archive",visual:"This week's essay",art:"rings",palette:"sandink",font:"editorial",layout:"editorial",
 features:[["Weekly, not daily","One essay. Sunday. That's the deal."],["Free archive","Every past issue, readable without an account."],["No ads","Reader-supported, and it shows in the writing."]],
 pricing:"Free, or $5 a month to support it",pricingSub:"Supporters get the monthly long-form and the comments."};
TOPICS.nonprofit={keys:["nonprofit","charity","club","community","volunteer","foundation","society"],
 names:["Open Hands","The Commons","Neighbors United","Bright Futures"],
 headlines:["Neighbors helping neighbors","Small donations, visible results","Run by volunteers. Backed by this town.","Show up once. It changes things."],
 subs:["We run weekend programs for local families — funded by monthly donors, staffed by people from the neighborhood.",
  "Every dollar is tracked in public. Every program is open to everyone, no forms in triplicate."],
 cta:"Donate",cta2:"Volunteer",nav:"Programs  Impact  About",visual:"Saturday program, last month",art:"arch",palette:"forest",font:"workshop",layout:"split",
 features:[["Public books","Where every dollar went, updated monthly."],["Local first","Programs designed with the families who use them."],["Volunteer-run","92 cents of every dollar reaches programs."]],
 pricing:"$10 a month keeps the lights on",pricingSub:"Cancel anytime. Tax receipts emailed automatically."};
TOPICS.wedding={keys:["wedding","party page","birthday party","baby shower","reunion"],
 names:["Maya & Jon","The Big Day","Alex Turns 30","Save the Date"],
 headlines:["We're getting married","Save the date. Bring dancing shoes.","One party, everyone we love","It started with a coffee. It ends with cake."],
 subs:["Saturday, June 14th, at the old barn on Willow Road. Ceremony at four, dinner at six, dancing until they kick us out.",
  "Everything you need is on this page: directions, hotels, registry and the RSVP form."],
 cta:"RSVP",cta2:"Directions",nav:"Details  Travel  Registry",visual:"The venue, last summer",art:"arch",palette:"pinkpop",font:"editorial",layout:"centered",
 features:[["The venue","Willow Road Barn — parking on site, shuttle from town."],["Where to stay","Two hotels with room blocks until May."],["Registry","A short list, plus a honeymoon fund."]],
 pricing:"RSVP by May 1st",pricingSub:"Plus-ones welcome. Tell us about allergies in the form."};
TOPICS.waitlist={keys:["waitlist","coming soon","launch","beta signup","early access"],
 names:["Northloop","Coming Soon","First in Line","The Beta"],
 headlines:["Something good is coming","Join the waitlist. Skip the line later.","Built in public. Launching soon.","First 500 get it free for a year"],
 subs:["We're putting the finishing touches on it now. Join the list and you'll hear first — one email at launch, no drip campaign.",
  "Beta invites go out in batches every Friday. Tell us what you'd use it for and jump the queue."],
 cta:"Join the waitlist",cta2:"What is it?",nav:"About  Updates",visual:"A first look",art:"rings",palette:"charcoal",font:"studio",layout:"centered",
 features:[["Launch pricing locked","Waitlist members keep the early price forever."],["Beta batches weekly","Invites every Friday, in order."],["One email","At launch. Not a newsletter in disguise."]],
 pricing:"Free for the first 500",pricingSub:"No card required to join the list."};

/* ---------- directive engine: type anything ---------- */
function applyDirectives(sp,text){
 var t=" "+text.toLowerCase()+" ",changes=[];
 function has(re){return re.test(t);}
 if(has(/remove[^.]*\b(tiny|small|useless|micro|decorative|filler)\b[^.]*\b(text|labels?|captions?|copy)\b/)||has(/\b(no|kill|strip|lose)\b[^.]*\btiny\b/)||has(/tiny useless text/)){
  if(!sp.noTiny){sp.noTiny=true;changes.push("removed the tiny useless text — footer, captions and small print gone");}
 }
 if(has(/\bminimal(istic|ist)?\b|\bminimalism\b/)){
  sp.minimal=true;sp.pattern="plain";sp.decoration=0;sp.sticker=false;sp.density="airy";
  sp.typeScale=Math.max(sp.typeScale||1,1.08);sp.radius="rounded";
  if(["coralcream","pinkpop","sky","tealcream"].indexOf(sp.palette)>=0)sp.palette="quiet";
  changes.push("made it minimal — fewer elements, plain background, more air, bigger type");
 }
 if(has(/\b(dark|darker|black background|night mode)\b/)){
  var target=sp.minimal?"monodark":((sp.topic==="tech"||sp.topic==="game"||sp.font==="retro")?"darkcyan":"charcoal");
  if(sp.palette!==target){sp.palette=target;changes.push("went dark — "+PALETTES[target].name);}
 }
 if(has(/\b(light|lighter|brighten|white background)\b/)&&PALETTES[sp.palette]&&PALETTES[sp.palette].dark){
  sp.palette=sp.minimal?"quiet":"coralcream";changes.push("brought it back to light");
 }
 if(has(/\b(bolder|more bold|punchier look|louder)\b/)){
  sp.typeScale=clamp((sp.typeScale||1)*1.12,.8,1.45);sp.headlineScale=clamp((sp.headlineScale||1)*1.08,.8,1.5);
  changes.push("bolder — type scaled up");
 }
 if(has(/\b(cleaner|tidier|neater)\b/)){
  sp.pattern="plain";sp.decoration=0;sp.sticker=false;changes.push("cleaned up — decoration and pattern removed");
 }
 if(has(/\b(busier|more detail|more detailed|add detail|more stuff|more going on)\b/)){
  sp.decoration=2;sp.pattern="wash";sp.sticker=true;sp.minimal=false;sp.noTiny=false;sp.density="dense";
  changes.push("added detail back — pattern, sticker, denser sections");
 }
 if(has(/\b(more colou?rful|colou?rful|rainbow|more colou?r)\b/)){
  if(!PALETTES[sp.palette].dark)sp.palette="pinkpop";
  sp.pattern="wash";sp.decoration=2;sp.minimal=false;changes.push("more colour — brighter palette and paint wash");
 }
 if(has(/\b(monochrome|black and white|grayscale|greyscale|no colou?r)\b/)){
  sp.palette=PALETTES[sp.palette].dark?"monodark":"mono";sp.pattern="plain";
  changes.push("monochrome — one ink, no colour");
 }
 if(has(/\b(more whitespace|more white space|airy|more space|spread (it )?out|breathing room)\b/)){
  sp.density="airy";changes.push("more whitespace — sections spread apart");
 }
 if(has(/\b(tighter|compact|denser|less space)\b/)){
  sp.density="dense";changes.push("tightened the spacing");
 }
 if(has(/\b(bigger (type|text|headline|heading)|larger (type|headline)|huge type|big type)\b/)){
  sp.headlineScale=clamp((sp.headlineScale||1)*1.22,.8,1.6);
  if(has(/huge type|big type/))sp.layout="bigtype";
  changes.push("bigger headline type");
 }
 if(has(/\b(smaller (type|text|headline)|shrink the (type|headline))\b/)){
  sp.headlineScale=clamp((sp.headlineScale||1)*.85,.6,1.6);changes.push("smaller headline type");
 }
 if(has(/\b(fewer sections|less sections|remove sections|cut sections)\b/)){
  sp.hideFeats=true;changes.push("cut the feature sections");
 }
 if(has(/\b(more sections|add sections|bring back.*features)\b/)){
  sp.hideFeats=false;sp.density="normal";changes.push("sections back in");
 }
 if(has(/\bretro\b/)&&!has(/retro terminal/)){
  sp.font="retro";sp.palette="darkcyan";sp.radius="sharp";sp.pattern="plain";changes.push("retro terminal treatment");
 }
 if(has(/\bfuturistic\b|\bsci-?fi\b|\bcyber\b/)){
  sp.font="mono";sp.palette="darkcyan";sp.radius="sharp";sp.pattern="plain";changes.push("futuristic — mono type on deep dark");
 }
 if(has(/\bhandmade\b|\bhand-drawn\b|\bcrafted\b|\bartisan\b/)){
  sp.font="workshop";if(!PALETTES[sp.palette].dark)sp.palette="warm";
  sp.pattern="wash";sp.decoration=2;sp.radius="rounded";changes.push("handmade — slab type, warm paper, paint wash");
 }
 if(has(/\b(corporate|professional|serious|businesslike)\b/)){
  sp.font="quiet";sp.palette="quiet";sp.pattern="plain";sp.decoration=0;sp.sticker=false;sp.radius="rounded";
  changes.push("corporate — quiet type, one restrained accent, no decoration");
 }
 if(has(/\b(playful|fun|cheerful|silly)\b/)){
  sp.pattern="wash";sp.decoration=2;sp.sticker=true;sp.minimal=false;sp.radius="pill";
  if(!PALETTES[sp.palette].dark&&sp.palette==="quiet")sp.palette="coralcream";
  changes.push("more playful — paint wash, sticker, pill buttons");
 }
 if(has(/\b(elegant|luxury|luxurious|fancy|refined)\b/)){
  sp.font="editorial";if(!PALETTES[sp.palette].dark)sp.palette="sandink";
  sp.pattern="plain";sp.decoration=0;sp.radius="sharp";sp.typeScale=Math.max(sp.typeScale||1,1.05);
  changes.push("elegant — serif display, sand and clay, sharp corners");
 }
 if(has(/\bbrutalist\b|\bbrutalism\b/)){
  sp.font="mono";sp.palette="monored";sp.radius="sharp";sp.pattern="plain";sp.decoration=0;sp.sticker=false;
  sp.headlineScale=clamp((sp.headlineScale||1)*1.15,.8,1.6);
  changes.push("brutalist — mono type, red on white, square everything");
 }
 if(has(/\b(newspaper|editorial|magazine)\b/)){
  sp.layout="editorial";sp.font="editorial";sp.radius="sharp";sp.pattern="plain";
  if(!PALETTES[sp.palette].dark)sp.palette="sandink";
  changes.push("newspaper treatment — editorial layout, serif headline, ruled divider");
 }
 if(has(/\bterminal\b|\bcommand line\b/)){
  sp.font="retro";sp.palette="darkcyan";sp.radius="sharp";sp.pattern="plain";changes.push("terminal look");
 }
 if(has(/\bwarm(er)?\b/)&&!has(/handmade/)){
  if(!PALETTES[sp.palette].dark){sp.palette="warm";sp.font="workshop";changes.push("warmer — warm paper and slab type");}
 }
 if(has(/\b(cool|cold|icy)\b/)){
  if(!PALETTES[sp.palette].dark){sp.palette="sky";changes.push("cooler palette");}
 }
 if(has(/\b(soft|pastel|gentle)\b/)){
  if(!PALETTES[sp.palette].dark){sp.palette="pinkpop";sp.radius="pill";sp.pattern="wash";changes.push("softer — pastel palette, pill corners");}
 }
 if(has(/\b(sharp|square) corners\b/)){sp.radius="sharp";changes.push("sharp square corners");}
 if(has(/\brounded corners\b/)){sp.radius="rounded";changes.push("rounded corners");}
 if(has(/\bpill (buttons|corners)\b/)){sp.radius="pill";changes.push("pill buttons");}
 if(has(/\bdot grid\b|\bdots\b/)){sp.pattern="dots";changes.push("dot grid background");}
 if(has(/\bpaint wash\b/)){sp.pattern="wash";changes.push("paint wash background");}
 if(has(/\bplain background\b|\bno pattern\b/)){sp.pattern="plain";changes.push("plain background");}
 return changes;
}

/* ---------- description -> spec ---------- */
function detectTopic(text){
 var t=text.toLowerCase(),best=null,bestLen=0;
 Object.keys(TOPICS).forEach(function(k){
  TOPICS[k].keys.forEach(function(key){
   if(t.indexOf(key)>=0&&key.length>bestLen){best=k;bestLen=key.length;}
  });
 });
 return best||"generic";
}
function parseDescription(text){
 var seed=hash(text.toLowerCase());
 var topic=detectTopic(text),bank=TOPICS[topic];
 var sp=defaultSpec();
 sp.topic=topic;
 sp.name=pick(bank.names,seed);
 var nameMatch=text.match(/(?:called|named)\s+["“]?([A-Z][\w&' ]{1,28}?)(?:["”.,]|$)/);
 if(nameMatch)sp.name=nameMatch[1].trim();
 var subj=text.match(/for (?:a|an|the)\s+([a-z][a-z ]{2,34}?)(?:\s+that\b|\s+with\b|,|\.|$)/i);
 if(topic==="generic"&&subj)sp.subject=subj[1].trim();
 sp.layout=pick([bank.layout].concat(LAYOUTS.filter(function(l){return l!==bank.layout;})),seed%3===0?0:seed);
 sp.palette=bank.palette;sp.font=bank.font;
 sp.headlineIdx=seed%bank.headlines.length;
 sp.subIdx=seed%bank.subs.length;
 sp.pattern=(sp.font==="drafting"||sp.font==="swiss")?"dots":(seed%2?"wash":"plain");
 sp.radius=(sp.font==="retro"||sp.font==="pixel"||sp.font==="swiss"||sp.font==="drafting")?"sharp":"pill";
 var t=text.toLowerCase();
 if(/centered|centred/.test(t))sp.layout="centered";
 if(/editorial|newspaper|magazine/.test(t))sp.layout="editorial";
 if(/sidebar/.test(t))sp.layout="sidebar";
 if(/huge type|big type|massive headline/.test(t))sp.layout="bigtype";
 if(/card grid|grid of cards/.test(t))sp.layout="cards";
 if(/split/.test(t))sp.layout="split";
 applyDirectives(sp,text);
 return sp;
}

/* ---------- chat + versions ---------- */
function addMsg(text,who){
 var d=document.createElement("div");
 d.className="cz-msg "+who;d.innerHTML=text;
 $("czMsgs").appendChild(d);
 $("czMsgs").scrollTop=$("czMsgs").scrollHeight;
 return d;
}
function paintingMsg(){
 return addMsg('<span class="cz-painting"><i style="background:#FF6B5E"></i><i style="background:#FFC53D"></i><i style="background:#1FA8A0"></i> Painting…</span>',"ai");
}
function pushVersion(label){
 versions=versions.slice(0,versionIdx+1);
 versions.push({label:label,state:clone(state),spec:clone(spec)});
 if(versions.length>30)versions.shift();
 versionIdx=versions.length-1;
 renderVersions();
}
function renderVersions(){
 var box=$("czVersions");
 box.className="cz-versions"+(versions.length>1?" on":"");
 box.innerHTML=versions.map(function(v,i){
  return '<button type="button" class="cz-ver" data-ver="'+i+'" aria-pressed="'+(i===versionIdx)+'" title="'+escA(v.label)+'">v'+(i+1)+'</button>';
 }).join("")+(versions[versionIdx]?'<span style="font-size:12.5px;color:var(--soft);font-weight:600">'+esc(versions[versionIdx].label)+'</span>':"");
}
function restoreVersion(i){
 if(!versions[i])return;
 versionIdx=i;
 state=clone(versions[i].state);spec=clone(versions[i].spec);
 selectedId=null;setTarget(null);
 renderCanvas(true);renderVersions();syncWorlds();syncFixes();
}
function describeSpec(sp){
 var pal=PALETTES[sp.palette],f=FONTS[sp.font];
 return LAYOUT_NAMES[sp.layout]+", "+(pal?pal.name:sp.palette)+", "+(f?f.name:sp.font)+" type";
}
function commit(label,reply,assemble){
 renderCanvas(assemble);
 pushVersion(label);
 syncWorlds();syncFixes();
 if(reply)addMsg(reply,"ai");
 var e=byId("headline");
 if(e)splatAt(e.x+e.w/2,Math.max(4,e.y),state.page.accent);
}
function regen(label,reply,preserveCopy){
 var preserve=preserveCopy===false?null:copySnapshot();
 if(preserveCopy&&preserveCopy.drop)preserveCopy.drop.forEach(function(id){delete preserve[id];});
 state=buildState(spec,preserve);
 commit(label,reply,true);
}

/* ---------- element-level asks ---------- */
var TARGETS=[
 [/headline|title|heading/,"headline"],[/subline|subtitle|subtext|description/,"sub"],
 [/second button|ghost button|other button/,"btn2"],[/button|cta/,"button"],
 [/nav|menu|header|logo/,"nav"],[/image|visual|picture|panel|illustration|photo/,"visual"],
 [/pricing|price strip|price/,"pricing"],[/footer/,"footer"],
 [/sticker|starburst|shape|blob|squiggle|arrow/,"shape"],[/divider|line/,"divider"],[/feature/,"feature"]
];
function findTarget(clause){
 for(var i=0;i<TARGETS.length;i++){
  if(TARGETS[i][0].test(clause)){
   var kind=TARGETS[i][1];
   if(kind==="button")return state.elements.filter(function(e){return e.type==="button"&&!e.hidden;})[0]||null;
   if(kind==="visual")return state.elements.filter(function(e){return (e.type==="visual"||e.type==="image")&&!e.hidden;})[0]||null;
   if(kind==="shape")return state.elements.filter(function(e){return e.type==="shape";})[0]||null;
   if(kind==="feature")return state.elements.filter(function(e){return e.type==="feature";});
   return byId(kind)||state.elements.filter(function(e){return e.type===kind;})[0]||null;
  }
 }
 if(/\bit\b|\bthis\b|\bthat\b/.test(clause))return sel()||byId(targetId);
 return null;
}
function asList(t){return Array.isArray(t)?t:(t?[t]:[]);}
function elHeightPct(e){var n=nodeOf(e.id);return n?n.offsetHeight/board.clientHeight*100:8;}
function moveTo(e,pos){
 var h=elHeightPct(e);
 if(/center|middle/.test(pos)){e.x=clamp(50-e.w/2,0,100-e.w);if(/middle|dead center|center of/.test(pos))e.y=clamp(50-h/2,0,97);}
 if(/\bleft\b/.test(pos))e.x=4;
 if(/\bright\b/.test(pos))e.x=clamp(96-e.w,0,96);
 if(/\btop\b/.test(pos))e.y=(e.type==="nav")?2.2:3;
 if(/\bbottom\b/.test(pos))e.y=clamp(97-h,0,95);
}
function colorIn(clause){
 var names=Object.keys(COLOR_NAMES);
 for(var i=0;i<names.length;i++)if(new RegExp("\\b"+names[i]+"\\b").test(clause))return names[i];
 return null;
}
function addElementKind(kind){
 var pal=PALETTES[spec.palette],t=TOPICS[spec.topic];
 if(kind==="pricing"){
  var p=byId("pricing");
  if(p){if(p.hidden){p.hidden=false;return "brought the pricing strip back";}return null;}
  state.elements.push(el({id:"pricing",type:"pricing",name:"Pricing strip",text:t.pricing,sub:spec.noTiny?"":t.pricingSub,cta:"Start",
   x:5,y:83,w:90,z:6,fs:20,bold:true,color:pal.bg,bg:pal.ink,radius:radiusFor(spec,"panel")}));
  var f=byId("footer");if(f)f.y=95;
  return "added a pricing strip at the bottom";
 }
 if(kind==="feature"){
  var hidden=state.elements.filter(function(e){return e.type==="feature"&&e.hidden;});
  if(hidden.length){hidden.forEach(function(e){e.hidden=false;});spec.hideFeats=false;return "brought the features back";}
  if(spec.hideFeats){spec.hideFeats=false;state=buildState(spec,copySnapshot());return "brought the feature sections back";}
  return null;
 }
 var z=state.elements.reduce(function(m,e){return Math.max(m,e.z);},0)+1;
 var made=null;
 if(kind==="sticker"||kind==="starburst"){
  var st=byId("sticker1");
  if(st&&st.hidden){st.hidden=false;spec.sticker=true;return "brought the sticker back";}
  made=el({type:"shape",kind:"starburst",name:"Sticker",text:"new!",x:80,y:34,w:13,h:100,z:z,fs:18,bold:true,align:"center",color:"#7A4A00",bg:pal.accent2,rot:-8});
 }else if(kind==="button"){
  made=el({type:"button",name:"Button",text:"Click me",x:38,y:62,w:24,z:z,fs:16,bold:true,align:"center",color:pal.btnInk,bg:pal.accent,radius:radiusFor(spec,"button")});
 }else if(kind==="heading"||kind==="headline"){
  made=el({type:"heading",name:"Heading",text:"New heading",x:28,y:38,w:44,z:z,fs:38,bold:true,color:pal.ink});
 }else if(kind==="text"){
  made=el({type:"text",name:"Text",text:"Write something plain and specific here.",x:30,y:42,w:40,z:z,fs:17,color:pal.muted});
 }else if(kind==="image"||kind==="visual"){
  made=el({type:"image",name:"Image",text:spec.noTiny?"":"Your image here",x:32,y:34,w:36,h:230,z:z,fs:15,align:"center",color:pal.ink,bg:"#CDEEE9",radius:radiusFor(spec,"panel")});
 }else if(kind==="divider"){
  made=el({type:"divider",name:"Divider",text:"",x:10,y:66,w:80,z:z,fs:14,bg:pal.ink});
 }else if(kind==="squiggle"){
  made=el({type:"shape",kind:"squiggle",name:"Squiggle",text:"",x:37,y:60,w:26,h:44,z:z,fs:16,bg:pal.accent});
 }else if(kind==="arrow"){
  made=el({type:"shape",kind:"arrow",name:"Arrow",text:"",x:40,y:56,w:20,h:76,z:z,fs:16,bg:pal.accent,rot:-6});
 }else if(kind==="blob"){
  made=el({type:"shape",kind:"blob",name:"Blob",text:"pop",x:41,y:38,w:18,h:130,z:z,fs:19,bold:true,align:"center",color:pal.ink,bg:pal.accent2});
 }
 if(!made)return null;
 state.elements.push(made);selectedId=made.id;
 return "added a "+kind;
}
function applyClause(raw){
 var clause=raw.toLowerCase().trim(),m;
 if(!clause)return null;
 m=clause.match(/\badd\b.*\b(pricing|button|sticker|heading|headline|text|image|visual|divider|feature|features|squiggle|arrow|blob)\b/);
 if(m)return addElementKind(m[1]==="features"?"feature":m[1]);
 m=clause.match(/\b(remove|delete|hide|show)\b/);
 if(m){
  var list0=asList(findTarget(clause));
  if(list0.length){
   if(m[1]==="remove"||m[1]==="delete"||m[1]==="hide"){
    list0.forEach(function(e){e.hidden=true;});
    if(list0[0].type==="feature")spec.hideFeats=true;
    return "removed the "+list0[0].name.toLowerCase()+(list0.length>1?"s":"");
   }
   list0.forEach(function(e){e.hidden=false;});
   return "brought the "+list0[0].name.toLowerCase()+" back";
  }
 }
 if(/center everything|centre everything|center it all/.test(clause)){
  state.elements.forEach(function(e){
   if(e.hidden||e.type==="nav")return;
   if(["headline","heading","sub","text","footer","feature"].indexOf(e.type)>=0){e.align="center";e.x=clamp(50-e.w/2,0,100-e.w);}
   if(e.type==="visual"||e.type==="image")e.x=clamp(50-e.w/2,0,100-e.w);
  });
  return "centered everything";
 }
 var list=asList(findTarget(clause));
 m=clause.match(/\b(under|below|above|over|beside|next to|left of|right of)\b/);
 if(m&&list.length){
  var other=asList(findTarget(clause.split(m[1])[1]||""))[0];
  if(other&&other.id!==list[0].id){
   var e=list[0],h=elHeightPct(e),oh=elHeightPct(other);
   if(m[1]==="under"||m[1]==="below"){e.x=other.x;e.y=clamp(other.y+oh+2,0,95);}
   else if(m[1]==="above"||m[1]==="over"){e.x=other.x;e.y=clamp(other.y-h-2,0,95);}
   else if(m[1]==="left of"){e.x=clamp(other.x-e.w-2,0,96);e.y=other.y;}
   else{e.x=clamp(other.x+other.w+2,0,96);e.y=other.y;}
   selectedId=e.id;
   return "put the "+e.name.toLowerCase()+" "+m[1]+" the "+other.name.toLowerCase();
  }
 }
 if(list.length&&(/\b(move|put|place|shift|send)\b/.test(clause)||/\bon the (left|right|top|bottom)\b/.test(clause)||/\bto the (left|right|top|bottom|center|middle)\b/.test(clause))){
  list.forEach(function(e){moveTo(e,clause);});
  if(list.length===1&&/center|middle/.test(clause)&&["headline","heading","sub","text"].indexOf(list[0].type)>=0)list[0].align="center";
  selectedId=list[0].id;
  return "moved the "+list[0].name.toLowerCase();
 }
 if(list.length&&/^\s*(center|centre)\b/.test(clause)){
  list.forEach(function(e){moveTo(e,"center");});
  if(["headline","heading","sub","text"].indexOf(list[0].type)>=0)list[0].align="center";
  selectedId=list[0].id;
  return "centered the "+list[0].name.toLowerCase();
 }
 m=clause.match(/\balign\b.*\b(left|center|right)\b/);
 if(m&&list.length){list.forEach(function(e){e.align=m[1];});return "aligned the "+list[0].name.toLowerCase()+" "+m[1];}
 if(/\b(bigger|larger|huge|grow)\b/.test(clause)&&list.length){
  list.forEach(function(e){e.fs=clamp(Math.round(e.fs*1.25),9,120);e.w=clamp(e.w*1.12,6,100);if(e.h)e.h=Math.round(e.h*1.15);});
  selectedId=list[0].id;return "made the "+list[0].name.toLowerCase()+" bigger";
 }
 if(/\b(smaller|tiny|shrink)\b/.test(clause)&&list.length&&!/tiny.*text/.test(clause)){
  list.forEach(function(e){e.fs=clamp(Math.round(e.fs*.8),9,120);e.w=clamp(e.w*.9,6,100);if(e.h)e.h=Math.round(e.h*.87);});
  selectedId=list[0].id;return "made the "+list[0].name.toLowerCase()+" smaller";
 }
 if(/\bbold\b/.test(clause)&&list.length){
  var un=/not bold|unbold|regular/.test(clause);
  list.forEach(function(e){e.bold=!un;});
  return (un?"unbolded":"bolded")+" the "+list[0].name.toLowerCase();
 }
 var cn=colorIn(clause);
 if(cn&&list.length){
  var hex=COLOR_NAMES[cn];
  list.forEach(function(e){
   if(/text/.test(clause))e.color=hex;
   else if(["button","shape","pricing","visual","image","divider"].indexOf(e.type)>=0){e.bg=hex;e.accentBg=false;}
   else if(e.type==="feature")e.icon=hex;
   else e.color=hex;
  });
  selectedId=list[0].id;
  return "made the "+list[0].name.toLowerCase()+" "+cn;
 }
 return null;
}

/* ---------- style worlds ---------- */
var WORLDS=[
 {id:"retro",name:"Retro Terminal",aa:"Aa",font:"retro",palette:"darkcyan",pattern:"plain",radius:"sharp"},
 {id:"drafting",name:"Drafting Table",aa:"Aa",font:"drafting",palette:"cobaltpaper",pattern:"dots",radius:"sharp"},
 {id:"swiss",name:"Swiss Grid",aa:"Aa",font:"swiss",palette:"monored",pattern:"plain",radius:"sharp"},
 {id:"workshop",name:"Warm Workshop",aa:"Aa",font:"workshop",palette:"warm",pattern:"plain",radius:"rounded"},
 {id:"pixel",name:"Pixel World",aa:"Aa",font:"pixel",palette:"pixel",pattern:"plain",radius:"sharp"},
 {id:"quiet",name:"Quiet Product",aa:"Aa",font:"quiet",palette:"quiet",pattern:"plain",radius:"rounded"}
];
function renderWorlds(){
 $("czWorlds").innerHTML=WORLDS.map(function(w){
  return '<button type="button" class="cz-world" data-world="'+w.id+'" aria-pressed="false"><span class="aa" style="font-family:'+FONTS[w.font].dcss+'">Aa</span>'+w.name+'</button>';
 }).join("");
}
function syncWorlds(){
 Array.prototype.forEach.call(document.querySelectorAll("[data-world]"),function(b){
  b.setAttribute("aria-pressed",String(spec.world===b.getAttribute("data-world")));
 });
}
function applyWorld(id){
 var w=null;WORLDS.forEach(function(x){if(x.id===id)w=x;});
 if(!w)return;
 spec.world=id;spec.font=w.font;spec.palette=w.palette;spec.pattern=w.pattern;spec.radius=w.radius;
 spec.minimal=false;
 regen(w.name,"Regenerated in <b>"+w.name+"</b> — "+describeSpec(spec)+". Same words, new world.",true);
}

/* ---------- fix the vibe-coded stuff ---------- */
var fixUndo={};
function scanText(re){
 return state.elements.some(function(e){return re.test(e.text||"")||re.test(e.sub||"");});
}
var FIXES=[
 {id:"purple",label:"Remove purple gradient",ban:"No purple, indigo or blue-to-violet gradients — on buttons, heroes or text. One flat accent from the locked palette.",
  apply:function(){
   var purple=/^#(7C5CD6|6366F1|A855F7|8B5CF6|6D28D9|7C3AED)$/i;
   var found=state.elements.some(function(e){return purple.test(e.bg||"")||purple.test(e.color||"");})||purple.test(state.page.accent);
   if(!found)return null;
   spec.palette=PALETTES[spec.palette].dark?"charcoal":"quiet";
   return {change:"killed the purple — flat accent from the palette instead",regen:true};
  }},
 {id:"emojis",label:"Remove emojis",ban:"No emojis as icons, bullets or decoration. Draw the specific mark or use type alone.",
  apply:function(){
   var re=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,found=false;
   state.elements.forEach(function(e){
    ["text","sub","cta"].forEach(function(f){
     if(e[f]&&re.test(e[f])){found=true;e[f]=e[f].replace(re,"").replace(/\s{2,}/g," ").trim();}
     re.lastIndex=0;
    });
   });
   return found?{change:"stripped every emoji from the copy"}:null;
  }},
 {id:"tiny",label:"Remove tiny useless text",ban:"No decorative micro-labels, captions, kickers or small print. If text is not needed to act, it does not ship.",
  apply:function(){
   if(spec.noTiny)return null;
   spec.noTiny=true;
   return {change:"removed the tiny useless text — footer, captions and small print gone",regen:true};
  }},
 {id:"hero",label:"Kill the generic hero",ban:"No centred hero with two buttons and a logo strip. Open with the product itself, asymmetric, one sentence, one action.",
  apply:function(){
   if(spec.layout!=="centered")return null;
   spec.layout="editorial";
   return {change:"killed the generic centred hero — editorial layout, headline left, rule under it",regen:true};
  }},
 {id:"round",label:"Un-round everything",ban:"One decided corner system. No pill-everything, no cards inside cards; separate with space and rules.",
  apply:function(){
   if(spec.radius!=="pill")return null;
   spec.radius="rounded";
   return {change:"un-rounded it — one corner system, pills only where they earn it",regen:true};
  }},
 {id:"copy",label:"Real copy",ban:"No filler copy: supercharge, seamless, elevate, unlock, revolutionise. Headlines say what this does, for whom.",
  apply:function(){
   if(!scanText(/supercharge|seamless|elevate|unlock|revolutioni[sz]e|all-in-one|cutting-edge|game-changer/i))return null;
   spec.headlineIdx++;spec.subIdx++;
   return {change:"rewrote the filler copy into plain, specific words",regen:true,drop:["headline","sub"]};
  }},
 {id:"fakestats",label:"Remove fake stats / testimonials",ban:"No fake stats, fake testimonials or generated avatar rows. Real numbers, a named real quote, or nothing.",
  apply:function(){
   var re=/\b\d+(\.\d+)?[kKmM]?\+?\s*(users|customers|reviews|stars|downloads)\b|★|testimonial/i,found=false;
   state.elements.forEach(function(e){
    if(re.test(e.text||"")||re.test(e.sub||"")){e.hidden=true;found=true;}
   });
   return found?{change:"removed the fake stats"}:null;
  }},
 {id:"glow",label:"Remove glow blobs / glass",ban:"No glowing blurred blobs, glassmorphism or neon glow as decoration. Visual interest lives in one chosen place.",
  apply:function(){
   if(spec.pattern!=="wash"&&spec.decoration===0)return null;
   spec.pattern="plain";spec.decoration=0;
   return {change:"removed the glow — plain background, interest back in the type and visual",regen:true};
  }},
 {id:"spacing",label:"Fix identical spacing",ban:"Spacing scale 4, 8, 12, 16, 24, 32, 48. Space between groups larger than space inside them; rhythm varies on purpose.",
  apply:function(){
   if(spec.rhythm)return null;
   spec.rhythm=true;
   return {change:"varied the rhythm — sections no longer sit on identical spacing",regen:true};
  }},
 {id:"accent",label:"One accent color",ban:"One accent colour, under a tenth of any screen. No rainbow palette.",
  apply:function(){
   if(spec.oneAccent)return null;
   spec.oneAccent=true;
   return {change:"cut it to one accent — icons, sticker and visual now share it",regen:true};
  }},
 {id:"type",label:"Real type pairing",ban:"Name a display typeface with a voice plus one plain body face. No Inter-everywhere default.",
  apply:function(){
   if(spec.font!=="quiet"&&spec.font!=="studio")return null;
   spec.font=(["bakery","restaurant","nature","blog","wedding","nonprofit"].indexOf(spec.topic)>=0)?"editorial":"drafting";
   return {change:"real type pairing — "+FONTS[spec.font].name+" display over a plain body face",regen:true};
  }},
 {id:"sparkle",label:"Remove sparkle icons / arrows",ban:"No sparkle icons, no arrow on every button. Buttons say what they do.",
  apply:function(){
   var found=false;
   state.elements.forEach(function(e){
    if(e.type==="shape"&&(e.kind==="starburst"||e.kind==="arrow")&&!e.hidden){e.hidden=true;found=true;}
    if(e.text&&/→|➜|✨/.test(e.text)){e.text=e.text.replace(/[→➜✨]/g,"").trim();found=true;}
   });
   if(found)spec.sticker=false;
   return found?{change:"removed the sticker/sparkle decoration and button arrows"}:null;
  }},
 {id:"minimal",label:"Make it minimal",ban:"Minimal by default: fewer sections, more whitespace, one accent, larger type, decoration only with intent.",
  apply:function(){
   if(spec.minimal)return null;
   applyDirectives(spec,"make it minimalistic");
   return {change:"made it minimal — fewer elements, plain background, more air, bigger type",regen:true};
  }}
];
function renderFixes(){
 $("czFixes").innerHTML=FIXES.map(function(f){
  return '<button type="button" class="cz-fix" data-fix="'+f.id+'" aria-pressed="false">'+f.label+'</button>';
 }).join("");
}
function syncFixes(){
 Array.prototype.forEach.call(document.querySelectorAll("[data-fix]"),function(b){
  b.setAttribute("aria-pressed",String(!!(spec.fixes&&spec.fixes[b.getAttribute("data-fix")])));
 });
}
function toggleFix(id){
 var fix=null;FIXES.forEach(function(f){if(f.id===id)fix=f;});
 if(!fix)return;
 if(spec.fixes&&spec.fixes[id]){
  var snap=fixUndo[id];
  if(snap){state=clone(snap.state);spec=clone(snap.spec);}
  delete spec.fixes[id];
  commit("Undid: "+fix.label,"Undid <b>"+fix.label+"</b> — ban removed from your export prompt too.",true);
  return;
 }
 fixUndo[id]={state:clone(state),spec:clone(spec)};
 var result=fix.apply();
 spec.fixes=spec.fixes||{};spec.fixes[id]=true;
 if(result&&result.regen){
  var preserve=copySnapshot();
  if(result.drop)result.drop.forEach(function(k){delete preserve[k];});
  state=buildState(spec,preserve);
 }
 commit(fix.label,result
  ?"Fixed — "+result.change+". Added to your prompt bans."
  :"Already clean — this page has no "+fix.label.replace(/^(Remove|Kill the|Fix|Make it)\s+/i,"").toLowerCase()+" to fix. Added the ban to your export prompt anyway.",true);
}

/* ---------- variations ---------- */
var variationSpecs=[];
function miniHTML(sp){
 var pal=PALETTES[sp.palette],c=copyFor(sp);
 var blocks="";
 function blk(x,y,w,h,color,r){return '<i style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;background:'+color+';border-radius:'+(r||3)+'px"></i>';}
 blocks+=blk(5,5,90,4,pal.muted,2);
 if(sp.layout==="centered"){
  blocks+='<i class="m-head" style="left:12%;top:16%;width:76%;height:24%;color:'+pal.ink+';font-size:11px;text-align:center;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(38,44,24,9,pal.accent,99);blocks+=blk(24,58,52,26,pal.ink,5);
 }else if(sp.layout==="sidebar"){
  blocks+=blk(5,14,28,76,pal.ink,5);
  blocks+='<i class="m-head" style="left:40%;top:16%;width:54%;height:30%;color:'+pal.ink+';font-size:11px;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(40,52,24,9,pal.accent,99);blocks+=blk(40,68,54,10,pal.surface,4);blocks+=blk(40,82,54,10,pal.surface,4);
 }else if(sp.layout==="bigtype"){
  blocks+='<i class="m-head" style="left:5%;top:14%;width:90%;height:36%;color:'+pal.ink+';font-size:15px;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(5,58,24,9,pal.accent,99);blocks+=blk(57,54,38,34,pal.ink,5);
 }else if(sp.layout==="cards"){
  blocks+='<i class="m-head" style="left:5%;top:14%;width:58%;height:26%;color:'+pal.ink+';font-size:11px;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(68,14,27,30,pal.ink,5);blocks+=blk(5,52,43,16,pal.surface,4);blocks+=blk(52,52,43,16,pal.surface,4);
  blocks+=blk(5,72,43,16,pal.surface,4);blocks+=blk(52,72,43,16,pal.ink,4);
 }else if(sp.layout==="editorial"){
  blocks+='<i class="m-head" style="left:5%;top:14%;width:90%;height:26%;color:'+pal.ink+';font-size:13px;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(5,44,90,3,pal.accent,2);blocks+=blk(56,52,39,36,pal.ink,5);blocks+=blk(5,56,24,9,pal.accent,99);
 }else{
  blocks+='<i class="m-head" style="left:5%;top:16%;width:50%;height:30%;color:'+pal.ink+';font-size:11px;font-family:'+FONTS[sp.font].dcss+'">'+esc(c.head)+'</i>';
  blocks+=blk(5,52,24,9,pal.accent,99);blocks+=blk(60,16,35,44,pal.ink,5);
  blocks+=blk(5,70,28,16,pal.surface,4);blocks+=blk(36,70,28,16,pal.surface,4);blocks+=blk(67,70,28,16,pal.surface,4);
 }
 return '<span class="cz-mini" style="background:'+pal.bg+'">'+blocks+'</span>';
}
function showVariations(){
 var layouts=LAYOUTS.filter(function(l){return l!==spec.layout;});
 var palettes=Object.keys(PALETTES).filter(function(p){return p!==spec.palette&&p!=="custom";});
 var fonts=["studio","editorial","drafting","workshop","quiet","mono"].filter(function(f){return f!==spec.font;});
 var seed=hash(spec.topic+spec.name+versions.length);
 variationSpecs=[0,1,2].map(function(i){
  var sp=clone(spec);
  sp.layout=layouts[(seed+i*2)%layouts.length];
  sp.palette=palettes[(seed+i*5)%palettes.length];
  sp.font=fonts[(seed+i*3)%fonts.length];
  sp.headlineIdx=spec.headlineIdx+i+1;
  sp.pattern=i===1?"dots":(i===2?"plain":"wash");
  sp.radius=i===2?"sharp":"pill";
  sp.world=null;
  return sp;
 });
 var box=$("czVariations");
 box.className="cz-variations on";
 box.innerHTML=variationSpecs.map(function(sp,i){
  return '<button type="button" class="cz-var" data-var="'+i+'">'+miniHTML(sp)
   +'<span class="cz-var-name">'+LAYOUT_NAMES[sp.layout]+'<br>'+PALETTES[sp.palette].name+'</span></button>';
 }).join("");
 addMsg("Three takes on <b>"+esc(spec.name)+"</b> — different layout, palette and type each. Pick one and it becomes the page.","ai");
}

/* ---------- the ask ---------- */
var userGenerated=false;
function isGenerateIntent(text){
 var t=text.toLowerCase();
 if(/^(add|remove|delete|move|put|change|hide|show|make it|make the|darker|lighter|minimal|rewrite|swap|center|centre)\b/.test(t))return false;
 if(/^(make|build|create|generate|design|start)\b/.test(t)&&!/\b(it|this|that)\b/.test(t.split(" ").slice(0,4).join(" ")))return true;
 if(/\b(page|site|website|landing page|homepage)\b/.test(t))return true;
 if(/\bfor (a|an|the)\b/.test(t)&&detectTopic(t)!=="generic")return true;
 if(/^(a|an)\s+/.test(t)&&detectTopic(t)!=="generic")return true;
 return false;
}
function swapColors(text,sp){
 var m=text.toLowerCase().match(/(?:swap|change|switch)(?: the)? colou?rs?(?: to)?\s+(\w+)(?:\s+and\s+(\w+))?/)
  ||text.toLowerCase().match(/colou?rs? to\s+(\w+)(?:\s+and\s+(\w+))?/);
 if(!m)return null;
 var c1=COLOR_NAMES[m[1]],c2=m[2]?COLOR_NAMES[m[2]]:null;
 if(!c1)return null;
 var base=clone(PALETTES[sp.palette]);
 base.accent=c1;base.name=m[1]+(m[2]?" and "+m[2]:"");
 if(c2){base.bg=BG_NAMES[m[2]]||base.bg;base.accent2=c2;base.dark=(m[2]==="black"||m[2]==="dark");
  if(base.dark){base.ink="#F4F1EA";base.muted="#A8ADB6";base.surface="#1D2129";}}
 PALETTES.custom=base;sp.palette="custom";
 return "swapped the colours to "+m[1]+(m[2]?" and "+m[2]:"");
}
function handleAsk(raw,forceGenerate){
 var text=(raw||"").trim();
 if(!text)return;
 addMsg(esc(text),"user");
 var painting=paintingMsg();
 var generate=forceGenerate||!userGenerated&&isGenerateIntent(text)||isGenerateIntent(text);
 setTimeout(function(){
  painting.remove();
  if(generate){
   spec=parseDescription(text);
   state=buildState(spec);
   userGenerated=true;selectedId=null;setTarget(null,true);
   $("czAskBtn").textContent="Send";
   paintSweep();
   commit("Generated: "+spec.name,
    "Built <b>"+esc(spec.name)+"</b> — "+describeSpec(spec)+". Keep asking: <b>darker</b>, <b>make it minimal</b>, <b>remove the tiny useless text</b>, <b>new layout</b> — or click anything on the page to target it.",true);
   return;
  }
  var t=text.toLowerCase(),changes=[];
  userGenerated=true;$("czAskBtn").textContent="Send";
  if(/\b(variations?|alternatives?|other (options|takes|versions)|3 (takes|versions|options))\b/.test(t)){
   showVariations();return;
  }
  if(/\bsurprise me\b|\bsurprise\b/.test(t)){
   var seed=Date.now()%100000;
   spec.layout=pick(LAYOUTS,seed);
   spec.palette=pick(Object.keys(PALETTES).filter(function(p){return p!=="custom";}),seed>>2);
   spec.font=pick(["studio","editorial","drafting","workshop","quiet","mono","retro","pixel"],seed>>3);
   spec.headlineIdx++;spec.pattern=pick(["plain","dots","wash"],seed>>4);
   spec.radius=pick(["pill","rounded","sharp"],seed>>5);spec.world=null;
   paintSweep();
   regen("Surprise me","Surprise — <b>"+describeSpec(spec)+"</b>. Same topic, completely new decisions.",{drop:["headline"]});
   return;
  }
  if(/\bnew layout\b|\bdifferent layout\b|\brearrange\b|\bshuffle\b/.test(t)){
   var i=LAYOUTS.indexOf(spec.layout);
   spec.layout=LAYOUTS[(i+1)%LAYOUTS.length];
   regen("New layout","New layout — <b>"+LAYOUT_NAMES[spec.layout]+"</b>. Words and colours kept.",true);
   return;
  }
  var layoutMatch=t.match(/\b(centered|centred|editorial|sidebar|big[- ]type|cards?|split)( layout| hero)?\b/);
  if(layoutMatch&&/\blayout\b|\bhero\b|\blike\b|\bmake it\b/.test(t)){
   var lm={centered:"centered",centred:"centered",editorial:"editorial",sidebar:"sidebar","big-type":"bigtype","big type":"bigtype",card:"cards",cards:"cards",split:"split"};
   var targetLayout=lm[layoutMatch[1]];
   if(targetLayout&&targetLayout!==spec.layout){
    spec.layout=targetLayout;
    regen(LAYOUT_NAMES[targetLayout],"Switched to the <b>"+LAYOUT_NAMES[targetLayout]+"</b>.",true);
    return;
   }
  }
  var worldMatch=WORLDS.filter(function(w){return t.indexOf(w.name.toLowerCase())>=0;})[0];
  if(worldMatch){applyWorld(worldMatch.id);return;}
  if(/\b(punchier|rewrite|new|another|different|better)\b[^.]*\bheadline\b|\bheadline\b[^.]*\b(punchier|rewrite)\b/.test(t)){
   var bank=TOPICS[spec.topic];
   var shortest=bank.headlines.slice().sort(function(a,b){return a.length-b.length;})[0];
   spec.headlineIdx=bank.headlines.indexOf(shortest);
   if(byId("headline")&&byId("headline").text===shortest)spec.headlineIdx=(spec.headlineIdx+1)%bank.headlines.length;
   regen("Punchier headline","Punchier headline: <b>“"+esc(copyFor(spec).head)+"”</b>",{drop:["headline"]});
   return;
  }
  if(/\brewrite\b.*\b(copy|everything|text|words)\b|\bnew copy\b/.test(t)){
   spec.headlineIdx++;spec.subIdx++;
   regen("New copy","Rewrote the copy — new headline and subline, same layout.",{drop:["headline","sub","btn1","btn2"]});
   return;
  }
  /* change-text */
  var tm=text.match(/(?:change|set)\s+(?:the\s+)?(headline|title|heading|subline|subtitle|button|footer|pricing|nav|logo)?\s*(?:text\s+)?(?:to|says|say|read|reads)\s+["“]?(.+?)["”]?\s*$/i)
   ||text.match(/(?:the\s+)?(headline|title|heading|subline|subtitle|button|footer|pricing)\s+(?:says|say|reads|read)\s+["“]?(.+?)["”]?\s*$/i);
  if(tm&&tm[2]&&!/minimal|dark|bold|clean|playful/.test(tm[2].toLowerCase())){
   var te=asList(findTarget((tm[1]||"headline").toLowerCase()))[0]||byId("headline");
   if(te){
    te.text=tm[2].trim();selectedId=te.id;
    commit("Changed "+te.name.toLowerCase()+" text","Done — the "+te.name.toLowerCase()+" now says <b>“"+esc(te.text)+"”</b>.",false);
    return;
   }
  }
  /* directives + element clauses compose */
  var spClone=clone(spec);
  var swap=swapColors(text,spClone);
  if(swap)changes.push(swap);
  var dirChanges=applyDirectives(spClone,text);
  changes=changes.concat(dirChanges);
  var clauseText=text;
  if(targetId){
   selectedId=targetId;
   if(!/\b(it|this|that|headline|button|nav|footer|pricing|features?|visual|image|sticker|subline)\b/i.test(clauseText))
    clauseText=clauseText+" it";
  }
  var clauses=clauseText.split(/\s+and\s+|;|,/i).filter(function(c){
   var cl=c.toLowerCase();
   if(/minimal|tiny useless|darker|dark\b|bigger headline|more playful|cleaner|monochrome|whitespace|newspaper|brutalist|elegant|corporate|handmade|futuristic/.test(cl)
      &&!/\b(move|put|add|remove the (headline|button|features|pricing|sticker|footer|nav))\b/.test(cl))return false;
   return c.trim().length>0;
  });
  if(changes.length){
   spec=spClone;
   state=buildState(spec,copySnapshot());
  }
  var missed=[];
  clauses.forEach(function(c){
   var r=applyClause(c);
   if(r)changes.push(r);else if(c.trim())missed.push(c.trim());
  });
  if(changes.length){
   paintSweep();
   commit(text.slice(0,42),"Done — "+changes.join("; ")+"."
    +(missed.length?" Didn't understand: “"+esc(missed.join("”, “"))+"”.":""),true);
   return;
  }
  addMsg("I couldn't apply that one. I can generate a whole page (<b>“a dark page for a robotics team”</b>), restyle it (<b>minimal</b>, <b>brutalist</b>, <b>newspaper-like</b>, <b>remove the tiny useless text</b>), move things (<b>“headline on the left”</b>), recolour (<b>“swap colors to teal and cream”</b>), or add and remove sections (<b>“add pricing”</b>).","ai");
 },reduced?30:480);
}

/* ---------- starters, quick actions ---------- */
var STARTERS=[
 ["Small business","A plumbing company that answers the phone","A small business site for a local plumbing company that actually answers the phone"],
 ["Restaurant / café","Menu, bookings, warm and handmade","A restaurant page, warm and handmade, with bookings"],
 ["Online store","Fewer things, made properly","An online store for handmade goods, elegant and minimal"],
 ["App / SaaS","Landing page for a new tool","An app landing page for a productivity tool, clean and corporate"],
 ["Booking & services","Salon, tutor, plumber — book in a minute","A booking page for a hair salon, soft and playful"],
 ["Event page","Tickets, schedule, speakers","An event page for a design conference, bold and colorful"],
 ["Blog / newsletter","One essay a week, no noise","A newsletter page for a weekly essay, editorial and quiet"],
 ["Nonprofit / club","Donations, volunteers, impact","A nonprofit page for a community club, warm and trustworthy"]
];
var QUICK=["More bold","Cleaner","Darker","More playful","Add pricing","Rewrite headline","New layout","Surprise me","Remove tiny text","Make it minimal"];
function renderStarters(){
 $("czStarters").innerHTML=STARTERS.map(function(s,i){
  return '<button type="button" class="cz-starter" data-starter="'+i+'"><b>'+s[0]+'</b><span>'+s[1]+'</span></button>';
 }).join("");
 $("czQuick").innerHTML=QUICK.map(function(q){
  return '<button type="button" class="cz-chip" data-quick="'+escA(q)+'">'+q+'</button>';
 }).join("");
}

/* ---------- targeting + inline edit ---------- */
function setTarget(id,silent){
 targetId=id;
 var e=byId(id),chip=$("czTarget");
 if(e){
  chip.className="cz-target on";
  $("czTargetName").textContent="Asking about the "+e.name.toLowerCase();
  $("czAsk").placeholder="Ask AI about the "+e.name.toLowerCase()+"…";
  selectedId=id;
  if(!silent)$("czAsk").focus();
 }else{
  chip.className="cz-target";
  $("czAsk").placeholder=placeholderNow();
 }
 if(state)renderCanvas(false);
}
board.addEventListener("click",function(ev){
 if(editing)return;
 var node=ev.target.closest?ev.target.closest(".cz-el"):null;
 if(node)setTarget(node.getAttribute("data-czid"));
 else setTarget(null,true);
});
board.addEventListener("dblclick",function(ev){
 var tn=ev.target.closest?ev.target.closest(".cz-text"):null;
 var node=ev.target.closest?ev.target.closest(".cz-el"):null;
 if(tn&&node){ev.preventDefault();startEdit(tn,byId(node.getAttribute("data-czid")));}
});
function startEdit(textNode,e){
 if(editing||!e)return;
 editing={node:textNode,el:e,field:textNode.getAttribute("data-field")||"text",before:textNode.innerText};
 textNode.setAttribute("contenteditable","true");
 textNode.focus();
 var range=document.createRange();range.selectNodeContents(textNode);
 var sels=window.getSelection();sels.removeAllRanges();sels.addRange(range);
 textNode.addEventListener("blur",finishEdit,{once:true});
 textNode.addEventListener("keydown",editKeys);
}
function editKeys(ev){
 ev.stopPropagation();
 if(ev.key==="Enter"&&!ev.shiftKey){ev.preventDefault();editing.node.blur();}
 if(ev.key==="Escape"){editing.node.innerText=editing.before;editing.node.blur();}
}
function finishEdit(){
 if(!editing)return;
 var ed=editing;editing=null;
 ed.node.removeAttribute("contenteditable");
 ed.node.removeEventListener("keydown",editKeys);
 var val=ed.node.innerText.replace(/\s+\n/g,"\n").trim();
 if(val!==ed.before.trim()){
  ed.el[ed.field]=val;
  renderCanvas(false);
  pushVersion("Edited "+ed.el.name.toLowerCase());
 }else renderCanvas(false);
}

/* ---------- export ---------- */
function regionOf(e){
 var cx=e.x+e.w/2,cy=e.y+elHeightPct(e)/2;
 return (cy<30?"top":(cy<62?"middle":(cy<84?"lower":"bottom")))+" "+(cx<36?"left":(cx>64?"right":"center"));
}
function buildCzPrompt(){
 var pal=PALETTES[spec.palette],f=FONTS[spec.font];
 var vis=state.elements.filter(function(e){return !e.hidden;}).slice().sort(function(a,b){return a.y-b.y||a.x-b.x;});
 var L=[];
 L.push("Build this exact landing page for "+spec.name+". I generated and directed this layout — match the placement, text, colours and sizes below instead of inventing a layout.");
 L.push("");
 L.push("PAGE");
 L.push("- Layout: "+LAYOUT_NAMES[spec.layout]+(spec.minimal?", minimal — few elements, generous whitespace":"")+(spec.noTiny?", no tiny decorative text anywhere":"")+".");
 L.push("- Background: "+pal.bg.toUpperCase()+(pal.dark?" (dark page)":" (light page)")+", pattern: "+({plain:"plain, no pattern",dots:"dot grid",wash:"soft paint wash"})[spec.pattern]+".");
 L.push("- Palette: ink "+pal.ink.toUpperCase()+", muted "+pal.muted.toUpperCase()+", accent "+pal.accent.toUpperCase()+(spec.oneAccent?" (the only accent)":", second accent "+pal.accent2.toUpperCase())+", surface "+pal.surface.toUpperCase()+". No other colours.");
 L.push("- Fonts: display \""+f.display+"\", body \""+f.body+"\". No other typefaces.");
 L.push("- Corners: "+spec.radius+". On a phone everything stacks in the same order, full width, no horizontal scrolling, 44px+ tap targets.");
 L.push("");
 L.push("ELEMENTS, top to bottom (position = where it sits on the desktop page; x/y = % from the top-left):");
 vis.forEach(function(e,i){
  var bits=[e.name+" — "+regionOf(e)+" (x "+Math.round(e.x)+"%, y "+Math.round(e.y)+"%, width "+Math.round(e.w)+"%)"];
  if(e.text)bits.push("text exactly: \""+e.text+"\"");
  if(e.sub)bits.push("small text: \""+e.sub+"\"");
  if(e.cta)bits.push("button text: \""+e.cta+"\"");
  bits.push("type "+Math.round(e.fs)+"px"+(e.bold?", bold":"")+", aligned "+e.align+", text colour "+e.color.toUpperCase());
  if(e.bg&&e.bg!=="transparent")bits.push("fill "+e.bg.toUpperCase());
  if(e.rot)bits.push("rotated "+Math.round(e.rot)+" degrees");
  if(e.type==="visual")bits.push("a drawn "+(e.art||"abstract")+" visual panel in the palette — drawn, not a stock photo");
  if(e.type==="shape")bits.push("a "+e.kind+" sticker/shape, hand-drawn feel");
  L.push((i+1)+". "+bits.join("; ")+".");
 });
 L.push("");
 L.push("NEVER USE");
 var bans=["Purple/blue gradients, gradient text","Emojis as icons or decoration","Glassmorphism, glowing blobs, soft blurred shadows everywhere",
  "The identical three-card feature grid with an icon in a rounded square","ALL-CAPS eyebrow labels above every heading",
  "Filler copy: supercharge, seamless, elevate, unlock, revolutionise","Fake stats, fake testimonials, lorem ipsum",
  "Everything fading up on scroll"];
 FIXES.forEach(function(fx){
  if(spec.fixes&&spec.fixes[fx.id]&&bans.indexOf(fx.ban)<0)bans.push(fx.ban);
 });
 bans.forEach(function(b){L.push("- "+b);});
 L.push("");
 L.push("Buttons say what they do. Every control works: hover, focus-visible, pressed states. Empty/loading/error states in plain words.");
 L.push("Audit before done: screenshot desktop and phone, compare against the positions, text and hex values above, list anything that drifted back to a default, fix that list.");
 return L.join("\n");
}
function downloadHTML(){
 var pal=PALETTES[spec.palette],f=FONTS[spec.font];
 var vis=state.elements.filter(function(e){return !e.hidden;});
 var els=vis.map(function(e){
  var st="position:absolute;left:"+e.x+"%;top:"+e.y+"%;width:"+e.w+"%;z-index:"+e.z
   +";color:"+e.color+";text-align:"+e.align+";font-size:"+Math.round(e.fs)+"px;font-weight:"+(e.bold?800:500)
   +";transform:rotate("+(e.rot||0)+"deg);box-sizing:border-box";
  if(e.h)st+=";height:"+Math.round(e.h)+"px";
  var inner="";
  if(e.type==="button")inner='<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+e.radius+'px;padding:13px 18px;font-family:'+f.dcss+'">'+esc(e.text)+'</div>';
  else if(e.type==="visual")inner='<div style="height:100%;border:2px solid rgba(22,24,29,.85);border-radius:'+e.radius+'px;background:linear-gradient(160deg,'+(e.icon||pal.accent)+','+e.bg+' 65%);color:#fff;display:flex;align-items:flex-end;justify-content:center;padding:18px;font-family:'+f.dcss+'">'+esc(e.text)+'</div>';
  else if(e.type==="image")inner='<div style="height:100%;border:2px solid rgba(22,24,29,.85);border-radius:'+e.radius+'px;background:linear-gradient(180deg,#CDEEE9,#1FA8A0);display:flex;align-items:flex-end;justify-content:center;padding:14px;font-weight:700">'+esc(e.text)+'</div>';
  else if(e.type==="shape"){
   if(e.kind==="squiggle")inner='<svg viewBox="0 0 200 40" style="width:100%;height:100%"><path d="M4 22 Q28 4 52 22 T100 22 T148 22 T196 22" fill="none" stroke="'+e.bg+'" stroke-width="9" stroke-linecap="round"/></svg>';
   else if(e.kind==="arrow")inner='<svg viewBox="0 0 200 80" style="width:100%;height:100%"><path d="M10 14 C70 58 130 66 178 48 M152 30 L180 47 L150 66" fill="none" stroke="'+e.bg+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
   else if(e.kind==="blob")inner='<div style="height:100%;background:'+e.bg+';border-radius:58% 42% 55% 45%/50% 58% 42% 50%;display:flex;align-items:center;justify-content:center;font-family:'+f.dcss+'">'+esc(e.text)+'</div>';
   else inner='<div style="height:100%;background:'+e.bg+';display:flex;align-items:center;justify-content:center;padding:16px;clip-path:polygon(50% 0,61% 12%,76% 5%,79% 20%,94% 20%,90% 35%,100% 45%,90% 55%,96% 70%,82% 73%,80% 89%,66% 83%,55% 97%,45% 85%,30% 93%,27% 78%,11% 79%,16% 64%,2% 55%,13% 44%,6% 29%,21% 27%,24% 11%,38% 17%);font-family:'+f.dcss+'">'+esc(e.text)+'</div>';
  }
  else if(e.type==="divider")inner='<div style="height:5px;background:'+e.bg+';border-radius:99px"></div>';
  else if(e.type==="nav")inner='<div style="display:flex;align-items:center;gap:18px;padding:8px 0;border-bottom:2px solid rgba(127,127,127,.35)"><span style="font-family:'+f.dcss+'">'+esc(e.text)+'</span>'+(e.sub?'<span style="margin-left:auto;font-size:14px;font-weight:600;opacity:.75;white-space:pre">'+esc(e.sub)+'</span>':"")+'<span style="margin-left:auto;background:'+pal.accent+';color:'+pal.btnInk+';border:2px solid rgba(22,24,29,.85);border-radius:'+radiusFor(spec,"button")+'px;padding:6px 16px;font-size:14px;font-family:'+f.dcss+'">'+esc(e.cta||"Start")+'</span></div>';
  else if(e.type==="feature")inner=e.plain
   ?'<div><div style="font-family:'+f.dcss+';margin-bottom:7px">'+esc(e.text)+'</div>'+(e.sub?'<div style="font-size:'+Math.max(11,Math.round(e.fs*.8))+'px;font-weight:500;line-height:1.5;opacity:.78">'+esc(e.sub)+'</div>':"")+'</div>'
   :'<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+e.radius+'px;padding:18px"><span style="display:block;width:30px;height:30px;background:'+(e.icon||pal.accent)+';border-radius:52% 48% 55% 45%/48% 55% 45% 52%;margin-bottom:12px"></span><div style="font-family:'+f.dcss+';margin-bottom:7px">'+esc(e.text)+'</div>'+(e.sub?'<div style="font-size:'+Math.max(11,Math.round(e.fs*.8))+'px;font-weight:500;line-height:1.5;opacity:.78">'+esc(e.sub)+'</div>':"")+'</div>';
  else if(e.type==="pricing")inner='<div style="background:'+e.bg+';border:2px solid rgba(22,24,29,.85);border-radius:'+e.radius+'px;padding:20px 24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap"><div style="flex:1;min-width:180px"><div style="font-family:'+f.dcss+'">'+esc(e.text)+'</div>'+(e.sub?'<div style="font-size:'+Math.max(11,Math.round(e.fs*.8))+'px;font-weight:500;opacity:.8;margin-top:5px">'+esc(e.sub)+'</div>':"")+'</div><span style="background:'+pal.accent+';color:'+pal.btnInk+';border:2px solid rgba(22,24,29,.85);border-radius:'+radiusFor(spec,"button")+'px;padding:10px 22px;font-size:16px;font-family:'+f.dcss+'">'+esc(e.cta||"Start")+'</span></div>';
  else if(e.type==="headline"||e.type==="heading")inner='<div style="line-height:1.04;letter-spacing:-.025em;font-family:'+f.dcss+'">'+esc(e.text)+'</div>';
  else inner='<div style="line-height:1.5">'+esc(e.text)+'</div>';
  return '<div style="'+st+'">'+inner+'</div>';
 }).join("\n");
 var pat=spec.pattern==="dots"?"background-image:radial-gradient(rgba(22,24,29,.16) 1.4px,transparent 1.5px);background-size:20px 20px;"
  :(spec.pattern==="wash"&&!spec.minimal?"background-image:radial-gradient(480px 260px at 12% 4%,rgba(255,197,61,.4),transparent 68%),radial-gradient(520px 320px at 88% 30%,rgba(31,168,160,.3),transparent 70%),radial-gradient(560px 380px at 30% 92%,rgba(255,143,181,.32),transparent 72%);":"");
 return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
  +'<meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(spec.name)+'</title>'
  +'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
  +'<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Silkscreen:wght@400;700&family=VT323&family=Zilla+Slab:wght@500;600;700&display=swap" rel="stylesheet">'
  +'<style>*{box-sizing:border-box}body{margin:0;background:'+pal.bg+';font-family:'+f.bcss+'}'
  +'.page{position:relative;max-width:1100px;height:880px;margin:0 auto;background-color:'+pal.bg+';'+pat+'overflow:hidden}'
  +'@media(max-width:640px){.page{height:980px}}</style></head><body><main class="page">\n'
  +els+'\n</main></body></html>';
}

/* ---------- wiring + init ---------- */
var PLACEHOLDERS=[
 "Describe your page… “a dark page for a robotics team”",
 "Describe your page… “bakery landing page, warm and handmade”",
 "Describe your page… “portfolio for a photographer, huge type”",
 "Or direct it… “make it minimalistic”",
 "Or direct it… “remove the tiny useless text”",
 "Or direct it… “brutalist, but warm”"
];
var EDIT_PLACEHOLDERS=[
 "Ask for a change… “darker and bolder”",
 "Ask for a change… “remove the tiny useless text”",
 "Ask for a change… “make it minimalistic”",
 "Ask for a change… “swap colors to teal and cream”",
 "Ask for a change… “headline on the left, image on the right”"
];
var phIdx=0;
function placeholderNow(){
 var list=userGenerated?EDIT_PLACEHOLDERS:PLACEHOLDERS;
 return list[phIdx%list.length];
}
setInterval(function(){
 var ask=$("czAsk");
 if(!ask||ask.value||targetId||document.activeElement===ask)return;
 phIdx++;ask.placeholder=placeholderNow();
},3400);
function submitAsk(){
 var ask=$("czAsk"),v=ask.value;
 if(!v.trim())return;
 ask.value="";
 handleAsk(v);
}
$("czAskBtn").addEventListener("click",submitAsk);
$("czAsk").addEventListener("keydown",function(ev){
 if(ev.key==="Enter"&&!ev.shiftKey){ev.preventDefault();submitAsk();}
});
$("czTargetClear").addEventListener("click",function(){setTarget(null,true);$("czAsk").focus();});
$("czStarters").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-starter]"):null;
 if(b)handleAsk(STARTERS[Number(b.getAttribute("data-starter"))][2],true);
});
$("czQuick").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-quick]"):null;
 if(b)handleAsk(b.getAttribute("data-quick"));
});
$("czWorlds").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-world]"):null;
 if(b){addMsg("Make it "+b.textContent.replace("Aa","").trim(),"user");applyWorld(b.getAttribute("data-world"));}
});
$("czFixes").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-fix]"):null;
 if(b)toggleFix(b.getAttribute("data-fix"));
});
$("czVariationsBtn").addEventListener("click",showVariations);
$("czVariations").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-var]"):null;
 if(!b)return;
 var sp=variationSpecs[Number(b.getAttribute("data-var"))];
 if(!sp)return;
 spec=sp;
 $("czVariations").className="cz-variations";
 paintSweep();
 regen("Variation: "+LAYOUT_NAMES[sp.layout],"Applied — <b>"+describeSpec(sp)+"</b>.",{drop:["headline"]});
});
$("czVersions").addEventListener("click",function(ev){
 var b=ev.target.closest?ev.target.closest("[data-ver]"):null;
 if(b)restoreVersion(Number(b.getAttribute("data-ver")));
});
function setDevice(phone){
 board.classList.toggle("phone",phone);
 $("czDeviceDesktop").setAttribute("aria-pressed",String(!phone));
 $("czDevicePhone").setAttribute("aria-pressed",String(phone));
 setTimeout(function(){renderCanvas(false);},480);
 requestAnimationFrame(function(){renderCanvas(false);});
}
$("czDeviceDesktop").addEventListener("click",function(){setDevice(false);});
$("czDevicePhone").addEventListener("click",function(){setDevice(true);});
$("czCopyPrompt").addEventListener("click",function(){
 var btn=this,text=buildCzPrompt();
 function done(){btn.textContent="Copied ✓";
  $("czCopyNote").textContent="paste into your builder";
  setTimeout(function(){btn.textContent="Copy prompt";$("czCopyNote").textContent="";},2400);}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(done,function(){fb();});
 }else fb();
 function fb(){var ta=document.createElement("textarea");ta.value=text;
  ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");done();}catch(e){$("czCopyNote").textContent="copy failed";}
  document.body.removeChild(ta);}
});
$("czDownload").addEventListener("click",function(){
 var blob=new Blob([downloadHTML()],{type:"text/html"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="my-page.html";
 document.body.appendChild(a);a.click();document.body.removeChild(a);
 setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
 $("czCopyNote").textContent="downloaded my-page.html";
 setTimeout(function(){$("czCopyNote").textContent="";},2400);
});
if("ResizeObserver" in window){
 var lastW=0;
 new ResizeObserver(function(){
  var w=board.clientWidth;
  if(Math.abs(w-lastW)>2&&!editing){lastW=w;renderCanvas(false);}
 }).observe(board);
}
window.addEventListener("hashchange",function(){
 if(location.hash.indexOf("customizer")>=0)requestAnimationFrame(function(){renderCanvas(false);});
});

/* init: a generalized starting page, not a blank canvas */
spec=parseDescription("A small business site for a local plumbing company that actually answers the phone");
state=buildState(spec);
renderStarters();renderWorlds();renderFixes();
addMsg("Describe your page and I'll build it. Then keep asking — <b>darker</b>, <b>make it minimalistic</b>, <b>remove the tiny useless text</b>, <b>brutalist but warm</b>. Type anything: the prompt box is the option list.","ai");
renderCanvas(false);
pushVersion("Starting page");
syncWorlds();syncFixes();
$("czAsk").placeholder=placeholderNow();
})();
