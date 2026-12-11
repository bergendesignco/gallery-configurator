var Xo=Object.defineProperty;var Q=(t,e)=>()=>(t&&(e=t(t=0)),e);var Ti=(t,e)=>{for(var a in e)Xo(t,a,{get:e[a],enumerable:!0})};function Bi(t,e){if(t===void 0)return null;let a=new Map([...t.matchAll(Vo)].map(i=>[i[1].toLowerCase(),i[2]??i[3]??i[4]??""]));if(!a.has("data-gallery-layout"))return null;if(a.get("type")!=="application/json")throw Error("An existing gallery setting is not JSON. Check the page header before saving.");let r;try{r=JSON.parse(e)}catch{throw Error("An existing gallery setting contains invalid JSON. Check the page header before saving.")}if(r?.v!==1||typeof r.selector!="string"||!["list","gallery","summary"].includes(r.type)||!r.options)throw Error("An existing gallery setting has an unsupported format. Check the page header before saving.");return r}function Yo(t,e,a=!1){let r=[...e.matchAll(qi)];if(r.length!==1||r[0][0]!==e.trim())throw Error("Invalid gallery settings.");let i=Bi(r[0][1],r[0][2]);if(!i)throw Error("Missing gallery settings.");let o=!1,n=t.replace(qi,(c,s,p)=>{let u=Bi(s,p);return!u||u.selector!==i.selector?c:a||o?"":(o=!0,e)});return a||o?n:n+(n&&!n.endsWith(`
`)?`
`:"")+e+`
`}function Di(t=window){let e=t.Static?.SQUARESPACE_CONTEXT,a=e?.collection?.id,r=e?.website?.id,i=t.document.cookie.split(";").map(o=>o.trim()).find(o=>o.startsWith("crumb="))?.slice(6);if(!zt.test(a||"")||!zt.test(r||""))throw Error("Open this page on Squarespace to save. Copy code is available for local previews.");if(!i)throw Error("Sign in to this Squarespace site, then reload the page to save.");return{collectionId:a,websiteId:r,crumb:decodeURIComponent(i)}}async function Fi({snippet:t,context:e,remove:a=!1,fetchImpl:r=fetch,onBackup:i=()=>{}}){let{collectionId:o,websiteId:n,crumb:c}=e;if(!zt.test(o||"")||!zt.test(n||"")||!c)throw Error("A signed-in Squarespace page is required.");async function s(){let E=await r("/api/commondata/GetCollectionSettings?collectionId="+o,{credentials:"same-origin",cache:"no-store",redirect:"error",headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!E.ok)throw Error("Cannot read page settings. Sign in and check your page-editing permissions.");let A=await E.json(),x=A.collectionData??A;if(x?.id!==o||x.websiteId!==n||x.deleted===!0||x.folder===!0||x.dropdown===!0)throw Error("Page settings do not match this page.");if(x.headerInjectCode!=null&&typeof x.headerInjectCode!="string")throw Error("Unexpected page header format.");return{model:x,memberAreaData:A.memberAreaData??{}}}let p=await s();if(p.model.passwordProtected&&typeof p.model.password!="string")throw Error("This page has a private password setting. Use Copy code in its native Page Settings to preserve that password.");let u=p.model.headerInjectCode??"",h=Yo(u,t,a);if(h===u)return{unchanged:!0};i({collectionId:o,header:u,savedAt:new Date().toISOString()});let w=await s();if(JSON.stringify(w)!==JSON.stringify(p))throw Error("Page settings changed while saving. Review the page and save again.");let k;try{k=await r("/api/commondata/SaveCollectionSettings",{method:"POST",credentials:"same-origin",redirect:"error",headers:{"Content-Type":"application/json; charset=UTF-8","X-CSRF-Token":c},body:JSON.stringify({collectionData:{...w.model,collectionId:o,headerInjectCode:h},memberAreaData:w.memberAreaData}),signal:AbortSignal.timeout(2e4)})}catch{throw Error("Save could not be confirmed. Reload and check the page before trying again. Your header backup is available.")}if(!k.ok)throw Error("Squarespace rejected the save. Check your sign-in and page-editing permissions.");let f;try{f=await s()}catch{throw Error("Save was sent but could not be verified. Reload and check the page before trying again.")}if((f.model.headerInjectCode??"").trim()!==h.trim())throw Error("Squarespace did not return the expected header. Reload and check before trying again.");return{unchanged:!1}}var zt,qi,Vo,Ri=Q(()=>{zt=/^[a-f0-9]{24}$/i,qi=/<!--[\s\S]*?-->|<script\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script\s*>/gi,Vo=/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g});function jt(t,e){let a="http://www.w3.org/2000/svg";function r(E,A,x){let l=document.createElementNS(a,E);for(let[m,T]of Object.entries(A))l.setAttribute(m,T);return x?.append(l),l}let i=r("svg",{width:0,height:0,"aria-hidden":"true"});i.style.position="absolute",t.append(i);let o=r("defs",{},i),n=r("filter",{id:e+"-shadow",x:"-100%",y:"-100%",width:"300%",height:"300%","color-interpolation-filters":"sRGB"},o),c=r("feMorphology",{in:"SourceAlpha",operator:"dilate"},n),s=r("feGaussianBlur",{},n),p=r("feOffset",{result:"mask"},n),u=r("feFlood",{},n);r("feComposite",{in2:"mask",operator:"in"},n);let h=r("feMerge",{},n);r("feMergeNode",{},h),r("feMergeNode",{in:"SourceGraphic"},h);let w=r("filter",{id:e+"-tint","color-interpolation-filters":"sRGB"},o),k=r("feFlood",{},w);r("feComposite",{in2:"SourceGraphic",operator:"atop"},w);let f=n.cloneNode(!0);return f.id=e+"-card-shadow",o.append(f),E=>{let A=(E.cardShadowAngle??90)*Math.PI/180;f.querySelector("feMorphology").setAttribute("radius",E.cardShadowSpread||0),f.querySelector("feGaussianBlur").setAttribute("stdDeviation",(E.cardShadowBlur||0)/2);let x=f.querySelector("feOffset");x.setAttribute("dx",Math.cos(A)*(E.cardShadowDistance||0)),x.setAttribute("dy",Math.sin(A)*(E.cardShadowDistance||0)),f.querySelector("feFlood").setAttribute("flood-color",E.cardShadowColor||"#000");let l=[];E.shadowEnabled&&l.push("url(#"+n.id+")"),E.cardShadow&&l.push("url(#"+f.id+")");let m=E.shadowAngle*Math.PI/180;c.setAttribute("radius",E.shadowSpread),s.setAttribute("stdDeviation",E.shadowBlur/2),p.setAttribute("dx",Math.cos(m)*E.shadowDistance),p.setAttribute("dy",Math.sin(m)*E.shadowDistance),u.setAttribute("flood-color",E.shadowColor),k.setAttribute("flood-color",E.imageTint),t.style.setProperty("--gc-shadow-filter",l.join(" ")||"none"),t.style.setProperty("--gc-image-filter",E.imageTint.endsWith("00")&&E.imageTint.length===9?"none":"url(#"+w.id+")")}}var ii=Q(()=>{});function Hi(t,e){let a=(n,c)=>t.toggleAttribute("data-finish-"+n,!!c),r=(n,c)=>t.style.setProperty("--finish-"+n,c);function i(n,c){let s=e[n+"Angle"]*Math.PI/180,p=e[n+"Distance"];return[Math.cos(s)*p,Math.sin(s)*p,e[n+"Blur"],e[n+"Spread"]].map(u=>u+"px").join(" ")+" "+c}for(let n of["surfaceEnabled","cardBackground","cardShadow","imageBorder","shadowEnabled","bodyCustom","overlayEnabled"])a(n.toLowerCase(),e[n]);a("padding",e.carouselPadding),a("card-padding",e.cardPadding),a("image-size",e.imageWidth!==100||e.imageAlign!=="center"),a("original",e.aspectRatio==="original"),a("crop",e.aspectRatio&&e.aspectRatio!=="layout"),a("circle",e.aspectRatio==="circle"),a("order",e.cardOrder&&e.cardOrder!=="layout"),a("align",e.cardAlign&&e.cardAlign!=="layout"),a("equal",e.cardSizing==="equal"),a("icon",e.controlIconSize),a("button-padding",e.controlPadding),a("clear-button",e.controlBackground===!1),a("title-align",e.titleAlign!=="inherit"),a("media-gap",e.mediaGap),a("title-gap",e.titleGap),a("button-gap",e.buttonGap),a("mirror",e.mirrorOverlay&&e.backFace==="mirror"),r("mirror",e.mirrorColor),a("caption",e.showDescription||e.showButton),a("image-padding",e.imagePadding);let o={surface:e.surfaceColor,"surface-radius":e.surfaceRadius+"px","carousel-padding":e.carouselPadding+"px",card:e.cardColor,"card-padding":e.cardPadding+"px","card-shadow":i("cardShadow",e.cardShadowColor),"image-border":e.imageBorderSize+"px solid "+e.imageBorderColor,"image-radius":e.imageRadius+"px","image-width":e.imageWidth+"%","image-padding":e.imagePadding+"%",left:e.imageAlign==="left"?"0":"auto",right:e.imageAlign==="right"?"0":"auto",ratio:e.aspectRatio==="circle"?"1":e.aspectRatio==="original"?"auto":e.aspectRatio?.replace(":"," / "),order:e.cardOrder==="content"?-1:1,align:{top:"start",middle:"center",bottom:"end"}[e.cardAlign]||"normal","title-align":e.titleAlign,"description-align":e.descriptionAlign,"description-weight":e.descriptionWeight,"media-gap":e.mediaGap+"px","title-gap":e.titleGap+"px","button-gap":e.buttonGap+"px",icon:e.controlIconSize+"px","button-padding":e.controlPadding+"px",duration:e.hoverDuration+"ms"};for(let[n,c]of Object.entries(o))r(n,c);e.cardBorderEnabled&&t.style.setProperty("--gc-line-color",e.borderColor),t.style.setProperty("--gc-line-size",(e.cardBorderEnabled?e.borderWidth:0)+"px"),t.style.setProperty("--gc-tint",e.imageTint),t.style.setProperty("--gc-tint-opacity","0")}var Wi=Q(()=>{});function Oi(t){let e=document.createElement("template");return e.innerHTML=t,e.content}function xt(t,e){return t&&URL.canParse(t,e)?new URL(t,e).href:null}function Jo(t,e){let a=t.querySelector(".sqs-gallery-container"),r=Array.from(t.querySelectorAll(".slide"),i=>{let o=i.querySelector("img[data-src], img[data-image], img[src]"),n=i.querySelector(".image-slide-anchor, a[href]");return{type:i.dataset.type||null,imageUrl:xt(o?.dataset.src||o?.dataset.image||o?.getAttribute("src"),e),imageId:o?.dataset.imageId??null,dimensions:o?.dataset.imageDimensions??null,focalPoint:o?.dataset.imageFocalPoint??null,alt:o?.getAttribute("alt")??null,title:n?.dataset.title??i.querySelector(".meta-title")?.textContent??null,descriptionHtml:n?.dataset.description??i.querySelector(".meta-description")?.innerHTML??null,href:xt(n?.getAttribute("href"),e),lightbox:!!n?.classList.contains("js-gallery-lightbox-opener"),html:i.outerHTML}});return{layout:a?.dataset.design??null,settings:{...a?.dataset},slides:r}}function Ko(t,e){return Array.from(Oi(t).querySelectorAll(".sqs-block"),a=>{let r=a.dataset.sqspBlock||[...a.classList].find(o=>o.startsWith("sqs-block-")&&o!=="sqs-block-website-component")?.slice(10),i={id:a.id||null,type:r||null,typeId:a.dataset.blockType??null,html:a.outerHTML};return(r==="gallery"||a.matches(".gallery-block, .sqs-block-gallery"))&&(i.gallery=Jo(a,e)),i})}async function Zo(t,e){let a=await fetch(t,{mode:"same-origin",signal:e});if(!a.ok)return null;let r=await a.text(),i=Oi(r.split(/<\/head\s*>/i,1)[0]),o=Array.from(i.querySelectorAll("meta[content]"),n=>({name:n.getAttribute("property")||n.getAttribute("name")||n.getAttribute("itemprop"),content:n.getAttribute("content")})).filter(n=>n.name);return{title:i.querySelector("title")?.textContent??null,description:o.find(n=>n.name.toLowerCase()==="description")?.content??null,canonicalUrl:xt(i.querySelector('link[rel~="canonical"]')?.getAttribute("href"),a.url),meta:o}}async function It(t,{signal:e,includeSeo:a=!0}={}){if(!t)throw new Error("A linked post URL is required.");let r=new URL(t,location.href);if(r.origin!==location.origin)throw new Error("The linked post must be on this site.");r.hash="",r.searchParams.delete("format");let i=new URL(r);i.searchParams.set("format","json");let o=await fetch(i,{mode:"same-origin",signal:e});if(!o.ok)throw new Error("Could not load post JSON ("+o.status+").");let{item:n}=await o.json();if(!n?.id||typeof n.body!="string")throw new Error("This URL did not return a post body.");let c=xt(n.fullUrl,o.url)||r.href,s=null;try{a&&(s=await Zo(r,e))}catch(p){if(e?.aborted)throw p}return{id:n.id,url:c,title:n.title??null,excerptHtml:n.excerpt??null,publishedAt:n.publishOn??null,createdAt:n.addedOn??null,updatedAt:n.updatedOn??null,author:n.author??null,authorId:n.authorId??null,location:n.location??null,tags:n.tags??[],categories:n.categories??[],featuredImageUrl:xt(n.assetUrl,c),seo:{item:n.seoData??null,page:s},bodyHtml:n.body,blocks:Ko(n.body,c),rawItem:n}}var ai=Q(()=>{});function $i(t,e,{range:a,select:r,swatch:i},o){let n=(C,L)=>({key:C,label:L,type:"checkbox"}),c=(C,L,F,G,Y="px",I=1)=>a(C,L,F,G,I,Y),s=(C,L,F)=>F.map(G=>({...G,when:[C,L]})),p=(C,...L)=>({title:C,fields:L.flat()}),u=C=>o.flatMap(L=>L.fields).find(L=>L.key===C),h=t.preset==="spiral",w=t.preset==="stack",k=["wall","ring","angled"].includes(t.preset),f=k||t.preset==="timed",E=h?"spiralGap":"gap",A=e!=="gallery",x={inherit:"Inherit",...Object.fromEntries(Array.from({length:9},(C,L)=>[100*(L+1),String(100*(L+1))]))},l={inherit:"Inherit",left:"Left",center:"Center",right:"Right"};function m(C,L,F,G,Y,I){return{...p(C,c(F,"Size",0,4,"rem",.05),r(G,"Weight",x),i(Y,"Color"),r(I,"Alignment",l)),typography:L}}function T(C,L,F,G){return[n(C,L),...s(C,!0,[c(F+"Angle","Angle",0,360,"\xB0"),c(F+"Distance","Distance",0,48),c(F+"Blur","Blur",0,40),c(F+"Spread","Spread",0,16),i(G,"Color")])]}let D=(C,L)=>({...u(L),key:C,label:"Mobile "+u(L).label.toLowerCase(),inherits:L}),R=w?[]:[n("autoplay","Autoplay"),...s("autoplay",!0,[r("playbackMode","Movement",{continuous:"Continuous",step:"One card at a time"}),r("direction","Direction",{forward:"Forward",reverse:"Reverse"})]),{...c("cardsPerMinute","Cards per minute",1,60,"",.5),when:["autoplay",!0],condition:C=>C.playbackMode==="continuous"},{...c("duration","Time per card",1,15,"s",.5),when:["autoplay",!0],condition:C=>C.playbackMode==="step"}],v=[p("Elements",n("showImage","Show image"),n("showTitles","Show title"),...A?[n("showDescription","Show description"),n("showButton","Show button")]:[],n("showControls","Show controls")),p("Main carousel",...A?[r("heightMode","Height",{auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),...s("heightMode","pixels",[c("stageHeight","Height",120,1600)]),...s("heightMode","viewport",[c("viewportHeight","Window height",15,100,"%")])]:[],c("carouselPadding","Carousel padding",0,64),u("spiralWidth"),n("surfaceEnabled","Background"),...s("surfaceEnabled",!0,[i("surfaceColor","Color"),c("surfaceRadius","Corner radius",0,64)]),r("edgeMode","Edges",{preset:"Layout default",hard:"Hard edge",gradient:"Fade at edges"}),u("edgeFade"),u("spiralGap"),...R),p("Spiral",u("spiralRiseUnit"),{...u("spiralRise"),label:"Rise"},r("textPlacement","Text placement",{below:"Below the spiral",card:"On each card"}),u("showSlots")),p("Image",r("aspectRatio","Image crop",Object.fromEntries(["original","1:1","3:2","2:3","4:3","3:4","16:9","2.4:1","circle","4:5","9:16"].map(C=>[C,C==="original"?"Original":C==="circle"?"Circle":C]))),r("fit","Image sizing",{cover:"Fill",contain:"Fit"}),c("imageWidth","Image width",20,100,"%"),r("imageAlign","Alignment",{left:"Left",center:"Center",right:"Right"}),c("imagePadding","Image padding",0,20,"%"),n("imageBorder","Image border"),...s("imageBorder",!0,[i("imageBorderColor","Color"),c("imageBorderSize","Thickness",0,12),c("imageRadius","Corner radius",0,64)]),T("shadowEnabled","Image shadow","shadow","shadowColor"),n("overlayEnabled","Overlay"),...s("overlayEnabled",!0,[i("imageTint","Color")])),m("Title","titleCustom","titleSize","titleWeight","titleColor","titleAlign"),...A?[m("Description","bodyCustom","descriptionSize","descriptionWeight","descriptionColor","descriptionAlign")]:[],p("Card",u("cardWidth"),r("cardSizing","Height",{content:"Fit to content",equal:"Equal height"}),r("cardOrder","Element order",{media:"Media first",content:"Content first"}),c("cardPadding","Card padding",0,80),c("mediaGap","Space between image and text",0,80),c("titleGap","Space below title",0,80),...A?[c("buttonGap","Space above button",0,80)]:[],r("cardAlign","Vertical alignment",{middle:"Middle",top:"Top",bottom:"Bottom"}),n("cardBackground","Background"),...s("cardBackground",!0,[i("cardColor","Color")]),n("cardBorderEnabled","Card border"),...s("cardBorderEnabled",!0,[i(h?"spiralRim":"borderColor","Color"),u("borderWidth")]),u(h?"spiralRadius":"radius"),T("cardShadow","Card shadow","cardShadow","cardShadowColor"),u("backFace"),u("backColor"),...s("backFace","mirror",[n("mirrorOverlay","Mirrored image overlay")]),{...i("mirrorColor","Color"),when:["mirrorOverlay",!0],condition:C=>C.backFace==="mirror"}),p("Interaction",...w?[]:[n("allowDragging","Allow dragging")],...["arc","arc-tabs","showcase"].includes(t.preset)?s("allowDragging",!0,[n("showDragLabel","Show drag label")]):[],n("pauseOnHover","Pause on hover"),u("hoverEffect"),u("hoverAmount"),c("hoverDuration","Hover duration",0,1e3,"ms",10),r("clickAction","Card click",{source:e==="summary"?"Post button only":A?"Button only":"Image link only",link:e==="summary"?"Follow post link":A?"Follow button link":"Follow image link",preview:e==="summary"?"Open blog post":"Open preview",none:"Do nothing"}),u("reducedMotion")),p("Control styling",u("controlSize"),c("controlIconSize","Icon size",0,60),c("controlPadding","Button padding",0,32),u("controlShape"),u("arrowStyle"),n("controlBackground","Button background"),u("controlPalette"),u("controlInk"),u("controlFill")),p("Mobile",n("mobileSizing","Customize mobile sizing"),D("mobileCardWidth","cardWidth"),D("mobileGap",E),{...c("mobileCardPadding","Mobile card padding",0,80),inherits:"cardPadding"},{...c("mobileCarouselPadding","Mobile carousel padding",0,64),inherits:"carouselPadding"},...h?[D("mobileSpiralWidth","spiralWidth")]:[],...A?[r("mobileHeightMode","Mobile height",{inherit:"Use main height",auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...c("mobileStageHeight","Mobile height",120,1600),inherits:"stageHeight",when:["mobileHeightMode","pixels"]},{...c("mobileViewportHeight","Window height",15,100,"%"),when:["mobileHeightMode","viewport"]}]:[]),p("Theme",r("colorSource","Colors",{section:"Section theme",custom:"Custom"}),...s("colorSource","custom",[i("background","Background"),i("ink","Text"),i("accent","Accent")]),r("typeSource","Typography",{native:"Site typography",preset:"Layout default"})),o.find(C=>C.title==="Popup")];if(h)return v;e==="summary"&&(v.find(C=>C.title==="Popup").fields=[]);let q=v.find(C=>C.title==="Main carousel"),M=u("stageHeight");q.fields=[u("galleryWidth"),u("galleryHeight"),...M?[r("heightMode",M.label,{auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...M,when:["heightMode","pixels"]},{...c("viewportHeight","Window height",15,100,"%"),when:["heightMode","viewport"]}]:[],...q.fields.filter(C=>["carouselPadding","surfaceEnabled","surfaceColor","surfaceRadius"].includes(C?.key)),u("gap"),u("edgeMode"),u("edgeFade"),...R];for(let C of["aspectRatio","cardOrder","cardAlign"])v.flatMap(F=>F?.fields||[]).find(F=>F?.key===C).choices.unshift({value:"layout",label:"Layout default"});let S=v.find(C=>C.title==="Spiral");S.title="Layout",S.fields=[u("depth"),u("navigation")];let P=new Set;if(t.preset!=="ring")for(let C of["backFace","backColor","mirrorOverlay","mirrorColor"])P.add(C);if(w)for(let C of["showControls","pauseOnHover"])P.add(C);if(f)for(let C of["cardOrder","cardSizing","mediaGap"])P.add(C);k&&P.add("cardAlign");let b=v.find(C=>C.title==="Mobile");b.fields=b.fields.filter(C=>!["mobileHeightMode","mobileViewportHeight","mobileStageHeight"].includes(C.key)),M&&b.fields.push(r("mobileHeightMode","Mobile height",{inherit:"Use main height",auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...M,key:"mobileStageHeight",label:"Mobile height",inherits:"stageHeight",when:["mobileHeightMode","pixels"]},{...c("mobileViewportHeight","Window height",15,100,"%"),when:["mobileHeightMode","viewport"]});for(let C of v)C.fields=C.fields.filter(L=>L?.key&&!P.has(L.key));return v.filter(C=>C.fields.length&&!(w&&C.title==="Control styling"))}var Tt,Ni,qt=Q(()=>{Tt={mobileSizing:!1,carouselPadding:0,surfaceEnabled:!1,surfaceColor:"#ffffff",surfaceRadius:0,heightMode:"pixels",viewportHeight:65,mobileHeightMode:"inherit",mobileViewportHeight:65,mobileStageHeight:null,mobileCarouselPadding:null,mobileSpiralWidth:null,mobileCardPadding:null,textPlacement:"below",cardOrder:"media",cardAlign:"middle",cardSizing:"content",titleAlign:"inherit",descriptionAlign:"inherit",descriptionWeight:"inherit",titleGap:0,buttonGap:0,mediaGap:0,cardBackground:!1,cardColor:"#ffffff",imageWidth:100,imageAlign:"center",imageBorder:!1,imageBorderSize:1,imageBorderColor:"#263448",imageRadius:0,mirrorOverlay:!1,mirrorColor:"#000000",hoverDuration:250,playbackMode:"continuous",cardsPerMinute:7.5,direction:"forward",pauseOnHover:!1,controlIconSize:0,controlPadding:0,controlBackground:!0,titleCustom:!1,bodyCustom:!1,cardBorderEnabled:!1,overlayEnabled:!1,cardShadow:!1,cardShadowColor:"#000000",cardShadowAngle:90,cardShadowDistance:4,cardShadowBlur:8,cardShadowSpread:0},Ni=["surfaceColor","cardColor","imageBorderColor","mirrorColor","cardShadowColor"]});function Gi({range:t,swatch:e,select:a}){let r=(i,o)=>({key:i,label:o,type:"checkbox"});return[{title:"Card content",fields:[r("showImage","Show image"),r("showTitles","Show title"),r("showDescription","Show description"),r("showButton","Show item link"),t("cardPadding","Content padding",0,80,1,"px"),t("descriptionSize","Description size",0,4,.05,"rem"),r("descriptionCustom","Customize description color"),e("descriptionColor","Description color",["descriptionCustom",!0])]},{title:"Image effects",fields:[e("imageTint","Image overlay"),r("shadowEnabled","Drop shadow"),...[t("shadowAngle","Shadow angle",0,360,1,"\xB0"),t("shadowDistance","Shadow distance",0,48,1,"px"),t("shadowBlur","Shadow blur",0,40,1,"px"),t("shadowSpread","Shadow spread",0,16,1,"px"),e("shadowColor","Shadow color")].map(i=>({...i,when:["shadowEnabled",!0]})),a("hoverEffect","Hover effect",{preset:"None",zoom:"Zoom",lift:"Lift"}),t("hoverAmount","Hover amount",0,30,1,"")]},{title:"Popup",fields:[r("popupImage","Show popup image"),r("popupTitle","Show popup title"),r("popupDescription","Show popup description"),r("popupButton","Show popup link"),t("popupPadding","Popup content padding",0,80,1,"px"),t("popupRadius","Popup corners",0,64,1,"px"),r("popupCustom","Customize popup colors"),e("popupColor","Popup background",["popupCustom",!0]),e("popupInk","Popup text",["popupCustom",!0])]}]}function Ui(t,e){if(!oi.has(e.preset))return e;let a={...e},r=getComputedStyle(t),i;for(let o of Dt){let n=e[o+"Swatch"],c=e[o];if(Object.hasOwn(ri,n)){let p=r.getPropertyValue("--"+n+"-hsl").trim();p&&(i??=document.createElement("canvas").getContext("2d"),i&&(i.fillStyle=c,i.fillStyle="hsl("+p+")",c=i.fillStyle))}let s=Math.round((e[o+"Opacity"]??100)*2.55);a[o]=s===255?c:c+s.toString(16).padStart(2,"0")}return a}function wt(t,e={}){if(t==="spiral")return{};let a=["wall","ring","angled"].includes(t),r=60/Math.max(1,Number(e.duration)||5);return{...Tt,playbackMode:a?"continuous":"step",cardsPerMinute:a?r:7.5,aspectRatio:"layout",imagePadding:0,cardAlign:"layout",cardOrder:"layout",showDescription:["stack","arc-tabs","timed"].includes(t),showButton:!a,pauseOnHover:!0,mobileSizing:e.mobileCardWidth!=null||e.mobileGap!=null,cardBorderEnabled:e.borderWidth>0,overlayEnabled:e.overlayOpacity>0,imageTint:e.overlayColor||"#142036",imageTintOpacity:e.overlayOpacity||0}}var oi,ri,Dt,Bt,Ft=Q(()=>{qt();oi=new Set(["spiral","stack","infinite","arc","arc-tabs","timed","showcase","wall","ring","angled"]),ri={white:"Lightest",lightAccent:"Light",accent:"Accent",darkAccent:"Dark",black:"Darkest"},Dt=[...Ni,"borderColor","titleColor","descriptionColor","popupColor","popupInk","shadowColor","imageTint","controlFill","controlInk","backColor","spiralRim","background","ink","accent"],Bt={allowDragging:!0,showDragLabel:!0,showImage:!0,showDescription:!1,showButton:!1,cardPadding:0,popupImage:!0,popupTitle:!0,popupDescription:!0,popupButton:!0,popupPadding:0,popupRadius:12,popupCustom:!1,popupColor:"#ffffff",popupInk:"#202020",descriptionSize:0,descriptionCustom:!1,descriptionColor:"#202020",imageTint:"#000000",shadowEnabled:!1,shadowColor:"#000000",shadowAngle:90,shadowDistance:4,shadowBlur:8,shadowSpread:0,hoverAmount:8};for(let t of Dt)Bt[t+"Swatch"]="custom",Bt[t+"Opacity"]=t==="imageTint"?0:["shadowColor","cardShadowColor","mirrorColor"].includes(t)?25:100});function ni(t){let e=document.createElement("template");return e.innerHTML=t??"",e.content}function kt(t,e){if(e||=location.href,!t||!URL.canParse(t,e))return null;let a=new URL(t,e);return["http:","https:"].includes(a.protocol)?a.href:null}function Vi(t,e){if(t.nodeType===Node.TEXT_NODE)return document.createTextNode(t.data);let a=document.createDocumentFragment();if(t.nodeType!==Node.ELEMENT_NODE||t.matches(tr))return a;let r=t.localName==="h1"?"h2":t.localName,i;if(r==="img"){if(i=kt(t.dataset.src||t.dataset.image||t.getAttribute("src"),e),!i)return a}else r==="a"&&(i=kt(t.getAttribute("href"),e));let o=Qo.has(r)&&(r!=="a"||i)?document.createElement(r):a;r==="a"&&i?(o.href=i,o.rel="noopener noreferrer"):r==="img"&&(o.src=i,o.alt=t.alt,o.loading="lazy");for(let n of t.childNodes)o.append(Vi(n,e));return o}function _i(t,e){let a=document.createDocumentFragment();for(let r of t.childNodes)a.append(Vi(r,e));return a}function si(t){return t.textContent.replace(/\s+/g," ").trim()}function rr(t,e){let a=si(e);if(!a&&!e.querySelector("img")||a&&si(t)===a)return;let r=document.createElement("div");r.append(e),t.append(r)}function Xi(t,e){let a=Array.isArray(e)?[...new Set(e.filter(r=>typeof r=="string").map(r=>r.trim()).filter(Boolean))]:[];t.replaceChildren(...a.map(r=>{let i=document.createElement("li");return i.textContent=r,i})),t.hidden=!a.length}function nr(t,e){return(t.blocks??[]).flatMap(a=>a.gallery?.slides??[]).flatMap(a=>{let r=kt(a.imageUrl,e);return r?[{src:r,alt:a.alt?.trim()||a.title?.trim()||"",caption:a.title?.trim()||"",description:a.descriptionHtml||""}]:[]})}function Yi(t,e,a){let r=document.createElement("dialog");r.className="gc-post-dialog",r.setAttribute("aria-label","Project details"),r.dataset.desktopLayout=e.popupDesktopLayout==="drawer"?"drawer":"split",r.dataset.reducedMotion=String(!!e.reducedMotion),e.popupPadding>0&&r.style.setProperty("--post-padding",e.popupPadding+"px"),e.popupRadius!=null&&r.style.setProperty("--post-radius",e.popupRadius+"px"),e.popupCustom&&e.popupColor&&e.popupInk&&(r.style.setProperty("--post-surface",e.popupColor),r.style.setProperty("--post-ink",e.popupInk),r.style.setProperty("--post-body",e.popupInk)),r.innerHTML=`
    <div class="gc-post-toolbar"><button type="button" class="gc-post-icon gc-post-close" aria-label="Close project" autofocus>${or}</button></div>
    <div class="gc-post-pending" data-loading>
      <span class="gc-post-spinner" aria-hidden="true"></span>
      <p class="gc-post-status" role="status">Loading project\u2026</p>
      <a class="gc-post-link gc-post-error-link" hidden>View full project</a>
    </div>
    <div class="gc-post-layout" hidden>
      <div class="gc-post-copy">
        <h2 class="gc-post-title"></h2>
        <div class="gc-post-reading"></div>
        <ul class="gc-post-pills gc-post-categories" aria-label="Project categories" hidden></ul>
        <ul class="gc-post-pills gc-post-tags" aria-label="Project tags" hidden></ul>
        <a class="gc-post-link">View full project</a>
      </div>
      <section class="gc-post-gallery" aria-label="Project images" hidden>
        <figure class="gc-post-figure">
          <div class="gc-post-image-well"><img class="gc-post-image" alt="" draggable="false"></div>
          <figcaption class="gc-post-image-description" hidden></figcaption>
        </figure>
        <div class="gc-post-photo-nav" hidden>
          <div class="gc-post-photo-label" aria-live="polite" aria-atomic="true">
            <strong class="gc-post-image-label"></strong>
            <span class="gc-post-counter"></span>
          </div>
          <div class="gc-post-step-buttons">
            <button type="button" class="gc-post-icon" data-post-prev aria-label="Previous image">${ir}</button>
            <button type="button" class="gc-post-icon" data-post-next aria-label="Next image">${ar}</button>
          </div>
        </div>
        <div class="gc-post-thumbs" role="group" aria-label="Select a project image" hidden></div>
      </section>
    </div>`;let i=I=>r.querySelector(I),o=i(".gc-post-close"),n=i(".gc-post-title"),c=i(".gc-post-reading"),s=i(".gc-post-categories"),p=i(".gc-post-tags"),u=i(".gc-post-pending"),h=i(".gc-post-status"),w=i(".gc-post-error-link"),k=i(".gc-post-link"),f=i(".gc-post-gallery"),E=i(".gc-post-layout"),A=i(".gc-post-image-well"),x=i(".gc-post-image"),l=i(".gc-post-image-description"),m=i(".gc-post-photo-nav"),T=i(".gc-post-image-label"),D=i(".gc-post-counter"),R=i(".gc-post-thumbs"),v=new AbortController,q=matchMedia("(max-width: 680px)"),M=[],S=0,P=null,b=kt(t,location.href);function C(){q.matches?E.prepend(f):E.append(f)}C(),q.addEventListener("change",C);function L(I){if(!M.length)return;S=(I+M.length)%M.length;let j=M[S];x.src=j.src,x.alt=j.alt,T.textContent=j.caption,T.hidden=!j.caption,D.textContent=S+1+" / "+M.length,l.replaceChildren(_i(ni(j.description),b)),l.hidden=!si(l);for(let[B,U]of Array.from(R.children).entries())B===S?U.setAttribute("aria-current","true"):U.removeAttribute("aria-current");let W=R.children[S];if(W&&R.clientWidth){let{left:B,right:U}=W.getBoundingClientRect(),H=R.getBoundingClientRect();B<H.left&&(R.scrollLeft+=B-H.left),U>H.right&&(R.scrollLeft+=U-H.right)}}function F(I){M=e.popupImage===!1?[]:I,f.hidden=!M.length,m.hidden=M.length<2,R.hidden=M.length<2,R.replaceChildren(...M.length>1?M.map((j,W)=>{let B=document.createElement("button"),U=document.createElement("img");return B.type="button",B.setAttribute("aria-label","Show image "+(W+1)+(j.caption?" \u2013 "+j.caption:"")),U.src=j.src,U.alt="",U.loading="lazy",B.append(U),B.addEventListener("click",()=>L(W)),B}):[]),r.toggleAttribute("data-without-gallery",!M.length),L(0)}function G(I,j){n.textContent=I||"",n.hidden=e.popupTitle===!1||!I,r.setAttribute("aria-label",I||"Project details"),k.hidden=e.popupButton===!1||!j,j&&(k.href=j)}function Y(I){b=kt(I.url,b)||b;let j=I.title?.replace(/&(?:#(?:[0-9]+|x[0-9a-f]+)|[a-z][a-z0-9]+);/gi,W=>ni(W).textContent);if(G(j,b),e.popupDescription!==!1)for(let W of I.blocks??[]){if(!er.has(W.type))continue;let B=ni(W.html),U=B.querySelector(".sqs-html-content,.sqs-block-content")||B;rr(c,_i(U,b))}Xi(s,I.categories),Xi(p,I.tags),F(nr(I,b))}return o.addEventListener("click",a),i("[data-post-prev]").addEventListener("click",()=>L(S-1)),i("[data-post-next]").addEventListener("click",()=>L(S+1)),r.addEventListener("keydown",I=>{M.length<2||I.altKey||I.metaKey||I.ctrlKey||["ArrowLeft","ArrowRight"].includes(I.key)&&(I.preventDefault(),L(S+(I.key==="ArrowLeft"?-1:1)))}),A.addEventListener("pointerdown",I=>{M.length<2||!I.isPrimary||I.pointerType==="mouse"||(P={id:I.pointerId,x:I.clientX,y:I.clientY},A.setPointerCapture(I.pointerId))}),A.addEventListener("pointercancel",()=>{P=null}),A.addEventListener("pointerup",I=>{if(P?.id!==I.pointerId)return;let j=I.clientX-P.x,W=I.clientY-P.y;P=null,Math.abs(j)>35&&Math.abs(j)>Math.abs(W)*1.2&&L(S+(j<0?1:-1))}),{dialog:r,async load(){try{let I=await It(b,{signal:v.signal,includeSeo:!1});if(v.signal.aborted||(Y(I),M.length&&await x.decode().catch(()=>{}),v.signal.aborted))return;u.hidden=!0,E.hidden=!1}catch{if(v.signal.aborted)return;u.removeAttribute("data-loading"),h.textContent="The project details couldn\u2019t load.",b&&e.popupButton!==!1&&(w.href=b,w.hidden=!1)}},destroy(){v.abort(),q.removeEventListener("change",C)}}}var Qo,er,tr,ir,ar,or,Ji=Q(()=>{ai();Qo=new Set("p h2 h3 h4 h5 h6 ul ol li blockquote strong b i em u sup sub pre code a br hr figure figcaption img table thead tbody tr th td".split(" ")),er=new Set(["html","text","markdown","image"]),tr="script,style,template,noscript,iframe,form,svg,object,embed,video,audio,button",ir='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-14 0 6 6m-6-6 6-6"/></svg>',ar='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',or='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>'});function ci(t){let e={previous:"m12.5 4-6 6 6 6",next:"m7.5 4 6 6-6 6"}[t],a=e?`<path class="gc-chevron" display="none" d="${e}"/>`:"";return`<svg class="gc-transport-icon gc-icon-${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${sr[t]}${a}</svg>`}function Ve(t,e){return t.classList.add("gc-transport"),t.innerHTML=e==="playback"?ci("play")+ci("pause"):ci(e),t}var sr,Rt=Q(()=>{sr={previous:'<path d="M17 10H3m6-6-6 6 6 6"/>',next:'<path d="M3 10h14m-6-6 6 6-6 6"/>',play:'<path d="M7 4.5 15.8 10 7 15.5Z" fill="currentColor" stroke-width="1.25"/>',pause:'<path d="M7 5.4v9.2m6-9.2v9.2" stroke-width="2.8"/>'}});function Fe(t,e,a){let r=document.createElement(t);return r.className=e,a!==void 0&&(r.textContent=a),r}function yt(t,e,a){let r=Fe("button",t,a);return r.type="button",r.setAttribute("aria-label",e),r}function lr(t,e,a,r,i,o){let n=a/2,c=r/2,s=.26,p=e/2+48,u=(a*Math.cos(s)+o)/(2*Math.sin(s)),h=Math.max(e*((t==="arc-tabs"?.8:.65)+(1-i)*.7),a*(3.8-i*2.1),c+Math.max(u,p/Math.sin(Math.PI/3))),w=h-c,k=Math.atan2(n,w),f=Math.hypot(n,w),E=2*(k+Math.asin(o/(2*f))),A=k+Math.asin(p/f),x=h+c,l=Math.hypot(x,n)-x,m=w-Math.sqrt((w-p)*(w+p));return{radius:h,step:E,reach:A/E,above:l,below:m}}function dr(t,e,a){let r=e/2,i=10+a*9,o=0,n=0;for(let c=0;c<4.1;c+=.5){let s=Math.min(4.1,c+.5),p=Math.max(.48,1-c*(.09+a*.035)),u=(s*(4+a*7)+(c===0?4:0))*Math.PI/180,h=p*(r+t/2*Math.sin(u))-r;o=Math.max(o,h-Math.min(c,4)*i),n=Math.max(n,h+Math.min(s,4)*i)}return{above:o,below:n}}function Ki({host:t,items:e=[],initialIndex:a=0,options:r={},makeCard:i,onChange:o,nativeList:n,loadImage:c}){let s=cr.has(r.preset)?r.preset:"infinite",p=s==="arc"||s==="arc-tabs",u=p||s==="showcase",h=e.length,w=!!r.reducedMotion,k=He(ct(r.depth,55),0,100)/100,f,E,A;function x(g){f=He(ct(g.gap,24),0,180),E=He(ct(g.cardWidth,s==="timed"?760:380),80,1800),A=g.phoneWidthOverride}x(r);let l=He(ct(r.duration,5),1,60)*1e3,m=Fe("section",`gc-carousel gc-preset-${s}`);m.setAttribute("aria-roledescription","carousel"),m.setAttribute("aria-label",{infinite:"Infinite gallery",arc:"Arc gallery","arc-tabs":"Arc carousel",showcase:"Stacked showcase",timed:"Timed feature carousel"}[s]),m.style.setProperty("--gc-card-radius",`${He(ct(r.radius,14),0,120)}px`),m.style.setProperty("--gc-stage-height",`${He(ct(r.stageHeight,0),0,1400)}px`),w&&m.classList.add("gc-reduced-motion");let T=[],D=(g,d,y,z)=>{g.addEventListener(d,y,z),T.push(()=>g.removeEventListener(d,y,z))},R=[],v=[],q=r.navigation==="dots"||r.navigation!=="tabs"&&e.some(g=>!g.title?.trim()),M=s==="arc-tabs"||s==="timed"&&!q,S=Fe("nav","gc-carousel-tabs");q&&S.classList.add("gc-choice-dots"),S.setAttribute("aria-label","Choose a slide"),M&&(e.forEach((g,d)=>{let z=(typeof g.title=="string"?g.title.trim():"")||`Slide ${d+1}`,_=q?yt("gc-choice-dot",z):yt("gc-carousel-tab",z,z);D(_,"click",()=>Oe(d)),D(_,"keydown",O=>{let K;O.key==="ArrowRight"&&(K=st(d+1,h)),O.key==="ArrowLeft"&&(K=st(d-1,h)),O.key==="Home"&&(K=0),O.key==="End"&&(K=h-1),K!==void 0&&(O.preventDefault(),Oe(K),R[K]?.focus({preventScroll:!0}))}),S.append(_),R.push(_)}),m.append(S));let P=Fe("div","gc-carousel-stage");P.tabIndex=h?0:-1,P.dataset.allowDragging=String(r.allowDragging!==!1),P.setAttribute("aria-label",r.allowDragging===!1?"Gallery. Use the left and right arrow keys.":"Gallery. Drag to browse, or use the left and right arrow keys.");let b=n?.track??Fe("div","gc-carousel-track");b.classList.add("gc-carousel-track"),P.append(b),m.append(P);function C(g){let d=i(e[g],g,{caption:r.showTitles!==!1,description:s==="arc-tabs"||s==="timed"});d.classList.add("gc-carousel-card"),d.dataset.gcItemIndex=String(g),d.style.width="var(--gc-carousel-slot-width)",d.tabIndex=-1,d.setAttribute("aria-hidden","true"),n||d.querySelectorAll("img").forEach(z=>{z.draggable=!1,z.style.objectFit=r.fit==="contain"?"contain":"cover"});let y=n?.slot(d)??d;return b.append(y),{card:d,node:y,index:g,logical:g,active:!1}}let L=e.map((g,d)=>C(d)),F=new Map,G=!1,Y=Fe("div","gc-carousel-controls"),I=Fe("div","gc-carousel-counter");I.setAttribute("aria-hidden","true");let j=Fe("span","gc-carousel-current",h?"01":"00");I.append(j,Fe("span","gc-carousel-divider","/"),Fe("span","gc-carousel-total",String(h).padStart(2,"0")));let W=Fe("div","gc-carousel-arrows"),B=Ve(yt("gc-carousel-arrow","Previous slide"),"previous"),U=Ve(yt("gc-carousel-arrow","Next slide"),"next");B.disabled=U.disabled=h<2,W.append(B,U);let H=Ve(yt("gc-carousel-playback","Play slideshow"),"playback");H.hidden=h<2||w;let J=Fe("div","gc-carousel-pagination");J.setAttribute("aria-label","Slide pagination"),s==="timed"&&e.forEach((g,d)=>{let y=yt("gc-carousel-dot",g.title?.trim()||`Go to slide ${d+1}`),z=Fe("span","gc-carousel-dot-fill");z.setAttribute("aria-hidden","true"),y.append(z),D(y,"click",()=>Oe(d)),J.append(y),v.push({dot:y,fill:z})}),Y.append(I,W),s==="timed"&&Y.append(J),Y.append(H),m.append(Y);let N=Fe("p","gc-carousel-sr");N.setAttribute("aria-atomic","true"),m.append(N);let Z=Fe("span","gc-carousel-cursor","Drag");Z.setAttribute("aria-hidden","true"),r.allowDragging!==!1&&r.showDragLabel!==!1&&(p||s==="showcase")&&P.append(Z),t.append(m);let se=!1,$=a,V=a,re=-1,ee=0,ae=0,ge=0,pe=r.playbackMode==="continuous",fe=r.direction==="reverse"?-1:1,Ae=He(ct(r.cardsPerMinute,7.5),1,60)/6e4,ue=!!r.autoplay&&!w&&h>1,ke=!1,ye=!1,ze=!1,ve=!1,le=null,Pe=0,oe=0,Ee=0,he=0,Ue=()=>Math.max(12,he*(.36-k*.12)+f-28),we=-1,Se,qe=1,_e=0,Ke=0,Le=()=>ve||r.pauseOnHover&&ke||ye||ze||document.hidden||!!le,dt=g=>{let d=st(Math.round($),h),y=st(g-d,h);return y>h/2&&(y-=h),Math.round($)+y};function Ze(){let g=R[re];if(!g)return;let d=g.offsetLeft,y=d+g.offsetWidth;d<S.scrollLeft?S.scrollLeft=Math.max(0,d-14):y>S.scrollLeft+S.clientWidth&&(S.scrollLeft=y-S.clientWidth+14)}function ft(){let g=h?st(Math.round($),h):-1;if(g===re)return;re=g,j.textContent=h?String(g+1).padStart(2,"0"):"00",R.forEach((y,z)=>{y.classList.toggle("is-active",z===g),y.setAttribute("aria-pressed",String(z===g))}),Ze(),v.forEach(({dot:y},z)=>{y.classList.toggle("is-active",z===g),z===g?y.setAttribute("aria-current","true"):y.removeAttribute("aria-current")});let d=e[g]?.title;N.textContent=h?`${g+1} of ${h}${d?`: ${d}`:""}`:"No gallery items",g>=0&&o?.(g)}function Ne(){if(se||!oe)return;ft();let g=Math.abs(V-$)>.002;m.classList.toggle("is-moving",g||!!le);let d=[...L];for(let z of L)z.logical=z.index+Math.round(($-z.index)/h)*h;if(h>1){let z=he+f,_=s==="infinite"&&oe>660?oe*.61:oe/2,O=(_+he/2+40)/z,K=(oe-_+he/2+40)/z;p?O=K=Se.reach:s==="showcase"&&(O=K=Math.min(4.1,(oe/2+he)/Ue()));let X=Math.ceil($-O),ce=Math.floor($+K);for(let[ne,ie]of F)(ne<X||ne>ce||L[ie.index].logical===ne)&&(ie.node.remove(),F.delete(ne));for(let ne=X;ne<=ce;ne++){let ie=st(ne,h);if(L[ie].logical===ne)continue;let de=F.get(ne);de||(de=C(ie),de.logical=ne,F.set(ne,de),G&&c&&de.card.querySelectorAll("img").forEach(me=>c(me,{nativeCard:!!n}))),d.push(de)}}d.forEach(z=>{let _=h===1?0:z.logical-$,O=Math.abs(_),K=z.logical===Math.round($),X=oe/2,ce=0,ne=0,ie=1,de=1,me=!0,xe=0,be=0;if(s==="infinite")X=(oe>660?oe*.61:oe/2)+_*(he+f),de=1-Math.min(1,O)*.68,me=X+he/2>-40&&X-he/2<oe+40;else if(s==="timed")X+=_*(he+f),ie=1-Math.min(O,1)*.035,me=X+he/2>-40&&X-he/2<oe+40;else if(s==="showcase")X+=_*Ue(),ce+=Math.min(O,4)*(10+k*9),ie=Math.max(.48,1-O*(.09+k*.035)),ne=_*(4+k*7),be=-_*(3+k*4),de=He(1-O*.19,0,1),me=O<4.1,K&&!w&&(xe=Ke,be+=_e,ne+=He(V-$,-1,1)*-3);else{let Me=_*Se.step;X+=Se.radius*Math.sin(Me),ce=Se.radius*(1-Math.cos(Me)),ne=Me*180/Math.PI,me=O<=Se.reach,de=s==="arc-tabs"?1-Math.min(O,1)*.16:1}if(z.card.style.transform=`translate3d(${X}px,${ce}px,0) translateX(-50%) rotate(${ne}deg) rotateX(${xe}deg) rotateY(${be}deg) scale(${ie})`,z.card.style.zIndex=String(1e3-Math.round(O*100)),z.card.style.opacity=String(de),z.card.style.visibility=me?"visible":"hidden",z.card.style.pointerEvents=me&&de>.08?"auto":"none",z.active!==K&&(z.active=K,z.card.classList.toggle("is-active",K)),z.card.tabIndex=K?0:-1,z.card.setAttribute("aria-hidden",String(!K)),n)n.syncFocus(z.card);else{let Me=z.card.querySelector(".gc-card-button");Me&&(Me.tabIndex=K?0:-1)}});let y=pe?st(fe*$+.5,1):ge/l;v.forEach(({fill:z},_)=>{z.style.transform=`scaleX(${_===re?He(y,0,1):0})`})}function We(){let g=oe;oe=P.clientWidth;let d=A?1:s==="timed"?.86:s==="infinite"&&oe>660?.48:.76,y=Math.max(80,Math.min(E,oe*d));if(y!==he&&(he=y,b.style.setProperty("--gc-carousel-slot-width",`${he}px`)),u){let z=b.offsetHeight;if(oe!==g||z!==we){we=z,p&&(Se=lr(s,oe,he,we,k,f));let _=Se??dr(he,we,k);h>1&&(P.style.setProperty("--gc-sweep-above",Math.ceil(_.above)+"px"),P.style.setProperty("--gc-sweep-below",Math.ceil(_.below)+"px"))}}Ee=P.clientHeight,qe=p?Se.radius*Se.step:s==="showcase"?he*.54:he+f,Ne()}function je(){!se&&!ee&&(ee=requestAnimationFrame($e))}function $e(g){if(ee=0,se)return;let d=ae?He(g-ae,0,64):0;ae=g,le||(w?$=V:$+=(V-$)*(1-Math.exp(-d/85)),Math.abs(V-$)<5e-4&&($=V));let y=Math.abs(V-$)<.002&&!le;if(ue&&!Le()&&y){if(pe){let z=fe*d*Ae;$+=z,V+=z}else ge+=d;!pe&&ge>=l&&(ge=0,V=Math.round($)+fe)}Ne(),Math.abs(V-$)>5e-4||ue&&!Le()?je():ae=0}function Oe(g){se||h<2||(V=dt(st(Math.round(ct(g,0)),h)),ge=0,w&&($=V),Ne(),je())}function Qe(g){h<2||(V=Math.round(V)+g,ge=0,w&&($=V),Ne(),je())}function nt(g){ue=!!g&&!w&&h>1,H.dataset.paused=String(!ue),H.setAttribute("aria-label",ue?"Pause slideshow":"Play slideshow"),H.setAttribute("aria-pressed",String(ue)),N.setAttribute("aria-live",ue?"off":"polite"),m.classList.toggle("is-playing",ue),ae=0,je()}function Ce(g){ve=!!g,ae=0,je()}D(B,"click",()=>Qe(-1)),D(U,"click",()=>Qe(1)),D(H,"click",()=>nt(!ue)),D(P,"keydown",g=>{g.key==="ArrowLeft"||g.key==="ArrowRight"?(g.preventDefault(),P.focus({preventScroll:!0}),Qe(g.key==="ArrowLeft"?-1:1)):(g.key==="Home"||g.key==="End")&&(g.preventDefault(),P.focus({preventScroll:!0}),Oe(g.key==="Home"?0:h-1))}),D(P,"pointerdown",g=>{r.allowDragging===!1||h<2||g.button!==0||!g.isPrimary||(le={id:g.pointerId,x:g.clientX,y:g.clientY,start:$,lastX:g.clientX,lastTime:performance.now(),velocity:0,moved:!1,axis:null},V=$,ge=0)}),D(P,"pointermove",g=>{let d=P.getBoundingClientRect(),y=d.width/Math.max(1,P.clientWidth)||1,z=(g.clientX-d.left)/y,_=(g.clientY-d.top)/y;if(Z.style.left=`${z}px`,Z.style.top=`${_}px`,g.pointerType==="mouse"&&P.classList.add("has-pointer"),!le){s==="showcase"&&!w&&(_e=He((z-oe/2)/he,-1,1)*4,Ke=He((_-Ee/2)/Ee,-.5,.5)*-5,Ne());return}if(g.pointerId!==le.id)return;let O=g.clientX-le.x,K=g.clientY-le.y;if(!le.axis&&Math.hypot(O,K)>6&&(le.axis=Math.abs(O)>Math.abs(K)?"horizontal":"vertical",le.axis==="horizontal"&&(P.setPointerCapture(g.pointerId),P.classList.add("is-dragging"))),le.axis!=="horizontal")return;g.preventDefault(),le.moved=!0;let X=performance.now(),ce=Math.max(8,X-le.lastTime),ne=-(g.clientX-le.lastX)/y/qe/ce;le.velocity=le.velocity*.45+ne*.55,le.lastX=g.clientX,le.lastTime=X,$=le.start-O/y/qe,V=$,Ne()},{passive:!1});function Xe(g){if(!le||g.pointerId!==le.id)return;let d=le;if(le=null,P.hasPointerCapture(g.pointerId)&&P.releasePointerCapture(g.pointerId),P.classList.remove("is-dragging"),d.moved){Pe=performance.now()+400;let y=performance.now()-d.lastTime,z=w||g.type==="pointercancel"||y>120?0:He(d.velocity*210,-4,4);V=Math.round($+z)}else V=Math.round($);w&&($=V),je()}D(P,"pointerup",Xe),D(P,"pointercancel",Xe),D(window,"pointerup",Xe),D(P,"lostpointercapture",g=>{le?.id===g.pointerId&&Xe(g)}),D(P,"dragstart",g=>g.preventDefault()),D(P,"click",g=>{if(performance.now()<Pe){g.preventDefault(),g.stopImmediatePropagation();return}let d=g.target.closest(".gc-carousel-card");!d||!P.contains(d)||d.classList.contains("is-active")||(g.preventDefault(),g.stopImmediatePropagation(),Oe(Number(d.dataset.gcItemIndex)))},!0),D(P,"pointerleave",()=>{P.classList.remove("has-pointer"),_e=Ke=0,le||Ne()}),D(m,"pointerenter",g=>{g.pointerType==="mouse"&&(ke=!0)}),D(m,"pointerleave",()=>{ke=!1,ae=0,je()}),D(m,"focusin",()=>{ye=!0}),D(m,"focusout",()=>{queueMicrotask(()=>{se||(ye=m.contains(document.activeElement),ae=0,je())})}),D(document,"visibilitychange",()=>{ae=0,je()});let Re;typeof ResizeObserver<"u"?(Re=new ResizeObserver(g=>{g.some(({target:d})=>d===P||d===b)&&We(),M&&g.some(({target:d})=>d!==P&&d!==b)&&Ze()}),Re.observe(P),u&&Re.observe(b),M&&(Re.observe(S),R.forEach(g=>Re.observe(g,{box:"border-box"})))):D(window,"resize",()=>{We(),Ze()});let et;return typeof IntersectionObserver<"u"&&(et=new IntersectionObserver(g=>{ze=!g[0]?.isIntersecting,ae=0,je()}),et.observe(m)),We(),G=!0,nt(ue),{goTo:Oe,setGeometry(g){x(g),we=-1,We()},setPlaying:nt,setSuspended:Ce,destroy(){se=!0,cancelAnimationFrame(ee),Re?.disconnect(),et?.disconnect(),T.forEach(g=>g()),m.remove()}}}var cr,He,st,ct,Zi=Q(()=>{Rt();cr=new Set(["infinite","arc","arc-tabs","showcase","timed"]),He=(t,e,a)=>Math.min(a,Math.max(e,t)),st=(t,e)=>(t%e+e)%e,ct=(t,e)=>Number.isFinite(Number(t))?Number(t):e});function Qi(t){let{host:e,makeCard:a,nativeList:r}=t,i=Array.isArray(t.items)?t.items:[],o=t.options||{},n=["wall","ring","angled"].includes(o.preset)?o.preset:"wall",c=!!o.reducedMotion||window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=i.length,p=n==="ring"?16:n==="wall"?12:s,u=!c&&s>1&&s<12&&n!=="angled"?Math.ceil(p/s)*s:s,h=Array.from({length:s},(g,d)=>d),w=Ye(tt(o.depth,55),0,100),k=Ye(tt(o.cardWidth,280),80,900),f=Ye(tt(o.gap,24),0,160),E=Math.max(1,tt(o.duration,5)),A=new AbortController,x=(g,d,y,z={})=>g.addEventListener(d,y,{...z,signal:A.signal}),l={wall:"Curved image gallery",ring:"Circular image gallery",angled:"Angled image gallery"},m=`gc-spatial-help-${++pr}`,T=["gc-spatial",`gc-${n}`,...c?["gc-spatial-reduced"]:[]];e.classList.add(...T);let D=new Map,R=(g,d)=>{D.set(g,e.style.getPropertyValue(g)),e.style.setProperty(g,d)};R("--gc-spatial-height",`${Ye(tt(o.stageHeight,620),300,1400)}px`),R("--gc-spatial-radius",`${Ye(tt(o.radius,18),0,100)}px`),R("--gc-spatial-fit",o.fit==="contain"?"contain":"cover"),R("--gc-spatial-card-width",`${k}px`),R("--gc-spatial-gap",`${f}px`);let v=r?.track??document.createElement("div");v.classList.add("gc-spatial-canvas"),v.classList.toggle("gc-drag-disabled",o.allowDragging===!1),r&&v.classList.add("gc-spatial-native-track"),v.setAttribute("role",r?"list":"group"),v.setAttribute("aria-label",l[n]),v.setAttribute("aria-describedby",m);let q=document.createElement("p");q.id=m,q.className="gc-spatial-sr",q.textContent="Use the left and right arrow keys to explore items. Press Enter to open an item."+(o.allowDragging===!1?"":" You can also drag horizontally.");let M=document.createElement("span");M.className="gc-spatial-sr",M.setAttribute("aria-live","polite"),M.setAttribute("aria-atomic","true"),e.append(q,v,M);let S=o.showTitles!==!1&&(n!=="ring"||c||s===1),P=Array.from({length:u},(g,d)=>{let y=d%s,z=i[y],_=a(z,y,{caption:S,description:!1,thumbnail:!0}),O=r?.slot(_)??document.createElement("div");return O.classList.add("gc-spatial-position"),_.classList.add("gc-spatial-card"),_.dataset.spatialIndex=String(d),_.dataset.spatialSourceIndex=String(y),_.tabIndex=d===0?0:-1,d>=s&&_.setAttribute("aria-hidden","true"),!_.getAttribute("aria-label")&&!_.textContent.trim()&&_.setAttribute("aria-label",`View item ${y+1}`),O.contains(_)||O.append(_),O.parentNode!==v&&v.append(O),{position:O,card:_,sourceIndex:y,x:0,y:0,flip:0,tilt:0,lift:0}}),b=document.createElement("div");b.className="gc-spatial-nav";let C=(g,d)=>{let y=document.createElement("button");return y.type="button",y.className="gc-spatial-control",y.setAttribute("aria-label",d),Ve(y,g)},L=C("previous","Previous item"),F=C("next","Next item"),G=document.createElement("span");G.className="gc-spatial-count",G.setAttribute("aria-hidden","true"),b.append(L,G,F);let Y=o.autoplay&&!c?C("playback","Pause gallery motion"):null;Y&&(Y.disabled=s<2,Y.dataset.paused=String(s<2),Y.disabled&&Y.setAttribute("aria-label","Play gallery motion"),b.append(Y)),e.append(b),L.disabled=F.disabled=s<2;let I,j;if(n==="ring"&&s>1&&!c){I=document.createElement("div"),I.className="gc-ring-center",I.setAttribute("aria-hidden","true"),o.showTitles!==!1&&(j=document.createElement("span"),j.className="gc-ring-label",I.append(j));let g=document.createElement("span");g.textContent="Drag to explore",o.allowDragging!==!1&&I.append(g),v.after(I)}let W;s||(W=document.createElement(r?"li":"p"),W.className="gc-spatial-empty",W.textContent="No items available.",v.append(W));let B=!1,U=0,H=-1,J=1,N=1,Z=1,se=1,$=1,V=1,re=0,ee=1,ae=1,ge=0,pe=0,fe=o.playbackMode==="step",Ae=Ye(tt(o.cardsPerMinute,60/E),1,60)/60,ue=o.direction==="reverse"?-1:1,ke=0,ye=!!o.autoplay&&!c&&s>1,ze=!1,ve=!1,le=!1,Pe=!0,oe=null,Ee=0,he=0,Ue=0,we=-1,Se=!1,qe={x:-1e4,y:-1e4,inside:!1};function _e(g=U){if(!j)return;let d=typeof i[g]?.title=="string"?i[g].title.trim():"";j.textContent===d&&j.hidden===!d||(j.textContent=d,j.hidden=!d,Ke())}function Ke(){!I||B||(I.classList.remove("is-below"),I.offsetHeight>re&&I.classList.add("is-below"))}function Le(g,d=!1,y=null){if(!s){G.textContent="00 / 00";return}let z=pt(g,s),_=y!==null&&P[y]?.sourceIndex===z,O=_&&h[z]!==y;if(_){let K=P[h[z]].card;h[z]=y,O&&(P[y].card.removeAttribute("aria-hidden"),r?.syncFocus(P[y].card),document.activeElement===K&&(Se=!0,P[y].card.focus({preventScroll:!0}),Se=!1))}if(H===z&&!O){d&&(M.textContent=`Item ${z+1} of ${s}${i[z].title?`: ${i[z].title}`:""}`);return}U=z,_e(),G.textContent=`${String(U+1).padStart(2,"0")} / ${String(s).padStart(2,"0")}`,P.forEach(({card:K,sourceIndex:X},ce)=>{let ne=h[X]===ce;if(K.tabIndex=ne&&X===U?0:-1,K.classList.toggle("is-selected",ne&&X===U),ne?K.removeAttribute("aria-hidden"):K.setAttribute("aria-hidden","true"),r)r.syncFocus(K);else{let ie=K.querySelector(".gc-card-button");ie&&(ie.tabIndex=K.tabIndex)}}),d&&(M.textContent=`Item ${U+1} of ${s}${i[U].title?`: ${i[U].title}`:""}`),H!==U&&(H=U,t.onChange?.(U))}function dt(g){ye=!!g&&!c&&s>1,Y&&(Y.dataset.paused=String(!ye),Y.setAttribute("aria-label",ye?"Pause gallery motion":"Play gallery motion")),Ce()}function Ze(g){ze=!!g,ze||Ce()}function ft(g,d,y){return d+Math.round((g-d)/y)*y}function Ne(g){let d={index:h[g],target:g,distance:1/0};return P.forEach((y,z)=>{if(y.sourceIndex!==g)return;let _=z;if(n==="ring")_=ft(ge,z,u);else if(n==="wall"){let K=Math.floor(z/ee);_=ae>2?ft(ge,K,ae):K}let O=Math.abs(_-ge);O<d.distance&&(d={index:z,target:_,distance:O})}),d}function We(g){let d=g.getBoundingClientRect();return d.left+d.width/2}function je(){if(s<2)return;let g=We(P[0].position),d=We(P[1].position)-g;if(Math.abs(d)<1)return;let y=Ye(Math.round((We(v)-g)/d),0,s-1);Le(y,!1,y)}function $e(g,d=!1){if(!s)return;ke=0;let y=pt(Math.round(tt(g,0)),s),z=c?{index:y,target:y}:Ne(y);if(Le(y,!0,z.index),c){let _=P[y].position;v.scrollTo({left:v.scrollLeft+We(_)-We(v),behavior:"auto"})}else pe=z.target;d&&P[z.index].card.focus({preventScroll:!0}),Ce()}function Oe(){if(!B){if(J=Math.max(1,v.clientWidth),N=Math.max(1,v.clientHeight),n==="ring"){let g=Math.max(80,Math.min(J-32,N-42)),d=Ye(tt(o.ringDiameter,g),80,g);V=Math.max(0,d*.38);let y=li*V/Math.max(1,u),z=Math.min(d*.17,y*.8),_=1.15-Ye(f,0,100)/160;if(Z=s<=1?Math.min(k,J*.65,N*.58):Math.max(18,Math.min(Math.min(k*.22,z)*_,y*.94)),se=Z*1.28,I){let O=Math.max(0,V-Math.max(32,se)/2-10);re=Math.floor(O*Math.SQRT2),I.style.setProperty("--gc-ring-label-width",`${re}px`),I.style.setProperty("--gc-ring-label-y",`${v.offsetTop+N/2}px`),Ke()}$=Math.max(24,li*Math.max(1,V)/Math.max(1,u))}else n==="wall"?(ee=u>=10?3:u>=4?2:1,ae=Math.max(1,Math.ceil(u/ee)),se=Math.min((N-56-(ee-1)*f)/ee,k*.62,230),Z=Math.max(60,Math.min(se*1.5,k,J*.43)),se=Z/1.5,$=Z+Math.min(f,70)):(Z=Math.min(k,J*.68,(N-70)*.76),se=Z/.76,$=Z*(.72+(100-w)*.001)+f);P.forEach(({position:g})=>{g.style.width=`${Math.max(24,Z)}px`,g.style.height=`${Math.max(32,se)}px`}),c&&P.forEach(({position:g})=>{g.style.width=`${Math.min(k,J*.72)}px`,g.style.height=`${Math.min(N-40,k*1.15)}px`}),Ce()}}function Qe(g){if(c||!s||ze)return!1;let d=ye&&!(o.pauseOnHover&&ve)&&!le&&!oe&&Pe&&!document.hidden;d&&fe?(ke+=g,ke>=E&&(n==="angled"&&(U+ue<0||U+ue>=s)&&(ue*=-1),$e(U+ue))):d&&(pe+=g*Ae*ue,n==="angled"&&(pe>=s-1&&(pe=s-1,ue=-1),pe<=0&&(pe=0,ue=1)));let y=oe?.moved?1:1-Math.exp(-g*11);ge+=(pe-ge)*y,Math.abs(pe-ge)<1e-4&&(ge=pe);let z=Math.abs(pe-ge)>1e-4||d;if(d&&!fe||oe?.moved){let O=oe?.moved?ge:pe,K=n==="wall"?Math.round(O)*ee+h[U]%ee:Math.round(O),X=n==="wall"?Math.min(pt(K,ae*ee),u-1):pt(K,u);Le(P[X].sourceIndex,!1,X)}let _=1-Math.exp(-g*13);return P.forEach((O,K)=>{let{position:X,card:ce}=O;if(n==="ring"){let ne=-Math.PI/2+(K-ge)*li/u;O.x=s===1?0:Math.cos(ne)*V,O.y=s===1?0:Math.sin(ne)*V;let ie=Math.hypot(qe.x-(J/2+O.x),qe.y-(N/2+O.y)),de=Math.max(65,Z*2.6),me=qe.inside&&!oe?.moved?Math.max(0,1-ie/de):0,xe=me*me*(50+w*1.3);O.flip+=(xe-O.flip)*_,Math.abs(O.flip-xe)>.05&&(z=!0),ce.toggleAttribute("data-gc-back-facing",O.flip>90);let be=s===1?0:ne*180/Math.PI+90;X.style.transform=`translate3d(${O.x}px,${O.y}px,0) rotate(${be}deg)`,ce.style.transform=`perspective(700px) rotateY(${O.flip}deg) translateZ(${me*12}px)`,X.style.zIndex=String(K===we?u+2:1)}else if(n==="wall"){let ne=K%ee,de=Math.floor(K/ee)-ge;if(ae>2){let bt=ae%2===0?.5:0;de=pt(de-bt+ae/2,ae)-ae/2}let me=Math.min(.68,2.6/Math.max(3,ae)),xe=de*me,be=Math.max($/me,J*.4),Me=w/100,Lt=Math.sin(xe)*be,vt=(1-Math.cos(xe))*be*Me*.65,ei=(ne-(ee-1)/2)*(se+Math.min(f,50)),mt=K===we||le&&K===h[U]?1:0;O.lift+=(mt-O.lift)*_,Math.abs(mt-O.lift)>.002&&(z=!0),X.style.transform=`translate3d(${Lt}px,${ei}px,${vt+O.lift*20}px) rotateY(${-xe*180/Math.PI*Me}deg)`,X.style.zIndex=String(Math.round(vt)+(mt?1e3:1)),ce.style.transform=`scale(${1+O.lift*.035})`,X.style.opacity=Math.abs(xe)>1.6?"0":"1",X.style.visibility=Math.abs(xe)>1.6?"hidden":"visible"}else{let ne=K-ge,ie=K===we||le&&K===h[U]?1:0;O.lift+=(ie-O.lift)*_,Math.abs(ie-O.lift)>.002&&(z=!0);let de=-(25+w*.28)*(1-O.lift);X.style.transform=`translate3d(${ne*$}px,${-O.lift*14}px,${O.lift*110}px) rotateY(${de}deg)`,X.style.zIndex=String(ie?s+2:s-K),ce.style.transform="none"}}),z}function nt(g){if(he=0,B)return;let d=Math.min(.05,Math.max(.001,(g-(Ue||g-16.7))/1e3));Ue=g,Qe(d)&&Pe&&!document.hidden?Ce():Ue=0}function Ce(){!B&&!he&&!c&&(he=requestAnimationFrame(nt))}c&&x(v,"scroll",je,{passive:!0}),x(L,"click",()=>$e(U-1)),x(F,"click",()=>$e(U+1)),Y&&x(Y,"click",()=>dt(!ye)),x(v,"keydown",g=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(g.key))return;g.preventDefault();let d=g.key==="Home"?0:g.key==="End"?s-1:U+(g.key==="ArrowRight"?1:-1);$e(d,!0)}),x(v,"focusin",g=>{le=!0;let d=g.target.closest?.("[data-spatial-index]");d&&!Se&&Le(Number(d.dataset.spatialSourceIndex),!1,Number(d.dataset.spatialIndex)),Ce()}),x(v,"focusout",()=>{queueMicrotask(()=>{B||(le=v.contains(document.activeElement),Ce())})}),x(v,"pointerenter",g=>{g.pointerType!=="touch"&&(ve=!0,qe.inside=!0,Ce())}),x(v,"pointerleave",()=>{ve=!1,qe.inside=!1,we=-1,_e(),Ce()}),x(v,"pointermove",g=>{if(g.pointerType==="touch")return;let d=v.getBoundingClientRect();qe.x=g.clientX-d.left,qe.y=g.clientY-d.top,qe.inside=!0;let y=g.target.closest?.("[data-spatial-index]");we=y?Number(y.dataset.spatialIndex):-1,_e(we>=0?P[we].sourceIndex:U),Ce()}),x(v,"pointerdown",g=>{if(o.allowDragging===!1)return;let d=g.target.closest?.("[data-spatial-index]");d&&Le(Number(d.dataset.spatialSourceIndex),!1,Number(d.dataset.spatialIndex)),!(c||s<2||g.pointerType==="mouse"&&g.button!==0)&&(oe={id:g.pointerId,x:g.clientX,y:g.clientY,start:pe,moved:!1})}),x(window,"pointermove",g=>{if(!oe||g.pointerId!==oe.id)return;let d=g.clientX-oe.x,y=g.clientY-oe.y;if(!oe.moved){if(Math.abs(y)>12&&Math.abs(y)>Math.abs(d)*1.2){oe=null;return}if(Math.abs(d)<7)return;oe.moved=!0,v.classList.add("is-dragging"),v.setPointerCapture?.(g.pointerId)}g.cancelable&&g.preventDefault(),pe=oe.start-d/$,(n==="angled"||n==="wall"&&ae<=2)&&(pe=Ye(pe,0,n==="wall"?ae-1:s-1)),Ce()},{passive:!1});let Xe=g=>{if(!oe||g.pointerId!==oe.id)return;let d=oe.moved;if(oe=null,v.classList.remove("is-dragging"),v.hasPointerCapture?.(g.pointerId)&&v.releasePointerCapture(g.pointerId),d){Ee=performance.now()+350,pe=Math.round(pe);let y=n==="wall"?Math.round(pe)*ee+h[U]%ee:Math.round(pe),z=n==="wall"?Math.min(pt(y,ae*ee),u-1):pt(y,u);Le(P[z].sourceIndex,!0,z)}Ce()};x(window,"pointerup",Xe),x(window,"pointercancel",Xe),x(v,"click",g=>{performance.now()<Ee&&(g.preventDefault(),g.stopImmediatePropagation())},{capture:!0}),x(v,"dragstart",g=>g.preventDefault()),x(document,"visibilitychange",Ce);let Re=typeof ResizeObserver=="function"?new ResizeObserver(g=>{g.some(d=>d.target===v)?Oe():Ke()}):null;Re?.observe(v),I&&Re?.observe(I),Re||x(window,"resize",Oe);let et=typeof IntersectionObserver=="function"?new IntersectionObserver(g=>{Pe=g[0]?.isIntersecting??!0,Pe&&Ce()},{rootMargin:"100px"}):null;return et?.observe(e),Oe(),Le(0),{goTo:$e,setPlaying:dt,setSuspended:Ze,destroy(){B||(B=!0,cancelAnimationFrame(he),Re?.disconnect(),et?.disconnect(),A.abort(),q.remove(),M.remove(),b.remove(),I?.remove(),r?W?.remove():v.remove(),e.classList.remove(...T),D.forEach((g,d)=>g?e.style.setProperty(d,g):e.style.removeProperty(d)))}}}var pr,Ye,pt,tt,li,ea=Q(()=>{Rt();pr=0,Ye=(t,e,a)=>Math.max(e,Math.min(a,t)),pt=(t,e)=>(t%e+e)%e,tt=(t,e)=>Number.isFinite(Number(t))?Number(t):e,li=Math.PI*2});function ta({host:t,items:e,options:a,makeCard:r,onChange:i,nativeList:o}){let n=Number(a.stageHeight)||680,c=Math.max(300,n-120),s=Math.max(0,Number(a.gap)||0),p=Number.isFinite(Number(a.depth))?Number(a.depth):45,u=a.previewScroll===!1,h=u?window:t;t.classList.add("gc-stack"),t.style.height=u?"auto":n+"px",t.style.overflowY=u?"visible":"auto",t.style.overscrollBehavior=u?"":"contain",t.setAttribute("tabindex","0"),t.setAttribute("aria-label","Stacked cards. Scroll to explore.");let w=o?.track??document.createElement("div");w.classList.add("gc-stack-track"),t.append(w);let k=e.map((T,D)=>{let R=r(T,D,{caption:a.showTitles,description:!0}),v=o?.slot(R)??document.createElement("div");v.classList.add("gc-stack-slot"),R.parentElement!==v&&v.append(R),w.append(v),v.style.zIndex=D+1,R.style.width=`min(${a.stackCardWidth}px,calc(100% - 48px))`,R.style.minHeight=c+"px";let q=R.querySelectorAll(".gc-card-title, .gc-card-description, .list-item-content__title, .list-item-content__description, .list-item-content__button"),M=!Array.from(q).some(S=>!S.closest("[hidden]")&&S.textContent.trim());return R.classList.toggle("gc-stack-image-only",M),{card:R,wrap:v,imageOnly:M,start:0,duration:1/0}}),f=0;function E(){return u?-w.getBoundingClientRect().top:t.scrollTop}function A(){f=0;let T=E(),D=0;k.forEach(({card:R,start:v,duration:q},M)=>{let S=Math.max(0,Math.min(1,(T-v)/q));R.style.transform=a.reducedMotion?"none":`perspective(1300px) translateY(${S*-32}px) scale(${1-S*.14}) rotateX(${S*p*.25}deg)`,R.style.filter=`brightness(${1-S*.23})`,S>=.5&&(D=Math.min(M+1,k.length-1))}),k.length&&i?.(D)}function x(){f||(f=requestAnimationFrame(A))}function l(){if(a.cardSizing==="equal"&&k.length){for(let{card:q}of k)q.style.minHeight=c+"px";let v=Math.max(...k.map(({card:q})=>q.offsetHeight));for(let{card:q}of k)q.style.minHeight=v+"px"}let T=k.map(({card:v,wrap:q})=>({height:v.offsetHeight,rowHeight:q.offsetHeight})),D=u?window.innerHeight:t.clientHeight,R=w.clientTop+(parseFloat(getComputedStyle(w).paddingTop)||0);k.forEach((v,q)=>{let{height:M,rowHeight:S}=T[q],P=Math.min(40,D-24-M);v.wrap.style.top=P+"px",v.start=R-P,q&&(k[q-1].duration=Math.max(1,v.start-k[q-1].start));let b=v.imageOnly&&M<=D-64?M*.24:0,C=q<k.length-1?s-b:0;v.wrap.style.marginBottom=C+"px",R+=S+C,q===k.length-1&&(v.duration=1/0,w.style.paddingBottom=Math.max(40,D-P-S)+"px")}),x()}let m;return l(),typeof ResizeObserver<"u"&&(m=new ResizeObserver(l),m.observe(w,{box:"border-box"}),k.forEach(({card:T})=>m.observe(T,{box:"border-box"}))),window.addEventListener("resize",l),h.addEventListener("scroll",x,{passive:!0}),{goTo(T){let D=k[Math.max(0,Math.min(k.length-1,Math.round(T)))];if(!D)return;let R=u?window.scrollY+D.start-E():D.start;h.scrollTo({top:R,behavior:a.reducedMotion?"instant":"smooth"})},destroy(){m?.disconnect(),window.removeEventListener("resize",l),cancelAnimationFrame(f),h.removeEventListener("scroll",x),t.classList.remove("gc-stack"),t.removeAttribute("tabindex"),t.removeAttribute("aria-label"),t.style.overflowY="",t.style.overscrollBehavior="",w.remove()}}}var ia=Q(()=>{});function Ht(t,e){return!t.src||e.showImage===!1||e.textPlacement==="card"||e.cardBackground||e.cardPadding>0||e.imageBorder||e.imageWidth!==100||e.imageAlign!=="center"||["original","circle"].includes(e.aspectRatio)}function di(t,e,a,r,i,o){t.beginPath(),t.roundRect(e,a,r,i,Math.max(0,Math.min(o,r/2,i/2)))}function gr(t,e,a){let r=[];for(let i of e.split(/\n/)){let o="";for(let n of i.split(/\s+/)){let c=o?o+" "+n:n;o&&t.measureText(c).width>a?(r.push(o),o=n):o=c}r.push(o)}return r}function aa(t,e,a){let r=Math.max(80,e.cardWidth),i=Math.min(e.cardPadding,r*.4),o=r-2*i,n=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,c=document.createElement("canvas").getContext("2d"),s=t.map(({item:u,image:h})=>{let w=[],k=(D,R,v,q,M,S,P=!1,b=a.bodyFamily)=>{if(!D)return;let C=v+" "+R+"px "+b;c.font=C;let L=gr(c,D,Math.max(1,o-(P?16:0)));w.push({font:C,size:R,color:q,align:M,lines:L,height:L.length*R*1.25+(P?10:0),gap:S,isButton:P})},f=o*e.imageWidth/100,E=h?.naturalWidth/h?.naturalHeight||1,[A,x]=e.aspectRatio.split(":").map(Number),l=e.aspectRatio==="circle"?1:A&&x?A/x:E,m=h&&e.showImage?{image:h,width:f,height:f/l,gap:0}:null;return(e.textPlacement==="card"||!u.src||!e.showImage)&&(e.showTitles&&k(u.title,e.titleCustom&&e.titleSize?e.titleSize*n:a.titleSize,e.titleCustom&&e.titleWeight!=="inherit"?e.titleWeight:a.titleWeight,e.titleCustom&&e.titlePalette==="custom"?e.titleColor:a.ink,e.titleAlign,0,!1,a.family),e.showDescription&&k(u.plain,e.bodyCustom&&e.descriptionSize?e.descriptionSize*n:a.size,e.bodyCustom&&e.descriptionWeight!=="inherit"?e.descriptionWeight:a.weight,e.bodyCustom&&e.descriptionCustom?e.descriptionColor:a.ink,e.descriptionAlign,w.length?e.titleGap:0),e.showButton&&u.buttonLabel&&u.link&&k(u.buttonLabel,a.size,a.weight,a.buttonInk,"center",e.buttonGap,!0)),m&&(e.cardOrder==="content"?(m.gap=w.length?e.mediaGap:0,w.push(m)):(w.length&&(w[0].gap+=e.mediaGap),w.unshift(m))),{pieces:w,height:Math.max(1,2*i+w.reduce((D,R)=>D+R.gap+R.height,0))}}),p=Math.max(1,...s.map(u=>u.height));return s.map(({pieces:u,height:h})=>{let w=document.createElement("canvas"),k=Math.min(2,2048/Math.max(r,p));w.width=Math.max(1,Math.round(r*k)),w.height=Math.max(1,Math.round(p*k));let f=w.getContext("2d");f.scale(k,k);let E=e.cardSizing==="equal"?p:h,A=(p-E)/2;e.cardBackground&&(f.fillStyle=e.cardColor,di(f,0,A,r,E,e.spiralRadius),f.fill());let x=A+i+(e.cardAlign==="bottom"?E-h:e.cardAlign==="middle"?(E-h)/2:0),l;for(let m of u){if(x+=m.gap,m.image){let T=m.image.naturalWidth/m.image.naturalHeight,D=e.fit==="contain"||e.fit==="fit",R=D?Math.min(m.width,m.height*T):m.width,v=D?R/T:m.height,q=i+(e.imageAlign==="left"?0:e.imageAlign==="right"?o-m.width:(o-m.width)/2)+(m.width-R)/2,M=x+(m.height-v)/2,S=e.aspectRatio==="circle"?m.width/2:e.imageRadius;if(e.shadowEnabled){f.save(),f.shadowColor=e.shadowColor,f.shadowBlur=e.shadowBlur*k;let L=e.shadowAngle*Math.PI/180;f.shadowOffsetX=Math.cos(L)*e.shadowDistance*k,f.shadowOffsetY=Math.sin(L)*e.shadowDistance*k;let F=e.shadowSpread;di(f,q-F,M-F,R+2*F,v+2*F,S+F),f.fillStyle=e.shadowColor,f.fill(),f.restore()}f.save(),e.aspectRatio==="circle"&&(f.beginPath(),f.arc(q+R/2,M+v/2,m.width/2,0,Math.PI*2),f.clip()),di(f,q,M,R,v,e.aspectRatio==="circle"?0:S),f.clip();let P=D?Math.min(R/m.image.naturalWidth,v/m.image.naturalHeight):Math.max(R/m.image.naturalWidth,v/m.image.naturalHeight),b=m.image.naturalWidth*P,C=m.image.naturalHeight*P;f.drawImage(m.image,q+(R-b)/2,M+(v-C)/2,b,C),e.overlayEnabled&&(f.fillStyle=e.imageTint,f.fillRect(q,M,R,v)),e.imageBorder&&(f.strokeStyle=e.imageBorderColor,f.lineWidth=2*e.imageBorderSize,f.stroke()),f.restore()}else{let T=m.align==="inherit"?"center":m.align;if(f.font=m.font,f.textBaseline="top",f.textAlign=T,f.fillStyle=m.color,m.isButton){let R=Math.min(o,Math.max(...m.lines.map(q=>f.measureText(q).width))+16),v=(r-R)/2;f.fillStyle=a.accent,f.fillRect(v,x,R,m.height),f.fillStyle=m.color,l={left:v/r,right:(v+R)/r,top:x/p,bottom:(x+m.height)/p}}let D=T==="left"?i:T==="right"?r-i:r/2;m.lines.forEach((R,v)=>f.fillText(R,D,x+(m.isButton?5:0)+v*m.size*1.25,o))}x+=m.height}return{canvas:w,buttonBounds:l,aspect:r/p}})}var oa=Q(()=>{});var ra,Wt,na=Q(()=>{ra='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Wt=class{constructor(e,a,r){this.root=e,this.cards=a,this.projects=r;let i=a[0].querySelector("img").src;this.assetDirectory=new URL(".",/^(https?:|file:)/.test(i)?i:document.baseURI),this.dialog=document.createElement("dialog"),this.dialog.className="project-dialog portfolio-project-dialog";let o=`${e.id}-project-title`;this.dialog.setAttribute("aria-labelledby",o),this.dialog.innerHTML=`<div class="project-topbar"><span class="project-frame-label" aria-live="polite"></span><button class="project-icon-button project-close" type="button" data-project-close aria-label="Close project" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div><div class="project-layout"><div class="project-gallery"><div class="project-image-stage"><img class="project-image" width="1600" height="900" alt="" draggable="false"><button class="project-icon-button project-gallery-prev" type="button" data-gallery-prev aria-label="Previous gallery image">${ra}</button><button class="project-icon-button project-gallery-next" type="button" data-gallery-next aria-label="Next gallery image">${ra}</button></div><div class="project-thumbnails" aria-label="Project gallery"></div></div><aside class="project-info"><p class="project-category"></p><h2 class="project-title" id="${o}"></h2><p class="project-summary"></p><div class="project-services"><h3>Project scope</h3><p></p></div><details class="project-notes"><summary>Project notes</summary><ul></ul></details><p class="project-demo-note">Portfolio preview \xB7 Project copy to come</p></aside></div>`,document.body.append(this.dialog),this.image=this.dialog.querySelector(".project-image"),this.thumbnails=this.dialog.querySelector(".project-thumbnails"),this.dialog.querySelector("[data-project-close]").addEventListener("click",()=>this.dialog.close()),this.dialog.querySelector("[data-gallery-prev]").addEventListener("click",()=>this.showFrame(this.frame-1)),this.dialog.querySelector("[data-gallery-next]").addEventListener("click",()=>this.showFrame(this.frame+1)),this.dialog.addEventListener("close",()=>{document.documentElement.style.overflow=this.previousOverflow,this.returnFocus?.focus({preventScroll:!0})}),this.dialog.addEventListener("click",c=>{if(c.target!==this.dialog)return;let s=this.dialog.getBoundingClientRect();(c.clientX<s.left||c.clientX>s.right||c.clientY<s.top||c.clientY>s.bottom)&&this.dialog.close()}),this.dialog.addEventListener("keydown",c=>{(c.key==="ArrowLeft"||c.key==="ArrowRight")&&(c.preventDefault(),this.showFrame(this.frame+(c.key==="ArrowRight"?1:-1)))});let n=this.dialog.querySelector(".project-image-stage");n.addEventListener("pointerdown",c=>{!c.isPrimary||c.target.closest("button")||(this.galleryPointer={id:c.pointerId,x:c.clientX,y:c.clientY},n.setPointerCapture(c.pointerId))}),n.addEventListener("pointerup",c=>{let s=this.galleryPointer;if(this.galleryPointer=null,!s||s.id!==c.pointerId)return;n.hasPointerCapture(c.pointerId)&&n.releasePointerCapture(c.pointerId);let p=c.clientX-s.x,u=c.clientY-s.y;Math.abs(p)>35&&Math.abs(p)>Math.abs(u)*1.2&&this.showFrame(this.frame+(p<0?1:-1))}),n.addEventListener("pointercancel",()=>{this.galleryPointer=null})}open(e){if(this.project=this.projects[e],!this.project)return;this.returnFocus=this.cards[e],this.dialog.querySelector(".project-category").textContent=this.project.category,this.dialog.querySelector(".project-title").textContent=this.project.title,this.dialog.querySelector(".project-summary").textContent=this.project.description,this.dialog.querySelector(".project-services p").textContent=this.project.services.join(" / "),this.dialog.querySelector(".project-services").hidden=!this.project.services.length,this.dialog.querySelector(".project-notes").hidden=!this.project.notes.length;let a=this.project.gallery.length>1;this.dialog.querySelector("[data-gallery-prev]").hidden=!a,this.dialog.querySelector("[data-gallery-next]").hidden=!a,this.thumbnails.hidden=!a,this.dialog.querySelector(".project-notes ul").replaceChildren(...this.project.notes.map(i=>{let o=document.createElement("li");return o.textContent=i,o})),this.dialog.querySelector("details").open=!1,this.thumbnails.replaceChildren(...this.project.gallery.map((i,o)=>{let n=document.createElement("button");n.type="button",n.className="project-thumbnail",n.setAttribute("aria-label",`Show ${i.label.toLowerCase()}`);let c=document.createElement("img");return c.src=new URL(i.file,this.assetDirectory).href,c.alt="",c.width=1600,c.height=900,n.append(c),n.addEventListener("click",()=>this.showFrame(o)),n})),this.showFrame(0),this.previousOverflow=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",this.dialog.showModal(),this.dialog.scrollTop=0}showFrame(e){this.frame=(e+this.project.gallery.length)%this.project.gallery.length;let a=this.project.gallery[this.frame];this.image.src=new URL(a.file,this.assetDirectory).href,this.image.alt=`${this.project.title} \u2014 ${a.label.toLowerCase()}`,this.dialog.querySelector(".project-frame-label").textContent=`${this.frame+1} / ${this.project.gallery.length} \u2014 ${a.label}`,[...this.thumbnails.children].forEach((r,i)=>r.setAttribute("aria-current",String(i===this.frame)))}destroy(){this.dialog.open&&(document.documentElement.style.overflow=this.previousOverflow,this.dialog.close()),this.dialog.remove()}}});var Je,St,Ot=Q(()=>{qt();Je=Object.freeze({...Tt,containerWidth:100,stageHeight:680,spiralWidth:87,cardWidth:280,spiralRise:52,spiralRiseUnit:"px",aspectRatio:"16:9",spiralGap:3,fit:"cover",imagePadding:0,showSlots:!1}),St=Object.freeze([{key:"containerWidth",label:"Container width",type:"range",min:50,max:100,step:1,unit:"%"},{key:"spiralWidth",label:"Spiral width",type:"range",min:60,max:100,step:1,unit:"%"},{key:"spiralRiseUnit",label:"Rise measured in",type:"select",choices:[{value:"px",label:"Pixels"},{value:"percent",label:"% of height"}]},{key:"spiralRise",label:"Rise per slot",type:"range",min:8,max:280,step:1,unit:"px",percent:{min:1,max:30,step:.1,unit:"%"}},{key:"aspectRatio",label:"Aspect ratio",type:"select",choices:["16:9","3:2","4:3","1:1","4:5","9:16"].map(t=>({value:t,label:t}))},{key:"spiralGap",label:"Gap between cards",type:"range",min:0,max:16,step:1,unit:"%"},{key:"imagePadding",label:"Image padding",type:"range",min:0,max:20,step:1,unit:"%"},{key:"showSlots",label:"Show slot outlines",type:"checkbox"}])});function sa(t,e,{pauseOnHover:a=!0,interactionRestMs:r=6e3}={}){let i=t.querySelector("[data-orbit-toggle]"),o=new AbortController,n=(l,m,T)=>l.addEventListener(m,T,{signal:o.signal}),c={animateTo:e.animateTo,settleImmediately:e.settleImmediately,openProject:e.openProject};Object.assign(e,{manuallyPaused:!1,hovered:!1,keyboardFocused:!1,inView:!1,autoFrame:0,autoTime:0,resumeAt:0});let s=0,p=0,u=!1,h=l=>!!l&&t.contains(l)&&(l.matches(":focus-visible")||!!l.closest(".orbit-card")),w=()=>!u&&e.count>1&&e.inView&&!e.hovered&&!e.keyboardFocused&&!e.manuallyPaused&&!e.pointer&&!e.frame&&!e.viewer.dialog.open&&!document.hidden&&!e.reducedMotion.matches,k=()=>{cancelAnimationFrame(e.autoFrame),clearTimeout(s),e.autoFrame=0,s=0,e.autoTime=0,t.classList.remove("is-autoplaying"),e.status?.setAttribute("aria-live","polite")},f=l=>{if(e.autoFrame=0,!w()){k();return}let m=Math.min(.05,Math.max(0,(l-e.autoTime)/1e3));e.autoTime=l;let T=t.dataset.direction==="reverse"?-1:1;if(t.dataset.playbackMode==="step"){if(p+=m,p>=Number(t.dataset.interval||5)){p=0,e.autoTime=0,c.animateTo.call(e,Math.round(e.position)+T),s=setTimeout(E,100);return}}else e.position=(e.position+T*m*Number(t.dataset.rate||7.5)/60+e.count)%e.count;e.target=e.position,e.velocity=0,e.render(),e.autoFrame=requestAnimationFrame(f)},E=()=>{if(!w()){k(),e.frame&&!u&&(s=setTimeout(E,100));return}let l=e.resumeAt-performance.now();if(l>0){k(),s=setTimeout(E,l);return}e.autoFrame||(e.autoTime=performance.now(),t.classList.add("is-autoplaying"),e.status?.setAttribute("aria-live","off"),e.autoFrame=requestAnimationFrame(f))},A=(l=6e3)=>{k(),e.resumeAt=performance.now()+l};e.animateTo=function(...l){A(r),c.animateTo.apply(this,l),E()},e.settleImmediately=function(...l){c.settleImmediately.apply(this,l),E()},e.openProject=function(...l){A(),c.openProject.apply(this,l),E()},n(t,"pointerenter",l=>{l.pointerType!=="touch"&&(t.dataset.pauseOnHover==="true"||a)&&(e.hovered=!0,E())}),n(t,"pointerleave",l=>{l.pointerType!=="touch"&&(e.hovered=!1,E())}),n(t,"focusin",l=>{e.keyboardFocused=h(l.target),E()}),n(t,"focusout",l=>{e.keyboardFocused=h(l.relatedTarget),E()}),n(t,"pointerup",()=>{A(r),E()}),n(t,"pointercancel",()=>{A(r),E()}),n(e.viewer.dialog,"close",()=>{A(),E()}),n(document,"visibilitychange",E),n(e.reducedMotion,"change",E),n(i,"click",()=>{e.manuallyPaused=!e.manuallyPaused,e.resumeAt=0,i.dataset.paused=String(e.manuallyPaused),i.setAttribute("aria-label",e.manuallyPaused?"Resume carousel":"Pause carousel"),E()});let x=new IntersectionObserver(l=>{e.inView=l.some(m=>m.isIntersecting&&m.intersectionRatio>=.15),E()},{threshold:.15});return x.observe(e.stage),e.stopAutoplay=k,e.syncAutoplay=E,()=>{u=!0,k(),o.abort(),x.disconnect(),Object.assign(e,c)}}var ca=Q(()=>{});var Ie,la,pi,da,pa,ga,ua,ha,fa,ma,ba,ya,va,xa,Nt,wa,Ct,ka,gi=Q(async()=>{Ie=await import("https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js"),la=Ie.CanvasTexture,pi=Ie.BufferGeometry,da=Ie.Float32BufferAttribute,pa=Ie.LineBasicMaterial,ga=Ie.LineLoop,ua=Ie.DoubleSide,ha=Ie.Mesh,fa=Ie.NoToneMapping,ma=Ie.PerspectiveCamera,ba=Ie.PlaneGeometry,ya=Ie.Raycaster,va=Ie.Scene,xa=Ie.ShaderMaterial,Nt=Ie.SRGBColorSpace,wa=Ie.TextureLoader,Ct=Ie.Vector2,ka=Ie.WebGLRenderer});var ur,Mt,Sa=Q(async()=>{ur=await import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/index.js"),Mt=ur.default});var hr,ui,Ca=Q(async()=>{hr=await import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/CustomEase.js"),ui=hr.CustomEase});function Ma(t,e,a=64){let r=t/e,i=new ba(t,t*9/16,a,1),o=i.attributes.position,n=i.attributes.uv;for(let c=0;c<o.count;c++){let s=(n.getX(c)-.5)*e;o.setX(c,r*Math.sin(s)),o.setZ(c,r*(Math.cos(s)-1))}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function Aa(t,e){return 2*Math.atan(t/(2*e))*180/Math.PI}var hi=Q(async()=>{await gi()});function At(t,e){let a=1-Math.max(0,Math.min(20,e))/100;return{cardWidth:t.slotWidth*a,panelArc:t.radiansPerSlide*a,height:t.slotHeight*a}}function $t(t,{radius:e,pitch:a,radiansPerSlide:r}){let i=t*r;return{x:Math.sin(i)*e,y:-t*a,z:(Math.cos(i)-1)*e,angle:i,taper:1,shade:(1-Math.cos(i))/2*.58}}function Pa(t,e){let a=At(t,e);return Ma(a.cardWidth,a.panelArc)}function fi(t,e=64){let a=[];for(let r=0;r<=e;r++){let i=(r/e-.5)*t.radiansPerSlide;a.push(t.radius*Math.sin(i),t.slotHeight/2,t.radius*(Math.cos(i)-1))}for(let r=e;r>=0;r--){let i=(r/e-.5)*t.radiansPerSlide;a.push(t.radius*Math.sin(i),-t.slotHeight/2,t.radius*(Math.cos(i)-1))}return a}var Gt=Q(async()=>{await hi()});function mi(t,e){let a=Pa(t,e);return a.scale(1,1/t.aspect/(9/16),1),a.computeVertexNormals(),a.computeBoundingSphere(),a}function Ea(t,e,a,r,i){let o=Math.min(t,e)*Math.min(40,Math.max(0,i))/100,n=t-2*o,c=e-2*o,s=n/c,p=r==="fit"?Math.max:Math.min,u=p(1,s/a),h=p(1,a/s);return{contentWidth:n,contentHeight:c,uvScaleX:u,uvScaleY:h,imageWidth:n/u,imageHeight:c/h,padding:o}}var La=Q(async()=>{await Gt();await Gt()});function bi({stageWidth:t,stageHeight:e,spiralWidthPercent:a,cardWidth:r,aspect:i,rise:o,riseUnit:n}){let c=Math.max(1,t*a/200),s=Math.max(1,Math.min(r,c*Math.PI/3,e*.4*i)),p=Math.PI*2*c/s,u=n==="percent"?e*o/100:o*Math.min(1,t/640);return{radius:c,slotWidth:s,slotHeight:s/i,aspect:i,pitch:Math.max(s/i*1.25/p,u),radiansPerSlide:s/c,cardsPerTurn:Math.PI*2*c/s}}var za=Q(()=>{});function Ia(t,e,a){let r=e.radius*2.4,i=r/(r+2*e.radius),o=Math.ceil((a/(2*i)+e.slotHeight/2)/e.pitch)+2,n=Math.floor(t);return{first:n-o,last:n+o,count:o*2+1}}function Ta(t,e,a){let r=t*e.radiansPerSlide,i=r-a.panelArc/2,o=r+a.panelArc/2,n=Math.PI*2,c=A=>Math.ceil((i-A)/n)<=Math.floor((o-A)/n),s=c(0)?1:Math.max(Math.cos(i),Math.cos(o)),p=c(Math.PI)?-1:Math.min(Math.cos(i),Math.cos(o)),u=e.radius*2.4,h=u/(u+e.radius*(1-s)),w=u/(u+e.radius*(1-p)),k=-t*e.pitch,f=k+a.height/2,E=k-a.height/2;return{minY:Math.min(E*h,E*w),maxY:Math.max(f*h,f*w)}}function qa(t,e){let a=Math.min(80,e*.08),r=o=>Math.max(0,Math.min(1,o)),i=Math.min(r((e/2-t.minY)/a),r((t.maxY+e/2)/a));return i*i*(3-2*i)}function Ba(t,e,a,r){let i=a-e;return Math.abs(i)>r/2&&(i-=Math.round(i/r)*r),t+i}var ja,Da=Q(async()=>{await Gt();za();ja=(t,e)=>(t%e+e)%e});var Ra,Fa=Q(()=>{Ra=`.reference-carousel-shell .orbit-webgl{position:absolute;inset:0;display:none;width:100%;height:100%;touch-action:pan-y pinch-zoom}
.reference-carousel-shell .has-webgl-carousel .orbit-webgl{display:block}
/* Keep the original buttons in the accessibility tree and the sizing engine.
   Pointer hit-testing follows the actual curved mesh, not a flat DOM rectangle. */
.reference-carousel-shell .has-webgl-carousel .orbit-ring{opacity:0;pointer-events:none}
.reference-carousel-shell .has-webgl-carousel .orbit-card{pointer-events:none!important}
/* Match the current no-hover-growth behavior while CSS is loading or recovering.
   Saved CSS comparison routes do not have data-renderer and remain unchanged. */
.reference-carousel-shell .reference-carousel[data-renderer]:not(.is-moving):not(.is-dragging) .orbit-card.is-centered:hover .orbit-surface{transform:scale(1)}
`});function Ha(t,{textureSource:e=a=>a.querySelector("img").src}={}){let{root:a,stage:r}=t,i;try{i=new ka({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return a.dataset.renderer="css-fallback",()=>{delete a.dataset.renderer}}i.outputColorSpace=Nt,i.toneMapping=fa,i.setClearColor(0,0);let o=i.domElement;o.style.removeProperty("display"),o.className="orbit-webgl",o.setAttribute("aria-hidden","true"),r.append(o);let n=new va,c=new ma,s=new ya,p=new Ct,u=new AbortController,h=(H,J,N)=>H.addEventListener(J,N,{signal:u.signal}),w=t.render,k=t.pointerDown,f=new Map,E=new Map;function A(){for(let H of t.cards){let J=E.get(H);if(J?.image!==H.artwork&&(J?.dispose(),E.delete(H),H.artwork)){let N=new la(H.artwork);N.colorSpace=Nt,E.set(H,N)}}}let x=[],l,m,T=t.position,D=t.position,R="",v=!1,q=!1,M=null,S=null,P=!1,b=!1;a.dataset.renderer="loading-webgl";let C=()=>bi({stageWidth:r.clientWidth,stageHeight:r.clientHeight,spiralWidthPercent:Number(a.dataset.spiralWidth),cardWidth:Number(a.dataset.cardWidth),aspect:Number(a.dataset.cardAspect),rise:Number(a.dataset.rise),riseUnit:a.dataset.riseUnit}),L=()=>{let H=t.cards[0],J=new xa({uniforms:{screenshot:{value:f.get(e(H))},dimensions:{value:new Ct},contentDimensions:{value:new Ct(1,1)},imageScale:{value:new Ct(1,1)},borderColor:{value:[0,0,0,1]},backColor:{value:[0,0,0,1]},imageTint:{value:[0,0,0,0]},mirrorColor:{value:[0,0,0,0]},showImage:{value:!0},solidBack:{value:!1},borderWidth:{value:0},cornerRadius:{value:0},fade:{value:1},shade:{value:0},focused:{value:0}},vertexShader:mr,fragmentShader:br,transparent:!0,side:ua,depthTest:!0,depthWrite:!0,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0}),N=new ha(l,J),Z=new ga(m,new pa({color:7438474,transparent:!0,opacity:.42,depthWrite:!1})),se={card:H,mesh:N,guide:Z,material:J,surface:{scale:0,target:0}};N.userData.panel=se,x.push(se),n.add(N,Z)},F=H=>{let J=Ia(T,H,r.clientHeight);for(;x.length<J.count;)L();for(;x.length>J.count;){let N=x.pop();n.remove(N.mesh,N.guide),N.material.dispose(),N.guide.material.dispose()}x.forEach((N,Z)=>{N.offset=J.first+Z-T,N.card=t.cards[ja(J.first+Z,t.count)],N.material.uniforms.screenshot.value=E.get(N.card)||f.get(e(N.card))})},G=()=>{let H=r.clientWidth,J=r.clientHeight,N=C(),Z=Number(a.dataset.slotGap||3);F(N);let se=At(N,Z),{cardWidth:$,panelArc:V}=se,{radius:re}=N;a.dataset.slotMetrics=JSON.stringify({...N,cardArc:V,cardWidth:$,cardHeight:se.height,gap:Z,imageFit:a.dataset.imageFit,imagePadding:Number(a.dataset.imagePadding||0)}),x.forEach(fe=>{fe.material.uniforms.dimensions.value.set($,se.height);let Ae=fe.material.uniforms;Ae.cornerRadius.value=Math.min(Number(a.dataset.cornerRadius)||0,$/2,se.height/2),Ae.borderWidth.value=Number(a.dataset.borderWidth)||0,Ae.solidBack.value=a.dataset.backFace==="solid",Ae.showImage.value=!!fe.card.artwork||a.dataset.showImage!=="false";for(let ye of["backColor","borderColor","imageTint","mirrorColor"]){let ze=Ae[ye],ve=ye==="imageTint"&&fe.card.artwork?"#00000000":a.dataset[ye]||"#00000000";if(ze.hex!==ve){ze.hex=ve;let le=ve.length===7?ve+"ff":ve;ze.value=[1,3,5,7].map(Pe=>parseInt(le.slice(Pe,Pe+2),16)/255)}}let ue=fe.material.uniforms.screenshot.value.image;if(!ue)return;let ke=Ea($,se.height,(ue.naturalWidth||ue.width)/(ue.naturalHeight||ue.height),fe.card.artwork?"fit":a.dataset.imageFit,fe.card.artwork?0:Number(a.dataset.imagePadding||0));fe.material.uniforms.contentDimensions.value.set(ke.contentWidth,ke.contentHeight),fe.material.uniforms.imageScale.value.set(ke.uvScaleX,ke.uvScaleY)});let ee=Math.min(window.devicePixelRatio||1,2),ae=`${H}:${J}:${$}:${V}:${se.height}:${re}:${ee}`;if(ae===R||!H||!J)return;R=ae,i.setPixelRatio(ee),i.setSize(H,J,!1),c.position.set(0,0,re*2.4),c.fov=Aa(J,c.position.z),c.aspect=H/J,c.near=.1,c.far=re*12,c.updateProjectionMatrix(),c.updateMatrixWorld();let ge=l;l=mi(N,Z);let pe=m;m=new pi,m.setAttribute("position",new da(fi(N),3)),x.forEach(fe=>{fe.mesh.geometry=l,fe.guide.geometry=m,fe.material.uniforms.dimensions.value.set($,se.height)}),ge?.dispose(),pe?.dispose()},Y=()=>{if(!v||q||P||b||!t.geometry)return;b=!0,T=Ba(T,D,t.position,t.count),D=t.position,G();let H=C(),J=At(H,Number(a.dataset.slotGap||3)),N=a.dataset.focusMode==="keyboard"&&a.contains(document.activeElement),Z=0;x.forEach($=>{let{card:V,mesh:re,material:ee}=$,ae=$t($.offset,H),ge=Ta($.offset,H,J),pe=qa(ge,r.clientHeight),fe=a.dataset.edgeMode==="preset"?pe:+(pe>0),Ae=N&&V===t.cards[t.active]&&Math.abs($.offset)<.5;ee.polygonOffsetUnits=Math.abs($.offset)*8,re.position.set(ae.x,ae.y,ae.z),re.rotation.y=ae.angle;let ue=$===M&&!t.pointer&&!t.reducedMotion.matches,ke=Number(a.dataset.hoverAmount)||0,ye=ue?1:0;$.surface.target!==ye&&($.surface.target=ye,Mt.to($.surface,{scale:ye,duration:(Number(a.dataset.hoverDuration)||0)/1e3,ease:"power2.out",overwrite:!0,onUpdate:Y})),re.scale.setScalar(a.dataset.hoverEffect==="zoom"?1+$.surface.scale*ke/100:1),a.dataset.hoverEffect==="lift"&&(re.position.y+=$.surface.scale*ke),re.visible=fe>.001&&!!ee.uniforms.screenshot.value.image,re.visible&&Z++,$.guide.position.copy(re.position),$.guide.rotation.copy(re.rotation),$.guide.visible=a.dataset.showSlots==="true"&&re.visible,$.guide.material.opacity=fe*.42,ee.uniforms.fade.value=fe,ee.uniforms.shade.value=ae.shade,ee.uniforms.focused.value=Ae?1:0});let se=JSON.stringify({cardsPerTurn:H.cardsPerTurn,visibleCount:Z,poolCount:x.length,stageWidth:r.clientWidth,stageHeight:r.clientHeight,cardWidth:J.cardWidth,cardHeight:J.height,pitch:H.pitch,radius:H.radius,uniqueCount:t.count});a.dataset.responsiveMetrics!==se&&(a.dataset.responsiveMetrics=se),S&&!t.pointer&&(M=I(S)),n.updateMatrixWorld(!0),i.render(n,c),b=!1},I=H=>{if(!v||P)return null;let J=o.getBoundingClientRect();p.set((H.clientX-J.left)/J.width*2-1,-(H.clientY-J.top)/J.height*2+1),s.setFromCamera(p,c);for(let N of s.intersectObjects(x.map(Z=>Z.mesh))){let Z=N.object.userData.panel;if(!N.object.visible||Z.material.uniforms.fade.value<=.25)continue;let{x:se,y:$}=Z.material.uniforms.dimensions.value,V=Z.material.uniforms.cornerRadius.value,re=Math.abs((N.uv.x-.5)*se)-se/2+V,ee=Math.abs((N.uv.y-.5)*$)-$/2+V;if(!(Math.hypot(Math.max(re,0),Math.max(ee,0))+Math.min(Math.max(re,ee),0)>V))return Z.hitUv=N.uv,Z}return null};t.render=function(){w.call(this),Y()},t.pointerDown=function(H){if(k.call(this,H),v&&!P&&this.pointer?.id===H.pointerId){let J=I(H);this.pointer.card=J?.card||null;let N=J?.card.buttonBounds,Z=J?.hitUv;N&&Z.x>=N.left&&Z.x<=N.right&&1-Z.y>=N.top&&1-Z.y<=N.bottom&&(this.pointer.buttonLink=J.card.dataset.buttonLink)}S=null,M=null},h(o,"click",H=>{if(a.dataset.allowDragging!=="false")return;let J=I(H);if(!J)return;let N=J.card.buttonBounds,Z=J.hitUv;N&&Z.x>=N.left&&Z.x<=N.right&&1-Z.y>=N.top&&1-Z.y<=N.bottom?location.assign(J.card.dataset.buttonLink):t.openProject(Number(J.card.dataset.slideIndex))}),h(r,"pointermove",H=>{S=H.pointerType==="mouse"?{clientX:H.clientX,clientY:H.clientY}:null,M=H.pointerType==="mouse"&&!t.pointer?I(H):null;let J=M?.card.buttonBounds,N=M?.hitUv,Z=J&&M.card.dataset.buttonLink&&N.x>=J.left&&N.x<=J.right&&1-N.y>=J.top&&1-N.y<=J.bottom;a.closest(".gc-display-only-cards")?o.style.cursor=Z?"pointer":"default":o.style.cursor=t.pointer?.dragging?"grabbing":M?"pointer":a.dataset.allowDragging==="false"?"auto":"grab",Y()}),h(r,"pointerleave",()=>{S=null,M=null,Y()}),h(r,"pointerup",()=>{M=null,Y()}),h(a,"focusin",Y),h(a,"focusout",()=>queueMicrotask(Y)),h(document,"keydown",()=>queueMicrotask(Y)),h(document,"pointerdown",()=>queueMicrotask(Y)),h(t.reducedMotion,"change",()=>{t.reducedMotion.matches&&x.forEach(({surface:H})=>{Mt.killTweensOf(H),H.scale=H.target}),Y()}),h(a,"playground-change",()=>{o.style.cursor="",A(),Y()}),h(a,"artwork-change",()=>{A(),Y()}),h(a,"slot-guides-change",Y),h(o,"webglcontextlost",H=>{H.preventDefault(),P=!0,a.classList.remove("has-webgl-carousel"),a.dataset.renderer="css-fallback"}),h(o,"webglcontextrestored",()=>{P=!1,v&&(a.classList.add("has-webgl-carousel"),a.dataset.renderer="webgl",Y())});let j=new ResizeObserver(()=>Y());j.observe(r);let W=new wa,B=!1,U=()=>{q||(B=!0,v=!1,a.classList.remove("has-webgl-carousel"),a.dataset.renderer="css-fallback")};for(let H of t.cards){let J=e(H);if(f.has(J))continue;let N=W.load(J,Y,void 0,U);N.colorSpace=Nt,N.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),f.set(J,N)}return B||(l=mi(C(),Number(a.dataset.slotGap||3)),m=new pi,v=!0,a.classList.add("has-webgl-carousel"),a.dataset.renderer="webgl",Y()),()=>{q=!0,u.abort(),j.disconnect(),t.render=w,t.pointerDown=k,a.classList.remove("has-webgl-carousel"),delete a.dataset.renderer,x.forEach(({material:H,surface:J,guide:N})=>{Mt.killTweensOf(J),H.dispose(),N.material.dispose()}),E.forEach(H=>H.dispose()),l?.dispose(),m?.dispose(),f.forEach(H=>H.dispose()),i.dispose(),i.forceContextLoss(),o.remove()}}var qn,mr,br,Wa=Q(async()=>{await gi();await Sa();await Ca();await hi();await La();await Da();Mt.registerPlugin(ui);qn=ui.create("portfolio-surface",".2,.75,.25,1"),mr=`
  varying vec2 imageUv;
  void main() {
    imageUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,br=`
  uniform sampler2D screenshot;
  uniform vec2 dimensions;
  uniform float cornerRadius;
  uniform float borderWidth;
  uniform vec4 borderColor;
  uniform vec4 imageTint;
  uniform vec4 mirrorColor;
  uniform bool showImage;
  uniform vec4 backColor;
  uniform bool solidBack;
  uniform vec2 contentDimensions;
  uniform vec2 imageScale;
  uniform float fade;
  uniform float shade;
  uniform float focused;
  varying vec2 imageUv;
  void main() {
    vec2 p = (imageUv - .5) * dimensions;
    vec2 q = abs(p) - dimensions * .5 + cornerRadius;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - cornerRadius;
    float aa = max(fwidth(edge), .35);
    float coverage = 1.0 - smoothstep(-aa, aa, edge);
    if (coverage < .001 || fade < .001) discard;
    vec2 contentUv=p/contentDimensions+.5;
    vec2 sampleUv=(contentUv-.5)*imageScale+.5;
    float inContent=step(0.0,contentUv.x)*step(contentUv.x,1.0)*step(0.0,contentUv.y)*step(contentUv.y,1.0);
    float inImage=step(0.0,sampleUv.x)*step(sampleUv.x,1.0)*step(0.0,sampleUv.y)*step(sampleUv.y,1.0);
    gl_FragColor = texture2D(screenshot,clamp(sampleUv,vec2(0.0),vec2(1.0)));
    #include <colorspace_fragment>
    gl_FragColor.a *= inContent * inImage;
    gl_FragColor.rgb = mix(gl_FragColor.rgb,imageTint.rgb,imageTint.a);
    if (!showImage) gl_FragColor = backColor;
    if(!gl_FrontFacing) gl_FragColor.rgb=mix(gl_FragColor.rgb,mirrorColor.rgb,mirrorColor.a);
    if (solidBack && !gl_FrontFacing) gl_FragColor = backColor;
    if (borderWidth > 0.0) {
      float rim = smoothstep(-borderWidth-aa,-borderWidth+aa,edge);
      gl_FragColor = mix(gl_FragColor,borderColor,rim);
    }
    if (gl_FragColor.a < .001) discard;
    // Match the old sRGB darkening, without a second coplanar overlay.
    gl_FragColor.rgb *= 1.0 - shade;
    float topBottom = smoothstep(dimensions.y * .5 - 1.0, dimensions.y * .5, abs(p.y));
    float focusBorder = smoothstep(-2.0 - aa, -2.0 + aa, edge) * focused;
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), max(topBottom * .086, focusBorder));
    gl_FragColor.a *= coverage * fade;
  }
`});var Oa=Q(()=>{(()=>{"use strict";let t=Math.PI*2,e=(o,n)=>(o%n+n)%n,a=(o,n,c)=>Math.min(c,Math.max(n,o));class r{constructor(n){this.root=n,this.stage=n.querySelector(".orbit-stage"),this.cards=[...n.querySelectorAll(".orbit-card")],this.count=this.cards.length,this.visualCards=[...this.cards],this.cards.forEach((c,s)=>{c.dataset.slideIndex=s;let p=c.cloneNode(!0);p.dataset.repeat="true",p.tabIndex=-1,p.setAttribute("aria-hidden","true"),p.removeAttribute("aria-pressed"),c.parentElement.append(p),this.visualCards.push(p)}),!(!this.count||!this.stage)&&(this.title=n.querySelector(".orbit-title"),this.description=n.querySelector(".orbit-description"),this.status=n.querySelector(".orbit-status"),this.viewer=new window.ProjectViewer(n,this.cards),this.pagination=n.querySelector(".orbit-pagination"),this.position=0,this.target=0,this.velocity=0,this.active=-1,this.frame=0,this.lastTime=0,this.pointer=null,this.ignoreClickUntil=0,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)"),this.events=new AbortController,this.options={signal:this.events.signal},this.tick=this.tick.bind(this),this.createCurvedPanels(),this.createPagination(),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.measure()),this.resizeObserver.observe(this.stage),this.measure())}createPagination(){this.dots=this.cards.map((n,c)=>{let s=document.createElement("button");return s.type="button",s.className="orbit-dot",s.setAttribute("aria-label",`Show ${n.dataset.title||`screenshot ${c+1}`}`),s.addEventListener("click",()=>this.goTo(c),this.options),this.pagination?.append(s),s}),this.count===1&&this.root.querySelectorAll(".orbit-arrow").forEach(n=>{n.disabled=!0})}bindEvents(){let n=(c,s,p,u={})=>c.addEventListener(s,p,{...this.options,...u});n(this.root.querySelector("[data-orbit-prev]"),"click",()=>this.step(-1)),n(this.root.querySelector("[data-orbit-next]"),"click",()=>this.step(1)),n(this.stage,"keydown",c=>{let s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1};c.key in s?(c.preventDefault(),this.step(s[c.key])):(c.key==="Home"||c.key==="End")&&(c.preventDefault(),this.goTo(c.key==="Home"?0:this.count-1))}),n(this.stage,"pointerdown",c=>this.pointerDown(c)),n(this.stage,"pointermove",c=>this.pointerMove(c),{passive:!1}),n(this.stage,"pointerup",c=>this.pointerUp(c)),n(this.stage,"pointercancel",c=>this.pointerUp(c,!0)),n(this.stage,"lostpointercapture",c=>this.pointerUp(c,!0)),n(this.stage,"dragstart",c=>c.preventDefault()),n(window,"blur",()=>{this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0)}),n(this.stage,"click",c=>{if(c.detail!==0&&performance.now()<this.ignoreClickUntil){c.preventDefault(),c.stopPropagation();return}let s=c.target.closest(".orbit-card");s&&this.openProject(Number(s.dataset.slideIndex))}),n(this.stage,"focusin",c=>{let s=this.cards.indexOf(c.target.closest(".orbit-card"));!this.pointer&&s>=0&&s!==this.active&&this.goTo(s)}),n(this.reducedMotion,"change",()=>{this.reducedMotion.matches&&this.settleImmediately()}),n(document,"visibilitychange",()=>{document.hidden&&(this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0),this.settleImmediately())})}createCurvedPanels(){this.segmentCount=20,this.panels=this.visualCards.map(n=>{let c=n.querySelector(".orbit-surface"),s=c.querySelector("img"),p=Array.from({length:this.segmentCount},(u,h)=>{let w=document.createElement("span");return w.className="orbit-strip",w.setAttribute("aria-hidden","true"),w.dataset.stripIndex=h,w.style.backgroundImage=`url("${s.src}")`,c.append(w),w});return n.classList.add("is-curved"),{card:n,strips:p}})}measure(){let n=this.stage.clientWidth,c=this.stage.clientHeight,s=n<=700;this.cards[0].style.removeProperty("width");let p=this.cards[0].offsetWidth,u=t/8,h=u*.88,w=p/h;this.geometry={radius:w,panelArc:h,cardWidth:p,pitch:a(c/13,36,52),halfWindow:6.5,radiansPerSlide:u,dragUnitX:Math.max(85,n*(s?.32:.18)),dragUnitY:a(c*.13,65,105)},this.stage.style.perspective=`${(w*2.4).toFixed(3)}px`;let k=h/this.segmentCount,f=2*w*Math.sin(k/2),E=p*9/16;this.panels.forEach(({card:A,strips:x})=>{A.style.width=`${p}px`,x.forEach((l,m)=>{let T=-h/2+(m+.5)*k,D=w*Math.sin(T),R=w*(Math.cos(T)-1);l.style.width=`${(f+.6).toFixed(4)}px`,l.style.backgroundSize=`${p}px ${E}px`,l.style.backgroundPosition=`${(-m*p/this.segmentCount).toFixed(4)}px 0px`,l.style.transform=`translateX(-50%) translate3d(${D.toFixed(4)}px, 0px, ${R.toFixed(4)}px) rotateY(${(T*180/Math.PI).toFixed(4)}deg)`})}),this.render()}render(){if(!this.geometry)return;let{radius:n,pitch:c,halfWindow:s,radiansPerSlide:p}=this.geometry;this.visualCards.forEach(h=>{let w=Number(h.dataset.slideIndex),k=e(w-this.position+this.count/2,this.count)-this.count/2;h.dataset.repeat&&(k+=k<0?this.count:-this.count);let f=k*p,E=Math.cos(f),A=Math.sin(f),x=(1-E)/2,l=1-k/s*.11,m=A*n*l,T=k*c,D=E*n*l-n,R=f*180/Math.PI,v=a((s-Math.abs(k))/.65,0,1);h.style.transform=`translate(-50%, -50%) translate3d(${m.toFixed(3)}px, ${T.toFixed(3)}px, ${D.toFixed(3)}px) rotateY(${R.toFixed(3)}deg) scale(${l.toFixed(4)})`,h.style.zIndex="auto",h.style.setProperty("--orbit-shade",String(x*.58)),h.style.setProperty("--orbit-fade",String(v)),h.style.opacity="1",h.style.visibility=v>0?"visible":"hidden",h.style.pointerEvents=v>.25?"auto":"none",h.toggleAttribute("data-gc-back-facing",E<0),h.dataset.offset=k.toFixed(5)});let u=e(Math.round(this.position),this.count);u!==this.active&&this.updateActive(u)}updateActive(n){let c=this.visualCards.includes(document.activeElement);this.active=n,this.cards.forEach((s,p)=>{let u=p===n;s.classList.toggle("is-centered",u),s.tabIndex=u?0:-1,s.setAttribute("aria-pressed",String(u)),this.dots[p].setAttribute("aria-current",String(u))}),this.title&&(this.title.textContent=this.cards[n].dataset.title||""),this.description&&(this.description.textContent=this.cards[n].dataset.caption||""),this.status&&(this.status.textContent=`${this.cards[n].dataset.title}, project ${n+1} of ${this.count}`),c&&!this.pointer&&this.cards[n].focus({preventScroll:!0}),this.root.dataset.activeIndex=String(n)}goTo(n){let c=e(n-this.position+this.count/2,this.count)-this.count/2;this.animateTo(this.position+c)}step(n){this.animateTo(Math.round(this.target)+n)}animateTo(n,c=0){if(this.target=Math.round(n),this.velocity=c,this.reducedMotion.matches||this.count<2){this.settleImmediately();return}this.root.classList.add("is-moving"),this.frame||(this.lastTime=performance.now(),this.frame=requestAnimationFrame(this.tick))}tick(n){this.frame=0;let c=Math.min((n-this.lastTime)/1e3,.032);this.lastTime=n;let s=(this.target-this.position)*95-this.velocity*20;if(this.velocity+=s*c,this.position+=this.velocity*c,Math.abs(this.target-this.position)<5e-4&&Math.abs(this.velocity)<.005){this.settleImmediately();return}this.render(),this.frame=requestAnimationFrame(this.tick)}settleImmediately(){cancelAnimationFrame(this.frame),this.frame=0,this.position=e(Math.round(this.target),this.count),this.target=this.position,this.velocity=0,this.root.classList.remove("is-moving"),this.render()}openProject(n){if(this.viewer.dialog.open||!Number.isInteger(n)||!this.cards[n])return;let c=e(n-this.position+this.count/2,this.count)-this.count/2;this.target=Math.round(this.position+c),this.settleImmediately(),this.viewer.open(n)}pointerDown(n){if(this.root.dataset.allowDragging!=="false"){if(!n.isPrimary){this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0);return}n.button!==0||this.count<2||this.pointer||this.viewer.dialog.open||(cancelAnimationFrame(this.frame),this.frame=0,this.root.classList.remove("is-moving"),this.pointer={id:n.pointerId,x:n.clientX,y:n.clientY,startPosition:this.position,lastTime:performance.now(),lastMovement:performance.now(),speed:0,dragging:!1,axis:null,lastCoordinate:0,travel:0,card:n.target.closest(".orbit-card")},this.stage.setPointerCapture(n.pointerId))}}pointerMove(n){let c=this.pointer;if(!c||c.id!==n.pointerId)return;let s=n.clientX-c.x,p=n.clientY-c.y;if(!c.dragging){if(Math.max(Math.abs(s),Math.abs(p))<6)return;if(n.pointerType==="touch"&&Math.abs(s)<=Math.abs(p)){c.card=null;return}c.axis=Math.abs(p)>Math.abs(s)?"y":"x",c.lastCoordinate=c.axis==="x"?c.x:c.y,c.dragging=!0,this.root.classList.add("is-dragging")}n.preventDefault();let u=c.axis==="x"?n.clientX:n.clientY,h=c.axis==="x"?s:p,w=c.axis==="x"?this.geometry.dragUnitX:this.geometry.dragUnitY,k=n.pointerType==="touch"?a(w*.38,32,48):w,f=performance.now(),E=Math.max(8,f-c.lastTime),A=-(u-c.lastCoordinate)/k/E*1e3;c.speed=c.speed*.35+A*.65,c.lastMovement=f,c.lastTime=f,c.lastCoordinate=u,c.travel=h,this.position=c.startPosition-h/k,this.render()}pointerUp(n,c=!1){let s=this.pointer;if(!s||s.id!==n.pointerId)return;if(this.pointer=null,this.root.classList.remove("is-dragging"),this.ignoreClickUntil=performance.now()+500,this.stage.hasPointerCapture(s.id)&&this.stage.releasePointerCapture(s.id),!s.dragging){if(this.animateTo(Math.round(this.position)),!c&&s.buttonLink){location.assign(s.buttonLink);return}!c&&s.card&&this.openProject(Number(s.card.dataset.slideIndex));return}let p=c||performance.now()-s.lastMovement>90?0:a(s.speed,-10,10),u=Math.round(this.position+(this.reducedMotion.matches?0:p*(n.pointerType==="touch"?.32:.2))),h=this.position-s.startPosition;!c&&Math.abs(s.travel)>18&&Math.abs(h)>.12&&u===Math.round(s.startPosition)&&(u+=Math.sign(h)),this.animateTo(u,p)}destroy(){cancelAnimationFrame(this.frame),this.events.abort(),this.viewer.destroy(),this.panels.forEach(({card:n,strips:c})=>{c.forEach(s=>s.remove()),n.classList.remove("is-curved"),n.style.removeProperty("width")}),this.stage.style.removeProperty("perspective"),this.resizeObserver.disconnect(),this.pagination?.replaceChildren(),this.visualCards.filter(n=>n.dataset.repeat).forEach(n=>n.remove()),this.root.classList.remove("is-moving","is-dragging"),delete this.root.spiralCarousel}}function i(o=document){o.querySelectorAll("[data-spiral-carousel]").forEach(n=>{n.spiralCarousel||(n.spiralCarousel=new r(n))})}window.SpiralCarousel={init:i},i()})()});var $a,Na=Q(()=>{$a=`/* Generated selector scope; source geometry declarations are unchanged. */
/* All component rules are scoped. Text inherits your site's typeface. */
.reference-carousel-shell .orbit-carousel {
  --orbit-ink: #f3f4f0;
  --orbit-muted: #989c9c;
  --orbit-line: #ffffff30;
  --orbit-accent: #c6e0ce;
  --orbit-card-width: clamp(280px, 39vw, 620px);
  --orbit-hover-scale: 1.08;
  --orbit-card-radius: 7px;
  color: var(--orbit-ink);
  width: 100%;
  isolation: isolate;
}
.reference-carousel-shell .orbit-carousel *, .reference-carousel-shell .orbit-carousel *::before, .reference-carousel-shell .orbit-carousel *::after { box-sizing: border-box; }
.reference-carousel-shell .orbit-stage {
  position: relative;
  width: 100%;
  height: clamp(370px, 31vw, 520px);
  overflow: hidden;
  overflow: clip;
  touch-action: pan-y pinch-zoom;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.reference-carousel-shell .orbit-stage:focus { outline: none; }
.reference-carousel-shell .orbit-stage:focus-visible { outline: 1px solid var(--orbit-accent); outline-offset: -8px; border-radius: 12px; }
.reference-carousel-shell .orbit-ring { position: absolute; inset: 0; }
.reference-carousel-shell .orbit-card {
  position: absolute;
  left: 50%;
  top: 53%;
  display: block;
  width: var(--orbit-card-width);
  aspect-ratio: 16 / 9;
  padding: 0;
  border: 0;
  margin: 0;
  border-radius: var(--orbit-card-radius);
  background: transparent;
  color: inherit;
  cursor: grab;
  font: inherit;
  transform-origin: center;
  will-change: transform;
  -webkit-tap-highlight-color: transparent;
}
.reference-carousel-shell .orbit-surface {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: inherit;
  background: #292d2e;
  box-shadow: 0 16px 45px #00000032;
  transform: scale(1);
  transition: transform 360ms cubic-bezier(.2,.75,.25,1);
}
.reference-carousel-shell .orbit-surface::after { content: ''; position: absolute; inset: 0; border: 1px solid #ffffff1c; border-radius: inherit; background: rgb(0 0 0 / var(--orbit-shade, 0)); pointer-events: none; }
.reference-carousel-shell .orbit-card img { display: block; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.reference-carousel-shell .orbit-card:focus { outline: none; }
.reference-carousel-shell .orbit-card:focus-visible .orbit-surface { outline: 3px solid var(--orbit-accent); outline-offset: 5px; }
@media (hover: hover) and (pointer: fine) {
  .reference-carousel-shell .orbit-carousel:not(.is-moving):not(.is-dragging) .orbit-card.is-centered:hover .orbit-surface { transform: scale(var(--orbit-hover-scale)); }
}
.reference-carousel-shell .orbit-carousel:not(.is-moving):not(.is-dragging) .orbit-card.is-centered:focus-visible .orbit-surface { transform: scale(var(--orbit-hover-scale)); }
.reference-carousel-shell .orbit-carousel.is-dragging .orbit-stage, .reference-carousel-shell .orbit-carousel.is-dragging .orbit-card { cursor: grabbing; }
.reference-carousel-shell .orbit-controls { display: flex; align-items: center; justify-content: center; gap: 36px; padding-inline: 24px; }
.reference-carousel-shell .orbit-arrow { display: grid; place-items: center; flex: 0 0 44px; width: 44px; height: 44px; border: 1px solid var(--orbit-line); border-radius: 50%; padding: 0; color: var(--orbit-ink); background: transparent; cursor: pointer; transition: background 180ms, border-color 180ms, transform 180ms; }
.reference-carousel-shell .orbit-arrow:hover { background: #ffffff0e; border-color: var(--orbit-accent); transform: scale(1.06); }
.reference-carousel-shell .orbit-arrow:active { transform: scale(.95); }
.reference-carousel-shell .orbit-arrow:focus-visible, .reference-carousel-shell .orbit-dot:focus-visible { outline: 2px solid var(--orbit-accent); outline-offset: 5px; }
.reference-carousel-shell .orbit-arrow:disabled { opacity: .35; cursor: default; transform: none; }
.reference-carousel-shell .orbit-caption { min-width: 200px; text-align: center; }
.reference-carousel-shell .orbit-title { margin: 0; font-size: 19px; font-weight: 500; line-height: 1.3; letter-spacing: -.02em; }
.reference-carousel-shell .orbit-description { margin: 7px 0 0; font-size: 12px; line-height: 1.4; color: var(--orbit-muted); }
.reference-carousel-shell .orbit-pagination { display: flex; align-items: center; justify-content: center; gap: 0; margin-top: 20px; }
.reference-carousel-shell .orbit-dot { display: grid; place-items: center; width: 24px; height: 28px; padding: 0; border: 0; background: transparent; border-radius: 6px; color: var(--orbit-muted); cursor: pointer; }
.reference-carousel-shell .orbit-dot::after { content: ''; width: 4px; height: 4px; background: currentColor; opacity: .5; border-radius: 50%; transition: opacity 180ms, transform 180ms; }
.reference-carousel-shell .orbit-dot[aria-current="true"] { color: var(--orbit-accent); }
.reference-carousel-shell .orbit-dot[aria-current="true"]::after { opacity: 1; transform: scale(1.6); }
.reference-carousel-shell .orbit-dot:hover::after { opacity: 1; transform: scale(1.4); }
.reference-carousel-shell .orbit-hint { margin: 12px 24px 0; text-align: center; color: var(--orbit-muted); font-size: 11px; line-height: 1.6; }
.reference-carousel-shell .orbit-hint span { padding-inline: 8px; }
.reference-carousel-shell .orbit-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
@media (min-width: 1700px) { .reference-carousel-shell .orbit-stage { max-width: 1900px; margin-inline: auto; } }
@media (max-width: 700px) {
  .reference-carousel-shell .orbit-carousel { --orbit-card-width: 76vw; --orbit-card-radius: 5px; }
  .reference-carousel-shell .orbit-stage { height: clamp(325px, 68vw, 440px); }
  .reference-carousel-shell .orbit-controls { gap: 18px; }
  .reference-carousel-shell .orbit-caption { min-width: 0; width: 170px; }
  .reference-carousel-shell .orbit-title { font-size: 17px; }
  .reference-carousel-shell .orbit-description { font-size: 11px; }
  .reference-carousel-shell .orbit-hint { font-size: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .reference-carousel-shell .orbit-carousel *, .reference-carousel-shell .orbit-carousel *::before, .reference-carousel-shell .orbit-carousel *::after { transition-duration: 0ms !important; }
}
@media (forced-colors: active) {
  .reference-carousel-shell .orbit-arrow { border-color: ButtonText; }
  .reference-carousel-shell .orbit-dot::after { background: ButtonText; }
  .reference-carousel-shell .orbit-dot[aria-current="true"] { outline: 1px solid Highlight; }
}

/* Version two: a tall, open helix. Shared component rules come from ../carousel.css. */
.reference-carousel-shell .spiral-carousel {
  --orbit-card-width: clamp(180px, 18vw, 240px);
  --orbit-hover-scale: 1.08;
}
.reference-carousel-shell .spiral-carousel .orbit-stage {
  height: max(500px, calc(100svh - 210px));
  max-height: 830px;
  /* Only the edges of the open spiral fade. The ends never form a ring. */
  mask-image: linear-gradient(transparent, #000 5%, #000 95%, transparent);
}
.reference-carousel-shell .spiral-carousel .orbit-card { top: 50%; }
.reference-carousel-shell .spiral-carousel .orbit-controls { margin-top: 1px; }
.reference-carousel-shell .spiral-carousel .orbit-title { font-size: 17px; }
.reference-carousel-shell .spiral-carousel .orbit-description { font-size: 11px; margin-top: 5px; }
.reference-carousel-shell .spiral-carousel .orbit-pagination { margin-top: 10px; }
.reference-carousel-shell .spiral-carousel .orbit-hint { margin-top: 3px; }
.reference-carousel-shell body .demo-header { padding-block: 19px; }
.reference-carousel-shell .demo-header a { color: inherit; text-decoration: none; text-underline-offset: 4px; }
.reference-carousel-shell .demo-header a:hover { color: #f3f4f0; text-decoration: underline; }
.reference-carousel-shell .demo-header a:focus-visible { outline: 2px solid #c6e0ce; outline-offset: 5px; }
.reference-carousel-shell .demo-version { color: #c6e0ce; }
.reference-carousel-shell body .demo-footer { margin-top: 20px; padding-block: 15px; }
@media (max-width: 700px) {
  .reference-carousel-shell .spiral-carousel { --orbit-card-width: clamp(128px, 39vw, 196px); }
  .reference-carousel-shell .spiral-carousel .orbit-stage { height: max(520px, calc(100svh - 230px)); }
  .reference-carousel-shell .spiral-carousel .orbit-hint { font-size: 10px; }
  .reference-carousel-shell .spiral-carousel .orbit-hint span { padding-inline: 3px; }
}
@media (prefers-reduced-motion: reduce) {
  .reference-carousel-shell .spiral-carousel .orbit-stage { mask-image: none; }
}

/* Vertical scrolling and pinch zoom stay native over the spiral. */
.reference-carousel-shell .spiral-carousel .orbit-stage { touch-action: pan-y pinch-zoom; -webkit-touch-callout: none; }
.reference-carousel-shell .spiral-carousel .orbit-controls { gap: 18px; margin-top: 4px; }
.reference-carousel-shell .spiral-carousel .orbit-card { cursor: pointer; }
.reference-carousel-shell .spiral-carousel.is-dragging .orbit-card { cursor: grabbing; }
.reference-carousel-shell .spiral-carousel .orbit-pagination { margin-top: 8px; }

/* Double-sided panels rotate fully around the axis; rear screenshots show through in reverse. */
.reference-carousel-shell .spiral-carousel .orbit-card,
.reference-carousel-shell .spiral-carousel .orbit-surface { backface-visibility: visible; -webkit-backface-visibility: visible; }

/* Curved screenshot panels: all strips participate in one shared 3D scene. */
.reference-carousel-shell .spiral-carousel .orbit-stage { perspective-origin: 50% 50%; }
.reference-carousel-shell .spiral-carousel .orbit-ring,
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved,
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved .orbit-surface { transform-style: preserve-3d; }
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved { appearance: none; -webkit-appearance: none; overflow: visible; }
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved .orbit-surface {
  overflow: visible;
  background: transparent;
  box-shadow: none;
}
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved .orbit-surface > img { visibility: hidden; }
.reference-carousel-shell .spiral-carousel .orbit-card.is-curved .orbit-surface::after { content: none; }
.reference-carousel-shell .spiral-carousel .orbit-strip {
  position: absolute;
  left: 50%;
  top: 0;
  display: block;
  height: 100%;
  background-repeat: no-repeat;
  transform-origin: center;
  backface-visibility: visible;
  -webkit-backface-visibility: visible;
  opacity: var(--orbit-fade, 1);
}
.reference-carousel-shell .spiral-carousel .orbit-strip::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / var(--orbit-shade, 0));
  border-block: 1px solid #ffffff16;
  border-radius: inherit;
  pointer-events: none;
}
.reference-carousel-shell .spiral-carousel .orbit-strip:first-of-type { border-radius: var(--orbit-card-radius) 0 0 var(--orbit-card-radius); }
.reference-carousel-shell .spiral-carousel .orbit-strip:last-of-type { border-radius: 0 var(--orbit-card-radius) var(--orbit-card-radius) 0; }


.reference-carousel-shell .spiral-carousel[data-allow-dragging="false"] :is(.orbit-stage,.orbit-card,.orbit-webgl) { cursor: auto; touch-action: auto; }
`});var Ua,Ga=Q(()=>{Ua=`.project-dialog {
  --viewer-ink: #f3f4f0;
  --viewer-muted: #a3aaa6;
  width: min(1220px, 94vw);
  max-width: none;
  max-height: 92svh;
  padding: 0;
  border: 1px solid #ffffff24;
  border-radius: 12px;
  color: var(--viewer-ink);
  background: #1b1f1e;
  font-family: Arial, Helvetica, sans-serif;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #68716c #1b1f1e;
}
.project-dialog[open] { animation: project-open 220ms cubic-bezier(.2,.75,.25,1) both; }
.project-dialog::backdrop { background: #080b0be8; backdrop-filter: blur(8px); }
.project-dialog *, .project-dialog *::before, .project-dialog *::after { box-sizing: border-box; }
.project-topbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; position: sticky; top: 0; z-index: 5; min-height: 64px; padding: 10px 18px 10px 26px; background: #1b1f1e; border-bottom: 1px solid #ffffff16; }
.project-frame-label { color: var(--viewer-muted); font-size: 12px; letter-spacing: .01em; }
.project-icon-button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid #ffffff35; border-radius: 50%; background: #151a18e8; color: var(--viewer-ink); cursor: pointer; transition: background 150ms, border-color 150ms; }
.project-icon-button:hover { background: #35453b; border-color: #c6e0ce; }
.project-icon-button:active { background: #496151; }
.project-icon-button:focus-visible, .project-thumbnail:focus-visible, .project-notes summary:focus-visible { outline: 2px solid #c6e0ce; outline-offset: 4px; }
.project-close { border-color: transparent; background: transparent; }
.project-layout { display: grid; grid-template-columns: minmax(0, 1fr) 310px; }
.project-gallery { min-width: 0; padding: 26px; background: #101413; }
.project-image-stage { position: relative; display: grid; align-items: center; width: 100%; aspect-ratio: 16 / 9; touch-action: pan-y pinch-zoom; }
.project-image { display: block; width: 100%; height: 100%; aspect-ratio: 16 / 9; object-fit: contain; border-radius: 5px; user-select: none; -webkit-user-select: none; }
.project-gallery-prev, .project-gallery-next { position: absolute; top: calc(50% - 22px); box-shadow: 0 2px 12px #0004; }
.project-gallery-prev { left: 12px; }
.project-gallery-prev svg { transform: rotate(180deg); }
.project-gallery-next { right: 12px; }
.project-thumbnails { display: flex; gap: 10px; flex-wrap: wrap; padding-top: 18px; }
.project-thumbnail { width: 94px; aspect-ratio: 16 / 9; border: 2px solid transparent; border-radius: 4px; padding: 0; background: transparent; overflow: hidden; cursor: pointer; opacity: .55; transition: opacity 150ms, border-color 150ms; }
.project-thumbnail img { display: block; width: 100%; height: 100%; object-fit: cover; }
.project-thumbnail[aria-current="true"] { opacity: 1; border-color: #c6e0ce; }
.project-thumbnail:hover { opacity: 1; }
.project-info { padding: 28px 26px; }
.project-category { margin: 0 0 12px; color: #c6e0ce; font-size: 12px; line-height: 1.5; }
.project-title { margin: 0 0 20px; font-size: 34px; font-weight: 500; line-height: 1.05; letter-spacing: -.05em; }
.project-summary { margin: 0; color: #c3cbc5; font-size: 14px; line-height: 1.7; }
.project-services { margin-top: 28px; padding-top: 22px; border-top: 1px solid #ffffff20; }
.project-services h3 { margin: 0 0 10px; font-size: 12px; font-weight: 500; color: var(--viewer-muted); }
.project-services p { margin: 0; font-size: 13px; line-height: 1.7; }
.project-notes { margin-top: 24px; border-block: 1px solid #ffffff20; }
.project-notes summary { padding-block: 17px; font-size: 13px; cursor: pointer; }
.project-notes summary:hover { color: #c6e0ce; }
.project-notes ul { margin: 0 0 18px; padding-left: 18px; color: #c3cbc5; font-size: 13px; line-height: 1.7; }
.project-notes li + li { margin-top: 10px; }
.project-demo-note { margin: 24px 0 0; font-size: 11px; color: var(--viewer-muted); }
@keyframes project-open { from { opacity: 0; transform: translateY(12px) scale(.96); } to { opacity: 1; transform: none; } }
@media (max-width: 760px) {
  .project-dialog { width: 100%; height: 100dvh; max-height: 100dvh; margin: 0; border: 0; border-radius: 0; }
  .project-topbar { min-height: 64px; padding: max(10px, env(safe-area-inset-top)) 14px 10px 20px; }
  .project-layout { grid-template-columns: minmax(0, 1fr); }
  .project-gallery { padding: 18px 16px 22px; }
  .project-gallery-prev { left: 6px; }
  .project-gallery-next { right: 6px; }
  .project-thumbnails { padding-top: 14px; }
  .project-thumbnail { width: 82px; }
  .project-info { padding: 26px 24px max(30px, env(safe-area-inset-bottom)); }
  .project-title { font-size: 34px; }
  .project-summary { max-width: 50ch; }
}
@media (prefers-reduced-motion: reduce) { .project-dialog[open] { animation: none; } .project-dialog * { transition: none !important; } }
`});var Xa,_a=Q(()=>{Xa=`.gc-spiral-root{margin-inline:auto;max-width:100%;min-width:0;isolation:isolate}
.gc-spiral-root .slot-carousel{--orbit-ink:var(--gc-ink,#20252d);--orbit-muted:var(--gc-muted,#65717c);--orbit-line:var(--gc-line,#bfc9d1);--orbit-accent:var(--gc-accent,#476dc2);--orbit-card-radius:0px;--orbit-hover-scale:1}
.gc-spiral-root .slot-carousel .orbit-stage{min-height:0;max-height:none;height:680px;mask-image:linear-gradient(transparent,#000 5%,#000 95%,transparent)}
.gc-spiral-root .orbit-controls{justify-content:center;padding:12px 0 0;margin:0;gap:12px}
.gc-spiral-root .orbit-pagination[hidden]{display:none!important}
.gc-spiral-root .gc-spiral-caption{margin:12px 16px 4px;text-align:center;font-family:inherit;font-size:14px;font-weight:500;line-height:1.4;min-height:20px}
.gc-spiral-root .gc-spiral-caption-space{display:grid;min-width:0}
.gc-spiral-root .gc-spiral-caption-space[hidden]{display:none}
.gc-spiral-root .gc-spiral-caption-space>.gc-spiral-caption{grid-area:1/1;min-width:0;letter-spacing:-.02em}
.gc-spiral-root .gc-spiral-caption-measure{visibility:hidden;pointer-events:none}
.gc-spiral-root .gc-spiral-caption,
.gc-spiral-dialog .project-info{overflow-wrap:anywhere}
.gc-spiral-dialog .gc-spiral-source-link{max-width:100%}
.gc-spiral-root .orbit-card:focus-visible .orbit-surface{transform:scale(1)}
.gc-spiral-root .orbit-carousel:not(.is-moving):not(.is-dragging) .orbit-card.is-centered:hover .orbit-surface{transform:scale(1)}
.gc-spiral-empty{padding:48px 24px;text-align:center}
.gc-spiral-dialog .gc-spiral-source-link{display:inline-flex;align-items:center;min-height:44px;margin-top:24px;color:inherit;text-underline-offset:4px}
.gc-spiral-dialog .gc-spiral-source-link[hidden]{display:none}
.gc-spiral-dialog .gc-spiral-source-link:focus-visible{outline:2px solid #c6e0ce;outline-offset:4px}
.gc-spiral-dialog [hidden]{display:none!important}
.gc-spiral-reduced,.gc-spiral-reduced *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.gc-spiral-root .slot-carousel .orbit-stage{mask-image:none}}

/* A single image per fallback card avoids seams between rotated CSS strips. */
.gc-spiral-root .spiral-carousel .orbit-strip { display: none; }
.gc-spiral-root .spiral-carousel .orbit-card.is-curved .orbit-surface > img {
  visibility: inherit;
  opacity: var(--orbit-fade, 1);
}
.gc-spiral-root .spiral-carousel[data-image-fit="fit"] .orbit-card img { object-fit: contain; }

.gc-spiral-root .orbit-surface > img {border-radius:var(--orbit-card-radius)}
.gc-spiral-root .spiral-carousel .orbit-card.is-curved .orbit-surface::after {
  content:"";border:var(--gc-line-size) solid var(--orbit-rim);border-radius:var(--orbit-card-radius);background:none;
}
.gc-spiral-root [data-back-face=solid] .orbit-card[data-gc-back-facing] .orbit-surface > img {opacity:0}
.gc-spiral-root [data-back-face=solid] .orbit-card[data-gc-back-facing] .orbit-surface {background:var(--gc-back-color);border-radius:var(--orbit-card-radius)}

.gc-item-details {display:grid;text-align:center}
.gc-item-details[hidden],.gc-item-details [hidden]{display:none!important}
.gc-item-detail {grid-area:1/1;min-width:0;overflow-wrap:anywhere}
.gc-item-description {margin:.35em 0;color:var(--gc-detail-color);font-size:var(--gc-detail-size)}
.gc-item-detail a {display:inline-block;color:inherit;text-decoration:underline}
.gc-item-details,.gc-spiral-caption-space {padding-inline:var(--gc-detail-padding)}
.gc-item-details:not([hidden]),.gc-spiral-caption-space:not([hidden]) {padding-block:var(--gc-detail-padding)}
.gc-spiral-root [data-show-image=false] .orbit-surface img {visibility:hidden!important}
.gc-spiral-root [data-show-image=false] .orbit-surface {background:var(--gc-back-color)}
.gc-stage .gc-spiral-dialog,.gc-stage .gc-dialog {border-radius:var(--gc-popup-radius,12px)}
.gc-stage[data-gc-popup-padding] :is(.project-info,.gc-dialog-copy){padding:var(--gc-popup-padding)}
.gc-stage[data-gc-popup-colors] :is(.project-dialog,.project-info,.project-topbar,.gc-dialog,.gc-dialog-copy){
  background:var(--gc-popup-color);color:var(--gc-popup-ink)}
.gc-stage[data-gc-popup-colors] :is(.project-title,.project-summary,.project-frame-label,.gc-dialog-copy h2){color:var(--gc-popup-ink)}
.gc-spiral-dialog .project-layout:has(>[hidden]){grid-template-columns:1fr}
@media (hover:hover) and (prefers-reduced-motion:no-preference){
  .gc-spiral-root .spiral-carousel[data-hover-effect=zoom]:not(.has-webgl-carousel) .orbit-card:hover .orbit-surface{transform:scale(var(--gc-hover-scale))}
  .gc-spiral-root .spiral-carousel[data-hover-effect=lift]:not(.has-webgl-carousel) .orbit-card:hover .orbit-surface{transform:translateY(var(--gc-hover-rise))}
}

.gc-spiral-root .orbit-webgl,.gc-spiral-root .spiral-carousel:not(.has-webgl-carousel) .orbit-surface {filter:var(--gc-shadow-filter,none)}
.gc-spiral-root .spiral-carousel:not(.has-webgl-carousel) .orbit-surface img {filter:var(--gc-image-filter,none)}
.gc-spiral-root .orbit-carousel{box-sizing:border-box}
.gc-block-fit .gc-spiral-root .orbit-stage{height:max(1px,calc(var(--gc-block-stage-height) - 2 * var(--gc-card-inset,0px)))!important}
.gc-spiral-root [data-composite=true][data-show-image=false] .orbit-surface img{visibility:inherit!important}
.gc-spiral-root .orbit-carousel button.gc-transport svg{width:var(--gc-icon-size);height:var(--gc-icon-size)}
.gc-spiral-root .orbit-carousel button.gc-transport{padding:var(--gc-button-padding);min-width:calc(var(--gc-icon-size) + 2 * var(--gc-button-padding));min-height:calc(var(--gc-icon-size) + 2 * var(--gc-button-padding))}
.gc-spiral-root [data-hide-control-background=true] button.gc-transport{background:transparent;border-color:transparent}
.gc-spiral-root .orbit-surface{transition-duration:var(--gc-hover-time)}
.gc-spiral-root [data-composite=true]:not(.has-webgl-carousel) .orbit-surface{aspect-ratio:var(--gc-art-aspect,16/9)}
.gc-stage .gc-spiral-root [data-custom-control-size=true] button.gc-transport{width:calc(var(--gc-icon-size) + 2 * var(--gc-button-padding));height:calc(var(--gc-icon-size) + 2 * var(--gc-button-padding));flex-basis:calc(var(--gc-icon-size) + 2 * var(--gc-button-padding))}

/* Keep the fitted Spiral scrollable when necessary without drawing a scrollbar. */
.gc-block-slot > .gc-block-fit:has(> .gc-spiral-root) { scrollbar-width: none; }
.gc-block-slot > .gc-block-fit:has(> .gc-spiral-root)::-webkit-scrollbar { display: none; }
`});var Ya={};Ti(Ya,{mountSpiral:()=>Cr,spiralControls:()=>St,spiralDefaults:()=>Je});function yi(t,e,a){for(let r of Va)t.removeAttribute(r);for(let[r,i]of Object.entries(e.imageAttrs||{}))Va.has(r)&&i!=null&&t.setAttribute(r,String(i));t.src=e.src,t.alt=e.alt||"",t.draggable=!1,t.decoding="async",t.setAttribute("data-gc-spiral-source",e.src),t.isConnected&&a?.(t)}function vi(t){if(!t||t==="#")return null;try{let e=new URL(t,location.href);return["http:","https:","mailto:","tel:"].includes(e.protocol)?e.href:null}catch{return null}}function Cr(t){let{host:e,onChange:a=()=>{},loadImage:r}=t,i=t.items.filter(j=>j.src||j.title||j.description||j.link),o={...Je,...t.options},n=!1;if(!i.length){let j=document.createElement("p");return j.className="gc-spiral-empty",j.textContent="Add content to this source to preview the spiral.",e.append(j),{destroy(){j.remove()}}}let c=document.createElement("div");c.className="gc-spiral-root reference-carousel-shell";let s=document.createElement("div");s.className="orbit-carousel spiral-carousel slot-carousel",s.dataset.spiralCarousel="",s.id=`gc-spiral-${++kr}`,s.setAttribute("role","region"),s.setAttribute("aria-label","Spiral gallery"),s.innerHTML='<div class="orbit-stage" tabindex="0" aria-label="Drag to rotate or use the arrow keys"><div class="orbit-ring"></div></div><div class="orbit-controls"><button type="button" class="orbit-arrow" data-orbit-prev aria-label="Previous image"></button><button type="button" class="orbit-arrow orbit-toggle" data-orbit-toggle data-paused="false" aria-label="Pause carousel"></button><button type="button" class="orbit-arrow" data-orbit-next aria-label="Next image"></button></div><p class="orbit-title gc-spiral-caption"></p><p class="orbit-status orbit-sr-only" aria-live="polite"></p><div class="orbit-pagination" hidden></div>';let p=s.querySelector(".orbit-stage"),u=s.querySelector(".orbit-ring"),h=s.querySelector("[data-orbit-toggle]");Ve(s.querySelector("[data-orbit-prev]"),"previous"),Ve(s.querySelector("[data-orbit-next]"),"next"),Ve(h,"playback");let w=s.querySelector(".gc-spiral-caption"),k=document.createElement("div");k.className="gc-spiral-caption-space",w.before(k),k.append(w);let f=i.some(j=>!!j.title);for(let j of new Set(i.map(W=>W.title).filter(Boolean))){let W=w.cloneNode(!1);W.setAttribute("aria-hidden","true"),W.classList.add("gc-spiral-caption-measure"),W.textContent=j,k.append(W)}let E=document.createElement("div");E.className="gc-item-details",k.after(E);let A=i.map(j=>{let W=document.createElement("div");W.className="gc-item-detail";let B=document.createElement("p");B.className="gc-item-description",B.textContent=Ut(j.description);let U=document.createElement("a"),H=vi(j.link);return H&&(U.href=H),U.textContent=j.buttonLabel||"Open link",W.append(B,U),E.append(W),{group:W,body:B,link:U,href:H}}),x="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"></svg>'),l=[];i.forEach((j,W)=>{let B=document.createElement("button");B.className="orbit-card",B.type="button",B.dataset.title=j.title||"",B.dataset.imageSource=j.src||x,B.setAttribute("aria-label",j.title?`View ${j.title}`:`View image ${W+1}`);let U=document.createElement("span");U.className="orbit-surface";let H=document.createElement("img");j.src?yi(H,j):H.src=x,l.push(B),B.dataset.buttonLink=vi(j.link)||"",U.append(H),B.append(U),u.append(B)}),c.append(s),e.append(c);let m=new Map,T=0,D="";async function R(){let j=JSON.stringify(o);if(D===j)return;D=j;let W=++T,B=i.some(V=>Ht(V,o));if(s.dataset.composite=String(B),!B){for(let[V,re]of l.entries())if(re.artwork=null,re.buttonBounds=null,re.hasAttribute("data-artwork")){for(let ee of u.querySelectorAll('[data-slide-index="'+V+'"] img'))ee.src=i[V].src||x;re.removeAttribute("data-artwork")}return}let U=V=>!V||!o.showImage?null:(m.has(V)||m.set(V,new Promise(re=>{let ee=new Image;ee.crossOrigin="anonymous",ee.onload=()=>re(ee),ee.onerror=()=>re(null),ee.src=V})),m.get(V));if(await new Promise(requestAnimationFrame),n||W!==T)return;let H=await Promise.all(i.map(async V=>({item:{...V,plain:Ut(V.description)},image:await U(V.src)})));if(n||W!==T)return;let J=o.typeSource==="native"?e.closest(".user-items-list-section"):null,N=getComputedStyle(J?.querySelector(".list-item-content__title")||w),Z=getComputedStyle(J?.querySelector(".list-item-content__description p")||A[0].body),se=getComputedStyle(e).color,$=aa(H,o,{family:N.fontFamily,bodyFamily:Z.fontFamily,ink:se,titleSize:parseFloat(N.fontSize)||16,titleWeight:N.fontWeight,size:parseFloat(Z.fontSize)||16,weight:Z.fontWeight,accent:getComputedStyle(h).color,buttonInk:getComputedStyle(h).backgroundColor==="rgba(0, 0, 0, 0)"?"white":getComputedStyle(h).backgroundColor});$.forEach(({canvas:V,buttonBounds:re},ee)=>{if(l[ee].artwork=V,l[ee].buttonBounds=re,l[ee].setAttribute("data-artwork",""),s.dataset.renderer!=="webgl"){let ae=V.toDataURL();for(let ge of s.querySelectorAll('.orbit-card[data-slide-index="'+ee+'"] img'))ge.src=ae}}),u.querySelectorAll("[data-repeat]").forEach(V=>{let re=l[Number(V.dataset.slideIndex)];V.buttonBounds=re?.buttonBounds}),s.dataset.cardAspect=String($[0].aspect),s.style.setProperty("--gc-art-aspect",$[0].aspect),s.dispatchEvent(new Event("artwork-change"))}let v=jt(c,s.id),q=()=>{let j=o.textPlacement==="card",W=i.some(B=>Ht(B,o));v({...o,shadowEnabled:o.shadowEnabled&&!W,imageTint:o.overlayEnabled&&!W?o.imageTint:"#00000000"}),o.titleCustom?e.dataset.gcTitlePalette=o.titlePalette:(e.removeAttribute("data-gc-title-size"),e.removeAttribute("data-gc-title-weight"),e.dataset.gcTitlePalette="theme"),k.style.textAlign=o.titleAlign,c.style.setProperty("--gc-card-inset",o.carouselPadding+"px"),s.style.padding=o.carouselPadding+"px",s.style.overflow=o.surfaceRadius?"hidden":"",s.style.borderRadius=o.surfaceRadius+"px",s.style.backgroundColor=o.surfaceEnabled?o.surfaceColor:"",s.style.setProperty("--gc-hover-time",o.hoverDuration+"ms"),s.dataset.allowDragging=String(o.allowDragging!==!1),p.setAttribute("aria-label",o.allowDragging===!1?"Use the arrow keys to rotate":"Drag to rotate or use the arrow keys"),s.dataset.hoverDuration=o.hoverDuration,s.dataset.mirrorColor=o.mirrorOverlay?o.mirrorColor:"#00000000",s.dataset.playbackMode=o.playbackMode,s.dataset.rate=o.cardsPerMinute,s.dataset.interval=o.duration,s.dataset.direction=o.direction,s.dataset.pauseOnHover=String(o.pauseOnHover),s.dataset.customControlSize=String(!!(o.controlPadding||o.controlIconSize)),s.dataset.hideControlBackground=String(!o.controlBackground),s.style.setProperty("--gc-icon-size",o.controlIconSize?o.controlIconSize+"px":"calc(var(--gc-control-size) * .455)"),s.style.setProperty("--gc-button-padding",o.controlPadding+"px"),e.style.setProperty("--gc-detail-padding","0px");for(let B of k.children)B.style.textAlign=o.titleCustom?o.titleAlign:"",B.style.marginBottom=o.titleGap?o.titleGap+"px":"";for(let{body:B,link:U}of A)B.style.textAlign=o.bodyCustom?o.descriptionAlign:"",B.style.fontWeight=o.bodyCustom?o.descriptionWeight:"",B.style.color=o.bodyCustom&&o.descriptionCustom?o.descriptionColor:"inherit",B.style.fontSize=o.bodyCustom&&o.descriptionSize?o.descriptionSize+"rem":"",U.style.marginTop=o.buttonGap+"px";s.dataset.showImage=String(o.showImage!==!1),s.dataset.imageTint=o.overlayEnabled?o.imageTint:"#00000000",s.dataset.hoverEffect=o.reducedMotion?"none":o.hoverEffect,s.dataset.hoverAmount=o.hoverAmount;for(let[B,{body:U,link:H,href:J}]of A.entries())U.hidden=!o.showDescription||!U.textContent,H.hidden=!o.showButton||!J||!i[B].buttonLabel;E.hidden=j||A.every(({body:B,link:U})=>B.hidden&&U.hidden),s.dataset.edgeMode=o.edgeMode,s.dataset.backFace=o.backFace,s.dataset.cornerRadius=o.spiralRadius,s.dataset.borderWidth=o.cardBorderEnabled?o.borderWidth:0,s.dataset.borderColor=o.spiralRim,s.dataset.backColor=o.backColor,s.style.setProperty("--orbit-card-radius",o.spiralRadius+"px"),s.style.setProperty("--orbit-rim",o.spiralRim),c.style.width=`${it(o.containerWidth,100,20,100)}%`,p.style.height=o.heightMode==="viewport"?it(o.viewportHeight,65,15,100)+"vh":o.heightMode==="auto"?"clamp(160px,calc("+o.cardWidth+"px + "+o.spiralRise*4+"px),90svh)":it(o.stageHeight,680,120,1600)+"px",s.style.setProperty("--orbit-card-width",`${it(o.cardWidth,280,80,720)}px`),s.dataset.spiralWidth=String(it(o.spiralWidth,87,20,100)),s.dataset.cardWidth=String(it(o.cardWidth,280,80,720)),s.dataset.rise=String(it(o.spiralRise,52,o.spiralRiseUnit==="percent"?1:8,o.spiralRiseUnit==="percent"?50:500)),s.dataset.riseUnit=o.spiralRiseUnit==="percent"?"percent":"px",(!l[0].artwork||!i.some(B=>Ht(B,o)))&&(s.dataset.cardAspect=String(Sr(o.aspectRatio))),s.dataset.imageFit=o.fit==="contain"||o.fit==="fit"?"fit":"fill",s.dataset.imagePadding=String(it(o.imagePadding,0,0,20)),s.dataset.slotGap=String(it(o.spiralGap,3,0,16)),s.dataset.showSlots=String(!!o.showSlots),k.hidden=j||!o.showTitles||!f,R(),s.classList.toggle("gc-spiral-reduced",!!o.reducedMotion)};q();let M=i.map(j=>({title:j.title||"",category:"",description:Ut(j.description),services:[],notes:[],gallery:[{file:j.src||x,label:"Image"}]}));class S extends Wt{constructor(W,B){super(W,B,M),this.dialog.classList.add("gc-spiral-dialog"),t.attachDialog?.(this.dialog),this.dialog.querySelector(".project-demo-note").remove(),this.dialog.querySelector(".project-category").hidden=!0,this.dialog.setAttribute("aria-label","Image details"),this.sourceLink=document.createElement("a"),this.sourceLink.className="gc-spiral-source-link",this.sourceLink.hidden=!0,this.dialog.querySelector(".project-info").append(this.sourceLink)}open(W){let B=i[W];if(!B||o.clickAction==="none"||o.clickAction==="source"&&e.dataset.sourceType!=="gallery")return;let U=vi(B.link);if(o.clickAction==="link"||o.clickAction==="source"){U&&location.assign(U);return}if(B.postUrl){t.openPost(B,W);return}super.open(W);let H=this.dialog.querySelector(".project-title");H.hidden=!B.title||!o.popupTitle,H.hidden?this.dialog.removeAttribute("aria-labelledby"):this.dialog.setAttribute("aria-labelledby",H.id),this.dialog.querySelector(".project-summary").hidden=!o.popupDescription||!Ut(B.description),this.dialog.querySelector(".project-gallery").hidden=!o.popupImage||!B.src,this.dialog.querySelector(".project-frame-label").hidden=!o.popupTitle,this.dialog.querySelector(".project-info").hidden=H.hidden&&this.dialog.querySelector(".project-summary").hidden&&!(U&&o.popupButton),this.sourceLink.hidden=!U||!o.popupButton,U?(this.sourceLink.href=U,this.sourceLink.textContent=B.buttonLabel||"Open link"):this.sourceLink.removeAttribute("href"),this.dialog.classList.toggle("gc-spiral-reduced",!!o.reducedMotion)}showFrame(W){super.showFrame(W);let B=M.indexOf(this.project),U=i[B];U?.src&&(yi(this.image,U,r),this.dialog.querySelectorAll(".project-thumbnail img").forEach(H=>yi(H,U,r)),this.dialog.querySelector(".project-frame-label").textContent=U.title||"")}}let P=window.ProjectViewer;window.ProjectViewer=S;try{wr.init(c)}finally{P===void 0?delete window.ProjectViewer:window.ProjectViewer=P}let b=s.spiralCarousel;s.querySelectorAll("img").forEach(j=>r?.(j));let C=()=>{for(let[j,W]of l.entries()){if(!W.artwork)continue;let B=W.artwork.toDataURL();for(let U of u.querySelectorAll('[data-slide-index="'+j+'"] img'))U.src=B}};p.addEventListener("webglcontextlost",C,!0);let L=b.updateActive;b.updateActive=function(j){L.call(this,j),A.forEach(({group:W},B)=>{W.inert=B!==j,W.style.visibility=B===j?"visible":"hidden"}),this.status.textContent=`${i[j]?.title?`${i[j].title}, `:""}image ${j+1} of ${i.length}`,a(j)},b.updateActive(b.active);let F=b.animateTo;b.animateTo=function(j,W=0){o.reducedMotion?(this.target=Math.round(j),this.settleImmediately()):F.call(this,j,W)};let G=Ha(b,{textureSource:j=>j.dataset.imageSource}),Y=sa(s,b,{pauseOnHover:!1,interactionRestMs:0});function I(j){o.autoplay=!!j,b.manuallyPaused=!j||!!o.reducedMotion,b.resumeAt=0,h.disabled=!!o.reducedMotion||b.reducedMotion.matches||i.length<2,h.dataset.paused=String(b.manuallyPaused),h.setAttribute("aria-label",b.manuallyPaused?"Resume carousel":"Pause carousel"),b.syncAutoplay()}return I(!!o.autoplay),{update(j){let W=o;o={...o,...j},q(),b.measure(),s.dispatchEvent(new Event("playground-change")),s.dispatchEvent(new Event("slot-guides-change")),b.updateActive(b.active),(W.autoplay!==o.autoplay||W.reducedMotion!==o.reducedMotion)&&I(!!o.autoplay)},goTo(j){n||b.goTo(j)},setPlaying:I,getMetrics(){try{return JSON.parse(s.dataset.responsiveMetrics||"null")}catch{return null}},getStatus(){return s.dataset.renderer||"loading"},destroy(){n||(n=!0,p.removeEventListener("webglcontextlost",C,!0),Y(),G(),b.destroy(),c.remove())}}}var wr,kr,it,Sr,Ut,Va,Ja=Q(async()=>{oa();ii();na();Rt();Ot();Ot();ca();await Wa();Oa();wr=window.SpiralCarousel,kr=0,it=(t,e,a,r)=>Number.isFinite(Number(t))?Math.max(a,Math.min(r,Number(t))):e,Sr=t=>{if(typeof t=="number"&&t>0)return t;let[e,a]=String(t||"16:9").split(":").map(Number);return e>0&&a>0?e/a:16/9},Ut=t=>{let e=document.createElement("template");return e.innerHTML=String(t||""),e.content.textContent.trim()},Va=new Set(["alt","width","height","srcset","sizes","data-src","data-image","data-image-dimensions","data-image-focal-point","data-load","data-loader"])});function Ka(t){let{host:e}=t,a={...t.options},r=null,i=null,o=!1,n="loading",c=document.createElement("p");return c.className="gc-empty",c.setAttribute("role","status"),c.textContent="Loading spiral\u2026",e.append(c),Ja().then(()=>Ya).then(s=>{o||(c.remove(),i=s.mountSpiral({...t,options:a}),r!==null&&i.goTo?.(r))}).catch(s=>{o||(n="error",c.textContent="The spiral could not load.",e.replaceChildren(c),console.warn("Gallery Studio: spiral unavailable",s))}),{update(s){a={...a,...s},i?.update?.(a)},goTo(s){r=s,i?.goTo?.(s)},setPlaying(s){a.autoplay=s,i?.setPlaying?.(s)},getStatus(){return i?.getStatus?.()??n},getMetrics(){return i?.getMetrics?.()??null},destroy(){o=!0,c.remove(),i?.destroy()}}}var Za=Q(()=>{});function gt(t,e=location.href){if(!t||!t.trim()||t.trim()==="#")return"";try{let a=new URL(t,e);return/^(https?:|mailto:|tel:)$/.test(a.protocol)?a.href:""}catch{return""}}function Xt(t){let e=document.createElement("template");return e.innerHTML=t||"",e.content.querySelectorAll("script,style,iframe,object,embed,form,input,button,link,meta").forEach(a=>a.remove()),e.content.querySelectorAll("*").forEach(a=>{for(let r of[...a.attributes])(/^on/i.test(r.name)||r.name==="style"||r.name==="id")&&a.removeAttribute(r.name);if(a.hasAttribute("href")){let r=gt(a.getAttribute("href"));r?a.setAttribute("href",r):a.removeAttribute("href")}}),e.innerHTML}function Qa(t){if(!t)return{src:"",alt:"",imageAttrs:{}};let e={};for(let a of["data-src","data-image","data-image-dimensions","data-image-focal-point","width","height","srcset","sizes"])t.hasAttribute(a)&&(e[a]=t.getAttribute(a));return{src:t.getAttribute("data-src")||t.getAttribute("data-image")||t.getAttribute("src")||"",alt:t.getAttribute("alt")||"",imageAttrs:e}}function Pt(t,e){let a=_t[e];if(!t||!a)return null;let r=t.closest(a);if(!r){let s=t.querySelectorAll(a);if(s.length!==1)return null;r=s[0]}let i=e==="list"?r:r.querySelector(":scope > .sqs-block-content");if(!i)return null;let o=s=>Array.from(i.querySelectorAll(s)).filter(p=>p.closest(a)===r&&(!p.closest(".gc-embed")||p.hasAttribute("data-gc-native-track")));if(e==="summary"){let s=o(".summary-block-wrapper");if(s.length!==1)return null;let p=o(".summary-item").filter(u=>s[0].contains(u)&&!u.closest(".sqs-gallery-design-carousel-slide-clone,.slick-cloned"));return{source:r,originals:s,rows:p}}let n=e==="list"?".list-item":".slide",c=o(e==="list"?"ul.user-items-list-item-container.user-items-list-simple":".sqs-gallery-container");if(e==="gallery"&&!c.length&&(c=o(".sqs-gallery")),c.length===1){let s=Array.from(c[0].querySelectorAll(n)).filter(p=>p.closest(a)===r&&!p.hasAttribute("data-gc-repeat"));return{source:r,originals:c,rows:s}}if(e==="gallery"&&!c.length){let s=o(n);if(s.length&&s.every(p=>p.parentElement===s[0].parentElement))return{source:r,originals:s,rows:s}}return null}function ut(t,e,a=location.href,r=!1){return(Pt(t,e)?.rows||[]).map(o=>{let n=o.querySelector("img[data-src],img[data-image],img");if(e==="summary"){let u=o.querySelector(".summary-title-link,.summary-thumbnail-container,.summary-read-more-link"),h=gt(u?.getAttribute("href"),a),w=r&&!!u&&!(u.getAttribute("href")||"").trim();return{...Qa(n),sample:w,title:o.querySelector(".summary-title")?.textContent.trim()||n?.alt||"",description:Xt(o.querySelector(".summary-excerpt")?.innerHTML),link:h,postUrl:h,buttonLabel:"Read post"}}let c=o.querySelector(e==="list"?".list-item-content__title":".image-slide-title")?.textContent.trim()||"",s=Xt(o.querySelector(e==="list"?".list-item-content__description":".image-slide-description")?.innerHTML||""),p=o.querySelector(e==="list"?".list-item-content__button":".image-slide-anchor");return{...Qa(n),title:c,description:s,link:gt(p?.getAttribute("href"),a),buttonLabel:e==="list"&&p?.textContent.trim()||""}}).filter(o=>e==="summary"?!!(o.link||o.sample&&(o.src||o.title||o.description)):e==="list"||!!(o.src||o.title||o.link))}function Mr(t,e){let a=e==="list"?t.getAttribute("data-section-id"):t.id;if(!a?.trim())return"";let r=e==="list"?'section[data-section-id="'+CSS.escape(a)+'"]':"#"+CSS.escape(a);return t.ownerDocument.querySelectorAll(r).length===1?r:""}function xi(t=document,e=null){let a={list:0,gallery:0,summary:0};return Array.from(t.querySelectorAll(Object.values(_t).join(","))).filter(r=>!r.closest(".gc-embed")).flatMap(r=>{let i=r.matches(_t.list)?"list":r.matches(_t.summary)?"summary":"gallery",o=Mr(r,i);if(!o||r!==e&&!Pt(r,i))return[];let n=++a[i];return{name:(i==="list"?"List Section":i==="summary"?"Summary Block":"Gallery Block")+(n>1?" "+n:""),type:i,selector:o,root:r,items:ut(r,i)}})}function Vt(t,{nativeCard:e=!1}={}){if(!t?.isConnected)return;let a=t.ownerDocument.defaultView?.ImageLoader;if(a&&typeof a.load=="function")try{a.load(t,{load:!0})}catch(r){console.warn("Gallery Studio: native image loader",r)}e||(t.style.cssText="width:100%;height:100%;display:block;position:static;opacity:1;object-fit:var(--gc-fit,cover);object-position:"+eo(t.getAttribute("data-image-focal-point"))+";",t.classList.contains("project-image")&&(t.style.objectFit="contain"))}function eo(t){let e=(t||".5,.5").split(",").map(Number);return`${(Number.isFinite(e[0])?e[0]:.5)*100}% ${(Number.isFinite(e[1])?e[1]:.5)*100}%`}function wi(t){let e=document.createElement("img");for(let[a,r]of Object.entries(t.imageAttrs||{}))/^(data-(src|image|image-dimensions|image-focal-point)|width|height|srcset|sizes)$/.test(a)&&e.setAttribute(a,r);return e.src=t.src,e.alt=t.alt||"",e.decoding="async",e.loading="eager",e.draggable=!1,e.style.objectPosition=eo(t.imageAttrs?.["data-image-focal-point"]),e}var _t,ki=Q(()=>{_t={list:"section.user-items-list-section",gallery:".sqs-block-gallery",summary:".sqs-block-summary-v2"}});function to(t,e,a){let r=new WeakMap,i=new WeakMap,o=Array.from(e.childNodes),n=a.map(A=>Array.from(A.childNodes)),c=[];function s(A,x){A&&c.push([A,x.map(l=>[l,A.getAttribute(l)])])}let p=new Set,u=!1;function h(){s(e,["class","style","role","aria-label","aria-describedby","data-gc-native-track"]);for(let A of a)s(A,["class","style"]);e.setAttribute("data-gc-native-track",""),e.replaceChildren(),u=!0}function w(A,x,l,m,T){let D=a[x],R=p.has(x),v=R?D.cloneNode(!1):D,q=document.createElement("div");if(q.className="gc-card gc-native-card",q.tabIndex=0,q.setAttribute("role","group"),A.imageAttrs?.["data-image-focal-point"]){let[F,G]=A.imageAttrs["data-image-focal-point"].split(",").map(Number);Number.isFinite(F)&&Number.isFinite(G)&&q.style.setProperty("--gc-native-focus",F*100+"% "+G*100+"%")}let M=A.title||A.alt||`Item ${x+1}`;if(q.setAttribute("aria-label",M),R){v.removeAttribute("id"),v.setAttribute("data-gc-repeat","");for(let F of n[x])q.append(F.cloneNode(!0));q.querySelectorAll("[id]").forEach(F=>F.removeAttribute("id"))}else p.add(x),q.append(...n[x]);v.replaceChildren(q),r.set(q,v);let S=q.querySelector(".list-item-media"),P=q.querySelector(".list-item-content"),b=q.querySelector(".list-item-content__title"),C=q.querySelector(".list-item-content__description");if(!R){for(let F of[S,P])s(F,["class"]);for(let F of[b,C])s(F,["class","hidden"])}if(S?.classList.add("gc-card-media"),P?.classList.add("gc-card-copy"),m.typeSource!=="native"&&(b?.classList.add("gc-card-title"),C?.classList.add("gc-card-description")),b&&(!m.showTitles||l.caption===!1)&&(b.hidden=!0),C&&!l.description&&(C.hidden=!0),S&&!m.showImage&&(R||s(S,["hidden"]),S.hidden=!0),!m.showButton){let F=q.querySelector(".list-item-content__button-wrapper")||q.querySelector(".list-item-content__button");F&&(R||s(F,["hidden"]),F.hidden=!0)}l.thumbnail&&P&&(!A.title||l.caption===!1)&&!m.showDescription&&!m.showButton&&(R||s(P,["hidden"]),P.hidden=!0);let L=Array.from(q.querySelectorAll("a[href],button,input,select,textarea,[tabindex]"));if(!R)for(let F of L)s(F,["tabindex"]);if(i.set(q,L.map(F=>[F,F.getAttribute("tabindex")])),m.clickAction!=="none"&&m.clickAction!=="source"&&(m.clickAction!=="link"||A.link)){let F=document.createElement("button");F.type="button",F.className="gc-native-action",F.tabIndex=-1,F.setAttribute("aria-label",(m.clickAction==="link"?"Open link for ":"Open ")+M),F.addEventListener("click",()=>T(A,x)),q.append(F),q.setAttribute("aria-keyshortcuts","Enter Space"),q.addEventListener("click",G=>{G.defaultPrevented||G.target.closest("a,button,input,select,textarea,label")||T(A,x)}),q.addEventListener("keydown",G=>{G.target!==q||!["Enter"," "].includes(G.key)||(G.preventDefault(),F.click())})}return q}function k(A){let x=A.tabIndex===0&&A.getAttribute("aria-hidden")!=="true";for(let[l,m]of i.get(A)||[]){let T=x?m:"-1";l.getAttribute("tabindex")!==T&&(T===null?l.removeAttribute("tabindex"):l.setAttribute("tabindex",T))}}function f(A){if(!u)return;let x=A!=="native";e.querySelectorAll(".list-item-content__title").forEach(l=>l.classList.toggle("gc-card-title",x)),e.querySelectorAll(".list-item-content__description").forEach(l=>l.classList.toggle("gc-card-description",x))}function E(){if(e.classList.remove("gc-native-items-hidden"),!!u){a.forEach((A,x)=>A.replaceChildren(...n[x])),e.replaceChildren(...o);for(let[A,x]of c)for(let[l,m]of x)A.getAttribute(l)!==m&&(m===null?A.removeAttribute(l):A.setAttribute(l,m));t.after(e),c.length=0,p.clear(),u=!1}}return{track:e,begin:h,makeCard:w,slot:A=>r.get(A),syncFocus:k,setType:f,restore:E}}var io=Q(()=>{});function ao(t,e,a){if(!a.closest(".fluid-engine > .fe-block"))return()=>{};a.classList.add("gc-block-bound"),t.classList.add("gc-block-slot"),e.classList.add("gc-block-fit");let i=0,o=!1,n=new WeakSet,c=w=>{w&&!n.has(w)&&(n.add(w),p.observe(w))},s=()=>{!i&&!o&&(i=requestAnimationFrame(h))},p=new ResizeObserver(s),u=new MutationObserver(s);function h(){if(i=0,o||!e.isConnected)return;let w=e.querySelector(".orbit-stage,.gc-carousel-stage,.gc-spatial-canvas");if(!w)return;let k=w.classList.contains("gc-carousel-stage"),f=w.parentElement;f.classList.contains("gc-block-stage-window")&&(f=f.parentElement),c(f),c(w);let E=0;for(let x of f.children){if(x===w||x.contains(w))continue;c(x);let l=getComputedStyle(x);l.display==="none"||["absolute","fixed"].includes(l.position)||(E+=x.offsetHeight+(parseFloat(l.marginTop)||0)+(parseFloat(l.marginBottom)||0))}let A=Math.max(1,t.clientHeight-E);if(k){let x=w.parentElement;x.classList.contains("gc-block-stage-window")||(x=document.createElement("div"),x.className="gc-block-stage-window",w.before(x),x.append(w));let l=Math.min(1,A/Math.max(1,w.offsetHeight));x.style.height=A+"px",w.style.setProperty("--gc-block-scale",String(l)),w.style.setProperty("--gc-block-top",Math.max(0,(A-w.offsetHeight*l)/2)+"px")}else e.style.setProperty("--gc-block-stage-height",A+"px")}return c(t),u.observe(e,{childList:!0,subtree:!0}),s(),()=>{o=!0,cancelAnimationFrame(i),p.disconnect(),u.disconnect(),a.classList.remove("gc-block-bound"),t.classList.remove("gc-block-slot"),e.classList.remove("gc-block-fit"),e.style.removeProperty("--gc-block-stage-height");let w=e.querySelector(".gc-block-stage-window");if(w){let k=w.firstElementChild;k.style.removeProperty("--gc-block-scale"),k.style.removeProperty("--gc-block-top"),w.replaceWith(k)}}}var oo=Q(()=>{});function ro(t,e,a,r){let i=a.ownerDocument,o=i.defaultView,n=r!=="list"?a.closest(".fluid-engine > .fe-block"):null;n?.classList.add("gc-viewport-cell");let c=[],s=n||a;for(let h=t.parentElement;h&&(["hidden","clip","auto","scroll"].includes(o.getComputedStyle(h).overflowX)&&c.push(h),h!==s);h=h.parentElement);function p(){let h=i.documentElement.clientWidth;if(!h||!t.isConnected||!t.getClientRects().length)return;for(let f of c){let E=f.getBoundingClientRect().left+o.scrollX+f.clientLeft,A=E>.5||E+f.clientWidth<h-.5;f.classList.toggle("gc-viewport-unclip",A)}let w=-(t.getBoundingClientRect().left+o.scrollX),k=(f,E)=>{e.style.getPropertyValue(f)!==E&&e.style.setProperty(f,E)};k("--gc-viewport-width",h+"px"),k("--gc-viewport-offset",w+"px")}p();let u=o.ResizeObserver?new o.ResizeObserver(p):null;return u?.observe(t),u?.observe(i.documentElement),o.addEventListener("resize",p),()=>{u?.disconnect(),o.removeEventListener("resize",p);for(let h of c)h.classList.remove("gc-viewport-unclip");n?.classList.remove("gc-viewport-cell"),e.style.removeProperty("--gc-viewport-width"),e.style.removeProperty("--gc-viewport-offset")}}var no=Q(()=>{});var co,so=Q(()=>{co=`.gc-stage.gc-finish .gc-card{border-radius:var(--gc-finish-radius)}
.gc-stack.gc-finish .gc-card{position:relative}
.gc-finish .gc-card::after{content:"";position:absolute;inset:0;z-index:3;border:var(--gc-line-size,0px) solid var(--gc-line-color,transparent);border-radius:inherit;pointer-events:none}
.gc-finish .gc-card-media{position:relative}
.gc-finish .gc-card-media::after{content:"";position:absolute;inset:0;background:var(--gc-tint);opacity:var(--gc-tint-opacity,0);pointer-events:none}
.gc-finish[data-gc-shadow=none] .gc-card{box-shadow:none}
.gc-finish[data-gc-shadow=soft] .gc-card{box-shadow:0 5px 16px rgb(15 23 42/.16)}
.gc-finish[data-gc-shadow=deep] .gc-card{box-shadow:0 16px 36px -8px rgb(15 23 42/.38),0 3px 9px rgb(15 23 42/.12)}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
 .gc-finish[data-gc-hover=zoom]:not([data-gc-still]) .gc-card-media img{transition:scale .24s ease}
 .gc-finish[data-gc-hover=zoom]:not([data-gc-still]) .gc-card:is(:hover,:focus-visible) .gc-card-media img{scale:1.07}
 .gc-finish[data-gc-hover=lift]:not([data-gc-still]) .gc-card{transition:translate .24s ease}
 .gc-finish[data-gc-hover=lift]:not([data-gc-still]) .gc-card:is(:hover,:focus-visible){translate:0 -7px}
}

/* Mask only the moving stage. Navigation and captions stay fully opaque. */
.gc-stage[data-gc-edges=gradient]:not(.gc-spatial-reduced) :is(.gc-carousel-stage,.gc-spatial-canvas,.orbit-stage) {
  mask-image:linear-gradient(var(--gc-edge-direction),transparent,#000 var(--gc-edge-fade),#000 calc(100% - var(--gc-edge-fade)),transparent);
}
.gc-stage[data-gc-edges=hard] :is(.gc-carousel-stage,.gc-spatial-canvas,.orbit-stage) {mask-image:none}
.gc-stage:is([data-gc-edges=hard],[data-gc-edges=gradient]) :is(.gc-preset-infinite .gc-carousel-stage,.gc-spatial-canvas)::after {display:none}

.gc-stage[data-gc-control-shape] button.gc-transport {
  width:var(--gc-control-size);height:var(--gc-control-size);flex-basis:var(--gc-control-size);
}
.gc-stage[data-gc-control-shape] button.gc-transport > svg {width:calc(var(--gc-control-size) * .455);height:calc(var(--gc-control-size) * .455)}
.gc-stage[data-gc-control-shape=rounded] button.gc-transport {border-radius:22%}
.gc-stage[data-gc-control-shape=square] button.gc-transport {border-radius:0}
.gc-stage[data-gc-arrows=chevron] :is(.gc-icon-next,.gc-icon-previous) path:first-child {display:none}
.gc-stage[data-gc-arrows=chevron] .gc-chevron {display:inline}
.gc-stage[data-gc-control-palette=custom] button.gc-transport {background:var(--gc-control-fill);color:var(--gc-control-ink);border-color:currentColor}
.gc-stage[data-gc-title-size] :is(.gc-card-title,.list-item-content__title,.gc-ring-label,.gc-spiral-caption) {font-size:var(--gc-title-size)!important}
.gc-stage[data-gc-title-weight] :is(.gc-card-title,.list-item-content__title,.gc-ring-label,.gc-spiral-caption) {font-weight:var(--gc-title-weight)!important}
.gc-stage[data-gc-title-palette=custom] :is(.gc-card-title,.list-item-content__title,.gc-ring-label,.gc-spiral-caption) {color:var(--gc-title-color)!important}

.gc-ring[data-gc-back=solid] .gc-card[data-gc-back-facing] {background:var(--gc-back-color)}
.gc-ring[data-gc-back=solid] .gc-card[data-gc-back-facing] > * {visibility:hidden}

.gc-stage.gc-finish[data-finish-padding]{box-sizing:border-box;padding:var(--finish-carousel-padding)}
.gc-stage.gc-finish[data-finish-surfaceenabled]{background:var(--finish-surface)!important;border-radius:var(--finish-surface-radius)}
.gc-stage.gc-finish[data-finish-cardbackground] .gc-card{background:var(--finish-card)!important}
.gc-stage.gc-finish[data-finish-cardshadow] .gc-card{box-shadow:var(--finish-card-shadow)}
.gc-stage.gc-finish[data-finish-card-padding] .gc-card{box-sizing:border-box;padding:var(--finish-card-padding)}
.gc-stage.gc-finish[data-finish-image-size] .gc-card-media{width:var(--finish-image-width)!important;margin-left:var(--finish-left)!important;margin-right:var(--finish-right)!important}
.gc-stage.gc-finish[data-finish-image-padding] .gc-card-media{box-sizing:border-box;padding:var(--finish-image-padding)}
.gc-stage.gc-finish[data-finish-imageborder] .gc-card-media img{box-sizing:border-box;border:var(--finish-image-border);border-radius:var(--finish-image-radius)!important}
.gc-stage.gc-finish:is([data-finish-shadowenabled],[data-finish-overlayenabled]) .gc-card-media img{filter:var(--gc-image-filter,none)}
.gc-stage.gc-finish[data-finish-shadowenabled] .gc-card-media{filter:var(--gc-shadow-filter,none)}
.gc-spatial .gc-card-copy .gc-card-button{pointer-events:auto}
.gc-stage.gc-finish[data-finish-crop] .gc-card-media{aspect-ratio:var(--finish-ratio);height:auto;flex:none}
.gc-stage.gc-finish[data-finish-crop] .gc-card-media::before{display:none}
.gc-stage.gc-finish[data-finish-crop] .gc-card-media img{aspect-ratio:var(--finish-ratio)}
.gc-stage.gc-finish[data-finish-circle] .gc-card-media{border-radius:50%;overflow:hidden}
.gc-stage.gc-finish[data-finish-title-align] :is(.gc-card-title,.list-item-content__title,.gc-ring-label){display:block;text-align:var(--finish-title-align)}
.gc-stage.gc-finish[data-finish-bodycustom] :is(.gc-card-description,.list-item-content__description,.list-item-content__description p){font-size:var(--gc-detail-size)!important;font-weight:var(--finish-description-weight)!important;color:var(--gc-detail-color)!important;text-align:var(--finish-description-align)!important}
.gc-stage.gc-finish[data-finish-order] .gc-card,.gc-stage.gc-finish[data-finish-align]:not(:has(.gc-preset-timed)) .gc-card{display:flex;flex-direction:column}
.gc-stage.gc-finish[data-finish-order] .gc-card-copy{order:var(--finish-order)}
.gc-stage.gc-finish[data-finish-align] .gc-card{justify-content:var(--finish-align)}
.gc-stage.gc-finish[data-finish-align] .gc-preset-timed .gc-card-copy{align-self:var(--finish-align)}
.gc-stage.gc-finish[data-finish-equal] .gc-carousel-card{align-self:stretch}
.gc-stage.gc-finish[data-finish-title-gap] :is(.gc-card-title,.list-item-content__title){display:block;margin-bottom:var(--finish-title-gap)!important}
.gc-stage.gc-finish[data-finish-button-gap] :is(.gc-card-button,.list-item-content__button-wrapper){display:block;margin-top:var(--finish-button-gap)!important}
.gc-stage.gc-finish[data-finish-media-gap] .gc-card:has(.gc-card-copy){display:flex;flex-direction:column;gap:var(--finish-media-gap)}
.gc-stage.gc-finish[data-finish-caption].gc-spatial .gc-spatial-card .gc-card-copy{max-height:100%;opacity:1}
.gc-stage.gc-finish[data-finish-icon] button.gc-transport>svg{width:var(--finish-icon);height:var(--finish-icon)}
.gc-stage.gc-finish[data-finish-button-padding] button.gc-transport{width:auto;height:auto;flex-basis:auto;padding:var(--finish-button-padding)}
.gc-stage.gc-finish[data-finish-clear-button] button.gc-transport{background:transparent;border-color:transparent}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
 .gc-finish[data-gc-hover=zoom]:not([data-gc-still]) .gc-card-media img,.gc-finish[data-gc-hover=lift]:not([data-gc-still]) .gc-card{transition-duration:var(--finish-duration)}
 .gc-finish[data-gc-hover=zoom]:not([data-gc-still]) .gc-card:is(:hover,:focus-visible) .gc-card-media img{scale:var(--gc-hover-scale)}
 .gc-finish[data-gc-hover=lift]:not([data-gc-still]) .gc-card:is(:hover,:focus-visible){translate:0 calc(-1 * var(--gc-hover-rise))}
}
.gc-ring.gc-finish[data-finish-mirror] .gc-card[data-gc-back-facing] .gc-card-media::after{background:var(--finish-mirror);opacity:1}
.gc-stage.gc-finish[data-finish-original] .gc-card-media{aspect-ratio:var(--gc-original-ratio,auto)}
`});function lo(t,e){if(t.classList.toggle("gc-finish",e.preset!=="spiral"),!document.getElementById("gc-finish-css")){let r=document.createElement("style");r.id="gc-finish-css",r.textContent=co,document.head.append(r)}t.dataset.gcEdges=e.edgeMode,t.dataset.gcBack=e.backFace,t.dataset.gcControlShape=e.controlShape,t.dataset.gcArrows=e.arrowStyle,t.dataset.gcControlPalette=e.controlPalette,t.dataset.gcTitlePalette=e.titlePalette,t.toggleAttribute("data-gc-title-size",e.titleSize>0),t.toggleAttribute("data-gc-title-weight",e.titleWeight!=="inherit"),t.toggleAttribute("data-gc-popup-colors",!!e.popupCustom),t.toggleAttribute("data-gc-popup-padding",e.popupPadding>0);let a={"--gc-detail-padding":e.cardPadding+"px","--gc-detail-size":e.descriptionSize>0?e.descriptionSize+"rem":"inherit","--gc-detail-color":e.descriptionCustom?e.descriptionColor:"inherit","--gc-popup-padding":e.popupPadding+"px","--gc-popup-radius":e.popupRadius+"px","--gc-popup-color":e.popupColor,"--gc-popup-ink":e.popupInk,"--gc-hover-scale":1+e.hoverAmount/100,"--gc-hover-rise":-e.hoverAmount+"px","--gc-edge-direction":["wall","spiral"].includes(e.preset)?"to bottom":"to right","--gc-edge-fade":e.edgeFade+"%","--gc-back-color":e.backColor,"--gc-control-size":e.controlSize+"px","--gc-control-fill":e.controlFill,"--gc-control-ink":e.controlInk,"--gc-title-size":e.titleSize+"rem","--gc-title-weight":e.titleWeight,"--gc-title-color":e.titleColor};for(let[r,i]of Object.entries(a))t.style.setProperty(r,i);t.dataset.gcShadow=e.shadow,t.dataset.gcHover=e.hoverEffect,t.toggleAttribute("data-gc-still",!!e.reducedMotion),t.style.setProperty("--gc-finish-radius",e.radius+"px"),t.style.setProperty("--gc-line-size",e.borderWidth+"px"),t.style.setProperty("--gc-line-color",e.borderColor),t.style.setProperty("--gc-tint",e.overlayColor),t.style.setProperty("--gc-tint-opacity",Number(e.overlayOpacity)/100)}var Si,po=Q(()=>{so();Si={borderWidth:0,borderColor:"#263448",shadow:"preset",overlayColor:"#142036",overlayOpacity:0,hoverEffect:"preset",spiralRadius:0,spiralRim:"#263448",backFace:"mirror",backColor:"#263448",edgeMode:"preset",edgeFade:12,controlSize:44,controlShape:"circle",arrowStyle:"arrow",controlPalette:"theme",controlFill:"#263448",controlInk:"#ffffff",titleSize:0,titleWeight:"inherit",titlePalette:"theme",titleColor:"#263448"}});function Yt(t){t.setAttribute("data-lenis-prevent","");for(let e of["wheel","touchmove"])t.addEventListener(e,a=>a.stopPropagation(),{passive:!0})}var Ci=Q(()=>{});function go(t,e){let a=t.classList.contains("gc-embed"),r=a&&e.colorSource==="section";r?t.dataset.gcColorSource="section":delete t.dataset.gcColorSource,a&&e.typeSource==="native"?t.dataset.gcTypeSource="native":delete t.dataset.gcTypeSource;let i=t.style;i.setProperty("--gc-custom-background",e.background),i.setProperty("--gc-custom-ink",e.ink),i.setProperty("--gc-custom-accent",e.accent),i.setProperty("--gc-background",r?"var(--gc-section-surface)":e.background),i.setProperty("--gc-ink",r?"var(--gc-section-body)":e.ink),i.setProperty("--gc-accent",r?"var(--gc-section-action)":e.accent),i.setProperty("--gc-muted",r?"var(--gc-section-body)":"color-mix(in srgb,"+e.ink+" 67%, transparent)"),i.setProperty("--gc-spatial-surface","var(--gc-background)"),i.setProperty("--gc-spatial-ink","var(--gc-ink)"),r&&(i.setProperty("--gc-line-color","var(--gc-section-line)"),i.setProperty("--gc-tint","var(--gc-section-body)")),i.background=r?"transparent":e.background,i.color=r?"var(--gc-section-body)":e.ink;for(let o of t.querySelectorAll(":scope > dialog"))uo(t,o)}function uo(t,e){for(let a of["gcColorSource","gcTypeSource"])t.dataset[a]?e.dataset[a]=t.dataset[a]:delete e.dataset[a]}function Mi(t,e){Yt(e);let a=t.classList.contains("gc-embed")?t:t.ownerDocument.body;uo(t,e),e.parentElement!==a&&a.append(e)}var ho=Q(()=>{Ci()});var mo,fo=Q(()=>{mo=`.gc-stage{position:relative;width:100%;min-width:0;font-family:Arial,Helvetica,sans-serif;isolation:isolate;--gc-fit:cover;--gc-ink:#1b2838;--gc-accent:#345bf2;color:var(--gc-ink)}
.gc-stage *,.gc-stage *:before,.gc-stage *:after{box-sizing:border-box}.gc-stage button{font-family:inherit}.gc-stage button:focus-visible{outline:3px solid var(--gc-accent);outline-offset:4px}.gc-stage [hidden]{display:none!important}
.gc-card{display:block;border:0;padding:0;margin:0;background:#fff;color:#172332;border-radius:var(--gc-card-radius,16px);overflow:hidden;text-align:left;box-shadow:0 12px 40px #15243610;cursor:pointer;-webkit-tap-highlight-color:transparent}
.gc-card-media{display:block;width:100%;aspect-ratio:4/3;overflow:hidden;background:#dde2e7}.gc-card-media img{display:block;width:100%;height:100%;object-fit:var(--gc-fit);pointer-events:none;user-select:none}.gc-card-copy{display:block;padding:20px}.gc-card-title{display:block;font-size:22px;line-height:1.15;font-weight:500;letter-spacing:-.035em}.gc-card-description{display:block;font-size:14px;line-height:1.55;margin-top:12px;font-weight:400;letter-spacing:0;opacity:.72}
.gc-embed.gc-stage{font-family:inherit}
/* Only an integrated gallery gets a viewport-wide stage. Keep its in-flow
   slot the width of its original parent, including in classic columns. */
.fluid-engine > .fe-block.gc-viewport-cell { grid-column: 1 / -1 !important; min-width: 0; }
.gc-viewport-unclip { overflow: visible !important; }
.gc-viewport-slot { display: flow-root; width: 100%; min-width: 0; box-sizing: border-box; }
.gc-viewport-slot.user-items-list-simple { display: flow-root; padding-block: 0; }
.gc-viewport-slot > .gc-embed {
  box-sizing: border-box;
  width: var(--gc-viewport-width, 100%);
  max-width: none;
  padding-inline: 0;
  margin-left: var(--gc-viewport-offset, 0px);
  margin-right: calc(100% - var(--gc-viewport-width, 100%) - var(--gc-viewport-offset, 0px));
}
.gc-native-items-hidden:not(.sqs-edit-mode-active *){display:none!important}
.gc-stack-page-scroll:not(.gc-viewport-unclip):not(.sqs-edit-mode-active):not(.sqs-edit-mode-active *){overflow-x:clip!important;overflow-y:visible!important}
.sqs-edit-mode-active .gc-app,.sqs-edit-mode-active .gc-embed{display:none!important}
.gc-dialog{padding:0;border:0;border-radius:20px;background:#fff;color:#172332;width:min(1040px,92vw);max-height:90vh;overflow:auto;box-shadow:0 30px 140px #0005;font-family:Arial,Helvetica,sans-serif}.gc-dialog::backdrop{background:#111b29b8;backdrop-filter:blur(7px)}.gc-dialog-close{position:sticky;float:right;top:16px;right:16px;margin:16px;z-index:2;background:#fff;color:#172332;border:1px solid #dce1e8;border-radius:30px;padding:12px 18px;font:500 13px Arial;cursor:pointer}.gc-dialog-content{clear:both;padding:0 24px 28px}.gc-dialog-media{max-height:62vh;aspect-ratio:16/10;background:#f0f2f5;border-radius:12px;overflow:hidden}.gc-dialog-media img{object-fit:contain!important}.gc-dialog-copy{padding:22px 12px 0}.gc-dialog h2{font:500 clamp(24px,3vw,36px)/1.1 Arial;margin:0 0 12px;letter-spacing:-.04em}.gc-dialog p{font-size:15px;line-height:1.6;margin:0 0 16px}.gc-dialog a{display:inline-block;margin-top:12px;color:#345bf2}.gc-dialog .gc-dialog-count{font-size:12px;color:#768292;margin:24px 0 0}.gc-dialog-drawer{position:fixed;inset:0 0 0 auto;margin:0;width:min(580px,94vw);height:100dvh;max-height:none;border-radius:0}.gc-dialog-drawer .gc-dialog-media{aspect-ratio:4/3}.gc-empty{padding:70px 20px;text-align:center}
.gc-stack{scrollbar-width:thin}.gc-stack-track{position:relative;padding-top:40px;min-height:100%;perspective:1300px}.gc-stack-slot{position:sticky;top:40px;width:100%;display:flex;justify-content:center;align-items:flex-start}.gc-stack .gc-card{display:flex;flex-direction:column-reverse;transform-origin:center top;flex-shrink:0;padding:24px;box-shadow:0 12px 50px #101e2b18}.gc-stack .gc-card-copy{display:flex;gap:36px;padding:0 0 24px;align-items:flex-start}.gc-stack .gc-card-title{flex:1;font-size:clamp(20px,3vw,32px)}.gc-stack .gc-card-description{flex:1;margin:0;font-size:13px}.gc-stack .gc-card-media{border-radius:calc(var(--gc-card-radius) * .65);min-height:0;flex:1;aspect-ratio:auto}.gc-stack .gc-stack-slot:nth-child(3n+1) .gc-card{background:#dce5f0}.gc-stack .gc-stack-slot:nth-child(3n+2) .gc-card{background:#e1e7d7}.gc-stack .gc-stack-slot:nth-child(3n) .gc-card{background:#e9dcda}
@media(max-width:600px){.gc-card-copy{padding:14px}.gc-stack .gc-card{padding:18px}.gc-stack .gc-card-copy{display:block;padding-bottom:18px}.gc-dialog-content{padding:0 14px 20px}.gc-dialog-media{aspect-ratio:4/5}}
@media(prefers-reduced-motion:reduce){.gc-stage *{scroll-behavior:auto!important}.gc-dialog{scroll-behavior:auto}}
/* The transformed list keeps its native type and fills the viewport stage. */
.gc-embed [data-gc-native-track]{display:block;list-style:none;grid-template-columns:none!important;gap:0!important;max-width:none!important;margin:0!important;padding-inline:0!important;box-sizing:border-box;width:100%}
.gc-embed .gc-carousel-track[data-gc-native-track]{padding:0!important}
.gc-embed .gc-carousel-track[data-gc-native-track]>.list-item{display:contents}
.gc-embed [data-gc-native-track].gc-stack-track>.list-item{display:flex;flex-direction:row;justify-content:center;align-items:flex-start;position:sticky;margin:0;padding:0;background:transparent;overflow:visible}
.gc-stack .gc-native-card .gc-card-copy{display:block;flex:none}
.gc-stack .gc-card:not(.gc-native-card) .gc-card-copy{display:flex;flex:none;flex-wrap:wrap;row-gap:.6em;overflow-wrap:anywhere}
.gc-stack .gc-card:not(.gc-native-card) :is(.gc-card-title,.gc-card-description){flex:1 1 12rem;min-width:0}
.gc-stack .gc-card.gc-stack-image-only .gc-card-copy{display:none}
.gc-stack .gc-card .gc-card-media{position:relative;flex:1 0 auto}
/* Reserve a 4:3 image area up to 240px. Short captions can leave more space. */
.gc-stack .gc-card .gc-card-media::before{content:"";display:block;padding-top:min(75%,240px)}
/* Generated images receive inline position:static from the Squarespace loader adapter. */
.gc-stack .gc-card .gc-card-media>img{position:absolute!important;inset:0}
.gc-stack .gc-native-card .list-item-media-inner{position:absolute;inset:0}
.gc-embed [data-gc-native-track].gc-spatial-canvas>.list-item{padding:0;background:transparent}
.gc-native-card{position:relative}
.gc-native-card .list-item-media{margin:0!important;max-width:none!important;width:100%!important}
.gc-native-card .list-item-media-inner{height:100%!important;width:100%!important;padding:0!important}
.gc-native-card .list-item-media-inner img{display:block!important;position:static!important;width:100%!important;height:100%!important;opacity:1!important;object-fit:var(--gc-fit,cover)!important;object-position:var(--gc-native-focus,50% 50%)!important}
.gc-native-card .list-item-content__text-wrapper{max-width:none!important}
.gc-native-card [hidden]{display:none!important}
.gc-native-card .list-item-content a{pointer-events:auto}
.gc-native-action{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;padding:0;border:0}
.gc-native-card:focus-visible{outline:3px solid var(--gc-accent);outline-offset:4px}
.gc-stage button.gc-transport {
  display: inline-grid;
  place-items: center;
  place-content: center;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  flex: 0 0 44px;
  padding: 0;
  border-radius: 50%;
  line-height: 1;
}
.gc-stage button.gc-transport > .gc-transport-icon {
  display: block;
  width: 20px;
  height: 20px;
  margin: 0;
  pointer-events: none;
}
.gc-stage button.gc-transport > .gc-icon-pause,
.gc-stage button.gc-transport[data-paused="false"] > .gc-icon-play { display: none; }
.gc-stage button.gc-transport[data-paused="false"] > .gc-icon-pause { display: block; }

/* Bound Fluid Engine galleries to the dimensions chosen in the page editor. */
.gc-block-bound{height:100%!important;min-height:0!important}
.gc-block-bound>.sqs-block-content{position:relative!important;height:100%!important;min-height:0!important}
.gc-block-slot{position:absolute!important;inset:0;height:100%;min-height:0}
.gc-block-slot>.gc-block-fit{height:100%!important;min-height:0;overflow:auto;overscroll-behavior-x:contain}
.gc-block-fit .orbit-stage{height:var(--gc-block-stage-height,100%)!important;min-height:0!important}
.gc-block-fit .gc-spatial-canvas{height:var(--gc-block-stage-height,100%)!important;min-height:0!important}
.gc-block-stage-window{position:relative;overflow:clip}
.gc-block-stage-window>.gc-carousel-stage{position:absolute;left:50%;top:var(--gc-block-top,0px);transform:translateX(-50%) scale(var(--gc-block-scale,1));transform-origin:top center}

.sqs-edit-mode-active .gc-edit-preview .gc-embed{display:block!important}
.sqs-edit-mode-active .gc-edit-preview .gc-native-items-hidden{display:none!important}

.gc-stage.gc-hide-controls :is(.orbit-controls, .gc-carousel-controls, .gc-carousel-tabs, .gc-spatial-nav) { display: none !important; }
.gc-dialog-copy article img { max-width: 100%; height: auto; }

/* Closing or removing the last gallery modal releases the page automatically. */
:root:has(dialog:is(.gc-post-dialog,.gc-dialog,.gc-spiral-dialog):modal),
body:has(dialog:is(.gc-post-dialog,.gc-dialog,.gc-spiral-dialog):modal) {
  overflow: hidden !important;
  overscroll-behavior: none;
}
dialog:is(.gc-post-dialog,.gc-dialog,.gc-spiral-dialog) { overscroll-behavior: contain; }

.gc-stage.gc-display-only-cards :is(.gc-carousel-stage,.gc-spatial-canvas,.gc-card,.gc-carousel-card,.gc-spatial-card,.orbit-stage,.orbit-card,.orbit-webgl) { cursor: default; }
.gc-stage.gc-display-only-cards :is(.gc-card,.gc-carousel-card,.gc-spatial-card) a[href] { cursor: pointer; }
.gc-stage.gc-display-only-cards .reference-carousel-shell .spiral-carousel[data-allow-dragging="false"] :is(.orbit-stage,.orbit-card,.orbit-webgl) { cursor: default; }
`});var yo,bo=Q(()=>{yo=`.gc-post-dialog {
  color-scheme: light dark;
  --post-surface: var(--bdco-home-paper, light-dark(#fff, #101817));
  --post-ink: var(--bdco-home-ink, light-dark(#0c0d0e, #f3f9f7));
  --post-body: var(--bdco-home-body, light-dark(#465359, #c0cecb));
  --post-muted: var(--bdco-home-muted, light-dark(#5c6870, #b1c4c0));
  --post-line: var(--bdco-home-rule, light-dark(#c5cccf, #48615c));
  --post-accent: var(--bdco-home-accent, light-dark(#006f69, #71dfcf));
  --post-on-accent: var(--bdco-home-on-accent, light-dark(#fff, #10211f));
  --post-tint: var(--bdco-home-tint, light-dark(#e4f5f2, #1b302d));
  --post-gallery-surface: light-dark(#e9eaeb, #1b302d);
  --post-radius: 14px;
  --post-gutter: clamp(20px, 3.1vw, 42px);
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  inline-size: min(1140px, calc(100vw - 64px));
  max-inline-size: none;
  max-block-size: calc(100dvh - 56px);
  padding: 0;
  border: 0;
  border-radius: var(--post-radius);
  color: var(--post-ink);
  background: var(--post-surface);
  font: 400 16px/1.5 var(--body-font-font-family, "Albert Sans", system-ui, sans-serif);
  overflow: auto;
  overscroll-behavior: contain;
  box-shadow: 0 24px 58px #0c0d0e3d;
}

:root[data-bdco-review-theme="light"] .gc-post-dialog { color-scheme: light; }
:root[data-bdco-review-theme="dark"] .gc-post-dialog { color-scheme: dark; }

.gc-post-dialog::backdrop {
  background: light-dark(#0c0d0e80, #0009);
  backdrop-filter: blur(3px);
}

.gc-post-dialog *, .gc-post-dialog *::before, .gc-post-dialog *::after { box-sizing: border-box; }
.gc-post-dialog [hidden] { display: none !important; }

.gc-post-dialog .gc-post-toolbar {
  position: sticky;
  top: 0;
  z-index: 2;
  height: 0;
}

.gc-post-dialog button.gc-post-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 1px solid var(--post-line);
  border-radius: 50%;
  background: var(--post-surface);
  color: var(--post-ink);
  cursor: pointer;
  touch-action: manipulation;
}

.gc-post-dialog .gc-post-icon:hover {
  color: var(--post-accent);
  border-color: var(--post-accent);
}

.gc-post-dialog button.gc-post-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
}

.gc-post-dialog :is(button, a):focus-visible {
  outline: 2px solid var(--post-accent);
  outline-offset: 3px;
}

.gc-post-layout {
  display: grid;
  grid-template-columns: minmax(0, 36%) minmax(0, 1fr);
  grid-template-areas: "copy gallery";
  align-items: stretch;
}

.gc-post-dialog[data-without-gallery] .gc-post-layout {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "copy";
}

.gc-post-dialog[data-without-gallery]:not([data-desktop-layout="drawer"]) {
  inline-size: min(640px, calc(100vw - 64px));
}

.gc-post-copy {
  grid-area: copy;
  min-width: 0;
  align-self: center;
  padding: var(--post-padding, var(--post-gutter));
}

.gc-post-dialog[data-without-gallery] .gc-post-copy {
  padding-block-start: max(62px, var(--post-padding, var(--post-gutter)));
}

.gc-post-dialog h2.gc-post-title {
  margin: 0 0 16px;
  color: var(--post-ink);
  overflow-wrap: anywhere;
  font: 640 clamp(29px, 4.1vw, 54px)/1 var(--heading-font-font-family, "Albert Sans", system-ui, sans-serif);
  letter-spacing: -.06em;
}

.gc-post-reading { color: var(--post-body); overflow-wrap: anywhere; }
.gc-post-reading > div + div { margin-top: .65em; }
.gc-post-reading :is(p, ul, ol, blockquote, pre, figure, h2, h3, h4, h5, h6) { margin: 0 0 .55em; color: inherit; }
.gc-post-reading :is(h2, h3, h4, h5, h6) { font-size: 1.15em; line-height: 1.25; }
.gc-post-reading a, .gc-post-image-description a { color: var(--post-accent); text-decoration: underline; }
.gc-post-reading img { display: block; max-inline-size: 100%; block-size: auto; }
.gc-post-reading :is(table, pre) { display: block; overflow-x: auto; max-inline-size: 100%; }

.gc-post-dialog .gc-post-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.gc-post-dialog .gc-post-pills li {
  margin: 0;
  padding: 5px 9px;
  border-radius: 100px;
  background: var(--post-tint);
  color: var(--post-ink);
  font-size: 12px;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.gc-post-dialog .gc-post-categories li {
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--post-line);
}

.gc-post-pending {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  min-block-size: min(28rem, 65dvh);
  padding: 62px var(--post-gutter) 32px;
  text-align: center;
}
.gc-post-dialog[data-desktop-layout="drawer"] .gc-post-pending { min-block-size: min(36rem, 100dvh); }
.gc-post-status { margin: 0; color: var(--post-muted); font-size: 14px; }
.gc-post-spinner {
  inline-size: 28px;
  block-size: 28px;
  border: 2px solid var(--post-line);
  border-block-start-color: var(--post-accent);
  border-radius: 50%;
}
.gc-post-pending:not([data-loading]) .gc-post-spinner { display: none; }

@media (prefers-reduced-motion: no-preference) {
  .gc-post-dialog[data-reduced-motion="false"] .gc-post-spinner { animation: gc-post-spin .8s linear infinite; }
}
@keyframes gc-post-spin { to { transform: rotate(1turn); } }

.gc-post-dialog .gc-post-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
  margin: 20px 0 0;
  padding: 12px 27px;
  border-radius: 100px;
  color: var(--post-on-accent);
  background: var(--post-accent);
  font: 600 18px/1.2 var(--body-font-font-family, "Albert Sans", system-ui, sans-serif);
  letter-spacing: -.01em;
  text-decoration: none;
}
.gc-post-dialog .gc-post-link:hover { background: color-mix(in srgb, var(--post-accent) 88%, var(--post-ink)); }

.gc-post-gallery {
  grid-area: gallery;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 61px clamp(15px, 2.15vw, 26px) 21px;
  background: var(--post-gallery-surface);
}

.gc-post-figure { min-width: 0; margin: 0; }
.gc-post-image-well {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 64dvh;
  touch-action: pan-y pinch-zoom;
}
.gc-post-image { width: 100%; height: 100%; min-height: 0; display: block; object-fit: contain; user-select: none; -webkit-user-drag: none; }
.gc-post-image-description { padding: 5px 0 0; color: var(--post-body); font-size: 13px; overflow-wrap: anywhere; }
.gc-post-image-description > :first-child { margin-top: 0; }
.gc-post-image-description > :last-child { margin-bottom: 0; }

.gc-post-photo-nav, .gc-post-photo-label, .gc-post-step-buttons {
  display: flex;
  align-items: center;
  gap: 6px;
}
.gc-post-photo-nav { margin-top: 8px; justify-content: space-between; }
.gc-post-photo-label { flex-wrap: wrap; min-width: 0; color: var(--post-muted); font-size: 12px; }
.gc-post-photo-label strong { color: var(--post-ink); font-weight: 600; overflow-wrap: anywhere; }
.gc-post-counter { white-space: nowrap; font-variant-numeric: tabular-nums; }

.gc-post-thumbs {
  display: flex;
  gap: 5px;
  margin: 9px -4px -5px;
  padding: 5px 4px;
  overflow-x: auto;
  scrollbar-width: thin;
}
.gc-post-thumbs button {
  flex: 0 0 clamp(46px, 6vw, 76px);
  width: 0;
  padding: 2px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  opacity: .68;
  cursor: pointer;
}
.gc-post-thumbs button:is(:hover, [aria-current="true"]) { opacity: 1; }
.gc-post-thumbs button[aria-current="true"] { border-color: var(--post-accent); }
.gc-post-thumbs img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: contain; }

@media (min-width: 681px) {
  .gc-post-dialog[data-desktop-layout="drawer"] {
    inset: 0 0 0 auto;
    width: min(525px, 87vw);
    max-height: none;
    height: 100dvh;
    margin: 0;
    border-radius: 0;
  }
  .gc-post-dialog[data-desktop-layout="drawer"]::backdrop {
    background: light-dark(#0c0d0e50, #0008);
    backdrop-filter: blur(1.5px);
  }
  .gc-post-dialog[data-desktop-layout="drawer"] .gc-post-layout {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "copy" "gallery";
  }
  .gc-post-dialog[data-desktop-layout="drawer"][data-without-gallery] .gc-post-layout { grid-template-areas: "copy"; }
  .gc-post-dialog[data-desktop-layout="drawer"] .gc-post-copy { padding: max(58px, var(--post-padding, 24px)) var(--post-padding, 24px) 19px; }
  .gc-post-dialog[data-desktop-layout="drawer"] .gc-post-title { font-size: clamp(30px, 4.2vw, 48px); }
  .gc-post-dialog[data-desktop-layout="drawer"] .gc-post-gallery { padding: 0 var(--post-padding, 24px) 22px; background: var(--post-surface); }
  .gc-post-dialog[data-desktop-layout="drawer"] .gc-post-thumbs { display: none; }
}

@media (min-width: 681px) and (max-width: 900px) {
  .gc-post-dialog { inline-size: calc(100vw - 32px); }
  .gc-post-layout { grid-template-columns: minmax(0, 40%) minmax(0, 1fr); }
}

@media (max-width: 680px) {
  .gc-post-dialog, .gc-post-dialog[data-without-gallery]:not([data-desktop-layout="drawer"]) {
    inline-size: 100%;
    max-block-size: none;
    block-size: 100dvh;
    margin: 0;
    border-radius: 0;
  }
  .gc-post-layout {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "gallery" "copy";
  }
  .gc-post-copy { padding: var(--post-padding, 22px) var(--post-padding, 18px) max(30px, env(safe-area-inset-bottom)); }
  .gc-post-dialog h2.gc-post-title { font-size: clamp(30px, 9vw, 44px); margin-bottom: 13px; }
  .gc-post-gallery { padding: 61px 12px 8px; border-bottom: 1px solid var(--post-line); }
  .gc-post-dialog .gc-post-close { top: max(8px, env(safe-area-inset-top)); right: max(8px, env(safe-area-inset-right)); }
  .gc-post-dialog button.gc-post-icon { width: 44px; height: 44px; }
  .gc-post-dialog .gc-post-link { min-height: 54px; padding-inline: 18px; margin-top: 14px; }
  .gc-post-dialog .gc-post-thumbs { display: none; }
}

@media (prefers-reduced-motion: no-preference) {
  .gc-post-dialog[open][data-reduced-motion="false"] { animation: gc-post-enter 180ms ease-out; }
  @media (min-width: 681px) {
    .gc-post-dialog[open][data-reduced-motion="false"][data-desktop-layout="drawer"] {
      animation: gc-post-drawer-enter 240ms cubic-bezier(.2,.75,.25,1);
    }
  }
}
@keyframes gc-post-enter { from { opacity: .7; } to { opacity: 1; } }
@keyframes gc-post-drawer-enter { from { transform: translateX(100%); } to { transform: translateX(0); } }
`});var xo,vo=Q(()=>{xo=`/* Squarespace assigns complete color values to these inheritable section roles. */
.gc-embed[data-gc-color-source="section"] {
  --gc-section-surface: var(--siteBackgroundColor, var(--gc-custom-background));
  --gc-section-body: var(--paragraphMediumColor, var(--gc-custom-ink));
  --gc-section-heading: var(--headingMediumColor, var(--gc-section-body));
  --gc-section-action: var(--primaryButtonBackgroundColor, var(--gc-custom-accent));
  --gc-section-action-text: var(--primaryButtonTextColor, var(--gc-section-surface));
  --gc-section-nav: var(--list-section-carousel-arrow-background-color, var(--gc-section-action));
  --gc-section-nav-text: var(--list-section-carousel-arrow-color, var(--gc-section-action-text));
  --gc-section-card: var(--list-section-simple-card-color, var(--gc-section-surface));
  --gc-section-card-title: var(--list-section-simple-card-title-color, var(--gc-section-heading));
  --gc-section-card-body: var(--list-section-simple-card-description-color, var(--gc-section-body));
  --gc-section-card-link: var(--list-section-simple-card-description-link-color, var(--gc-section-card-title));
  --gc-section-card-button: var(--list-section-simple-card-button-background-color, var(--gc-section-action));
  --gc-section-card-button-text: var(--list-section-simple-card-button-text-color, var(--gc-section-action-text));
  --gc-section-line: color-mix(in srgb, var(--gc-section-body) 32%, transparent);
  --gc-line: var(--gc-section-line);
  --gc-spatial-line: var(--gc-section-line);
}

/* Text outside a painted card follows the Simple List's regular text roles. */
.user-items-list-section .gc-stage[data-gc-color-source="section"] {
  --gc-section-heading: var(--list-section-simple-title-color, var(--headingMediumColor, var(--gc-custom-ink)));
  --gc-section-body: var(--list-section-simple-description-color, var(--paragraphMediumColor, var(--gc-custom-ink)));
}

/* Keep the section's own color or image visible behind each layout. */
.gc-stage[data-gc-color-source="section"] :is(.gc-carousel, .gc-preset-showcase) {
  color: var(--gc-section-body);
  background: transparent;
}
.gc-stage[data-gc-color-source="section"] .gc-card,
.gc-stage.gc-stack[data-gc-color-source="section"] .gc-stack-slot .gc-card {
  background: var(--gc-section-card);
  color: var(--gc-section-card-body);
}
.gc-stage[data-gc-color-source="section"] .gc-card-media {
  background: var(--gc-section-card);
}
.gc-stage[data-gc-color-source="section"] .gc-card :is(.gc-card-title, .list-item-content__title) {
  color: var(--gc-section-card-title);
}
.gc-stage[data-gc-color-source="section"] .gc-card :is(.gc-card-description, .list-item-content__description) {
  color: var(--gc-section-card-body);
  opacity: 1;
}
.gc-stage[data-gc-color-source="section"] .gc-card .list-item-content__description a {
  color: var(--gc-section-card-link);
}
.gc-stage[data-gc-color-source="section"] .gc-card .list-item-content__button {
  background-color: var(--gc-section-card-button);
  color: var(--gc-section-card-button-text);
}

/* Each button and selected tab keeps its Squarespace background/text pair. */
.gc-stage[data-gc-color-source="section"] :is(.gc-carousel-arrow, .gc-carousel-playback, .gc-spatial-control, .orbit-arrow),
.gc-stage[data-gc-color-source="section"] .gc-carousel-tab.is-active,
.gc-stage[data-gc-color-source="section"] .gc-carousel-cursor {
  background: var(--gc-section-nav);
  border-color: var(--gc-section-nav);
  color: var(--gc-section-nav-text);
}
.gc-stage[data-gc-color-source="section"] :is(.gc-carousel-arrow, .gc-carousel-playback, .gc-spatial-control, .orbit-arrow):hover {
  background: var(--gc-section-nav);
  color: var(--gc-section-nav-text);
  border-color: currentColor;
}
.gc-stage[data-gc-color-source="section"] .gc-carousel-dot {
  background: color-mix(in srgb, var(--gc-section-body) 26%, var(--gc-section-surface));
  color: var(--gc-section-body);
}
.gc-stage[data-gc-color-source="section"] .gc-preset-showcase .gc-carousel-card {
  border-color: var(--gc-section-line);
}
.gc-stage[data-gc-color-source="section"] .gc-preset-showcase .gc-carousel-card.is-active {
  border-color: var(--gc-section-nav);
}
.gc-stage[data-gc-color-source="section"] .gc-preset-showcase .is-active .gc-card-copy {
  --gc-section-card-title: var(--gc-section-nav-text);
  --gc-section-card-body: var(--gc-section-nav-text);
  --gc-section-card-link: var(--gc-section-nav-text);
  background: var(--gc-section-nav);
  color: var(--gc-section-nav-text);
}
.gc-stage[data-gc-color-source="section"] .gc-preset-timed .gc-carousel-card {
  --gc-timed-scrim: var(--gc-section-card);
}
.gc-stage.gc-spatial[data-gc-color-source="section"] .gc-card-copy {
  background: var(--gc-section-card);
  color: var(--gc-section-card-body);
}
.gc-stage.gc-wall[data-gc-color-source="section"] .gc-spatial-canvas::after {
  background: linear-gradient(0deg, var(--gc-section-surface), transparent 15% 85%, var(--gc-section-surface));
}
.gc-stage[data-gc-color-source="section"] :is(.gc-spiral-caption, .gc-ring-label) {
  color: var(--gc-section-heading);
}

/* showModal() promotes the element visually while preserving its section ancestry. */
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] {
  --viewer-ink: var(--gc-section-body);
  --viewer-muted: var(--gc-section-body);
  background: var(--gc-section-surface);
  color: var(--gc-section-body);
  border-color: var(--gc-section-line);
  scrollbar-color: var(--gc-section-line) var(--gc-section-surface);
}
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] :is(h2, .project-title) {
  color: var(--gc-section-heading);
}
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] :is(.gc-dialog-count, .project-summary, .project-frame-label) {
  color: var(--gc-section-body);
}
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] :is(.gc-dialog-media, .project-gallery) {
  background: var(--gc-section-card);
}
.gc-spiral-dialog[data-gc-color-source="section"] .project-topbar {
  background: var(--gc-section-surface);
  border-color: var(--gc-section-line);
}
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] :is(.gc-dialog-close, .project-icon-button) {
  color: var(--gc-section-nav-text);
  background: var(--gc-section-nav);
  border-color: var(--gc-section-nav);
}
:is(.gc-dialog,.gc-spiral-dialog)[data-gc-color-source="section"] a {
  color: var(--gc-section-body);
  text-decoration: underline;
}
`});var ko,wo=Q(()=>{ko=`/* Simple List headings, descriptions and CTAs keep their original Squarespace
   selectors. These rules style text generated by the gallery itself. */
.gc-embed.gc-stage[data-gc-type-source="native"] :is(.gc-card-title, .gc-ring-label, .gc-spiral-caption),
.gc-dialog[data-gc-type-source="native"] h2,
.gc-spiral-dialog[data-gc-type-source="native"] .project-title {
  font-family: var(--heading-font-font-family, inherit);
  font-style: var(--heading-font-font-style, normal);
  font-weight: var(--heading-font-font-weight, inherit);
  font-size: var(--heading-4-size, 1.2em);
  line-height: var(--heading-font-line-height, normal);
  letter-spacing: var(--heading-font-letter-spacing, normal);
  text-transform: var(--heading-font-text-transform, none);
}

.gc-embed.gc-stage[data-gc-type-source="native"] :is(
  .gc-card-description, .gc-carousel-tab, .gc-carousel-cursor,
  .gc-spatial-count, .gc-spatial-playback, .gc-ring-center
),
.gc-dialog[data-gc-type-source="native"],
.gc-spiral-dialog[data-gc-type-source="native"],
.gc-dialog[data-gc-type-source="native"] :is(.gc-dialog-close, p),
.gc-spiral-dialog[data-gc-type-source="native"] :is(.project-frame-label, .project-summary, .gc-spiral-source-link) {
  font-family: var(--body-font-font-family, inherit);
  font-style: var(--body-font-font-style, normal);
  font-weight: var(--body-font-font-weight, inherit);
  font-size: var(--small-text-size, 1em);
  line-height: var(--body-font-line-height, normal);
  letter-spacing: var(--body-font-letter-spacing, normal);
  text-transform: var(--body-font-text-transform, none);
}

.gc-embed.gc-stage[data-gc-type-source="native"] .gc-carousel-counter {
  font-family: var(--heading-font-font-family, inherit);
  font-weight: var(--heading-font-font-weight, inherit);
  letter-spacing: var(--heading-font-letter-spacing, normal);
}

.gc-dialog[data-gc-type-source="native"] h2,
.gc-spiral-dialog[data-gc-type-source="native"] .project-title {
  font-size: var(--heading-2-size, var(--heading-4-size, 1.2em));
}
.gc-dialog[data-gc-type-source="native"] .gc-dialog-copy,
.gc-dialog[data-gc-type-source="native"] .gc-dialog-copy p:not(.gc-dialog-count),
.gc-spiral-dialog[data-gc-type-source="native"] .project-summary {
  font-size: var(--normal-text-size, 1em);
}
`});var Co,So=Q(()=>{Co=`.gc-carousel {
  position: relative;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  color: inherit;
  container: gc-carousel / inline-size;
}
.gc-carousel *, .gc-carousel *::before, .gc-carousel *::after { box-sizing: border-box; }
.gc-carousel button { font: inherit; -webkit-tap-highlight-color: transparent; }
.gc-carousel-stage {
  position: relative;
  display: grid;
  align-items: center;
  width: 100%;
  min-height: var(--gc-stage-height, 0px);
  padding-block: var(--gc-carousel-shadow-room, clamp(28px, 4cqw, 52px));
  overflow: hidden;
  /* Focusing a native CTA or returning from a modal must not scroll the mask. */
  overflow: clip;
  perspective: 1400px;
  touch-action: pan-y pinch-zoom;
  cursor: grab;
}
.gc-carousel-stage.is-dragging, .gc-carousel-stage.is-dragging * { cursor: grabbing !important; }
.gc-carousel:is(.gc-preset-arc, .gc-preset-arc-tabs, .gc-preset-showcase) .gc-carousel-stage {
  --gc-sweep-shadow: var(--gc-carousel-shadow-room, 40px);
  padding-block-start: calc(var(--gc-sweep-above, 0px) + var(--gc-sweep-shadow));
  padding-block-end: calc(var(--gc-sweep-below, 0px) + var(--gc-sweep-shadow));
  /* Match the real card center after reserving different amounts above/below. */
  perspective-origin: 50% calc(50% + (var(--gc-sweep-above, 0px) - var(--gc-sweep-below, 0px)) / 2);
}
.gc-stage[data-gc-shadow="none"] { --gc-carousel-shadow-room: 14px; }
.gc-stage[data-gc-shadow="soft"] { --gc-carousel-shadow-room: 30px; }
.gc-stage[data-gc-shadow="deep"] { --gc-carousel-shadow-room: 54px; }
/* Overlap real cards in flow: the tallest caption and CTA reserve their
   natural height as images, fonts, card width and Squarespace styles change. */
.gc-carousel .gc-carousel-track { display: grid; align-items: center; min-width: 0; pointer-events: none; }
.gc-carousel .gc-carousel-card {
  position: relative;
  grid-area: 1 / 1;
  justify-self: left;
  display: block;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--gc-card-radius, 14px);
  background: var(--gc-card-background, #f0efeb);
  color: var(--gc-card-color, #1d1d1b);
  text-align: left;
  cursor: pointer;
  transform-origin: center;
  pointer-events: auto;
  user-select: none;
  backface-visibility: hidden;
  will-change: transform;
  box-shadow: 0 3px 18px rgb(0 0 0 / 6%);
}
.gc-carousel .gc-card-media {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #d8d7d1;
}
.gc-carousel .gc-card-media img { display: block; width: 100%; height: 100%; pointer-events: none; }
.gc-carousel .gc-card-copy { padding: 18px 22px; overflow-wrap: anywhere; }
.gc-carousel .gc-card-title { margin: 0; font-size: clamp(16px, 2.2vw, 24px); font-weight: 550; line-height: 1.15; }
.gc-carousel .gc-card-description p, .gc-carousel .gc-card-description { margin: 10px 0 0; font-size: 14px; line-height: 1.45; }
.gc-carousel .gc-card-title:empty, .gc-carousel .gc-card-copy:empty { display: none; }
.gc-carousel .gc-carousel-controls {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: 8px clamp(16px, 3vw, 44px) 24px;
}
.gc-carousel-counter { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; font-size: 20px; line-height: 1; }
.gc-carousel-divider { opacity: .5; }
.gc-carousel-arrows { display: flex; gap: 8px; margin-left: auto; }
.gc-preset-arc .gc-carousel-controls, .gc-preset-arc-tabs .gc-carousel-controls { gap: 8px; }
.gc-carousel-arrow, .gc-carousel-playback {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  padding: 0;
  border: 1px solid currentColor;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
  line-height: 1;
  transition: background .18s, color .18s, opacity .18s;
}
.gc-carousel button[hidden] { display: none; }
.gc-carousel button:disabled { opacity: .25; cursor: default; }
.gc-carousel button:focus-visible, .gc-carousel-stage:focus-visible { outline: 3px solid var(--gc-accent, #7456f6); outline-offset: 5px; }
.gc-carousel-arrow:hover:not(:disabled), .gc-carousel-playback:hover { background: rgb(127 127 127 / 13%); }
.gc-carousel-tabs {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: flex-start;
  gap: 5px;
  max-width: 100%;
  padding: 20px 16px 10px;
  overflow-x: auto;
  scrollbar-width: thin;
}
.gc-carousel .gc-carousel-tab {
  flex: 0 0 auto;
  max-width: 260px;
  overflow: hidden;
  padding: 11px 18px;
  border: 0;
  border-radius: 99px;
  background: transparent;
  color: inherit;
  font-size: 14px;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
.gc-carousel-tab.is-active { background: #23231f; color: #fff; }
.gc-carousel-tab:first-child { margin-left: auto; }
.gc-carousel-tab:last-child { margin-right: auto; }
.gc-carousel .gc-choice-dots { gap: 0; }
.gc-choice-dot:first-child { margin-left: auto; }
.gc-choice-dot:last-child { margin-right: auto; }
.gc-carousel .gc-choice-dot {
  display: grid; flex: none; place-items: center; width: 32px; height: 32px;
  border: 0; padding: 0; border-radius: 50%; cursor: pointer; color: inherit; background: transparent;
}
.gc-choice-dot::before {
  content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; opacity: .4;
}
.gc-choice-dot.is-active::before { width: 11px; height: 11px; opacity: 1; }
.gc-carousel-cursor {
  position: absolute;
  z-index: 1500;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #252521;
  color: #fff;
  font-size: 12px;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(.8);
  opacity: 0;
  transition: opacity .15s, transform .15s;
}
.gc-carousel-stage.has-pointer .gc-carousel-cursor { opacity: 1; transform: translate(-50%, -50%) scale(1); }
.gc-carousel-stage.is-dragging .gc-carousel-cursor { transform: translate(-50%, -50%) scale(.85); }
.gc-carousel-sr { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; padding: 0 !important; margin: -1px !important; border: 0 !important; }

/* The offset active image leaves a quiet rail for count and navigation. */
.gc-preset-infinite .gc-carousel-stage::after {
  content: '';
  position: absolute;
  z-index: 1100;
  inset: 0 auto 0 0;
  width: 30%;
  pointer-events: none;
  background: linear-gradient(90deg, var(--gc-background, #f5f4f0) 8%, transparent);
}
.gc-preset-infinite .gc-carousel-controls { position: absolute; inset: 0 auto 0 0; width: 29%; padding: 28px; pointer-events: none; display: block; }
.gc-preset-infinite .gc-carousel-counter { position: absolute; top: 20%; left: 28px; font-size: clamp(28px, 4.5vw, 62px); letter-spacing: -.06em; }
.gc-preset-infinite .gc-carousel-arrows { position: absolute; bottom: 19%; left: 28px; pointer-events: auto; }
.gc-preset-infinite .gc-carousel-playback { position: absolute; bottom: 19%; left: calc(44px + 2 * var(--gc-control-size, 44px)); pointer-events: auto; }
.gc-preset-infinite .gc-card-title, .gc-preset-arc .gc-card-title { font-size: 15px; }
.gc-preset-infinite .gc-card-copy, .gc-preset-arc .gc-card-copy { padding: 13px 16px; }
.gc-preset-arc .gc-carousel-stage::before, .gc-preset-arc-tabs .gc-carousel-stage::before {
  content: '';
  position: absolute;
  left: 50%;
  top: calc(50% + (var(--gc-sweep-above, 0px) - var(--gc-sweep-below, 0px)) / 2);
  width: 130%;
  height: 145%;
  border: 1px dashed currentColor;
  border-radius: 50%;
  transform: translateX(-50%);
  opacity: .09;
  pointer-events: none;
}
.gc-preset-arc-tabs .gc-card-media { aspect-ratio: 4 / 3; }
.gc-preset-arc-tabs .gc-card-copy { min-height: 88px; }
.gc-preset-arc-tabs .gc-carousel-card.is-active { box-shadow: 0 10px 40px rgb(0 0 0 / 12%); }
.gc-preset-showcase { background: var(--gc-showcase-background, #20201e); color: #f6f5ef; }
.gc-preset-showcase .gc-carousel-stage { perspective: 1500px; }
.gc-preset-showcase .gc-carousel-card { border: 5px solid #3b3b35; border-radius: var(--gc-card-radius, 8px); background: #30302b; color: #f3f3ed; }
.gc-preset-showcase .gc-carousel-card.is-active { border-color: var(--gc-accent, #b5f65c); }
.gc-preset-showcase .gc-carousel-card.is-active .gc-card-copy { background: var(--gc-accent, #b5f65c); color: #171913; }
.gc-preset-showcase .gc-card-copy { padding: 12px 14px; }
.gc-preset-showcase .gc-card-title { font-size: 16px; }
.gc-preset-showcase .gc-carousel-counter { opacity: .65; }

.gc-preset-timed .gc-card-media { grid-area: 1 / 1; align-self: stretch; aspect-ratio: 16 / 10; }
.gc-preset-timed .gc-carousel-card { display: grid; container: gc-timed-card / inline-size; background: #25251f; color: white; }
.gc-preset-timed .gc-carousel-card .gc-card-copy {
  grid-area: 1 / 1;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-self: stretch;
  padding: clamp(20px, 5cqw, 48px);
  padding-inline-end: 44%;
  --gc-timed-shade: color-mix(in srgb, var(--gc-timed-scrim, #171717) 88%, transparent);
  background: linear-gradient(90deg, var(--gc-timed-shade) 0% 52%, transparent 82%);
}
@container gc-timed-card (max-width: 480px) {
  .gc-preset-timed .gc-carousel-card .gc-card-copy {
    --gc-timed-photo-top: clamp(92px, 36cqw, 152px);
    justify-content: flex-end;
    padding: var(--gc-timed-photo-top) clamp(16px, 6cqw, 28px) clamp(16px, 6cqw, 28px);
    background: linear-gradient(180deg, transparent 0 calc(var(--gc-timed-photo-top) / 2), var(--gc-timed-shade) var(--gc-timed-photo-top));
  }
}
.gc-preset-timed .gc-card-title { max-width: 90%; font-size: clamp(23px, 4vw, 48px); letter-spacing: -.035em; }
.gc-preset-timed .gc-card-description p, .gc-preset-timed .gc-card-description { max-width: 38ch; font-size: clamp(13px, 1.8vw, 18px); line-height: 1.4; }
.gc-preset-timed .gc-carousel-controls { display: grid; grid-template-columns: 1fr auto 1fr; }
.gc-preset-timed .gc-carousel-counter { display: none; }
.gc-preset-timed .gc-carousel-arrows { margin: 0; justify-self: start; }
.gc-preset-timed .gc-carousel-playback { justify-self: end; }
.gc-carousel-pagination { display: flex; align-items: center; justify-content: center; gap: 9px; min-height: 32px; }
.gc-carousel-dot {
  position: relative;
  width: 9px;
  height: 9px;
  padding: 0;
  border: 0;
  border-radius: 99px;
  background: #a3a3a0;
  color: #171715;
  cursor: pointer;
  transition: width .28s;
}
.gc-carousel-dot::before { content: ''; position: absolute; inset: -10px -4px; }
.gc-carousel-dot.is-active { width: 52px; }
.gc-carousel-dot-fill { position: absolute; inset: 0; border-radius: inherit; background: currentColor; transform: scaleX(0); transform-origin: left; pointer-events: none; }
.gc-reduced-motion .gc-carousel-dot.is-active .gc-carousel-dot-fill { transform: scaleX(1) !important; }
.gc-reduced-motion *, .gc-reduced-motion *::before { transition-duration: 0s !important; }
@media (max-width: 660px) {
  .gc-carousel-tabs { justify-content: flex-start; padding: 16px 14px 8px; scroll-padding-inline: 14px; }
  .gc-carousel-tab:first-child { margin-left: 0; }
  .gc-carousel-tab:last-child { margin-right: 0; }
  .gc-carousel .gc-carousel-tab { padding: 10px 14px; font-size: 13px; }
  .gc-carousel .gc-card-copy { padding: 14px 16px; }
  .gc-carousel .gc-card-description p, .gc-carousel .gc-card-description { font-size: 12px; }
  .gc-carousel .gc-card-title { font-size: 18px; }
  .gc-carousel-controls { gap: 12px; }
  .gc-preset-infinite .gc-carousel-stage::after { display: none; }
  .gc-preset-infinite .gc-carousel-controls { position: relative; inset: auto; width: 100%; display: flex; padding: 4px 18px 22px; }
  .gc-preset-infinite .gc-carousel-counter, .gc-preset-infinite .gc-carousel-arrows, .gc-preset-infinite .gc-carousel-playback { position: static; }
  .gc-preset-infinite .gc-carousel-counter { font-size: 25px; }
  .gc-preset-infinite .gc-carousel-arrows { margin-left: auto; }
  .gc-preset-timed .gc-carousel-controls { column-gap: 12px; padding-inline: 16px; }
  .gc-preset-timed .gc-carousel-arrows { gap: 4px; }
  .gc-preset-timed .gc-carousel-pagination { gap: 6px; }
  .gc-preset-timed .gc-carousel-dot { width: 6px; height: 6px; }
  .gc-preset-timed .gc-carousel-dot.is-active { width: 32px; }
  .gc-preset-timed .gc-card-title { font-size: 24px; }
}
@container gc-carousel (max-width: 660px) {
  .gc-carousel-tabs { padding: 16px 14px 8px; scroll-padding-inline: 14px; }
  .gc-carousel .gc-carousel-tab { padding: 10px 14px; font-size: 13px; }
  .gc-carousel-tab:first-child { margin-left: 0; }
  .gc-carousel-tab:last-child { margin-right: 0; }
  .gc-carousel .gc-card-copy { padding: 14px 16px; }
  .gc-carousel .gc-card-description p, .gc-carousel .gc-card-description { font-size: 12px; }
  .gc-carousel .gc-card-title { font-size: 18px; }
  .gc-carousel-controls { gap: 12px; }
  .gc-preset-infinite .gc-carousel-stage::after { display: none; }
  .gc-preset-infinite .gc-carousel-controls { position: relative; inset: auto; width: 100%; display: flex; padding: 4px 18px 22px; }
  .gc-preset-infinite .gc-carousel-counter, .gc-preset-infinite .gc-carousel-arrows, .gc-preset-infinite .gc-carousel-playback { position: static; }
  .gc-preset-infinite .gc-carousel-counter { font-size: 25px; }
  .gc-preset-infinite .gc-carousel-arrows { margin-left: auto; }
  .gc-preset-timed .gc-carousel-controls { column-gap: 12px; padding-inline: 16px; }
  .gc-preset-timed .gc-carousel-arrows { gap: 4px; }
  .gc-preset-timed .gc-carousel-pagination { gap: 6px; }
  .gc-preset-timed .gc-carousel-dot { width: 6px; height: 6px; }
  .gc-preset-timed .gc-carousel-dot.is-active { width: 32px; }
  .gc-preset-timed .gc-card-title { font-size: 24px; }
}
@media (hover: none) { .gc-carousel-cursor { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .gc-carousel *, .gc-carousel *::before { transition-duration: 0s !important; }
  .gc-carousel-cursor { display: none; }
}

.gc-carousel-stage[data-allow-dragging="false"] { cursor: auto; touch-action: auto; }
`});var Ao,Mo=Q(()=>{Ao=`.gc-spatial {
  position: relative;
  min-width: 0;
  isolation: isolate;
  --gc-spatial-ink: #20241f;
  --gc-spatial-surface: #f5f6f2;
  --gc-spatial-line: rgba(32, 36, 31, .18);
  color: var(--gc-spatial-ink);
  background: var(--gc-spatial-surface);
  border-radius: 24px;
  overflow: hidden;
}

.gc-spatial .gc-spatial-canvas {
  position: relative;
  width: 100%;
  height: var(--gc-spatial-height, 620px);
  min-height: 280px;
  overflow: hidden;
  perspective: 1100px;
  perspective-origin: 50% 50%;
  touch-action: pan-y;
  cursor: grab;
  -webkit-user-select: none;
  user-select: none;
}

.gc-spatial .gc-spatial-canvas.is-dragging,
.gc-spatial .gc-spatial-canvas.is-dragging * { cursor: grabbing !important; }

.gc-spatial .gc-spatial-native-track { box-sizing: border-box; list-style: none; }
.gc-spatial .gc-spatial-native-track > .gc-spatial-position {
  position: absolute;
  box-sizing: border-box;
  min-width: 0;
  max-width: none;
  max-height: none;
  list-style: none;
}

.gc-spatial .gc-spatial-position {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: 50% 50%;
  translate: -50% -50%;
  margin: 0;
  transform-style: preserve-3d;
  will-change: transform;
}

.gc-spatial .gc-spatial-card {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  container-type: inline-size;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--gc-spatial-radius, 18px);
  overflow: hidden;
  color: inherit;
  background: #dddeda;
  box-shadow: 0 3px 12px rgba(0, 0, 0, .08);
  cursor: pointer;
  text-align: left;
  font: inherit;
  transform-style: preserve-3d;
  -webkit-tap-highlight-color: transparent;
}

.gc-spatial .gc-spatial-card:focus-visible {
  outline: 3px solid var(--gc-accent, #dfff79);
  outline-offset: 5px;
}

.gc-spatial .gc-spatial-card .gc-card-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  aspect-ratio: auto;
  overflow: hidden;
  border-radius: inherit;
}

.gc-spatial .gc-spatial-card img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: var(--gc-spatial-fit, cover);
  border-radius: inherit;
  pointer-events: none;
  -webkit-user-drag: none;
}

.gc-spatial .gc-spatial-card .gc-card-copy {
  position: absolute;
  inset: auto 0 0;
  z-index: 1;
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  max-height: 45%;
  padding: clamp(2px, 2cqi, 7px) clamp(4px, 5cqi, 14px);
  margin: 0;
  overflow: hidden;
  color: #fff;
  background: linear-gradient(transparent, rgba(0, 0, 0, .76));
  pointer-events: none;
}

.gc-spatial .gc-spatial-card .gc-card-copy:empty { display: none; }
.gc-spatial .gc-spatial-card .list-item-content__text-wrapper { width: 100%; min-width: 0; }
.gc-spatial.gc-stage .gc-spatial-card :is(.gc-card-title, .list-item-content__title) {
  display: block;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  color: var(--gc-section-card-title, inherit);
  /* Native headings retain their Site Styles font. Only the tile label is compact. */
  font-size: clamp(10px, 7cqi, 16px) !important;
  line-height: 1.2 !important;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gc-spatial .gc-spatial-nav {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  min-height: 68px;
  padding: 0 20px 18px;
}

.gc-spatial .gc-spatial-control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--gc-spatial-line);
  border-radius: 50%;
  color: inherit;
  background: transparent;
  font: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  transition: background-color .16s, color .16s;
}

.gc-spatial .gc-spatial-control:hover:not(:disabled) { background: var(--gc-spatial-ink); color: var(--gc-spatial-surface); }
.gc-spatial .gc-spatial-control:focus-visible { outline: 3px solid var(--gc-accent, #739530); outline-offset: 3px; }
.gc-spatial .gc-spatial-control:disabled { opacity: .3; cursor: default; }
.gc-spatial .gc-spatial-count { min-width: 67px; text-align: center; font: 11px/1.2 ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; letter-spacing: .07em; }
.gc-spatial .gc-spatial-empty { position: absolute; inset: 45% 20px auto; margin: 0; text-align: center; opacity: .65; }
.gc-spatial .gc-spatial-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

.gc-wall {
  --gc-spatial-ink: #f8f9f3;
  --gc-spatial-surface: #101310;
  --gc-spatial-line: rgba(255, 255, 255, .25);
}

.gc-wall .gc-spatial-canvas { perspective: 1000px; }
.gc-wall .gc-spatial-canvas::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 10000;
  pointer-events: none;
  background: linear-gradient(0deg, #101310 0%, transparent 15%, transparent 85%, #101310 100%);
}
.gc-wall .gc-spatial-card { background: #282d27; box-shadow: 0 12px 28px rgba(0, 0, 0, .3); }
.gc-wall .gc-spatial-card .gc-card-copy { opacity: 0; transition: opacity .16s; }
.gc-wall .gc-spatial-card:hover .gc-card-copy,
.gc-wall .gc-spatial-card:focus-within .gc-card-copy { opacity: 1; }
.gc-wall .gc-spatial-position { transition: opacity .12s; }

.gc-ring .gc-spatial-canvas { perspective: 1400px; }
.gc-ring .gc-spatial-card { border-radius: min(var(--gc-spatial-radius, 18px), 8px); box-shadow: 0 3px 7px rgba(20, 25, 18, .12); }
.gc-ring .gc-ring-center {
  position: absolute;
  top: var(--gc-ring-label-y);
  left: 50%;
  transform: translate(-50%, -50%);
  width: var(--gc-ring-label-width);
  pointer-events: none;
  text-align: center;
  overflow-wrap: anywhere;
  color: var(--gc-spatial-ink);
  opacity: .55;
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.gc-ring .gc-ring-center.is-below {
  position: static;
  transform: none;
  width: auto;
  padding: 0 20px 12px;
}
.gc-ring .gc-ring-label { display: block; margin-bottom: 10px; font-size: clamp(12px, 1.4vw, 19px); line-height: 1.3; letter-spacing: 0; text-transform: none; }
.gc-ring .gc-ring-label[hidden] { display: none; }

.gc-angled .gc-spatial-canvas { perspective: 1200px; }
.gc-angled .gc-spatial-card { box-shadow: 3px 7px 18px rgba(0, 0, 0, .11); }
.gc-angled .gc-spatial-card .gc-card-copy { opacity: 0; transition: opacity .18s; }
.gc-angled .gc-spatial-card:hover .gc-card-copy,
.gc-angled .gc-spatial-card:focus-within .gc-card-copy { opacity: 1; }

.gc-spatial.gc-spatial-reduced .gc-spatial-canvas {
  display: flex;
  align-items: center;
  --gc-reduced-gutter: max(0px, calc((100% - min(var(--gc-spatial-card-width), 72%)) / 2));
  gap: var(--gc-spatial-gap, 20px);
  padding: 20px var(--gc-reduced-gutter);
  box-sizing: border-box;
  overflow-x: auto;
  overflow-y: hidden;
  perspective: none;
  scroll-snap-type: x proximity;
  touch-action: pan-x pan-y;
  cursor: auto;
}
.gc-spatial-reduced .gc-spatial-canvas[data-gc-native-track] {
  gap: var(--gc-spatial-gap, 20px) !important;
  padding-inline: var(--gc-reduced-gutter) !important;
}
.gc-spatial.gc-spatial-reduced .gc-spatial-position {
  position: relative;
  flex: 0 0 auto;
  top: auto;
  left: auto;
  translate: none;
  transform: none !important;
  will-change: auto;
  scroll-snap-align: center;
}
.gc-spatial.gc-spatial-reduced .gc-spatial-card { transform: none !important; }
.gc-spatial.gc-spatial-reduced .gc-spatial-card .gc-card-copy { display: block; opacity: 1; }
.gc-spatial.gc-spatial-reduced .gc-spatial-card .gc-card-copy:empty { display: none; }
.gc-spatial.gc-spatial-reduced .gc-spatial-canvas::after { display: none; }
.gc-spatial.gc-spatial-reduced * { transition: none !important; }

@media (hover: none) {
  .gc-wall .gc-spatial-card.is-selected .gc-card-copy,
  .gc-angled .gc-spatial-card.is-selected .gc-card-copy { opacity: 1; }
}

@media (max-width: 600px) {
  .gc-spatial { border-radius: 16px; }
  .gc-spatial .gc-spatial-canvas { height: min(var(--gc-spatial-height, 620px), 68svh); min-height: 290px; }
  .gc-spatial .gc-spatial-nav { min-height: 64px; padding-bottom: 14px; gap: 12px; }
  .gc-wall .gc-spatial-canvas { perspective: 850px; }
}

@media (prefers-reduced-motion: reduce) {
  .gc-spatial *, .gc-spatial *::before, .gc-spatial *::after { transition: none !important; scroll-behavior: auto !important; }
}

.gc-spatial .gc-spatial-canvas.gc-drag-disabled { cursor: default; touch-action: auto; overflow-x: hidden; }
`});function ot(t){return["infinite","arc","arc-tabs","showcase","timed"].includes(t)}function Jt(t,e){let a=ot(e.preset??t.preset),r=a===ot(t.preset)?t.stageHeight:a?0:590;return{...e.preset==="spiral"?Je:{},...t,...e,stageHeight:e.stageHeight??r}}function Po(t){return!t||t==="stack"?"common":t==="spiral"?"spiral":["wall","ring","angled"].includes(t)?"spatial":"carousel"}function Eo(t){let e=document.getElementById("gc-runtime-css");e||(e=document.createElement("style"),e.id="gc-runtime-css",e.textContent=[mo,xo,ko,yo].join(`
`),document.head.append(e));let a=Po(t);if(a==="common")return()=>{};let r=`gc-runtime-${a}-css`,i=document.getElementById(r);i||(i=document.createElement("style"),i.id=r,a==="carousel"?i.textContent=Co:a==="spatial"?i.textContent=Ao:i.textContent=[$a,Ra,Ua,Xa].join(`
`),e.after(i)),i.dataset.gcOwners=String(Number(i.dataset.gcOwners||0)+1);let o=!1;return()=>{if(o)return;o=!0;let n=Number(i.dataset.gcOwners)-1;n>0?i.dataset.gcOwners=String(n):i.remove()}}function Tr(t){let e=document.createElement("template");return e.innerHTML=t||"",e.content.textContent||""}function Lo(t,e,a={},r=null){let i=Jt({...at,...wt(a.preset??at.preset,a)},a),o=null,n=null,c=null,s=null,p=0,u=0,h,w,k;t.classList.add("gc-stage"),t.setAttribute("role","region"),t.setAttribute("aria-label","Gallery preview");function f(){n&&(c?.destroy(),c=null,n.close(),n.remove(),n=null,o?.setSuspended?.(!1),s?.focus({preventScroll:!0}))}function E(b,C){if(i.clickAction==="none"||i.clickAction==="source"&&!b.link)return;if(i.clickAction==="link"||i.clickAction==="source"){let W=gt(b.link);W&&window.open(W,"_blank","noopener,noreferrer");return}let L=document.activeElement;if(n&&f(),s=L,b.postUrl){c=Yi(b.postUrl,D(),f),n=c.dialog,A(),c.load();return}n=document.createElement("dialog"),n.className="gc-dialog"+(i.preset==="showcase"?" gc-dialog-drawer":""),n.setAttribute("aria-label",b.title||"Image preview");let F=document.createElement("button");F.className="gc-dialog-close",F.type="button",F.textContent="Close \xD7",F.addEventListener("click",f);let G=document.createElement("div");G.className="gc-dialog-content";let Y=document.createElement("div");Y.className="gc-dialog-media",b.src&&i.popupImage!==!1&&(Y.append(wi(b)),G.append(Y));let I=document.createElement("div");if(I.className="gc-dialog-copy",b.title&&i.popupTitle!==!1){let W=document.createElement("h2");W.textContent=b.title,I.append(W)}if(b.description&&i.popupDescription!==!1){let W=document.createElement("div");W.innerHTML=Xt(b.description),I.append(W)}if(b.link&&i.popupButton!==!1){let W=document.createElement("a");W.href=gt(b.link),W.textContent=b.buttonLabel||"Open link",W.target="_blank",W.rel="noopener noreferrer",I.append(W)}let j=document.createElement("p");j.className="gc-dialog-count",j.textContent=`${C+1} / ${e.length}`,I.append(j),G.append(I),n.append(F,G),A(),Vt(Y.querySelector("img")),F.focus()}function A(){Mi(t,n),n.showModal(),o?.setSuspended?.(!0),n.addEventListener("cancel",b=>{b.preventDefault(),f()}),n.addEventListener("click",b=>{if(b.target===n){let C=n.getBoundingClientRect();(b.clientX<C.left||b.clientX>C.right||b.clientY<C.top||b.clientY>C.bottom)&&f()}})}function x(b,C,L={}){if(L={...L,description:i.showDescription},r)return r.makeCard(b,C,L,i,E);let F=i.showButton&&b.buttonLabel&&gt(b.link),G=!!F,Y=document.createElement(G?"div":"button");G?(Y.tabIndex=0,Y.setAttribute("role","group")):Y.type="button",Y.className="gc-card",Y.setAttribute("aria-label",b.title||`Image ${C+1}`);let I=document.createElement("span");I.className="gc-card-media",b.src&&i.showImage!==!1&&(I.append(wi(b)),Y.append(I));let j=document.createElement("span");if(j.className="gc-card-copy",L.caption!==!1&&i.showTitles&&b.title){let B=document.createElement("span");B.className="gc-card-title",B.textContent=b.title,j.append(B)}if(L.description&&b.description){let B=document.createElement("span");B.className="gc-card-description",B.textContent=Tr(b.description),j.append(B)}if(G){let B=document.createElement("a");B.className="gc-card-button",B.href=F,B.textContent=b.buttonLabel,j.append(B)}j.childNodes.length&&Y.append(j);let W=()=>{(i.clickAction!=="source"||!b.buttonLabel)&&E(b,C)};return Y.addEventListener("click",B=>{B.target.closest("a")||W()}),G&&Y.addEventListener("keydown",B=>{B.target===Y&&["Enter"," "].includes(B.key)&&(B.preventDefault(),W())}),Y}function l(b,C,L){let F=x(b,C,L);if(i.aspectRatio==="original"){let G=F.querySelector(".gc-card-media img");if(G){let Y=(j,W)=>{j>0&&W>0&&F.style.setProperty("--gc-original-ratio",j+" / "+W)},I=G.dataset.imageDimensions?.split("x").map(Number);I?.length===2?Y(...I):G.naturalWidth?Y(G.naturalWidth,G.naturalHeight):G.addEventListener("load",()=>Y(G.naturalWidth,G.naturalHeight),{once:!0})}}return F}let m=matchMedia("(prefers-reduced-motion: reduce)"),T=matchMedia("(max-width: 660px)");function D(){let b={...Ui(t,i),reducedMotion:i.reducedMotion||m.matches};if(T.matches&&i.mobileSizing){for(let[C,L]of[["carouselPadding","mobileCarouselPadding"],["cardPadding","mobileCardPadding"]])i[L]!=null&&(b[C]=i[L]);i.preset==="spiral"&&i.mobileSpiralWidth!=null&&(b.spiralWidth=i.mobileSpiralWidth),i.mobileHeightMode&&i.mobileHeightMode!=="inherit"&&(b.heightMode=i.mobileHeightMode,b.stageHeight=i.mobileStageHeight??b.stageHeight,b.viewportHeight=i.mobileViewportHeight),i.mobileCardWidth!=null&&(b.cardWidth=i.mobileCardWidth),i.mobileGap!=null&&(b[i.preset==="spiral"?"spiralGap":"gap"]=i.mobileGap)}return i.preset!=="spiral"&&(b.heightMode==="viewport"&&(b.stageHeight=innerHeight*b.viewportHeight/100),b.heightMode==="auto"&&(b.stageHeight=ot(i.preset)?0:Math.min(innerHeight,i.preset==="stack"?680:590))),b.phoneWidthOverride=T.matches&&i.mobileSizing&&i.mobileCardWidth!=null,i.preset==="stack"&&(b.stackCardWidth=T.matches&&i.mobileSizing&&i.mobileCardWidth!=null?i.mobileCardWidth:Math.max(360,i.cardWidth*2.2)),b}function R(){t.classList.toggle("gc-display-only-cards",i.allowDragging===!1&&i.clickAction==="none"),t.classList.toggle("gc-hide-controls",i.showControls===!1);let b=D();lo(t,b),go(t,b),i.preset!=="spiral"&&(Hi(t,b),(b.overlayEnabled||b.shadowEnabled||k)&&(k??=jt(t,"gc-image-"+crypto.randomUUID()),k({...b,cardShadow:!1,imageTint:b.overlayEnabled?b.imageTint:"#00000000"}))),t.style.setProperty("--gc-fit",i.fit),t.style.setProperty("--gc-card-radius",i.radius+"px")}function v(b=0){f(),o?.destroy(),o=null,r?.restore(),cancelAnimationFrame(u),t.replaceChildren(),k=null,t.classList.add("gc-stage"),t.style.height="";let C=Po(i.preset);C!==h&&(w?.(),w=Eo(i.preset),h=C),R(),t.setAttribute("aria-label",i.previewScroll===!1?"Gallery":"Gallery preview");let L=r&&i.preset!=="spiral"?r:null;L?L.begin():r&&r.track.classList.add("gc-native-items-hidden");let F={host:t,items:e,openPost:E,initialIndex:b,nativeList:L,attachDialog:G=>Mi(t,G),options:D(),makeCard:l,loadImage:Vt,onChange(G){p=G,i.onChange?.(G)}};if(!e.length){let G=document.createElement("p");G.className="gc-empty",G.textContent="Add images to your source to start exploring.",t.append(G);return}i.preset==="spiral"?o=Ka(F):i.preset==="stack"?o=ta(F):["wall","ring","angled"].includes(i.preset)?(o=Qi(F),b&&o.goTo(b)):o=Ki(F),i.preset!=="spiral"&&(u=requestAnimationFrame(()=>t.querySelectorAll("img").forEach(G=>{Vt(G,{nativeCard:!!L})})))}let q=()=>v(p);function M(){if(i.preset!=="spiral"){i.mobileSizing&&v(p);return}o?.setGeometry?o.setGeometry(D()):i.preset==="spiral"?o?.update(D()):v(p)}try{v()}catch(b){throw w?.(),r?.restore(),b}let S=innerHeight;function P(){if(S===innerHeight)return;S=innerHeight;let b=D().heightMode;i.preset!=="spiral"&&["viewport","auto"].includes(b)&&v(p)}return window.addEventListener("resize",P),m.addEventListener("change",q),T.addEventListener("change",M),{update(b){let C=i.preset,L=D();i=Jt(i,b);let F=D(),G=Object.keys(F).filter(I=>!["mobileCardWidth","mobileGap","galleryWidth"].includes(I)&&F[I]!==L[I]);if(!G.length)return;if(o?.setGeometry&&G.every(I=>["cardWidth","gap","phoneWidthOverride"].includes(I))){o.setGeometry(F);return}let Y=I=>["colorSource","typeSource","background","ink","accent"].includes(I);if(G.every(I=>Y(I)||C!=="spiral"&&(I==="radius"||Object.hasOwn(Si,I)))){R(),G.includes("typeSource")&&r?.setType(i.typeSource);return}C==="spiral"&&i.preset==="spiral"&&o?.update?(R(),o.update(F)):v(C===i.preset?p:0)},goTo(b){o?.goTo?.(b)},setPlaying(b){i.autoplay=b,o?.setPlaying?.(b)},getOptions(){return{...i}},getActive(){return p},destroy(){window.removeEventListener("resize",P),f(),cancelAnimationFrame(u),o?.destroy(),r?.restore(),m.removeEventListener("change",q),T.removeEventListener("change",M),t.replaceChildren(),t.classList.remove("gc-stage","gc-hide-controls"),w?.()}}}function qr(t,e){let a=e.closest("section")||e,r=[];for(let i=t.parentElement;i;i=i.parentElement){let o=Te.scrollBoundaries.get(i)||0;if((o||["hidden","auto","scroll","overlay"].includes(getComputedStyle(i).overflowY))&&(Te.scrollBoundaries.set(i,o+1),i.classList.add("gc-stack-page-scroll"),r.push(i)),i===a)break}return()=>{for(let i of r){let o=Te.scrollBoundaries.get(i)-1;o?Te.scrollBoundaries.set(i,o):(Te.scrollBoundaries.delete(i),i.classList.remove("gc-stack-page-scroll"))}}}function rt(){return document.body.classList.contains("sqs-edit-mode-active")||document.documentElement.classList.contains("sqs-edit-mode-active")}function Ai(t){if(!Te.editListeners?.size){Te.editListeners=new Set;let e=rt();Te.editObserver=new MutationObserver(()=>{let a=rt();if(a!==e){e=a;for(let r of Te.editListeners)try{r(a)}catch(i){console.warn("Gallery Studio: could not resume a list layout.",i)}}});for(let a of[document.body,document.documentElement])Te.editObserver.observe(a,{attributes:!0,attributeFilter:["class"]})}return Te.editListeners.add(t),()=>{Te.editListeners.delete(t),Te.editListeners.size||Te.editObserver.disconnect()}}function Pi({selector:t,type:e="gallery",options:a={},previewSamples:r=!1}={}){let i=t;if(typeof t=="string")try{let L=document.querySelectorAll(t);if(L.length!==1)return null;i=L[0]}catch{return null}if(!i?.isConnected||typeof i.closest!="function")return null;let o=Pt(i,e);if(!o)return null;let{source:n}=o,c=Te.mounts.get(n);if(c)return c.instance.update(a),c;if(!ut(n,e,location.href,r).length)return null;let s=document.createElement("div"),p=document.createElement("div");s.dataset.sourceType=e,s.className="gc-embed",p.className="gc-viewport-slot",p.append(s);let u={...Jt({...at,...wt(a.preset??at.preset,a),...e==="summary"?{showButton:!1}:{}},a),previewScroll:!1},h=null,w=null,k=null,f=null,E=null,A=!1,x=[],l=null,m=!1,T=null;function D(){u.galleryWidth==="source"?(k?.(),k=null,l&&(p.classList.add("user-items-list-simple"),p.dataset.layoutWidth=l.mode,p.style.maxWidth=l.maximum)):k||(p.classList.remove("user-items-list-simple"),delete p.dataset.layoutWidth,p.style.removeProperty("max-width"),k=ro(p,s,n,e))}function R(){return e!=="list"&&u.preset!=="stack"&&u.galleryHeight!=="custom"&&!!n.closest(".fluid-engine > .fe-block")}function v(){R()?f||(f=ao(p,s,n)):(f?.(),f=null)}function q(L){L==="stack"?w||(w=qr(s,n)):w&&(w(),w=null)}function M(){try{h?.destroy()}finally{h=null,f?.(),f=null,q(null),k?.(),k=null,x.forEach(L=>L.classList.remove("gc-native-items-hidden")),x=[],T?.remove(),T=null,p.remove(),p.replaceChildren(s),s.inert=!1}}function S(){if(A||h||!n.isConnected)return;let L=Pt(n,e),F=ut(n,e,location.href,r);if(!L||!F.length)return;L.originals[0].before(p),Eo();let G=L.originals[0];l=e==="list"?{mode:G.dataset.layoutWidth||"full",maximum:G.style.maxWidth}:null,D();let Y=null;if(e==="list"){let I=m?G.cloneNode(!0):G;m&&(T=I,I.removeAttribute("id"),I.querySelectorAll("[id]").forEach(j=>j.removeAttribute("id")),p.append(I)),Y=to(p,I,m?[...I.querySelectorAll(".list-item")]:L.rows)}(!Y||m)&&(x=L.originals,x.forEach(I=>I.classList.add("gc-native-items-hidden"))),v(),q(u.preset),h=Lo(s,F,u,Y),s.inert=m}function P(){if(!A){A=!0,n.classList.remove("gc-edit-preview");try{M()}finally{E?.(),Te.mounts.delete(n)}}}let C={instance:{update(L={}){if(A)return;let F=u.galleryWidth;u={...Jt(u,L),previewScroll:!1},h&&(u.galleryWidth!==F&&D(),v(),q(u.preset),h.update(u))},setEditPreview(L){if(!(A||!rt()||L===m)){if(m=L,n.classList.toggle("gc-edit-preview",L),!L){M();return}try{S()}catch(F){throw this.setEditPreview(!1),F}}},goTo(L){h?.goTo(L)},setPlaying(L){u.autoplay=L,h?.setPlaying(L)},getOptions(){return{...u}},getActive(){return h?.getActive()??0},destroy:P},host:s,source:n,destroy:P};try{E=Ai(L=>{if((m||L)&&M(),m=!1,n.classList.remove("gc-edit-preview"),!L)try{S()}catch(F){throw M(),F}}),rt()||S(),Te.mounts.set(n,C)}catch(L){throw P(),L}return C}var Et,at,Te,Ei=Q(()=>{ii();Wi();ai();Ft();Ji();Zi();ea();ia();Za();Ot();ki();io();oo();no();po();ho();fo();bo();vo();wo();So();Mo();_a();Na();Ga();Fa();Et=[{id:"stack",name:"Stacking cards",category:"Scroll",hint:"Scroll through the card stack",width:360},{id:"infinite",name:"Infinite slider",category:"Drag",hint:"Drag to explore \xB7 Click the active image to open",width:360},{id:"arc",name:"Arc gallery",category:"Rotate",hint:"Drag to rotate \xB7 Click the active image to open",width:280},{id:"arc-tabs",name:"Arc with tabs",category:"Rotate",hint:"Choose a title or drag to rotate",width:360},{id:"showcase",name:"Stacked showcase",category:"Depth",hint:"Drag to explore \xB7 Click the active card for details",width:430},{id:"timed",name:"Timed carousel",category:"Autoplay",hint:"Choose a slide or press play",width:700},{id:"wall",name:"3D gallery wall",category:"Immersive",hint:"Drag to look around \xB7 Click an image to open",width:230},{id:"spiral",name:"Spiral carousel",category:"Rotate",hint:"Drag to rotate \xB7 Click the active image to open",width:280},{id:"ring",name:"Interactive ring",category:"Hover",hint:"Move over the images \xB7 Drag to rotate",width:150},{id:"angled",name:"Angled gallery",category:"Perspective",hint:"Drag to explore \xB7 Hover to bring an image forward",width:240}],at={...Bt,...Si,popupDesktopLayout:"split",colorSource:"custom",typeSource:"preset",preset:"arc-tabs",galleryWidth:"full",galleryHeight:"source",navigation:"auto",showControls:!0,cardWidth:360,gap:28,mobileCardWidth:null,mobileGap:null,radius:16,depth:48,stageHeight:0,duration:5,autoplay:!1,showTitles:!0,fit:"cover",clickAction:"preview",background:"#edf0f4",ink:"#1b2838",accent:"#345bf2",reducedMotion:!1};Te=window[Symbol.for("gallery-studio.inline")]??={mounts:new WeakMap,scrollBoundaries:new WeakMap};window.GalleryStudioRuntime={mountGallery:Lo,embed:Pi,presets:Et,loadPostData:It}});var jo,zo=Q(()=>{jo=`:host {
  all: initial;
  position: fixed;
  z-index: 2147483000;
  inset: auto max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) auto;
  display: block;
  width: min(350px, calc(100vw - 32px));
  --gc-panel-accent: #354b9c;
  --gc-panel-border: #cdd1c5;
  --gc-panel-arrow: #555b50;
  color-scheme: light;
  font: 13px/1.4 -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #20231e;
  text-align: left;
  -webkit-text-size-adjust: 100%;
}

*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
h2, p { margin: 0; }
button, select, input, textarea { font: inherit; color: inherit; }
button, select { cursor: pointer; }
button { border: 0; margin: 0; }
button:focus-visible, select:focus-visible, input:focus-visible, textarea:focus-visible, summary:focus-visible {
  outline: 2px solid #2848c5;
  outline-offset: 3px;
}

.panel {
  display: flex;
  flex-direction: column;
  max-height: min(720px, calc(100vh - 40px));
  max-height: min(720px, calc(100dvh - 40px));
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid #d5d7ce;
  border-radius: 16px;
  background: #fafaf7;
  box-shadow: 0 16px 48px #10180d2b, 0 2px 8px #10180d14;
}
.header { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 15px 14px 14px 18px; border-bottom: 1px solid #dfe1d8; }
.heading { min-width: 0; }
.heading h2 { font-size: 16px; font-weight: 650; line-height: 1.25; letter-spacing: -.025em; }
.target { margin-top: 3px; color: #60645b; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.header-actions { display: flex; align-items: center; gap: 2px; }
.icon-button { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border-radius: 8px; background: transparent; font-size: 23px; font-weight: 350; line-height: 1; }
.icon-button:hover, .secondary:hover, .text-button:hover { background: #e9ebe3; }
:host([data-minimized]) { width: min(300px, calc(100vw - 32px)); }
:host([data-minimized]) .header { border-bottom: 0; padding-block: 9px; }

.controls { display: flex; flex-direction: column; min-height: 0; }
.scroll { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.preset-row { display: grid; gap: 6px; padding: 16px 18px; }
.field-label, .code-label { font-size: 12px; font-weight: 550; }
select {
  appearance: none;
  width: 100%;
  min-width: 0;
  min-height: 36px;
  padding: 6px 32px 6px 10px;
  border: 1px solid var(--gc-panel-border);
  border-radius: 7px;
  background: #fff;
}
.select-box {position:relative;display:grid;min-width:0}
.select-box::after, .group summary::after {
  content:"";
  width:7px;
  height:7px;
  border:solid var(--gc-panel-arrow);
  border-width:0 1.5px 1.5px 0;
  transform:translateY(-2px) rotate(45deg);
  pointer-events:none;
}
.select-box::after {position:absolute;right:12px;top:calc(50% - 3.5px)}
@media(forced-colors:active) {
  select {appearance:auto;padding-inline-end:6px}
  .select-box::after {display:none}
}

.preset-select { width: 100%; min-height: 39px; font-weight: 600; }
.style-actions { display: flex; gap: 8px; padding: 0 13px 8px; margin-top: -6px; }
.style-transfer { padding: 0 18px 12px; }
.style-transfer textarea { margin-bottom: 6px; }
.override-toggle { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.field-range .override-toggle input { width: 16px; height: 16px; }
.field-range input[type=range]:disabled { cursor: default; opacity: .55; }
.group { border-top: 1px solid #dfe1d8; }
.group summary { display: flex; justify-content: space-between; align-items: center; min-height: 43px; padding: 10px 18px; cursor: pointer; list-style: none; font-size: 13px; font-weight: 600; }
.group summary::-webkit-details-marker { display: none; }
.group summary::after {flex:none;margin-inline-end:12px}
.group[open] summary::after { transform: translateY(2px) rotate(225deg); }
.group summary:hover { background: #f0f1ea; }
.group-body { display: grid; gap: 12px; padding: 4px 18px 16px; }
.field { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 5px 9px; min-width: 0; }
.field .field-label { font-weight: 450; }
.field-select {grid-template-columns:minmax(0,1fr) minmax(174px,59%)}
.field-select select {font-size:12px}
@media(max-width:340px) {
  .field-select {grid-template-columns:minmax(0,1fr)}
}
.value { font: 11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; color: #60665a; font-variant-numeric: tabular-nums; }
.field-range input[type=range] { grid-column: 1 / -1; display: block; width: 100%; height: 20px; margin: 0; accent-color: var(--gc-panel-accent); cursor: pointer; }
input[type=checkbox] {accent-color:var(--gc-panel-accent);margin:0}
.field-checkbox input { justify-self:end;align-self:center;width: 17px; height: 17px; margin: 0; accent-color: var(--gc-panel-accent); }
.field-color { grid-template-columns: minmax(0, 1fr) auto 36px; }
.field-color input { width: 36px; height: 26px; padding: 2px; border: 1px solid #cdd1c5; border-radius: 5px; background: #fff; cursor: pointer; }

.footer { flex: none; padding: 13px 16px 8px; border-top: 1px solid #d7dbd0; background: #f3f4ee; }
.export-actions { display: flex; gap: 7px; }
.primary, .secondary { min-height: 39px; border-radius: 8px; padding: 7px 12px; font-size: 12px; font-weight: 600; }
.primary { flex: 1; background: #263c88; color: #fff; }
.primary:hover { background: #17295f; }
.secondary { border: 1px solid #cbd0c3; background: #fafaf7; }
.footer-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 32px; padding-top: 4px; }
.status { color: #3d5843; font-size: 11px; }
.text-button { flex: none; padding: 5px; border-radius: 4px; background: transparent; color: #52594e; font-size: 11px; text-decoration: underline; text-underline-offset: 2px; }
.code-view { margin-top: 10px; }
.code-label { display: grid; gap: 4px; color: #52594e; font-size: 11px; }
textarea { display: block; width: 100%; height: 80px; min-height: 48px; max-height: 130px; padding: 7px 9px; border: 1px solid #cbd0c3; border-radius: 6px; background: #fff; resize: vertical; font: 11px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace; }

@media (max-width: 600px) {
  :host { inset: auto max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) auto; width: min(390px, calc(100vw - 16px)); }
  .panel { max-height: min(530px, 56vh); max-height: min(530px, 56dvh); border-radius: 13px; }
  .header { padding: 8px 10px 8px 14px; }
  .icon-button { width: 37px; height: 37px; }
  .preset-row { padding: 10px 14px; }
  .group summary { padding-inline: 14px; }
  .group-body { padding-inline: 14px; }
  .footer { padding: 8px 12px 4px; }
  textarea { height: 62px; }
}

@media (max-height: 450px) {
  .panel { max-height: calc(100vh - 20px); max-height: calc(100dvh - 20px); }
  textarea { max-height: 54px; }
}

/* A real scroll container, isolated from page smooth scrolling. */
.controls{flex:1 1 auto;overflow:hidden}
.scroll{flex:1 1 auto;overflow-y:scroll;scrollbar-gutter:stable;touch-action:pan-y;scrollbar-width:auto;padding-bottom:16px}
.scroll::-webkit-scrollbar{width:10px}
.scroll::-webkit-scrollbar-thumb{background:#9ba28f;border:2px solid #fafaf7;border-radius:8px}
.scroll::-webkit-scrollbar-track{background:#eef0e8}

.backup-actions { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:7px; }
.backup-actions .secondary { min-height:28px; padding:4px 8px; font-weight:450; }
button:disabled { cursor:wait; opacity:.65; }
.footer-line { align-items:flex-start; }
.status { overflow-wrap:anywhere; }

.save-state { display:flex; align-items:center; gap:5px; margin-top:3px; font-size:11px; color:#75440d; }
.save-state::before { content:''; width:6px; height:6px; border-radius:50%; background:currentColor; }
.save-state[data-saved=true] { color:#346249; }

.removal p {margin:0 0 10px;font-size:13px}
.removal button {margin:0 6px 4px 0}

:host { bottom:calc(max(16px, env(safe-area-inset-bottom)) + var(--gc-editor-bottom, 0px)) }
.panel {max-height:min(720px, calc(100dvh - 40px - var(--gc-editor-bottom, 0px)))}
.footer-line .text-button {min-height:32px}
@media(max-width:600px) {
  :host {bottom:calc(max(8px, env(safe-area-inset-bottom)) + var(--gc-editor-bottom, 0px))}
  .panel {max-height:min(530px, 56dvh, calc(100dvh - 16px - var(--gc-editor-bottom, 0px)))}
  .footer-line .text-button {min-height:44px}
}
@media(max-height:450px) {
  .panel {max-height:calc(100dvh - 20px - var(--gc-editor-bottom, 0px))}
}

.field-error {margin:2px 0 8px;color:#933821;font-size:12px}
textarea[aria-invalid=true] {border-color:#933821}
@media(max-height:500px) {
  .controls {overflow-y:auto;overscroll-behavior:contain}
  .scroll {flex:none;overflow:visible;scrollbar-gutter:auto}
}

.palette-chips {display:flex;gap:5px;flex-wrap:wrap}
.palette-chips .palette-chip {width:auto;min-width:26px;height:26px;padding:0 4px;border:1px solid #aaa;border-radius:50%;color:inherit;cursor:pointer}
.palette-chip[aria-pressed=true] {outline:2px solid currentColor;outline-offset:1px}
.paint-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:36px}
.paint-trigger{width:32px;height:32px;border:1px solid var(--gc-panel-border);background:#efefea;padding:5px;border-radius:6px}
.paint-trigger::after{content:"";display:block;height:100%;background:var(--chip);opacity:var(--alpha);border-radius:50%}
.paint-popup{overscroll-behavior:contain;position:fixed;inset:auto;margin:0;width:min(260px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;border:1px solid var(--gc-panel-border);border-radius:12px;padding:12px;background:#fafaf7;color:#20231e;box-shadow:0 5px 20px #17261d25}
.paint-popup .field-palette>.field-label{display:none}
.paint-popup .field-palette{display:block}
.group-body .field[data-subsetting],.group-body .paint-row{margin-inline-start:10px}
`});function te(t,e,a){let r=document.createElement(t);return e&&(r.className=e),a!==void 0&&(r.textContent=a),r}function Be(t,e,a){let r=te("button",t,e);return r.type="button",a&&r.setAttribute("aria-label",a),r}function Io(t){let e=te("span","select-box");return e.append(t),e}function De(t,e,a,r,i,o=""){return{key:t,label:e,type:"range",min:a,max:r,step:i,unit:o}}function Ge(t,e,a){return{key:t,label:e,type:"select",choices:Object.entries(a).map(([r,i])=>({value:r,label:i}))}}function ht(t,e,a){return{key:t,label:e,type:"color",when:a,independent:!0}}function Kt(t,e){let a=t.preset,r=ot(a),i=[{key:"galleryWidth",label:"Gallery width",type:"select",choices:[{value:"full",label:"Full page"},{value:"source",label:"Follow section or block"}]},De("cardWidth","Card width",80,a==="timed"?960:a==="spiral"?720:560,1,"px"),De("stageHeight",r?"Minimum gallery height":"Gallery height",r?0:300,1200,1,"px")];if(e!=="list"&&(i.splice(1,0,{key:"galleryHeight",label:"Height sizing",type:"select",choices:[{value:"source",label:"Follow block"},{value:"custom",label:"Custom height"}]}),t.galleryHeight!=="custom"&&i.splice(i.findIndex(s=>s.key==="stageHeight"),1)),a==="spiral")i.push(...St);else if(i.push(De("gap","Spacing",0,100,1,"px")),a!=="infinite"&&a!=="timed"){let s={ring:"Flip strength",angled:"Perspective",stack:"Tilt strength"}[a]||"Depth";i.push(De("depth",s,0,100,1))}let o=[{key:"clickAction",label:"Click action",type:"select",choices:[{value:"preview",label:e==="summary"?"Open blog post":a==="showcase"?"Open details panel":"Open image preview"},{value:"link",label:"Follow item link"},{value:"none",label:"None"}]}];(a==="arc-tabs"||a==="timed")&&o.unshift({key:"navigation",label:"Navigation",type:"select",choices:[{value:"auto",label:"Auto"},{value:"tabs",label:"Title tabs"},{value:"dots",label:"Dots"}]}),a!=="stack"&&(o.push({key:"showControls",label:"Show controls",type:"checkbox"}),o.push({key:"autoplay",label:"Autoplay",type:"checkbox"}),a!=="spiral"&&o.push({...De("duration","Time per image",2,15,.5,"s"),when:["autoplay",!0]})),o.push({key:"reducedMotion",label:"Reduce motion",type:"checkbox"});let n=oi.has(a),c=[{title:"Size & spacing",fields:i},{title:"Mobile overrides",fields:[{...i.find(s=>s.key==="cardWidth"),key:"mobileCardWidth",label:"Mobile card width",inherits:"cardWidth"},{...i.find(s=>s.key===(a==="spiral"?"spiralGap":"gap")),key:"mobileGap",label:"Mobile spacing",inherits:a==="spiral"?"spiralGap":"gap"}]},{title:"Interaction",fields:o},{title:"Appearance",fields:[{key:"colorSource",label:"Color source",type:"select",choices:[{value:"section",label:"Section theme"},{value:"custom",label:"Custom colors"}]},{key:"typeSource",label:"Type source",type:"select",choices:[{value:"native",label:"Native list / site type"},{value:"preset",label:"Layout preset"}]},{key:"fit",label:"Image fit",type:"select",choices:Dr},...a==="spiral"?[De("spiralRadius","Corner radius",0,64,1,"px"),De("borderWidth","Border width",0,12,1,"px"),ht("spiralRim","Border color")]:[De("radius","Corner radius",0,64,1,"px"),De("borderWidth","Border width",0,12,1,"px"),{key:"borderColor",label:"Border color",type:"color"},{key:"shadow",label:"Drop shadow",type:"select",choices:[{value:"preset",label:"Layout default"},{value:"none",label:"None"},{value:"soft",label:"Soft"},{value:"deep",label:"Deep"}]},{key:"overlayColor",label:"Image overlay",type:"color"},De("overlayOpacity","Overlay opacity",0,100,1,"%"),{key:"hoverEffect",label:"Hover effect",type:"select",choices:[{value:"preset",label:"Layout default"},{value:"zoom",label:"Zoom image"},{value:"lift",label:"Lift card"}]}],...["spiral","ring"].includes(a)?[Ge("backFace","Card back",{mirror:"Reversed image",solid:"Solid color"}),ht("backColor","Back color",["backFace","solid"])]:[],...a==="stack"?[]:[Ge("edgeMode","Stage edges",{preset:"Layout default",hard:"Hard edge",gradient:"Gradient fade"}),{...De("edgeFade","Fade width at each edge",1,40,1,"%"),when:["edgeMode","gradient"]}],...n?[]:[{key:"showTitles",label:"Show titles",type:"checkbox"}],{key:"background",label:"Background",type:"color"},{key:"ink",label:"Text color",type:"color"},{key:"accent",label:"Accent color",type:"color"}]},...a==="stack"?[]:[{title:"Control styling",fields:[De("controlSize","Button size",44,72,1,"px"),Ge("controlShape","Button shape",{circle:"Circle",rounded:"Rounded square",square:"Square"}),Ge("arrowStyle","Arrow style",{arrow:"Arrow",chevron:"Chevron"}),Ge("controlPalette","Button colors",{theme:"Use layout colors",custom:"Custom"}),ht("controlFill","Button background",["controlPalette","custom"]),ht("controlInk","Button icon",["controlPalette","custom"])]}],{title:"Title styling",fields:[...n?[De("titleSize","Title size",0,4,.05,"rem")]:[{key:"titleSize",label:"Title size",type:"select",numeric:!0,choices:[{value:0,label:"Use layout size"},...[.875,1,1.25,1.5,2,2.5,3,4].map(s=>({value:s,label:s+" rem"}))]}],Ge("titleWeight","Title weight",{inherit:"Use layout weight",400:"Regular",500:"Medium",600:"Semibold",700:"Bold"}),Ge("titlePalette","Title color",{theme:"Use layout color",custom:"Custom"}),ht("titleColor","Custom title color",["titlePalette","custom"])]},...n?Gi({range:De,select:Ge,swatch:ht}):[]];if(n){c=$i(t,e,{range:De,select:Ge,swatch:ht},c);for(let s of c)if(s.title==="Mobile")for(let p of s.fields.slice(1))p.condition=u=>u.mobileSizing,p.mobileRange=!!p.inherits}if(e==="summary"){let s={...Ge("popupDesktopLayout","Desktop layout",{split:"Split panel",drawer:"Slide-in drawer"}),when:["clickAction","preview"]},p=c.find(u=>u.title==="Popup");p?p.fields.unshift(s):c.push({title:"Popup",fields:[s]})}if(n){for(let s of c)if(s.fields=s.fields.flatMap(p=>{if(p.type!=="color"||!Dt.includes(p.key))return[p];let u=p.when||(p.independent?void 0:["colorSource","custom"]);return[{...Ge(p.key+"Swatch",p.label+" palette",{custom:"Custom",...ri}),type:"palette",when:u,condition:p.condition},{...p,when:u,condition:p.condition,customFor:p.key+"Swatch"},{...De(p.key+"Opacity",p.label+" opacity",0,100,1,"%"),when:u}]}),s.typography)for(let p of s.fields)p.typography=s.typography}return c}function To(t){return{...at,stageHeight:ot(t.preset??at.preset)?0:590,...t.preset==="spiral"?Je:{},colorSource:"section",typeSource:"native",...t}}function Fr(t){let e=t.type==="list"?"List Section":t.type==="summary"?"Summary Block":"Gallery Block",a=t.name?.trim()||e,r=t.items?.length||0,i=a.toLowerCase().includes(e.toLowerCase())?a:`${a} \xB7 ${e}`;return t.items?.some(o=>o.sample)?i+" \xB7 Previewing sample items. Choose a collection in the Summary Block settings to show your posts.":!r&&t.type==="summary"?i+" \xB7 Choose a collection in the block settings to preview its posts.":`${i} \xB7 ${r} ${r===1?"item":"items"}`}function Rr(t){let e=window.frameElement;if(!e||e.id!=="sqs-site-frame")return()=>{};let a=e.ownerDocument,r=a.defaultView,i=0;function o(){i=0;let p=e.getBoundingClientRect();if(!p.width||!p.height||!e.offsetHeight)return;let u=p.height/e.offsetHeight,h=t.getBoundingClientRect(),w=p.width/e.offsetWidth,k=Math.min(p.bottom,r.innerHeight),f=k;for(let E of[.1,.5,.9]){let A=p.left+(h.left+h.width*E)*w,x=a.elementFromPoint(A,k-2);if(!(!x||x===e))for(;x&&!x.contains(e);){let l=x.getBoundingClientRect();l.bottom>=k-2&&l.height>0&&l.height<p.height/2&&(f=Math.min(f,l.top)),x=x.parentElement}}t.style.setProperty("--gc-editor-bottom",Math.max(0,Math.ceil((p.bottom-f)/u))+"px")}function n(){i||(i=requestAnimationFrame(o))}let c=new ResizeObserver(n);c.observe(e),c.observe(a.documentElement);let s=new MutationObserver(n);return s.observe(a.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden","class","style"]}),r.addEventListener("resize",n),r.addEventListener("transitionend",n),o(),()=>{c.disconnect(),s.disconnect(),r.removeEventListener("resize",n),r.removeEventListener("transitionend",n),cancelAnimationFrame(i)}}function qo({source:t,options:e,trigger:a,onPreset:r,onOption:i,onClose:o,onRestore:n,onSave:c,getSaveState:s,getCode:p,getStyle:u,applyStyle:h}){let w=document.activeElement,k=t,f=To(e),E=!1,A=!1,x=0,l=new Map,m=[],T=new Map;function D(){for(let[d,y]of T)d.hidden=!f[y]}let R=new Map,v=te("div");v.setAttribute("data-gc-author-panel",""),Yt(v);let q=v.attachShadow({mode:"open"}),M=te("style");M.textContent=jo;let S=te("aside","panel");S.setAttribute("aria-labelledby","gc-author-heading");let P=te("header","header"),b=te("div","heading"),C=te("h2","","Gallery settings");C.id="gc-author-heading";let L=te("p","target"),F=te("p","save-state");F.setAttribute("role","status"),b.append(C,L,F);function G(d=s()){F.textContent!==d&&(F.textContent=d,F.dataset.saved=String(d==="Saved to page"))}let Y=te("div","header-actions"),I=Be("icon-button","\u2212","Minimize settings");I.setAttribute("aria-controls","gc-author-controls"),I.setAttribute("aria-expanded","true");let j=Be("icon-button","\xD7","Close settings");Y.append(I,j),P.append(b,Y);let W=te("div","controls");W.id="gc-author-controls";let B=te("div","scroll");B.tabIndex=0,B.setAttribute("aria-label","Layout settings");let U=te("label","preset-row"),H=te("select","preset-select");H.setAttribute("aria-label","Layout");for(let d of Et.filter(y=>t.type==="list"||y.id!=="stack")){let y=te("option","",d.name);y.value=d.id,H.append(y)}U.append(te("span","field-label","Layout"),Io(H));let J=te("div","groups"),N=te("div","style-actions"),Z=Be("text-button","Copy style"),se=Be("text-button","Paste style");N.append(Z,se);let $=te("div","style-transfer");$.hidden=!0;let V=te("textarea");V.setAttribute("aria-label","Gallery style"),V.spellcheck=!1;let re=Be("secondary","Apply style"),ee=Be("text-button","Close","Close style transfer"),ae=te("p","field-error","Paste a gallery style created with Copy style.");ae.id="gc-style-error",ae.hidden=!0,ae.setAttribute("role","alert");function ge(){ae.hidden=!0,V.removeAttribute("aria-invalid"),V.removeAttribute("aria-describedby")}V.addEventListener("input",ge),$.append(V,ae,re,ee),B.append(U,N,$,J);let pe=te("footer","footer"),fe=te("div","export-actions"),Ae=Be("primary","Save to page"),ue=Be("secondary","Copy code"),ke=Be("text-button","Download header backup");ke.hidden=!0;let ye=null,ze=Be("secondary","View code");ze.setAttribute("aria-expanded","false"),ze.setAttribute("aria-controls","gc-author-code"),fe.append(Ae,ue);let ve=te("div","code-view");ve.id="gc-author-code",ve.hidden=!0;let le=te("label","code-label","Page Header Code Injection"),Pe=te("textarea");Pe.readOnly=!0,Pe.spellcheck=!1,Pe.setAttribute("aria-label","Page header code"),le.append(Pe),ve.append(le);let oe=te("div","footer-line"),Ee=te("span","status");Ee.setAttribute("role","status");let he=Be("text-button","Reset preview");oe.append(Ee,he);let Ue=te("div","backup-actions"),we=Be("text-button","Remove layout");we.hidden=s()==="Not saved yet",Ue.append(ze,ke,we);let Se=te("div","removal");Se.hidden=!0,Se.append(te("p","","Restore the native "+k.name+" and remove its saved layout from this page?"));let qe=Be("secondary","Keep layout"),_e=Be("secondary","Remove saved layout");Se.append(qe,_e),pe.append(fe,Ue,ve,Se,oe),W.append(B,pe),S.append(P,W),q.append(M,S),document.body.append(v);let Ke=Rr(v);function Le(d){let{definition:y,input:z,output:_,row:O}=d,K=f[y.key];if(y.when&&(O.hidden=f[y.when[0]]!==y.when[1]),y.condition&&(O.hidden=y.when&&f[y.when[0]]!==y.when[1]||!y.condition(f)),y.type==="palette"){d.refresh?.();for(let X of z.children)X.setAttribute("aria-pressed",String(X.value===K));return}if(y.customFor&&f[y.customFor]!=="custom"){O.hidden=!0;return}if(y.type==="checkbox"){z.checked=!!K;return}if(y.type==="range"){let X=y.key==="spiralRise"&&f.spiralRiseUnit==="percent"?{...y,...y.percent}:y;z.min=String(X.min),z.max=String(X.max),z.step=String(X.step);let ce=y.inherits&&K==null;d.enable&&(d.enable.checked=!ce,z.disabled=!!ce),z.value=String(ce?f[y.inherits]:K);let ie=["descriptionSize","popupPadding","titleSize","stageHeight"].includes(X.key)&&X.min===0&&Number(z.value)===0?"Auto":`${z.value}${X.unit||""}`;_.textContent=ce?`Inherit \xB7 ${ie}`:ie,z.setAttribute("aria-valuetext",ie);return}z.value=String(K),y.type==="color"&&(y.independent||(O.hidden=f.colorSource==="section"),_.textContent=z.value.toUpperCase())}function dt(){G(),x+=1,Ee.textContent="",ve.hidden||(Pe.value=p())}function Ze(d,y){let z=f.spiralRiseUnit,_=l.get(d)?.definition.typography;if(_&&!f[_]&&(f[_]=!0,i(_,!0)),f={...f,[d]:y},d==="spiralRiseUnit"&&z!==y){let X=Math.max(1,f.stageHeight),ce=y==="percent"?Math.max(1,Math.min(30,Math.round(f.spiralRise/X*1e3)/10)):Math.max(8,Math.min(280,Math.round(f.spiralRise*X/100)));f.spiralRise=ce,i(d,y),i("spiralRise",ce),Le(l.get("spiralRise"))}else i(d,y);let O=d.replace(/Swatch$|Opacity$/,""),K=O==="titleColor"?"titlePalette":O==="descriptionColor"?"descriptionCustom":null;if(K){let X=K==="titlePalette"?"custom":!0;f[K]=X,i(K,X)}d==="galleryHeight"&&(Ne(),l.get(d)?.input.focus({preventScroll:!0})),d==="colorSource"?l.forEach(Le):Le(l.get(d));for(let X of l.values())(X.definition.inherits===d||X.definition.when?.[0]===d||X.definition.customFor===d)&&Le(X);l.forEach(Le),D(),dt()}function ft(d){let{key:y,label:z,type:_}=d,O=te(d.inherits||_==="palette"?"div":"label",`field field-${_}`);d.when&&O.setAttribute("data-subsetting","");let K=te("span","field-label",z);if(_==="palette"){let ie=te("div","palette-chips"),de=getComputedStyle(k.root);ie.setAttribute("role","group"),ie.setAttribute("aria-label",z);for(let xe of d.choices){let be=Be("palette-chip",xe.value==="custom"?"+":"",xe.label);be.value=xe.value,be.title=xe.label;let Me=de.getPropertyValue("--"+xe.value+"-hsl").trim();Me?be.style.backgroundColor="hsl("+Me+")":xe.value!=="custom"&&(be.textContent=xe.label),be.addEventListener("click",()=>Ze(y,xe.value)),ie.append(be)}O.append(K,ie);let me={definition:d,row:O,input:ie};return l.set(y,me),Le(me),O}let X=te(_==="select"?"select":"input");if(X.setAttribute("aria-label",z),X.dataset.option=y,_==="select")for(let ie of d.choices){let de=te("option","",ie.label);de.value=ie.value,X.append(de)}else X.type=_;let ce;(_==="range"||_==="color")&&(ce=te("output","value"),ce.setAttribute("aria-hidden","true")),O.append(K),ce&&O.append(ce),O.append(_==="select"?Io(X):X);let ne={definition:d,input:X,output:ce,row:O};if(d.inherits&&!d.mobileRange){let ie=te("input");ie.type="checkbox",ie.setAttribute("aria-label","Customize "+z.toLowerCase());let de=te("label","override-toggle");de.append(ie,K),O.prepend(de),ne.enable=ie,ie.addEventListener("change",()=>Ze(y,ie.checked?f[d.inherits]:null))}return l.set(y,ne),Le(ne),X.addEventListener(_==="range"||_==="color"?"input":"change",()=>{let ie=_==="range"||d.numeric?Number(X.value):_==="checkbox"?X.checked:X.value;Ze(y,ie)}),O}function Ne(){let d=new Map([...R].map(([y,z])=>[y,z.open]));m.splice(0).forEach(y=>y()),T.clear(),l.clear(),R.clear(),J.replaceChildren();for(let y of Kt(f,k.type)){let z=te("details","group");z.open=d.get(y.title)??["Elements","Size & spacing"].includes(y.title);let _=te("summary","",y.title),O=te("div","group-body"),K={Image:"showImage",Title:"showTitles",Description:"showDescription","Control styling":"showControls"}[y.title];K&&T.set(z,K);let X;for(let ce of y.fields){let ne=ft(ce);if(ce.type==="palette"){let ie=ce.key.slice(0,-6),de=te("div","paint-row"),me=Be("paint-trigger","",ce.label.replace(/ palette$/,"")),xe=te("span","field-label",ce.label.replace(/ palette$/,""));X=te("div","paint-popup"),X.popover="auto",me.popoverTargetElement=X,de.append(xe,me,X),O.append(de),X.append(ne);let be=()=>{de.hidden=ne.hidden;let ei=f[ce.key],mt=getComputedStyle(k.root).getPropertyValue("--"+ei+"-hsl");if(me.style.setProperty("--chip",mt?"hsl("+mt+")":f[ie]),me.style.setProperty("--alpha",f[ie+"Opacity"]/100),!Me.matches(":popover-open"))return;let bt=me.getBoundingClientRect(),Ii=Me.offsetWidth,ti=Me.offsetHeight;Me.style.left=Math.max(8,Math.min(innerWidth-Ii-8,bt.right-Ii))+"px",Me.style.top=Math.max(8,Math.min(innerHeight-ti-8,bt.bottom+ti+8<=innerHeight?bt.bottom+4:bt.top-ti-4))+"px"},Me=X,Lt=new ResizeObserver(be),vt=()=>{Lt.disconnect(),window.removeEventListener("scroll",be,!0),window.removeEventListener("resize",be)};m.push(vt),X.addEventListener("toggle",()=>{Me.matches(":popover-open")?(Lt.observe(Me),window.addEventListener("scroll",be,!0),window.addEventListener("resize",be),be()):vt()}),l.get(ce.key).refresh=be,be()}else X&&(ce.customFor||ce.key.endsWith("Opacity"))?(X.append(ne),ce.customFor||(X=null)):(X=null,O.append(ne))}z.append(_,O),J.append(z),R.set(y.title,z)}D()}function We(d){if(A)return;let y=f.preset;k=d.source??k,d.options&&(f=To(d.options)),L.textContent=Fr(k),L.title=k.selector||L.textContent,H.value=f.preset,!l.size||y!==f.preset?Ne():(l.forEach(Le),D()),dt()}function je(d){ve.hidden=!d,ze.textContent=d?"Hide code":"View code",ze.setAttribute("aria-expanded",String(d)),d&&(Pe.value=p(),Pe.focus({preventScroll:!0}),Pe.select())}let $e=new Set([document,a?.ownerDocument]);window.frameElement?.id==="sqs-site-frame"&&$e.add(window.parent.document);function Oe(d){let y=d.composedPath();!y.includes(v)&&!y.includes(a)&&o(!1)}function Qe(){for(let d of $e)d?.removeEventListener("click",Oe,!0);window.removeEventListener("pagehide",Qe)}function nt(d=!0){if(A)return;A=!0,x+=1;let y=d&&document.activeElement===v;Qe(),document.removeEventListener("keydown",Xe),m.splice(0).forEach(z=>z()),Ke(),v.remove(),y&&w?.isConnected&&w.focus({preventScroll:!0})}function Ce(d){if(!A)try{d()}finally{nt()}}function Xe(d){if(!(d.key!=="Escape"||d.defaultPrevented||d.isComposing)&&!q.querySelector(".paint-popup:popover-open")){if(!Se.hidden){d.preventDefault(),g(!1);return}document.querySelector("dialog[open]")||d.composedPath().some(y=>y?.getAttribute?.("aria-modal")==="true")||(d.preventDefault(),!$.hidden&&($.contains(q.activeElement)||ve.hidden)?($.hidden=!0,(V.readOnly?Z:se).focus()):ve.hidden?Ce(o):(je(!1),ze.focus()))}}I.addEventListener("click",()=>{E=!E,W.hidden=E,v.toggleAttribute("data-minimized",E),I.textContent=E?"+":"\u2212",I.setAttribute("aria-expanded",String(!E)),I.setAttribute("aria-label",E?"Expand settings":"Minimize settings")}),j.addEventListener("click",()=>Ce(o)),he.addEventListener("click",()=>Ce(n)),H.addEventListener("change",()=>r(H.value)),ze.addEventListener("click",()=>je(ve.hidden));function Re(d,y){ge(),$.hidden=!1,re.hidden=d,V.readOnly=d,V.value=y,V.placeholder=d?"":"Paste the copied gallery style",V.focus(),d&&V.select()}Z.addEventListener("click",async()=>{let d=u();try{await navigator.clipboard.writeText(d),A||($.hidden=!0,Ee.textContent="Style copied")}catch{if(A)return;Re(!0,d),Ee.textContent="Style selected. Choose Copy."}}),se.addEventListener("click",()=>{Ee.textContent="",Re(!1,"")}),ee.addEventListener("click",()=>{$.hidden=!0,(V.readOnly?Z:se).focus()}),re.addEventListener("click",()=>{if(!h(V.value)){ae.hidden=!1,V.setAttribute("aria-invalid","true"),V.setAttribute("aria-describedby",ae.id),V.focus();return}$.hidden=!0,Ee.textContent="Style applied to this preview",se.focus()}),ke.addEventListener("click",()=>{if(!ye)return;let d=URL.createObjectURL(new Blob([ye.header],{type:"text/plain"})),y=document.createElement("a");y.href=d,y.download="gallery-header-backup-"+ye.collectionId+".txt",y.click(),setTimeout(()=>URL.revokeObjectURL(d),1e3)});async function et(d=!1){if(d&&g(!1),!Ae.disabled){Ae.disabled=he.disabled=we.disabled=!0,B.inert=!0,Ae.textContent="Saving\u2026",G(d?"Removing\u2026":"Saving\u2026"),Ee.textContent=d?"Removing layout\u2026":"Saving to page header\u2026";try{await c(y=>{ye=y,A||(ke.hidden=!1)},d),A||(Ee.textContent="Saved to page header")}catch(y){A||(Ee.textContent=y.message||"Save failed. Copy code is still available.")}finally{A||(Ae.disabled=he.disabled=we.disabled=!1,we.hidden=s()==="Not saved yet",B.inert=!1,Ae.textContent="Save to page",G())}}}Ae.addEventListener("click",()=>et());function g(d){Se.hidden=!d,B.inert=d,fe.hidden=Ue.hidden=oe.hidden=d,d?(je(!1),qe.focus()):we.focus()}we.addEventListener("click",()=>g(!0)),qe.addEventListener("click",()=>g(!1)),_e.addEventListener("click",()=>et(!0)),ue.addEventListener("click",async()=>{let d=++x,y=p();try{await navigator.clipboard.writeText(y),!A&&d===x&&(Ee.textContent="Page code copied")}catch{if(A||d!==x)return;je(!0),Ee.textContent="Code selected. Choose Copy."}});for(let d of $e)d?.addEventListener("click",Oe,!0);return window.addEventListener("pagehide",Qe),document.addEventListener("keydown",Xe),We({source:t,options:e}),H.focus({preventScroll:!0}),{element:v,update:We,destroy:nt}}var Dr,Bo=Q(()=>{Ci();qt();Ft();Ei();zo();Dr=[{value:"cover",label:"Fill the card"},{value:"contain",label:"Fit the whole image"}]});function Do({activate:t,configure:e,installed:a}){let r=window.parent.document,i="gc-editor-blocks:"+location.pathname,o=new Set;try{o=new Set(JSON.parse(sessionStorage.getItem(i)||"[]"))}catch{}let n=".sqs-block-summary-v2[id],.sqs-block-gallery[id]",c="[data-fluid-engine-block][data-block-id]",s=()=>document.querySelector(".sqs-edit-mode-active")||document.documentElement.classList.contains("sqs-edit-mode-active"),p=r.createElement("button");p.type="button",p.style.cssText="align-self:center;background:white;color:#222;border:0;border-left:1px solid #ddd;padding:8px 10px;font:500 13px system-ui;cursor:pointer;white-space:nowrap";let u=0;function h(){let x=document.querySelectorAll(c+'[data-is-selected="true"]');return x.length===1?x[0].querySelector(n):null}function w(){u=0;for(let D of document.querySelectorAll(n))o.has(D.id)||a(D)?(D.classList.add("gc-editor-bound"),t(D)):D.classList.remove("gc-editor-bound");let x=s()&&h(),l=x&&r.querySelector('[data-test="block-toolbar"]');if(!l){p.remove();return}let m=x.classList.contains("gc-editor-bound"),T=m?e?"Configure carousel":"\u2713 Carousel enabled":"Use as carousel";p.disabled=m&&!e,p.title=p.disabled?"Resize this block here. Choose Configure layout after exiting Edit mode.":"",p.textContent!==T&&(p.textContent=T),p.parentElement!==l&&l.append(p)}function k(){u||(u=requestAnimationFrame(w))}function f(){try{sessionStorage.setItem(i,JSON.stringify([...o]))}catch{}}p.onpointerdown=x=>x.stopPropagation(),p.onclick=x=>{x.stopPropagation();let l=h();l&&(l.classList.contains("gc-editor-bound")||(o.add(l.id),f(),w()),e?.(l,p))};let E=new MutationObserver(k);E.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-is-selected"]});let A=new MutationObserver(k);return A.observe(r.body,{childList:!0,subtree:!0}),k(),{forget(x){o.delete(x.id),f(),k()},destroy(){E.disconnect(),A.disconnect(),cancelAnimationFrame(u),p.remove(),document.querySelectorAll(".gc-editor-bound").forEach(x=>x.classList.remove("gc-editor-bound"))}}}var Fo=Q(()=>{});var Ho,Ro=Q(()=>{Ho=`.gc-config-position{position:relative!important}
button.gc-config-launch{all:unset;box-sizing:border-box;position:absolute;inset:12px 12px auto auto;z-index:12;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:35px;padding:0 13px;border:1px solid #ffffff4a;border-radius:999px;background:#172331;color:white;box-shadow:0 2px 9px #12203233;font:550 12px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.01em;cursor:pointer;touch-action:manipulation}
.gc-config-launch svg{height:16px;width:16px}
button.gc-config-launch:hover,button.gc-config-launch[aria-expanded=true]{background:#2547b3}
button.gc-config-launch:focus-visible{outline:3px solid #6281ff;outline-offset:3px}
button.gc-config-launch:disabled{opacity:.65;cursor:default}
.sqs-edit-mode-active .gc-config-launch,.sqs-edit-mode-active [data-gc-author-panel]{display:none!important}
@media(max-width:700px){button.gc-config-launch{min-height:40px;inset:8px 8px auto auto}}

button.gc-edit-eye{position:fixed;bottom:24px;right:24px;z-index:2147483000;display:flex;align-items:center;gap:8px;padding:10px 14px;border:1px solid #ffffff60;border-radius:30px;background:#172331;color:white;font:550 13px/1.3 system-ui;cursor:pointer}
button.gc-edit-eye[hidden]{display:none!important}
.gc-edit-eye svg{width:20px;height:20px}
.gc-edit-eye[aria-pressed=true]{background:#2547b3}

/* The editor needs a real hit area up to each edge. Anchor its wrappers to
   the grid cell while keeping the native grid out of intrinsic sizing. */
.sqs-edit-mode-active [data-fluid-engine-block] .fluid-engine-block-contents:has(> .gc-editor-bound),
.sqs-edit-mode-active [data-fluid-engine-block] .gc-editor-bound {
  position:absolute!important;inset:0;height:auto!important;min-height:0!important;contain:size;
}
.sqs-edit-mode-active [data-fluid-engine-block] .gc-editor-bound > .sqs-block-content {
  display:contents!important;
}
.sqs-edit-mode-active [data-fluid-engine-block] .gc-editor-bound:not(.gc-edit-preview) > .sqs-block-content > :is(.summary-block-wrapper,.sqs-gallery-container,.sqs-gallery) {
  position:absolute!important;inset:0;overflow:hidden;
}
.sqs-edit-mode-active [data-gc-author-panel].gc-editor-panel {display:block!important}
`});var Uo={};Ti(Uo,{startInline:()=>ji});function lt(t,e={},a){let r=Qt.get(t),i={...at,...t==="spiral"?Je:wt(t,e),preset:t,colorSource:"section",typeSource:"native",...a==="summary"?{showButton:!1}:{},cardWidth:r.width,stageHeight:ot(t)?0:t==="spiral"?680:t==="wall"?660:540,autoplay:t==="timed",...t==="wall"?{background:"#101720",ink:"#f2f5f8"}:{}};for(let[o,n]of Object.entries(e))o.startsWith("mobile")&&i[o]===null?Number.isFinite(n)&&n>=0&&(i[o]=n):o!=="preset"&&Object.hasOwn(i,o)&&typeof n==typeof i[o]&&(i[o]=n);return i.popupDesktopLayout!=="drawer"&&(i.popupDesktopLayout="split"),t==="spiral"&&("mobileSizing"in e||(i.mobileSizing=i.mobileGap!=null||i.mobileCardWidth!=null),"titleCustom"in e||(i.titleCustom=!!(i.titleSize||i.titlePalette==="custom"||i.titleWeight!=="inherit")),"bodyCustom"in e||(i.bodyCustom=!!(i.descriptionCustom||i.descriptionSize)),"overlayEnabled"in e||(i.overlayEnabled=i.imageTintOpacity>0),"cardBorderEnabled"in e||(i.cardBorderEnabled=i.borderWidth>0)),i}function $o(t){return Kt(t).flatMap(e=>e.typography?[...e.fields,{key:e.typography,type:"checkbox"}]:e.fields).filter(e=>!No.has(e.key))}function Wr(t){let e=Object.fromEntries($o(t).map(({key:a})=>[a,t[a]]));return JSON.stringify({format:"gallery-studio-style",version:1,preset:t.preset,values:e})}function Or(t,e){let a;try{a=JSON.parse(t)}catch{return null}if(a?.format!=="gallery-studio-style"||a.version!==1||!Qt.has(a.preset)||!a.values||typeof a.values!="object"||Array.isArray(a.values))return null;let r=lt(a.preset);for(let i of No)r[i]=e[i];for(let i of $o(r)){let o=a.values[i.key];if(o!==void 0){if(i.type==="range"){if(i.inherits&&o===null)continue;let n=i.percent&&a.values.spiralRiseUnit==="percent"?i.percent:i;if(!Number.isFinite(o)||o<n.min||o>n.max)return null}else{if(i.type==="checkbox"&&typeof o!="boolean")return null;if(["select","palette"].includes(i.type)&&!i.choices.some(n=>n.value===o))return null}if(i.type==="color"&&!/^#[0-9a-f]{6}$/i.test(o))return null;r[i.key]=o}}return r}function Go(t){return t.replace(/^spiralRim/,"borderColor").replace(/^spiralRadius$/,"radius")}function zi(t,e){let a=new Map;for(let r of Kt(t,e))if(["Elements","Image","Title","Description","Card","Control styling","Theme"].includes(r.title)){for(let i of r.fields)i.key!=="cardWidth"&&a.set(Go(i.key),i);r.typography&&a.set(r.typography,{key:r.typography})}for(let r of["titlePalette","descriptionCustom"])a.set(r,{key:r});return a}function Li(t,e){let a=lt(e.preset,{},t.source.type);for(let[r,i]of zi(e,t.source.type))e[i.key]!==a[i.key]&&t.shared.set(r,e[i.key])}function Wo(t,e){return lt(t.preset,{...t,colorSource:t.colorSource==="section"?"section":"custom",typeSource:t.typeSource==="native"?"native":"preset"},e)}function Zt(t,e){let a=lt(e.preset,{},t.type),r={preset:e.preset,colorSource:e.colorSource,typeSource:e.typeSource};for(let o of["mobileSizing","titleCustom","bodyCustom","overlayEnabled","cardBorderEnabled"])r[o]=e[o];["wall","ring","angled"].includes(e.preset)&&(r.cardsPerMinute=e.cardsPerMinute),ot(e.preset)&&(r.stageHeight=e.stageHeight);for(let o of Object.keys(a))e.colorSource==="section"&&Oo.has(o)||e[o]!==a[o]&&(r[o]=e[o]);t.editorBlockFit&&(r.editorBlockFit=!0);let i={v:1,selector:t.selector,type:t.type,options:r};return`<script type="application/json" data-gallery-layout>
`+JSON.stringify(i,null,2).replaceAll("<","\\u003c")+`
<\/script>`}function ji(){let t=window.GalleryStudioInline;if(t?.editorBlocks)return t;t&&t.destroy();let e=window.self!==window.top&&window.frameElement?.id==="sqs-site-frame"&&!!document.querySelector('script[type="application/json"][data-gallery-configure],script[type="application/json"][data-gallery-editor]'),a=document.querySelectorAll('script[type="application/json"][data-gallery-layout]');if(!e&&!a.length)return null;let r=xi(),i=new Map(r.map(l=>[l.root,{source:l,installed:null,options:null,mounted:null,presets:new Map,shared:new Map}])),o=null,n=null,c=null,s=!1,p=null,u=[],h=!1;function w(l,m){return l.mounted?l.mounted.instance.update({...m,previewScroll:!1}):l.mounted=Pi({selector:l.source.selector,type:l.source.type,options:m,previewSamples:e}),(l.mounted||l.source.editorBlockFit)&&(l.options={...m}),!!l.mounted}function k(l=!0){if(!n)return;let m=n;n=null,o?.destroy(l),o=null,m.button?.setAttribute("aria-expanded","false"),l&&m.button?.focus({preventScroll:!0})}function f(l){k(),l.installed||(l.source.editorBlockFit=!1,p?.forget(l.source.root)),l.presets.clear(),l.shared.clear(),l.installed?(w(l,l.installed),Li(l,l.installed)):(l.mounted?.destroy(),l.mounted=null,l.options=null)}function E(l,m=l.button){if(rt()&&!h)return;if(n===l){k();return}k(!1);let{source:T}=l;if((!l.mounted||T.type==="summary")&&(T.items=ut(T.root,T.type,location.href,e)),!T.items.length&&!T.editorBlockFit){let v="Add items in Squarespace, then try again";l.button.querySelector("span").textContent=v,l.button.setAttribute("aria-label",v);return}l.button.querySelector("span").textContent="Configure layout",l.button.setAttribute("aria-label","Configure "+T.name+" layout");let D=l.options||l.installed||lt("arc-tabs",T.type!=="list"?{galleryWidth:"source"}:{},T.type);if(T.type!=="list"&&D.preset==="stack"&&(D=lt("arc-tabs",{galleryWidth:"source"}),w(l,D)),!l.mounted&&!w(l,D)&&!T.editorBlockFit){l.button.textContent="No supported layout here";return}n=l;let R=v=>{w(l,v),l.presets.set(v.preset,{...v})};o=qo({source:T,trigger:m,options:{...l.options},onClose:k,onRestore:()=>f(l),onPreset:v=>{if(!Qt.has(v)||T.type!=="list"&&v==="stack")return;l.presets.set(l.options.preset,{...l.options});let q={...l.presets.get(v)||lt(v,{},T.type),galleryWidth:l.options.galleryWidth,galleryHeight:l.options.galleryHeight},M=zi(q,T.type);for(let[S,P]of l.shared){let b=M.get(S);b&&(!b.choices||b.choices.some(C=>C.value===P))&&(q[b.key]=P)}R(q),o.update({source:T,options:{...l.options}})},onOption:(v,q)=>{if(!Object.hasOwn(l.options,v)||v==="preset")return;let M={...l.options,[v]:q},S=Go(v);zi(l.options,T.type).has(S)&&l.shared.set(S,q),R(M)},getSaveState:()=>l.installed?Zt(T,l.options)===Zt(T,l.installed)?"Saved to page":"Unsaved changes":"Not saved yet",getCode:()=>Zt(T,l.options),onSave:async(v,q=!1)=>{if(s)throw Error("Another gallery is still saving. Please wait.");let M={...l.options},S=Di();s=!0;try{await Fi({snippet:Zt(T,M),context:S,onBackup:v,remove:q}),q?(A.delete(T.selector),T.editorBlockFit=!1,l.installed=null,n===l?f(l):(l.presets.clear(),l.shared.clear(),l.mounted?.destroy(),l.mounted=null,l.options=null)):l.installed=M,p?.forget(T.root)}finally{s=!1}},getStyle:()=>Wr(l.options),applyStyle:v=>{let q=Or(v,l.options);return!q||T.type!=="list"&&q.preset==="stack"?!1:(l.presets.set(l.options.preset,{...l.options}),l.shared.clear(),Li(l,q),R(q),o.update({source:T,options:l.options}),!0)}}),o.element.setAttribute("data-gc-author-panel",""),l.button.setAttribute("aria-expanded","true")}let A=new Map;for(let l of a)try{let m=JSON.parse(l.textContent),T=document.querySelectorAll(m.selector),D=T.length===1&&i.get(T[0]);if(m.v!==1||!Qt.has(m.options?.preset)||((m.type==="gallery"||m.type==="summary")&&A.set(m.selector,m),!D||m.type!==D.source.type))continue;D.source.editorBlockFit=m.options.editorBlockFit===!0,D.installed=Wo(m.options,m.type),Li(D,D.installed)}catch{console.warn("Gallery Studio: skipped an invalid page layout.")}for(let l of i.values())l.installed&&w(l,l.installed);if(e){let m=function(M=!1){l.setAttribute("aria-pressed",String(M)),l.querySelector("span").textContent=M?"Edit native content":"Preview galleries",l.hidden=!rt()||![...i.values()].some(S=>S.mounted)},T=function(M){if(!M.mounted||M.source.root.isConnected)return;let S=M.source.root,P=document.querySelectorAll(M.source.selector);if(P.length!==1)return;let b=P[0];M.mounted.destroy(),M.mounted=null,M.source.root=b,i.delete(S),i.set(b,M),w(M,M.options);let C=b.querySelector(M.source.type==="list"?".user-items-list":".sqs-block-content")||b;M.button&&(getComputedStyle(C).position==="static"&&C.classList.add("gc-config-position"),C.append(M.button))},R=function(M){let{source:S}=M;if(!S.selector)return;let P=S.root.querySelector(S.type==="list"?".user-items-list":".sqs-block-content")||S.root,b=getComputedStyle(P).position==="static";b&&P.classList.add("gc-config-position");let C=document.createElement("button");C.type="button",C.className="gc-config-launch",C.setAttribute("aria-expanded","false"),C.setAttribute("aria-label","Configure "+S.name+" layout"),C.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h7m4 0h5M2 14h3m4 0h9"/><circle cx="11" cy="6" r="2"/><circle cx="7" cy="14" r="2"/></svg><span>Configure layout</span>',C.addEventListener("click",()=>E(M)),P.append(C),M.button=C,u.push(()=>{C.remove(),b&&P.classList.remove("gc-config-position")})},v=function(M){if(i.has(M))return i.get(M);let S=[...i.values()].find(L=>L.source.root.id===M.id&&!L.source.root.isConnected);if(S){let L=S.options;return S.mounted?.destroy(),S.mounted=null,i.delete(S.source.root),S.source.root=M,i.set(M,S),R(S),L&&w(S,L),S}let P=xi(document,M).find(L=>L.root===M);if(!P)return null;let b={source:P,installed:null,options:null,mounted:null,presets:new Map,shared:new Map},C=A.get(P.selector);return C&&C.type===P.type&&(b.installed=Wo(C.options,P.type)),i.set(M,b),R(b),b};c=document.createElement("style"),c.textContent=Ho,document.head.append(c);let l=document.createElement("button");l.type="button",l.className="gc-edit-eye",l.setAttribute("aria-label","Preview gallery layouts"),l.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span></span>',l.onclick=()=>{let M=l.getAttribute("aria-pressed")!=="true";for(let S of[...i.values()])T(S),S.mounted?.instance.setEditPreview(M);m(M)},document.body.append(l),m();let D=Ai(M=>{M&&!h&&k(!1),M||requestAnimationFrame(()=>{if(l.isConnected)for(let S of[...i.values()])T(S)}),m()});u.push(()=>{D(),l.remove()});for(let M of i.values())R(M);let q=new WeakSet;p=Do({installed(M){let S=i.get(M)?.installed||A.get("#"+CSS.escape(M.id))?.options;return!!(S&&S.galleryHeight!=="custom"&&(i.get(M)?.source.editorBlockFit||A.get("#"+CSS.escape(M.id))?.options.editorBlockFit))},activate(M){let S=v(M);if(S&&(S.source.editorBlockFit=!0,S.button?.isConnected||R(S),!(!h&&!S.options&&!S.installed))){if(S.mounted&&q.has(S.mounted)&&M.classList.contains("gc-edit-preview")&&!S.mounted.host.isConnected&&(S.mounted.destroy(),S.mounted=null),S.mounted&&S.source.items.some(P=>P.sample)&&M.querySelector('.summary-block-wrapper .summary-title-link[href]:not([href=""]),.summary-block-wrapper .summary-thumbnail-container[href]:not([href=""])')&&(S.mounted.destroy(),S.mounted=null),!S.mounted){if(S.source.items=ut(M,S.source.type,location.href,e),!S.source.items.length||!w(S,S.options||S.installed||lt("arc-tabs",{galleryWidth:"source"},S.source.type)))return;n===S&&o?.update({source:S.source,options:S.options})}rt()&&!q.has(S.mounted)?(S.mounted.instance.setEditPreview(!0),q.add(S.mounted),m(!0)):rt()||q.delete(S.mounted)}},configure:h?(M,S)=>{let P=v(M);P&&(E(P,S),o?.element.classList.add("gc-editor-panel"))}:null}),u.push(()=>p.destroy()),window.addEventListener("pagehide",()=>p.destroy(),{once:!0})}let x={version:1,editorBlocks:!0,destroy(){k(!1);for(let l of i.values())l.mounted?.destroy();for(let l of u)l();c?.remove(),delete window.GalleryStudioInline}};return window.GalleryStudioInline=x,x}var Qt,Oo,No,_o=Q(()=>{Ri();Ei();ki();Bo();Fo();Ro();Ft();Qt=new Map(Et.map(t=>[t.id,t])),Oo=new Set(["background","ink","accent"]);No=new Set([...Oo,"colorSource","typeSource","clickAction","popupDesktopLayout"]);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ji,{once:!0}):ji()});var Nr;document.querySelector('script[type="application/json"][data-gallery-configure], script[type="application/json"][data-gallery-layout], script[type="application/json"][data-gallery-editor]')&&(Nr=(await Promise.resolve().then(()=>(_o(),Uo))).startInline);export{Nr as startInline};
