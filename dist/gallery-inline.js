var Xa=Object.defineProperty;var Q=(t,e)=>()=>(t&&(e=t(t=0)),e);var Ti=(t,e)=>{for(var o in e)Xa(t,o,{get:e[o],enumerable:!0})};function Bi(t,e){if(t===void 0)return null;let o=new Map([...t.matchAll(Va)].map(i=>[i[1].toLowerCase(),i[2]??i[3]??i[4]??""]));if(!o.has("data-gallery-layout"))return null;if(o.get("type")!=="application/json")throw Error("An existing gallery setting is not JSON. Check the page header before saving.");let r;try{r=JSON.parse(e)}catch{throw Error("An existing gallery setting contains invalid JSON. Check the page header before saving.")}if(r?.v!==1||typeof r.selector!="string"||!["list","gallery","summary"].includes(r.type)||!r.options)throw Error("An existing gallery setting has an unsupported format. Check the page header before saving.");return r}function Ya(t,e,o=!1){let r=[...e.matchAll(qi)];if(r.length!==1||r[0][0]!==e.trim())throw Error("Invalid gallery settings.");let i=Bi(r[0][1],r[0][2]);if(!i)throw Error("Missing gallery settings.");let a=!1,n=t.replace(qi,(c,s,d)=>{let g=Bi(s,d);return!g||g.selector!==i.selector?c:o||a?"":(a=!0,e)});return o||a?n:n+(n&&!n.endsWith(`
`)?`
`:"")+e+`
`}function Di(t=window){let e=t.Static?.SQUARESPACE_CONTEXT,o=e?.collection?.id,r=e?.website?.id,i=t.document.cookie.split(";").map(a=>a.trim()).find(a=>a.startsWith("crumb="))?.slice(6);if(!zt.test(o||"")||!zt.test(r||""))throw Error("Open this page on Squarespace to save. Copy code is available for local previews.");if(!i)throw Error("Sign in to this Squarespace site, then reload the page to save.");return{collectionId:o,websiteId:r,crumb:decodeURIComponent(i)}}async function Fi({snippet:t,context:e,remove:o=!1,fetchImpl:r=fetch,onBackup:i=()=>{}}){let{collectionId:a,websiteId:n,crumb:c}=e;if(!zt.test(a||"")||!zt.test(n||"")||!c)throw Error("A signed-in Squarespace page is required.");async function s(){let E=await r("/api/commondata/GetCollectionSettings?collectionId="+a,{credentials:"same-origin",cache:"no-store",redirect:"error",headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!E.ok)throw Error("Cannot read page settings. Sign in and check your page-editing permissions.");let A=await E.json(),x=A.collectionData??A;if(x?.id!==a||x.websiteId!==n||x.deleted===!0||x.folder===!0||x.dropdown===!0)throw Error("Page settings do not match this page.");if(x.headerInjectCode!=null&&typeof x.headerInjectCode!="string")throw Error("Unexpected page header format.");return{model:x,memberAreaData:A.memberAreaData??{}}}let d=await s();if(d.model.passwordProtected&&typeof d.model.password!="string")throw Error("This page has a private password setting. Use Copy code in its native Page Settings to preserve that password.");let g=d.model.headerInjectCode??"",f=Ya(g,t,o);if(f===g)return{unchanged:!0};i({collectionId:a,header:g,savedAt:new Date().toISOString()});let S=await s();if(JSON.stringify(S)!==JSON.stringify(d))throw Error("Page settings changed while saving. Review the page and save again.");let M;try{M=await r("/api/commondata/SaveCollectionSettings",{method:"POST",credentials:"same-origin",redirect:"error",headers:{"Content-Type":"application/json; charset=UTF-8","X-CSRF-Token":c},body:JSON.stringify({collectionData:{...S.model,collectionId:a,headerInjectCode:f},memberAreaData:S.memberAreaData}),signal:AbortSignal.timeout(2e4)})}catch{throw Error("Save could not be confirmed. Reload and check the page before trying again. Your header backup is available.")}if(!M.ok)throw Error("Squarespace rejected the save. Check your sign-in and page-editing permissions.");let m;try{m=await s()}catch{throw Error("Save was sent but could not be verified. Reload and check the page before trying again.")}if((m.model.headerInjectCode??"").trim()!==f.trim())throw Error("Squarespace did not return the expected header. Reload and check before trying again.");return{unchanged:!1}}var zt,qi,Va,Ri=Q(()=>{zt=/^[a-f0-9]{24}$/i,qi=/<!--[\s\S]*?-->|<script\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script\s*>/gi,Va=/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g});function jt(t,e){let o="http://www.w3.org/2000/svg";function r(E,A,x){let w=document.createElementNS(o,E);for(let[C,u]of Object.entries(A))w.setAttribute(C,u);return x?.append(w),w}let i=r("svg",{width:0,height:0,"aria-hidden":"true"});i.style.position="absolute",t.append(i);let a=r("defs",{},i),n=r("filter",{id:e+"-shadow",x:"-100%",y:"-100%",width:"300%",height:"300%","color-interpolation-filters":"sRGB"},a),c=r("feMorphology",{in:"SourceAlpha",operator:"dilate"},n),s=r("feGaussianBlur",{},n),d=r("feOffset",{result:"mask"},n),g=r("feFlood",{},n);r("feComposite",{in2:"mask",operator:"in"},n);let f=r("feMerge",{},n);r("feMergeNode",{},f),r("feMergeNode",{in:"SourceGraphic"},f);let S=r("filter",{id:e+"-tint","color-interpolation-filters":"sRGB"},a),M=r("feFlood",{},S);r("feComposite",{in2:"SourceGraphic",operator:"atop"},S);let m=n.cloneNode(!0);return m.id=e+"-card-shadow",a.append(m),E=>{let A=(E.cardShadowAngle??90)*Math.PI/180;m.querySelector("feMorphology").setAttribute("radius",E.cardShadowSpread||0),m.querySelector("feGaussianBlur").setAttribute("stdDeviation",(E.cardShadowBlur||0)/2);let x=m.querySelector("feOffset");x.setAttribute("dx",Math.cos(A)*(E.cardShadowDistance||0)),x.setAttribute("dy",Math.sin(A)*(E.cardShadowDistance||0)),m.querySelector("feFlood").setAttribute("flood-color",E.cardShadowColor||"#000");let w=[];E.shadowEnabled&&w.push("url(#"+n.id+")"),E.cardShadow&&w.push("url(#"+m.id+")");let C=E.shadowAngle*Math.PI/180;c.setAttribute("radius",E.shadowSpread),s.setAttribute("stdDeviation",E.shadowBlur/2),d.setAttribute("dx",Math.cos(C)*E.shadowDistance),d.setAttribute("dy",Math.sin(C)*E.shadowDistance),g.setAttribute("flood-color",E.shadowColor),M.setAttribute("flood-color",E.imageTint),t.style.setProperty("--gc-shadow-filter",w.join(" ")||"none"),t.style.setProperty("--gc-image-filter",E.imageTint.endsWith("00")&&E.imageTint.length===9?"none":"url(#"+S.id+")")}}var ii=Q(()=>{});function Hi(t,e){let o=(n,c)=>t.toggleAttribute("data-finish-"+n,!!c),r=(n,c)=>t.style.setProperty("--finish-"+n,c);function i(n,c){let s=e[n+"Angle"]*Math.PI/180,d=e[n+"Distance"];return[Math.cos(s)*d,Math.sin(s)*d,e[n+"Blur"],e[n+"Spread"]].map(g=>g+"px").join(" ")+" "+c}for(let n of["surfaceEnabled","cardBackground","cardShadow","imageBorder","shadowEnabled","bodyCustom","overlayEnabled"])o(n.toLowerCase(),e[n]);o("padding",e.carouselPadding),o("card-padding",e.cardPadding),o("image-size",e.imageWidth!==100||e.imageAlign!=="center"),o("original",e.aspectRatio==="original"),o("crop",e.aspectRatio&&e.aspectRatio!=="layout"),o("circle",e.aspectRatio==="circle"),o("order",e.cardOrder&&e.cardOrder!=="layout"),o("align",e.cardAlign&&e.cardAlign!=="layout"),o("equal",e.cardSizing==="equal"),o("icon",e.controlIconSize),o("button-padding",e.controlPadding),o("clear-button",e.controlBackground===!1),o("title-align",e.titleAlign!=="inherit"),o("media-gap",e.mediaGap),o("title-gap",e.titleGap),o("button-gap",e.buttonGap),o("mirror",e.mirrorOverlay&&e.backFace==="mirror"),r("mirror",e.mirrorColor),o("caption",e.showDescription||e.showButton),o("image-padding",e.imagePadding);let a={surface:e.surfaceColor,"surface-radius":e.surfaceRadius+"px","carousel-padding":e.carouselPadding+"px",card:e.cardColor,"card-padding":e.cardPadding+"px","card-shadow":i("cardShadow",e.cardShadowColor),"image-border":e.imageBorderSize+"px solid "+e.imageBorderColor,"image-radius":e.imageRadius+"px","image-width":e.imageWidth+"%","image-padding":e.imagePadding+"%",left:e.imageAlign==="left"?"0":"auto",right:e.imageAlign==="right"?"0":"auto",ratio:e.aspectRatio==="circle"?"1":e.aspectRatio==="original"?"auto":e.aspectRatio?.replace(":"," / "),order:e.cardOrder==="content"?-1:1,align:{top:"start",middle:"center",bottom:"end"}[e.cardAlign]||"normal","title-align":e.titleAlign,"description-align":e.descriptionAlign,"description-weight":e.descriptionWeight,"media-gap":e.mediaGap+"px","title-gap":e.titleGap+"px","button-gap":e.buttonGap+"px",icon:e.controlIconSize+"px","button-padding":e.controlPadding+"px",duration:e.hoverDuration+"ms"};for(let[n,c]of Object.entries(a))r(n,c);e.cardBorderEnabled&&t.style.setProperty("--gc-line-color",e.borderColor),t.style.setProperty("--gc-line-size",(e.cardBorderEnabled?e.borderWidth:0)+"px"),t.style.setProperty("--gc-tint",e.imageTint),t.style.setProperty("--gc-tint-opacity","0")}var Wi=Q(()=>{});function Ni(t){let e=document.createElement("template");return e.innerHTML=t,e.content}function xt(t,e){return t&&URL.canParse(t,e)?new URL(t,e).href:null}function Ja(t,e){let o=t.querySelector(".sqs-gallery-container"),r=Array.from(t.querySelectorAll(".slide"),i=>{let a=i.querySelector("img[data-src], img[data-image], img[src]"),n=i.querySelector(".image-slide-anchor, a[href]");return{type:i.dataset.type||null,imageUrl:xt(a?.dataset.src||a?.dataset.image||a?.getAttribute("src"),e),imageId:a?.dataset.imageId??null,dimensions:a?.dataset.imageDimensions??null,focalPoint:a?.dataset.imageFocalPoint??null,alt:a?.getAttribute("alt")??null,title:n?.dataset.title??i.querySelector(".meta-title")?.textContent??null,descriptionHtml:n?.dataset.description??i.querySelector(".meta-description")?.innerHTML??null,href:xt(n?.getAttribute("href"),e),lightbox:!!n?.classList.contains("js-gallery-lightbox-opener"),html:i.outerHTML}});return{layout:o?.dataset.design??null,settings:{...o?.dataset},slides:r}}function Ka(t,e){return Array.from(Ni(t).querySelectorAll(".sqs-block"),o=>{let r=o.dataset.sqspBlock||[...o.classList].find(a=>a.startsWith("sqs-block-")&&a!=="sqs-block-website-component")?.slice(10),i={id:o.id||null,type:r||null,typeId:o.dataset.blockType??null,html:o.outerHTML};return(r==="gallery"||o.matches(".gallery-block, .sqs-block-gallery"))&&(i.gallery=Ja(o,e)),i})}async function Za(t,e){let o=await fetch(t,{mode:"same-origin",signal:e});if(!o.ok)return null;let r=await o.text(),i=Ni(r.split(/<\/head\s*>/i,1)[0]),a=Array.from(i.querySelectorAll("meta[content]"),n=>({name:n.getAttribute("property")||n.getAttribute("name")||n.getAttribute("itemprop"),content:n.getAttribute("content")})).filter(n=>n.name);return{title:i.querySelector("title")?.textContent??null,description:a.find(n=>n.name.toLowerCase()==="description")?.content??null,canonicalUrl:xt(i.querySelector('link[rel~="canonical"]')?.getAttribute("href"),o.url),meta:a}}async function It(t,{signal:e,includeSeo:o=!0}={}){if(!t)throw new Error("A linked post URL is required.");let r=new URL(t,location.href);if(r.origin!==location.origin)throw new Error("The linked post must be on this site.");r.hash="",r.searchParams.delete("format");let i=new URL(r);i.searchParams.set("format","json");let a=await fetch(i,{mode:"same-origin",signal:e});if(!a.ok)throw new Error("Could not load post JSON ("+a.status+").");let{item:n}=await a.json();if(!n?.id||typeof n.body!="string")throw new Error("This URL did not return a post body.");let c=xt(n.fullUrl,a.url)||r.href,s=null;try{o&&(s=await Za(r,e))}catch(d){if(e?.aborted)throw d}return{id:n.id,url:c,title:n.title??null,excerptHtml:n.excerpt??null,publishedAt:n.publishOn??null,createdAt:n.addedOn??null,updatedAt:n.updatedOn??null,author:n.author??null,authorId:n.authorId??null,location:n.location??null,tags:n.tags??[],categories:n.categories??[],featuredImageUrl:xt(n.assetUrl,c),seo:{item:n.seoData??null,page:s},bodyHtml:n.body,blocks:Ka(n.body,c),rawItem:n}}var oi=Q(()=>{});function $i(t,e,{range:o,select:r,swatch:i},a){let n=(b,h)=>({key:b,label:h,type:"checkbox"}),c=(b,h,L,H,W="px",j=1)=>o(b,h,L,H,j,W),s=(b,h,L)=>L.map(H=>({...H,when:[b,h]})),d=(b,...h)=>({title:b,fields:h.flat()}),g=b=>a.flatMap(h=>h.fields).find(h=>h.key===b),f=t.preset==="spiral",S=t.preset==="stack",M=["wall","ring","angled"].includes(t.preset),m=M||t.preset==="timed",E=f?"spiralGap":"gap",A=e!=="gallery",x={inherit:"Inherit",...Object.fromEntries(Array.from({length:9},(b,h)=>[100*(h+1),String(100*(h+1))]))},w={inherit:"Inherit",left:"Left",center:"Center",right:"Right"};function C(b,h,L,H,W,j){return{...d(b,c(L,"Size",0,4,"rem",.05),r(H,"Weight",x),i(W,"Color"),r(j,"Alignment",w)),typography:h}}function u(b,h,L,H){return[n(b,h),...s(b,!0,[c(L+"Angle","Angle",0,360,"\xB0"),c(L+"Distance","Distance",0,48),c(L+"Blur","Blur",0,40),c(L+"Spread","Spread",0,16),i(H,"Color")])]}let z=(b,h)=>({...g(h),key:b,label:"Mobile "+g(h).label.toLowerCase(),inherits:h}),P=S?[]:[n("autoplay","Autoplay"),...s("autoplay",!0,[r("playbackMode","Movement",{continuous:"Continuous",step:"One card at a time"}),r("direction","Direction",{forward:"Forward",reverse:"Reverse"})]),{...c("cardsPerMinute","Cards per minute",1,60,"",.5),when:["autoplay",!0],condition:b=>b.playbackMode==="continuous"},{...c("duration","Time per card",1,15,"s",.5),when:["autoplay",!0],condition:b=>b.playbackMode==="step"}],k=[d("Elements",n("showImage","Show image"),n("showTitles","Show title"),...A?[n("showDescription","Show description"),n("showButton","Show button")]:[],n("showControls","Show controls")),d("Main carousel",...A?[r("heightMode","Height",{auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),...s("heightMode","pixels",[c("stageHeight","Height",120,1600)]),...s("heightMode","viewport",[c("viewportHeight","Window height",15,100,"%")])]:[],c("carouselPadding","Carousel padding",0,64),g("spiralWidth"),n("surfaceEnabled","Background"),...s("surfaceEnabled",!0,[i("surfaceColor","Color"),c("surfaceRadius","Corner radius",0,64)]),r("edgeMode","Edges",{preset:"Layout default",hard:"Hard edge",gradient:"Fade at edges"}),g("edgeFade"),g("spiralGap"),...P),d("Spiral",g("spiralRiseUnit"),{...g("spiralRise"),label:"Rise"},r("textPlacement","Text placement",{below:"Below the spiral",card:"On each card"}),g("showSlots")),d("Image",r("aspectRatio","Image crop",Object.fromEntries(["original","1:1","3:2","2:3","4:3","3:4","16:9","2.4:1","circle","4:5","9:16"].map(b=>[b,b==="original"?"Original":b==="circle"?"Circle":b]))),r("fit","Image sizing",{cover:"Fill",contain:"Fit"}),c("imageWidth","Image width",20,100,"%"),r("imageAlign","Alignment",{left:"Left",center:"Center",right:"Right"}),c("imagePadding","Image padding",0,20,"%"),n("imageBorder","Image border"),...s("imageBorder",!0,[i("imageBorderColor","Color"),c("imageBorderSize","Thickness",0,12),c("imageRadius","Corner radius",0,64)]),u("shadowEnabled","Image shadow","shadow","shadowColor"),n("overlayEnabled","Overlay"),...s("overlayEnabled",!0,[i("imageTint","Color")])),C("Title","titleCustom","titleSize","titleWeight","titleColor","titleAlign"),...A?[C("Description","bodyCustom","descriptionSize","descriptionWeight","descriptionColor","descriptionAlign")]:[],d("Card",g("cardWidth"),r("cardSizing","Height",{content:"Fit to content",equal:"Equal height"}),r("cardOrder","Element order",{media:"Media first",content:"Content first"}),c("cardPadding","Card padding",0,80),c("mediaGap","Space between image and text",0,80),c("titleGap","Space below title",0,80),...A?[c("buttonGap","Space above button",0,80)]:[],r("cardAlign","Vertical alignment",{middle:"Middle",top:"Top",bottom:"Bottom"}),n("cardBackground","Background"),...s("cardBackground",!0,[i("cardColor","Color")]),n("cardBorderEnabled","Card border"),...s("cardBorderEnabled",!0,[i(f?"spiralRim":"borderColor","Color"),g("borderWidth")]),g(f?"spiralRadius":"radius"),u("cardShadow","Card shadow","cardShadow","cardShadowColor"),g("backFace"),g("backColor"),...s("backFace","mirror",[n("mirrorOverlay","Mirrored image overlay")]),{...i("mirrorColor","Color"),when:["mirrorOverlay",!0],condition:b=>b.backFace==="mirror"}),d("Interaction",...S?[]:[n("allowDragging","Allow dragging")],...["arc","arc-tabs","showcase"].includes(t.preset)?s("allowDragging",!0,[n("showDragLabel","Show drag label")]):[],n("pauseOnHover","Pause on hover"),g("hoverEffect"),g("hoverAmount"),c("hoverDuration","Hover duration",0,1e3,"ms",10),r("clickAction","Card click",{source:e==="summary"?"Post button only":A?"Button only":"Image link only",link:e==="summary"?"Follow post link":A?"Follow button link":"Follow image link",preview:e==="summary"?"Open blog post":"Open preview",none:"Do nothing"}),g("reducedMotion")),d("Control styling",g("controlSize"),c("controlIconSize","Icon size",0,60),c("controlPadding","Button padding",0,32),g("controlShape"),g("arrowStyle"),n("controlBackground","Button background"),g("controlPalette"),g("controlInk"),g("controlFill")),d("Mobile",n("mobileSizing","Customize mobile sizing"),z("mobileCardWidth","cardWidth"),z("mobileGap",E),{...c("mobileCardPadding","Mobile card padding",0,80),inherits:"cardPadding"},{...c("mobileCarouselPadding","Mobile carousel padding",0,64),inherits:"carouselPadding"},...f?[z("mobileSpiralWidth","spiralWidth")]:[],...A?[r("mobileHeightMode","Mobile height",{inherit:"Use main height",auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...c("mobileStageHeight","Mobile height",120,1600),inherits:"stageHeight",when:["mobileHeightMode","pixels"]},{...c("mobileViewportHeight","Window height",15,100,"%"),when:["mobileHeightMode","viewport"]}]:[]),d("Theme",r("colorSource","Colors",{section:"Section theme",custom:"Custom"}),...s("colorSource","custom",[i("background","Background"),i("ink","Text"),i("accent","Accent")]),r("typeSource","Typography",{native:"Site typography",preset:"Layout default"})),a.find(b=>b.title==="Popup")];if(f)return k;e==="summary"&&(k.find(b=>b.title==="Popup").fields=[]);let R=k.find(b=>b.title==="Main carousel"),D=g("stageHeight");R.fields=[g("galleryWidth"),g("galleryHeight"),...D?[r("heightMode",D.label,{auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...D,when:["heightMode","pixels"]},{...c("viewportHeight","Window height",15,100,"%"),when:["heightMode","viewport"]}]:[],...R.fields.filter(b=>["carouselPadding","surfaceEnabled","surfaceColor","surfaceRadius"].includes(b?.key)),g("gap"),g("edgeMode"),g("edgeFade"),...P];for(let b of["aspectRatio","cardOrder","cardAlign"])k.flatMap(L=>L?.fields||[]).find(L=>L?.key===b).choices.unshift({value:"layout",label:"Layout default"});let N=k.find(b=>b.title==="Spiral");N.title="Layout",N.fields=[g("depth"),g("navigation")];let q=new Set;if(t.preset!=="ring")for(let b of["backFace","backColor","mirrorOverlay","mirrorColor"])q.add(b);if(S)for(let b of["showControls","pauseOnHover"])q.add(b);if(m)for(let b of["cardOrder","cardSizing","mediaGap"])q.add(b);M&&q.add("cardAlign");let v=k.find(b=>b.title==="Mobile");v.fields=v.fields.filter(b=>!["mobileHeightMode","mobileViewportHeight","mobileStageHeight"].includes(b.key)),D&&v.fields.push(r("mobileHeightMode","Mobile height",{inherit:"Use main height",auto:"Auto",pixels:"Pixels",viewport:"Viewport"}),{...D,key:"mobileStageHeight",label:"Mobile height",inherits:"stageHeight",when:["mobileHeightMode","pixels"]},{...c("mobileViewportHeight","Window height",15,100,"%"),when:["mobileHeightMode","viewport"]});for(let b of k)b.fields=b.fields.filter(h=>h?.key&&!q.has(h.key));return k.filter(b=>b.fields.length&&!(S&&b.title==="Control styling"))}var Tt,Oi,qt=Q(()=>{Tt={mobileSizing:!1,carouselPadding:0,surfaceEnabled:!1,surfaceColor:"#ffffff",surfaceRadius:0,heightMode:"pixels",viewportHeight:65,mobileHeightMode:"inherit",mobileViewportHeight:65,mobileStageHeight:null,mobileCarouselPadding:null,mobileSpiralWidth:null,mobileCardPadding:null,textPlacement:"below",cardOrder:"media",cardAlign:"middle",cardSizing:"content",titleAlign:"inherit",descriptionAlign:"inherit",descriptionWeight:"inherit",titleGap:0,buttonGap:0,mediaGap:0,cardBackground:!1,cardColor:"#ffffff",imageWidth:100,imageAlign:"center",imageBorder:!1,imageBorderSize:1,imageBorderColor:"#263448",imageRadius:0,mirrorOverlay:!1,mirrorColor:"#000000",hoverDuration:250,playbackMode:"continuous",cardsPerMinute:7.5,direction:"forward",pauseOnHover:!1,controlIconSize:0,controlPadding:0,controlBackground:!0,titleCustom:!1,bodyCustom:!1,cardBorderEnabled:!1,overlayEnabled:!1,cardShadow:!1,cardShadowColor:"#000000",cardShadowAngle:90,cardShadowDistance:4,cardShadowBlur:8,cardShadowSpread:0},Oi=["surfaceColor","cardColor","imageBorderColor","mirrorColor","cardShadowColor"]});function Gi({range:t,swatch:e,select:o}){let r=(i,a)=>({key:i,label:a,type:"checkbox"});return[{title:"Card content",fields:[r("showImage","Show image"),r("showTitles","Show title"),r("showDescription","Show description"),r("showButton","Show item link"),t("cardPadding","Content padding",0,80,1,"px"),t("descriptionSize","Description size",0,4,.05,"rem"),r("descriptionCustom","Customize description color"),e("descriptionColor","Description color",["descriptionCustom",!0])]},{title:"Image effects",fields:[e("imageTint","Image overlay"),r("shadowEnabled","Drop shadow"),...[t("shadowAngle","Shadow angle",0,360,1,"\xB0"),t("shadowDistance","Shadow distance",0,48,1,"px"),t("shadowBlur","Shadow blur",0,40,1,"px"),t("shadowSpread","Shadow spread",0,16,1,"px"),e("shadowColor","Shadow color")].map(i=>({...i,when:["shadowEnabled",!0]})),o("hoverEffect","Hover effect",{preset:"None",zoom:"Zoom",lift:"Lift"}),t("hoverAmount","Hover amount",0,30,1,"")]},{title:"Popup",fields:[r("popupImage","Show popup image"),r("popupTitle","Show popup title"),r("popupDescription","Show popup description"),r("popupButton","Show popup link"),t("popupPadding","Popup content padding",0,80,1,"px"),t("popupRadius","Popup corners",0,64,1,"px"),r("popupCustom","Customize popup colors"),e("popupColor","Popup background",["popupCustom",!0]),e("popupInk","Popup text",["popupCustom",!0])]}]}function Ui(t,e){if(!ai.has(e.preset))return e;let o={...e},r=getComputedStyle(t),i;for(let a of Dt){let n=e[a+"Swatch"],c=e[a];if(Object.hasOwn(ri,n)){let d=r.getPropertyValue("--"+n+"-hsl").trim();d&&(i??=document.createElement("canvas").getContext("2d"),i&&(i.fillStyle=c,i.fillStyle="hsl("+d+")",c=i.fillStyle))}let s=Math.round((e[a+"Opacity"]??100)*2.55);o[a]=s===255?c:c+s.toString(16).padStart(2,"0")}return o}function wt(t,e={}){if(t==="spiral")return{};let o=["wall","ring","angled"].includes(t),r=60/Math.max(1,Number(e.duration)||5);return{...Tt,playbackMode:o?"continuous":"step",cardsPerMinute:o?r:7.5,aspectRatio:"layout",imagePadding:0,cardAlign:"layout",cardOrder:"layout",showDescription:["stack","arc-tabs","timed"].includes(t),showButton:!o,pauseOnHover:!0,mobileSizing:e.mobileCardWidth!=null||e.mobileGap!=null,cardBorderEnabled:e.borderWidth>0,overlayEnabled:e.overlayOpacity>0,imageTint:e.overlayColor||"#142036",imageTintOpacity:e.overlayOpacity||0}}var ai,ri,Dt,Bt,Ft=Q(()=>{qt();ai=new Set(["spiral","stack","infinite","arc","arc-tabs","timed","showcase","wall","ring","angled"]),ri={white:"Lightest",lightAccent:"Light",accent:"Accent",darkAccent:"Dark",black:"Darkest"},Dt=[...Oi,"borderColor","titleColor","descriptionColor","popupColor","popupInk","shadowColor","imageTint","controlFill","controlInk","backColor","spiralRim","background","ink","accent"],Bt={allowDragging:!0,showDragLabel:!0,showImage:!0,showDescription:!1,showButton:!1,cardPadding:0,popupImage:!0,popupTitle:!0,popupDescription:!0,popupButton:!0,popupPadding:0,popupRadius:12,popupCustom:!1,popupColor:"#ffffff",popupInk:"#202020",descriptionSize:0,descriptionCustom:!1,descriptionColor:"#202020",imageTint:"#000000",shadowEnabled:!1,shadowColor:"#000000",shadowAngle:90,shadowDistance:4,shadowBlur:8,shadowSpread:0,hoverAmount:8};for(let t of Dt)Bt[t+"Swatch"]="custom",Bt[t+"Opacity"]=t==="imageTint"?0:["shadowColor","cardShadowColor","mirrorColor"].includes(t)?25:100});function ni(t){let e=document.createElement("template");return e.innerHTML=t??"",e.content}function kt(t,e){if(e||=location.href,!t||!URL.canParse(t,e))return null;let o=new URL(t,e);return["http:","https:"].includes(o.protocol)?o.href:null}function Vi(t,e){if(t.nodeType===Node.TEXT_NODE)return document.createTextNode(t.data);let o=document.createDocumentFragment();if(t.nodeType!==Node.ELEMENT_NODE||t.matches(tr))return o;let r=t.localName==="h1"?"h2":t.localName,i;if(r==="img"){if(i=kt(t.dataset.src||t.dataset.image||t.getAttribute("src"),e),!i)return o}else r==="a"&&(i=kt(t.getAttribute("href"),e));let a=Qa.has(r)&&(r!=="a"||i)?document.createElement(r):o;r==="a"&&i?(a.href=i,a.rel="noopener noreferrer"):r==="img"&&(a.src=i,a.alt=t.alt,a.loading="lazy");for(let n of t.childNodes)a.append(Vi(n,e));return a}function _i(t,e){let o=document.createDocumentFragment();for(let r of t.childNodes)o.append(Vi(r,e));return o}function si(t){return t.textContent.replace(/\s+/g," ").trim()}function rr(t,e){let o=si(e);if(!o&&!e.querySelector("img")||o&&si(t)===o)return;let r=document.createElement("div");r.append(e),t.append(r)}function Xi(t,e){let o=Array.isArray(e)?[...new Set(e.filter(r=>typeof r=="string").map(r=>r.trim()).filter(Boolean))]:[];t.replaceChildren(...o.map(r=>{let i=document.createElement("li");return i.textContent=r,i})),t.hidden=!o.length}function nr(t,e){return(t.blocks??[]).flatMap(o=>o.gallery?.slides??[]).flatMap(o=>{let r=kt(o.imageUrl,e);return r?[{src:r,alt:o.alt?.trim()||o.title?.trim()||"",caption:o.title?.trim()||"",description:o.descriptionHtml||""}]:[]})}function Yi(t,e,o){let r=document.createElement("dialog");r.className="gc-post-dialog",r.setAttribute("aria-label","Project details"),r.dataset.desktopLayout=e.popupDesktopLayout==="drawer"?"drawer":"split",r.dataset.reducedMotion=String(!!e.reducedMotion),e.popupPadding>0&&r.style.setProperty("--post-padding",e.popupPadding+"px"),e.popupRadius!=null&&r.style.setProperty("--post-radius",e.popupRadius+"px"),e.popupCustom&&e.popupColor&&e.popupInk&&(r.style.setProperty("--post-surface",e.popupColor),r.style.setProperty("--post-ink",e.popupInk),r.style.setProperty("--post-body",e.popupInk)),r.innerHTML=`
    <div class="gc-post-toolbar"><button type="button" class="gc-post-icon gc-post-close" aria-label="Close project" autofocus>${ar}</button></div>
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
            <button type="button" class="gc-post-icon" data-post-next aria-label="Next image">${or}</button>
          </div>
        </div>
        <div class="gc-post-thumbs" role="group" aria-label="Select a project image" hidden></div>
      </section>
    </div>`;let i=j=>r.querySelector(j),a=i(".gc-post-close"),n=i(".gc-post-title"),c=i(".gc-post-reading"),s=i(".gc-post-categories"),d=i(".gc-post-tags"),g=i(".gc-post-pending"),f=i(".gc-post-status"),S=i(".gc-post-error-link"),M=i(".gc-post-link"),m=i(".gc-post-gallery"),E=i(".gc-post-layout"),A=i(".gc-post-image-well"),x=i(".gc-post-image"),w=i(".gc-post-image-description"),C=i(".gc-post-photo-nav"),u=i(".gc-post-image-label"),z=i(".gc-post-counter"),P=i(".gc-post-thumbs"),k=new AbortController,R=matchMedia("(max-width: 680px)"),D=[],N=0,q=null,v=kt(t,location.href);function b(){R.matches?E.prepend(m):E.append(m)}b(),R.addEventListener("change",b);function h(j){if(!D.length)return;N=(j+D.length)%D.length;let T=D[N];x.src=T.src,x.alt=T.alt,u.textContent=T.caption,u.hidden=!T.caption,z.textContent=N+1+" / "+D.length,w.replaceChildren(_i(ni(T.description),v)),w.hidden=!si(w);for(let[B,_]of Array.from(P.children).entries())B===N?_.setAttribute("aria-current","true"):_.removeAttribute("aria-current");let O=P.children[N];if(O&&P.clientWidth){let{left:B,right:_}=O.getBoundingClientRect(),F=P.getBoundingClientRect();B<F.left&&(P.scrollLeft+=B-F.left),_>F.right&&(P.scrollLeft+=_-F.right)}}function L(j){D=e.popupImage===!1?[]:j,m.hidden=!D.length,C.hidden=D.length<2,P.hidden=D.length<2,P.replaceChildren(...D.length>1?D.map((T,O)=>{let B=document.createElement("button"),_=document.createElement("img");return B.type="button",B.setAttribute("aria-label","Show image "+(O+1)+(T.caption?" \u2013 "+T.caption:"")),_.src=T.src,_.alt="",_.loading="lazy",B.append(_),B.addEventListener("click",()=>h(O)),B}):[]),r.toggleAttribute("data-without-gallery",!D.length),h(0)}function H(j,T){n.textContent=j||"",n.hidden=e.popupTitle===!1||!j,r.setAttribute("aria-label",j||"Project details"),M.hidden=e.popupButton===!1||!T,T&&(M.href=T)}function W(j){v=kt(j.url,v)||v;let T=j.title?.replace(/&(?:#(?:[0-9]+|x[0-9a-f]+)|[a-z][a-z0-9]+);/gi,O=>ni(O).textContent);if(H(T,v),e.popupDescription!==!1)for(let O of j.blocks??[]){if(!er.has(O.type))continue;let B=ni(O.html),_=B.querySelector(".sqs-html-content,.sqs-block-content")||B;rr(c,_i(_,v))}Xi(s,j.categories),Xi(d,j.tags),L(nr(j,v))}return a.addEventListener("click",o),i("[data-post-prev]").addEventListener("click",()=>h(N-1)),i("[data-post-next]").addEventListener("click",()=>h(N+1)),r.addEventListener("keydown",j=>{D.length<2||j.altKey||j.metaKey||j.ctrlKey||["ArrowLeft","ArrowRight"].includes(j.key)&&(j.preventDefault(),h(N+(j.key==="ArrowLeft"?-1:1)))}),A.addEventListener("pointerdown",j=>{D.length<2||!j.isPrimary||j.pointerType==="mouse"||(q={id:j.pointerId,x:j.clientX,y:j.clientY},A.setPointerCapture(j.pointerId))}),A.addEventListener("pointercancel",()=>{q=null}),A.addEventListener("pointerup",j=>{if(q?.id!==j.pointerId)return;let T=j.clientX-q.x,O=j.clientY-q.y;q=null,Math.abs(T)>35&&Math.abs(T)>Math.abs(O)*1.2&&h(N+(T<0?1:-1))}),{dialog:r,async load(){try{let j=await It(v,{signal:k.signal,includeSeo:!1});if(k.signal.aborted||(W(j),D.length&&await x.decode().catch(()=>{}),k.signal.aborted))return;g.hidden=!0,E.hidden=!1}catch{if(k.signal.aborted)return;g.removeAttribute("data-loading"),f.textContent="The project details couldn\u2019t load.",v&&e.popupButton!==!1&&(S.href=v,S.hidden=!1)}},destroy(){k.abort(),R.removeEventListener("change",b)}}}var Qa,er,tr,ir,or,ar,Ji=Q(()=>{oi();Qa=new Set("p h2 h3 h4 h5 h6 ul ol li blockquote strong b i em u sup sub pre code a br hr figure figcaption img table thead tbody tr th td".split(" ")),er=new Set(["html","text","markdown","image"]),tr="script,style,template,noscript,iframe,form,svg,object,embed,video,audio,button",ir='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-14 0 6 6m-6-6 6-6"/></svg>',or='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',ar='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>'});function ci(t){let e={previous:"m12.5 4-6 6 6 6",next:"m7.5 4 6 6-6 6"}[t],o=e?`<path class="gc-chevron" display="none" d="${e}"/>`:"";return`<svg class="gc-transport-icon gc-icon-${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${sr[t]}${o}</svg>`}function Ve(t,e){return t.classList.add("gc-transport"),t.innerHTML=e==="playback"?ci("play")+ci("pause"):ci(e),t}var sr,Rt=Q(()=>{sr={previous:'<path d="M17 10H3m6-6-6 6 6 6"/>',next:'<path d="M3 10h14m-6-6 6 6-6 6"/>',play:'<path d="M7 4.5 15.8 10 7 15.5Z" fill="currentColor" stroke-width="1.25"/>',pause:'<path d="M7 5.4v9.2m6-9.2v9.2" stroke-width="2.8"/>'}});function Fe(t,e,o){let r=document.createElement(t);return r.className=e,o!==void 0&&(r.textContent=o),r}function yt(t,e,o){let r=Fe("button",t,o);return r.type="button",r.setAttribute("aria-label",e),r}function lr(t,e,o,r,i,a){let n=o/2,c=r/2,s=.26,d=e/2+48,g=(o*Math.cos(s)+a)/(2*Math.sin(s)),f=Math.max(e*((t==="arc-tabs"?.8:.65)+(1-i)*.7),o*(3.8-i*2.1),c+Math.max(g,d/Math.sin(Math.PI/3))),S=f-c,M=Math.atan2(n,S),m=Math.hypot(n,S),E=2*(M+Math.asin(a/(2*m))),A=M+Math.asin(d/m),x=f+c,w=Math.hypot(x,n)-x,C=S-Math.sqrt((S-d)*(S+d));return{radius:f,step:E,reach:A/E,above:w,below:C}}function dr(t,e,o){let r=e/2,i=10+o*9,a=0,n=0;for(let c=0;c<4.1;c+=.5){let s=Math.min(4.1,c+.5),d=Math.max(.48,1-c*(.09+o*.035)),g=(s*(4+o*7)+(c===0?4:0))*Math.PI/180,f=d*(r+t/2*Math.sin(g))-r;a=Math.max(a,f-Math.min(c,4)*i),n=Math.max(n,f+Math.min(s,4)*i)}return{above:a,below:n}}function Ki({host:t,items:e=[],initialIndex:o=0,options:r={},makeCard:i,onChange:a,nativeList:n,loadImage:c}){let s=cr.has(r.preset)?r.preset:"infinite",d=s==="arc"||s==="arc-tabs",g=d||s==="showcase",f=e.length,S=!!r.reducedMotion,M=He(ct(r.depth,55),0,100)/100,m,E,A;function x(p){m=He(ct(p.gap,24),0,180),E=He(ct(p.cardWidth,s==="timed"?760:380),80,1800),A=p.phoneWidthOverride}x(r);let w=He(ct(r.duration,5),1,60)*1e3,C=Fe("section",`gc-carousel gc-preset-${s}`);C.setAttribute("aria-roledescription","carousel"),C.setAttribute("aria-label",{infinite:"Infinite gallery",arc:"Arc gallery","arc-tabs":"Arc carousel",showcase:"Stacked showcase",timed:"Timed feature carousel"}[s]),C.style.setProperty("--gc-card-radius",`${He(ct(r.radius,14),0,120)}px`),C.style.setProperty("--gc-stage-height",`${He(ct(r.stageHeight,0),0,1400)}px`),S&&C.classList.add("gc-reduced-motion");let u=[],z=(p,l,y,I)=>{p.addEventListener(l,y,I),u.push(()=>p.removeEventListener(l,y,I))},P=[],k=[],R=r.navigation==="dots"||r.navigation!=="tabs"&&e.some(p=>!p.title?.trim()),D=s==="arc-tabs"||s==="timed"&&!R,N=Fe("nav","gc-carousel-tabs");R&&N.classList.add("gc-choice-dots"),N.setAttribute("aria-label","Choose a slide"),D&&(e.forEach((p,l)=>{let I=(typeof p.title=="string"?p.title.trim():"")||`Slide ${l+1}`,X=R?yt("gc-choice-dot",I):yt("gc-carousel-tab",I,I);z(X,"click",()=>Ne(l)),z(X,"keydown",$=>{let K;$.key==="ArrowRight"&&(K=st(l+1,f)),$.key==="ArrowLeft"&&(K=st(l-1,f)),$.key==="Home"&&(K=0),$.key==="End"&&(K=f-1),K!==void 0&&($.preventDefault(),Ne(K),P[K]?.focus({preventScroll:!0}))}),N.append(X),P.push(X)}),C.append(N));let q=Fe("div","gc-carousel-stage");q.tabIndex=f?0:-1,q.dataset.allowDragging=String(r.allowDragging!==!1),q.setAttribute("aria-label",r.allowDragging===!1?"Gallery. Use the left and right arrow keys.":"Gallery. Drag to browse, or use the left and right arrow keys.");let v=n?.track??Fe("div","gc-carousel-track");v.classList.add("gc-carousel-track"),q.append(v),C.append(q);function b(p){let l=i(e[p],p,{caption:r.showTitles!==!1,description:s==="arc-tabs"||s==="timed"});l.classList.add("gc-carousel-card"),l.dataset.gcItemIndex=String(p),l.style.width="var(--gc-carousel-slot-width)",l.tabIndex=-1,l.setAttribute("aria-hidden","true"),n||l.querySelectorAll("img").forEach(I=>{I.draggable=!1,I.style.objectFit=r.fit==="contain"?"contain":"cover"});let y=n?.slot(l)??l;return v.append(y),{card:l,node:y,index:p,logical:p,active:!1}}let h=e.map((p,l)=>b(l)),L=new Map,H=!1,W=Fe("div","gc-carousel-controls"),j=Fe("div","gc-carousel-counter");j.setAttribute("aria-hidden","true");let T=Fe("span","gc-carousel-current",f?"01":"00");j.append(T,Fe("span","gc-carousel-divider","/"),Fe("span","gc-carousel-total",String(f).padStart(2,"0")));let O=Fe("div","gc-carousel-arrows"),B=Ve(yt("gc-carousel-arrow","Previous slide"),"previous"),_=Ve(yt("gc-carousel-arrow","Next slide"),"next");B.disabled=_.disabled=f<2,O.append(B,_);let F=Ve(yt("gc-carousel-playback","Play slideshow"),"playback");F.hidden=f<2||S;let J=Fe("div","gc-carousel-pagination");J.setAttribute("aria-label","Slide pagination"),s==="timed"&&e.forEach((p,l)=>{let y=yt("gc-carousel-dot",p.title?.trim()||`Go to slide ${l+1}`),I=Fe("span","gc-carousel-dot-fill");I.setAttribute("aria-hidden","true"),y.append(I),z(y,"click",()=>Ne(l)),J.append(y),k.push({dot:y,fill:I})}),W.append(j,O),s==="timed"&&W.append(J),W.append(F),C.append(W);let G=Fe("p","gc-carousel-sr");G.setAttribute("aria-atomic","true"),C.append(G);let Z=Fe("span","gc-carousel-cursor","Drag");Z.setAttribute("aria-hidden","true"),r.allowDragging!==!1&&r.showDragLabel!==!1&&(d||s==="showcase")&&q.append(Z),t.append(C);let se=!1,U=o,Y=o,re=-1,ee=0,oe=0,ge=0,pe=r.playbackMode==="continuous",fe=r.direction==="reverse"?-1:1,Ae=He(ct(r.cardsPerMinute,7.5),1,60)/6e4,ue=!!r.autoplay&&!S&&f>1,ke=!1,ye=!1,ze=!1,ve=!1,le=null,Ee=0,ae=0,Pe=0,he=0,Ue=()=>Math.max(12,he*(.36-M*.12)+m-28),we=-1,Se,qe=1,_e=0,Ze=0,Le=()=>ve||r.pauseOnHover&&ke||ye||ze||document.hidden||!!le,dt=p=>{let l=st(Math.round(U),f),y=st(p-l,f);return y>f/2&&(y-=f),Math.round(U)+y};function Qe(){let p=P[re];if(!p)return;let l=p.offsetLeft,y=l+p.offsetWidth;l<N.scrollLeft?N.scrollLeft=Math.max(0,l-14):y>N.scrollLeft+N.clientWidth&&(N.scrollLeft=y-N.clientWidth+14)}function ft(){let p=f?st(Math.round(U),f):-1;if(p===re)return;re=p,T.textContent=f?String(p+1).padStart(2,"0"):"00",P.forEach((y,I)=>{y.classList.toggle("is-active",I===p),y.setAttribute("aria-pressed",String(I===p))}),Qe(),k.forEach(({dot:y},I)=>{y.classList.toggle("is-active",I===p),I===p?y.setAttribute("aria-current","true"):y.removeAttribute("aria-current")});let l=e[p]?.title;G.textContent=f?`${p+1} of ${f}${l?`: ${l}`:""}`:"No gallery items",p>=0&&a?.(p)}function Oe(){if(se||!ae)return;ft();let p=Math.abs(Y-U)>.002;C.classList.toggle("is-moving",p||!!le);let l=[...h];for(let I of h)I.logical=I.index+Math.round((U-I.index)/f)*f;if(f>1){let I=he+m,X=s==="infinite"&&ae>660?ae*.61:ae/2,$=(X+he/2+40)/I,K=(ae-X+he/2+40)/I;d?$=K=Se.reach:s==="showcase"&&($=K=Math.min(4.1,(ae/2+he)/Ue()));let V=Math.ceil(U-$),ce=Math.floor(U+K);for(let[ne,ie]of L)(ne<V||ne>ce||h[ie.index].logical===ne)&&(ie.node.remove(),L.delete(ne));for(let ne=V;ne<=ce;ne++){let ie=st(ne,f);if(h[ie].logical===ne)continue;let de=L.get(ne);de||(de=b(ie),de.logical=ne,L.set(ne,de),H&&c&&de.card.querySelectorAll("img").forEach(me=>c(me,{nativeCard:!!n}))),l.push(de)}}l.forEach(I=>{let X=f===1?0:I.logical-U,$=Math.abs(X),K=I.logical===Math.round(U),V=ae/2,ce=0,ne=0,ie=1,de=1,me=!0,xe=0,be=0;if(s==="infinite")V=(ae>660?ae*.61:ae/2)+X*(he+m),de=1-Math.min(1,$)*.68,me=V+he/2>-40&&V-he/2<ae+40;else if(s==="timed")V+=X*(he+m),ie=1-Math.min($,1)*.035,me=V+he/2>-40&&V-he/2<ae+40;else if(s==="showcase")V+=X*Ue(),ce+=Math.min($,4)*(10+M*9),ie=Math.max(.48,1-$*(.09+M*.035)),ne=X*(4+M*7),be=-X*(3+M*4),de=He(1-$*.19,0,1),me=$<4.1,K&&!S&&(xe=Ze,be+=_e,ne+=He(Y-U,-1,1)*-3);else{let Me=X*Se.step;V+=Se.radius*Math.sin(Me),ce=Se.radius*(1-Math.cos(Me)),ne=Me*180/Math.PI,me=$<=Se.reach,de=s==="arc-tabs"?1-Math.min($,1)*.16:1}if(I.card.style.transform=`translate3d(${V}px,${ce}px,0) translateX(-50%) rotate(${ne}deg) rotateX(${xe}deg) rotateY(${be}deg) scale(${ie})`,I.card.style.zIndex=String(1e3-Math.round($*100)),I.card.style.opacity=String(de),I.card.style.visibility=me?"visible":"hidden",I.card.style.pointerEvents=me&&de>.08?"auto":"none",I.active!==K&&(I.active=K,I.card.classList.toggle("is-active",K)),I.card.tabIndex=K?0:-1,I.card.setAttribute("aria-hidden",String(!K)),n)n.syncFocus(I.card);else{let Me=I.card.querySelector(".gc-card-button");Me&&(Me.tabIndex=K?0:-1)}});let y=pe?st(fe*U+.5,1):ge/w;k.forEach(({fill:I},X)=>{I.style.transform=`scaleX(${X===re?He(y,0,1):0})`})}function We(){let p=ae;ae=q.clientWidth;let l=A?1:s==="timed"?.86:s==="infinite"&&ae>660?.48:.76,y=Math.max(80,Math.min(E,ae*l));if(y!==he&&(he=y,v.style.setProperty("--gc-carousel-slot-width",`${he}px`)),g){let I=v.offsetHeight;if(ae!==p||I!==we){we=I,d&&(Se=lr(s,ae,he,we,M,m));let X=Se??dr(he,we,M);f>1&&(q.style.setProperty("--gc-sweep-above",Math.ceil(X.above)+"px"),q.style.setProperty("--gc-sweep-below",Math.ceil(X.below)+"px"))}}Pe=q.clientHeight,qe=d?Se.radius*Se.step:s==="showcase"?he*.54:he+m,Oe()}function je(){!se&&!ee&&(ee=requestAnimationFrame($e))}function $e(p){if(ee=0,se)return;let l=oe?He(p-oe,0,64):0;oe=p,le||(S?U=Y:U+=(Y-U)*(1-Math.exp(-l/85)),Math.abs(Y-U)<5e-4&&(U=Y));let y=Math.abs(Y-U)<.002&&!le;if(ue&&!Le()&&y){if(pe){let I=fe*l*Ae;U+=I,Y+=I}else ge+=l;!pe&&ge>=w&&(ge=0,Y=Math.round(U)+fe)}Oe(),Math.abs(Y-U)>5e-4||ue&&!Le()?je():oe=0}function Ne(p){se||f<2||(Y=dt(st(Math.round(ct(p,0)),f)),ge=0,S&&(U=Y),Oe(),je())}function et(p){f<2||(Y=Math.round(Y)+p,ge=0,S&&(U=Y),Oe(),je())}function nt(p){ue=!!p&&!S&&f>1,F.dataset.paused=String(!ue),F.setAttribute("aria-label",ue?"Pause slideshow":"Play slideshow"),F.setAttribute("aria-pressed",String(ue)),G.setAttribute("aria-live",ue?"off":"polite"),C.classList.toggle("is-playing",ue),oe=0,je()}function Ce(p){ve=!!p,oe=0,je()}z(B,"click",()=>et(-1)),z(_,"click",()=>et(1)),z(F,"click",()=>nt(!ue)),z(q,"keydown",p=>{p.key==="ArrowLeft"||p.key==="ArrowRight"?(p.preventDefault(),q.focus({preventScroll:!0}),et(p.key==="ArrowLeft"?-1:1)):(p.key==="Home"||p.key==="End")&&(p.preventDefault(),q.focus({preventScroll:!0}),Ne(p.key==="Home"?0:f-1))}),z(q,"pointerdown",p=>{r.allowDragging===!1||f<2||p.button!==0||!p.isPrimary||(le={id:p.pointerId,x:p.clientX,y:p.clientY,start:U,lastX:p.clientX,lastTime:performance.now(),velocity:0,moved:!1,axis:null},Y=U,ge=0)}),z(q,"pointermove",p=>{let l=q.getBoundingClientRect(),y=l.width/Math.max(1,q.clientWidth)||1,I=(p.clientX-l.left)/y,X=(p.clientY-l.top)/y;if(Z.style.left=`${I}px`,Z.style.top=`${X}px`,p.pointerType==="mouse"&&q.classList.add("has-pointer"),!le){s==="showcase"&&!S&&(_e=He((I-ae/2)/he,-1,1)*4,Ze=He((X-Pe/2)/Pe,-.5,.5)*-5,Oe());return}if(p.pointerId!==le.id)return;let $=p.clientX-le.x,K=p.clientY-le.y;if(!le.axis&&Math.hypot($,K)>6&&(le.axis=Math.abs($)>Math.abs(K)?"horizontal":"vertical",le.axis==="horizontal"&&(q.setPointerCapture(p.pointerId),q.classList.add("is-dragging"))),le.axis!=="horizontal")return;p.preventDefault(),le.moved=!0;let V=performance.now(),ce=Math.max(8,V-le.lastTime),ne=-(p.clientX-le.lastX)/y/qe/ce;le.velocity=le.velocity*.45+ne*.55,le.lastX=p.clientX,le.lastTime=V,U=le.start-$/y/qe,Y=U,Oe()},{passive:!1});function Xe(p){if(!le||p.pointerId!==le.id)return;let l=le;if(le=null,q.hasPointerCapture(p.pointerId)&&q.releasePointerCapture(p.pointerId),q.classList.remove("is-dragging"),l.moved){Ee=performance.now()+400;let y=performance.now()-l.lastTime,I=S||p.type==="pointercancel"||y>120?0:He(l.velocity*210,-4,4);Y=Math.round(U+I)}else Y=Math.round(U);S&&(U=Y),je()}z(q,"pointerup",Xe),z(q,"pointercancel",Xe),z(window,"pointerup",Xe),z(q,"lostpointercapture",p=>{le?.id===p.pointerId&&Xe(p)}),z(q,"dragstart",p=>p.preventDefault()),z(q,"click",p=>{if(performance.now()<Ee){p.preventDefault(),p.stopImmediatePropagation();return}let l=p.target.closest(".gc-carousel-card");!l||!q.contains(l)||l.classList.contains("is-active")||(p.preventDefault(),p.stopImmediatePropagation(),Ne(Number(l.dataset.gcItemIndex)))},!0),z(q,"pointerleave",()=>{q.classList.remove("has-pointer"),_e=Ze=0,le||Oe()}),z(C,"pointerenter",p=>{p.pointerType==="mouse"&&(ke=!0)}),z(C,"pointerleave",()=>{ke=!1,oe=0,je()}),z(C,"focusin",()=>{ye=!0}),z(C,"focusout",()=>{queueMicrotask(()=>{se||(ye=C.contains(document.activeElement),oe=0,je())})}),z(document,"visibilitychange",()=>{oe=0,je()});let Re;typeof ResizeObserver<"u"?(Re=new ResizeObserver(p=>{p.some(({target:l})=>l===q||l===v)&&We(),D&&p.some(({target:l})=>l!==q&&l!==v)&&Qe()}),Re.observe(q),g&&Re.observe(v),D&&(Re.observe(N),P.forEach(p=>Re.observe(p,{box:"border-box"})))):z(window,"resize",()=>{We(),Qe()});let tt;return typeof IntersectionObserver<"u"&&(tt=new IntersectionObserver(p=>{ze=!p[0]?.isIntersecting,oe=0,je()}),tt.observe(C)),We(),H=!0,nt(ue),{goTo:Ne,setGeometry(p){x(p),we=-1,We()},setPlaying:nt,setSuspended:Ce,destroy(){se=!0,cancelAnimationFrame(ee),Re?.disconnect(),tt?.disconnect(),u.forEach(p=>p()),C.remove()}}}var cr,He,st,ct,Zi=Q(()=>{Rt();cr=new Set(["infinite","arc","arc-tabs","showcase","timed"]),He=(t,e,o)=>Math.min(o,Math.max(e,t)),st=(t,e)=>(t%e+e)%e,ct=(t,e)=>Number.isFinite(Number(t))?Number(t):e});function Qi(t){let{host:e,makeCard:o,nativeList:r}=t,i=Array.isArray(t.items)?t.items:[],a=t.options||{},n=["wall","ring","angled"].includes(a.preset)?a.preset:"wall",c=!!a.reducedMotion||window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=i.length,d=n==="ring"?16:n==="wall"?12:s,g=!c&&s>1&&s<12&&n!=="angled"?Math.ceil(d/s)*s:s,f=Array.from({length:s},(p,l)=>l),S=Ye(it(a.depth,55),0,100),M=Ye(it(a.cardWidth,280),80,900),m=Ye(it(a.gap,24),0,160),E=Math.max(1,it(a.duration,5)),A=new AbortController,x=(p,l,y,I={})=>p.addEventListener(l,y,{...I,signal:A.signal}),w={wall:"Curved image gallery",ring:"Circular image gallery",angled:"Angled image gallery"},C=`gc-spatial-help-${++pr}`,u=["gc-spatial",`gc-${n}`,...c?["gc-spatial-reduced"]:[]];e.classList.add(...u);let z=new Map,P=(p,l)=>{z.set(p,e.style.getPropertyValue(p)),e.style.setProperty(p,l)};P("--gc-spatial-height",`${Ye(it(a.stageHeight,620),300,1400)}px`),P("--gc-spatial-radius",`${Ye(it(a.radius,18),0,100)}px`),P("--gc-spatial-fit",a.fit==="contain"?"contain":"cover"),P("--gc-spatial-card-width",`${M}px`),P("--gc-spatial-gap",`${m}px`);let k=r?.track??document.createElement("div");k.classList.add("gc-spatial-canvas"),k.classList.toggle("gc-drag-disabled",a.allowDragging===!1),r&&k.classList.add("gc-spatial-native-track"),k.setAttribute("role",r?"list":"group"),k.setAttribute("aria-label",w[n]),k.setAttribute("aria-describedby",C);let R=document.createElement("p");R.id=C,R.className="gc-spatial-sr",R.textContent="Use the left and right arrow keys to explore items. Press Enter to open an item."+(a.allowDragging===!1?"":" You can also drag horizontally.");let D=document.createElement("span");D.className="gc-spatial-sr",D.setAttribute("aria-live","polite"),D.setAttribute("aria-atomic","true"),e.append(R,k,D);let N=a.showTitles!==!1&&(n!=="ring"||c||s===1),q=Array.from({length:g},(p,l)=>{let y=l%s,I=i[y],X=o(I,y,{caption:N,description:!1,thumbnail:!0}),$=r?.slot(X)??document.createElement("div");return $.classList.add("gc-spatial-position"),X.classList.add("gc-spatial-card"),X.dataset.spatialIndex=String(l),X.dataset.spatialSourceIndex=String(y),X.tabIndex=l===0?0:-1,l>=s&&X.setAttribute("aria-hidden","true"),!X.getAttribute("aria-label")&&!X.textContent.trim()&&X.setAttribute("aria-label",`View item ${y+1}`),$.contains(X)||$.append(X),$.parentNode!==k&&k.append($),{position:$,card:X,sourceIndex:y,x:0,y:0,flip:0,tilt:0,lift:0}}),v=document.createElement("div");v.className="gc-spatial-nav";let b=(p,l)=>{let y=document.createElement("button");return y.type="button",y.className="gc-spatial-control",y.setAttribute("aria-label",l),Ve(y,p)},h=b("previous","Previous item"),L=b("next","Next item"),H=document.createElement("span");H.className="gc-spatial-count",H.setAttribute("aria-hidden","true"),v.append(h,H,L);let W=a.autoplay&&!c?b("playback","Pause gallery motion"):null;W&&(W.disabled=s<2,W.dataset.paused=String(s<2),W.disabled&&W.setAttribute("aria-label","Play gallery motion"),v.append(W)),e.append(v),h.disabled=L.disabled=s<2;let j,T;if(n==="ring"&&s>1&&!c){j=document.createElement("div"),j.className="gc-ring-center",j.setAttribute("aria-hidden","true"),a.showTitles!==!1&&(T=document.createElement("span"),T.className="gc-ring-label",j.append(T));let p=document.createElement("span");p.textContent="Drag to explore",a.allowDragging!==!1&&j.append(p),k.after(j)}let O;s||(O=document.createElement(r?"li":"p"),O.className="gc-spatial-empty",O.textContent="No items available.",k.append(O));let B=!1,_=0,F=-1,J=1,G=1,Z=1,se=1,U=1,Y=1,re=0,ee=1,oe=1,ge=0,pe=0,fe=a.playbackMode==="step",Ae=Ye(it(a.cardsPerMinute,60/E),1,60)/60,ue=a.direction==="reverse"?-1:1,ke=0,ye=!!a.autoplay&&!c&&s>1,ze=!1,ve=!1,le=!1,Ee=!0,ae=null,Pe=0,he=0,Ue=0,we=-1,Se=!1,qe={x:-1e4,y:-1e4,inside:!1};function _e(p=_){if(!T)return;let l=typeof i[p]?.title=="string"?i[p].title.trim():"";T.textContent===l&&T.hidden===!l||(T.textContent=l,T.hidden=!l,Ze())}function Ze(){!j||B||(j.classList.remove("is-below"),j.offsetHeight>re&&j.classList.add("is-below"))}function Le(p,l=!1,y=null){if(!s){H.textContent="00 / 00";return}let I=pt(p,s),X=y!==null&&q[y]?.sourceIndex===I,$=X&&f[I]!==y;if(X){let K=q[f[I]].card;f[I]=y,$&&(q[y].card.removeAttribute("aria-hidden"),r?.syncFocus(q[y].card),document.activeElement===K&&(Se=!0,q[y].card.focus({preventScroll:!0}),Se=!1))}if(F===I&&!$){l&&(D.textContent=`Item ${I+1} of ${s}${i[I].title?`: ${i[I].title}`:""}`);return}_=I,_e(),H.textContent=`${String(_+1).padStart(2,"0")} / ${String(s).padStart(2,"0")}`,q.forEach(({card:K,sourceIndex:V},ce)=>{let ne=f[V]===ce;if(K.tabIndex=ne&&V===_?0:-1,K.classList.toggle("is-selected",ne&&V===_),ne?K.removeAttribute("aria-hidden"):K.setAttribute("aria-hidden","true"),r)r.syncFocus(K);else{let ie=K.querySelector(".gc-card-button");ie&&(ie.tabIndex=K.tabIndex)}}),l&&(D.textContent=`Item ${_+1} of ${s}${i[_].title?`: ${i[_].title}`:""}`),F!==_&&(F=_,t.onChange?.(_))}function dt(p){ye=!!p&&!c&&s>1,W&&(W.dataset.paused=String(!ye),W.setAttribute("aria-label",ye?"Pause gallery motion":"Play gallery motion")),Ce()}function Qe(p){ze=!!p,ze||Ce()}function ft(p,l,y){return l+Math.round((p-l)/y)*y}function Oe(p){let l={index:f[p],target:p,distance:1/0};return q.forEach((y,I)=>{if(y.sourceIndex!==p)return;let X=I;if(n==="ring")X=ft(ge,I,g);else if(n==="wall"){let K=Math.floor(I/ee);X=oe>2?ft(ge,K,oe):K}let $=Math.abs(X-ge);$<l.distance&&(l={index:I,target:X,distance:$})}),l}function We(p){let l=p.getBoundingClientRect();return l.left+l.width/2}function je(){if(s<2)return;let p=We(q[0].position),l=We(q[1].position)-p;if(Math.abs(l)<1)return;let y=Ye(Math.round((We(k)-p)/l),0,s-1);Le(y,!1,y)}function $e(p,l=!1){if(!s)return;ke=0;let y=pt(Math.round(it(p,0)),s),I=c?{index:y,target:y}:Oe(y);if(Le(y,!0,I.index),c){let X=q[y].position;k.scrollTo({left:k.scrollLeft+We(X)-We(k),behavior:"auto"})}else pe=I.target;l&&q[I.index].card.focus({preventScroll:!0}),Ce()}function Ne(){if(!B){if(J=Math.max(1,k.clientWidth),G=Math.max(1,k.clientHeight),n==="ring"){let p=Math.max(80,Math.min(J-32,G-42)),l=Ye(it(a.ringDiameter,p),80,p);Y=Math.max(0,l*.38);let y=li*Y/Math.max(1,g),I=Math.min(l*.17,y*.8),X=1.15-Ye(m,0,100)/160;if(Z=s<=1?Math.min(M,J*.65,G*.58):Math.max(18,Math.min(Math.min(M*.22,I)*X,y*.94)),se=Z*1.28,j){let $=Math.max(0,Y-Math.max(32,se)/2-10);re=Math.floor($*Math.SQRT2),j.style.setProperty("--gc-ring-label-width",`${re}px`),j.style.setProperty("--gc-ring-label-y",`${k.offsetTop+G/2}px`),Ze()}U=Math.max(24,li*Math.max(1,Y)/Math.max(1,g))}else n==="wall"?(ee=g>=10?3:g>=4?2:1,oe=Math.max(1,Math.ceil(g/ee)),se=Math.min((G-56-(ee-1)*m)/ee,M*.62,230),Z=Math.max(60,Math.min(se*1.5,M,J*.43)),se=Z/1.5,U=Z+Math.min(m,70)):(Z=Math.min(M,J*.68,(G-70)*.76),se=Z/.76,U=Z*(.72+(100-S)*.001)+m);q.forEach(({position:p})=>{p.style.width=`${Math.max(24,Z)}px`,p.style.height=`${Math.max(32,se)}px`}),c&&q.forEach(({position:p})=>{p.style.width=`${Math.min(M,J*.72)}px`,p.style.height=`${Math.min(G-40,M*1.15)}px`}),Ce()}}function et(p){if(c||!s||ze)return!1;let l=ye&&!(a.pauseOnHover&&ve)&&!le&&!ae&&Ee&&!document.hidden;l&&fe?(ke+=p,ke>=E&&(n==="angled"&&(_+ue<0||_+ue>=s)&&(ue*=-1),$e(_+ue))):l&&(pe+=p*Ae*ue,n==="angled"&&(pe>=s-1&&(pe=s-1,ue=-1),pe<=0&&(pe=0,ue=1)));let y=ae?.moved?1:1-Math.exp(-p*11);ge+=(pe-ge)*y,Math.abs(pe-ge)<1e-4&&(ge=pe);let I=Math.abs(pe-ge)>1e-4||l;if(l&&!fe||ae?.moved){let $=ae?.moved?ge:pe,K=n==="wall"?Math.round($)*ee+f[_]%ee:Math.round($),V=n==="wall"?Math.min(pt(K,oe*ee),g-1):pt(K,g);Le(q[V].sourceIndex,!1,V)}let X=1-Math.exp(-p*13);return q.forEach(($,K)=>{let{position:V,card:ce}=$;if(n==="ring"){let ne=-Math.PI/2+(K-ge)*li/g;$.x=s===1?0:Math.cos(ne)*Y,$.y=s===1?0:Math.sin(ne)*Y;let ie=Math.hypot(qe.x-(J/2+$.x),qe.y-(G/2+$.y)),de=Math.max(65,Z*2.6),me=qe.inside&&!ae?.moved?Math.max(0,1-ie/de):0,xe=me*me*(50+S*1.3);$.flip+=(xe-$.flip)*X,Math.abs($.flip-xe)>.05&&(I=!0),ce.toggleAttribute("data-gc-back-facing",$.flip>90);let be=s===1?0:ne*180/Math.PI+90;V.style.transform=`translate3d(${$.x}px,${$.y}px,0) rotate(${be}deg)`,ce.style.transform=`perspective(700px) rotateY(${$.flip}deg) translateZ(${me*12}px)`,V.style.zIndex=String(K===we?g+2:1)}else if(n==="wall"){let ne=K%ee,de=Math.floor(K/ee)-ge;if(oe>2){let bt=oe%2===0?.5:0;de=pt(de-bt+oe/2,oe)-oe/2}let me=Math.min(.68,2.6/Math.max(3,oe)),xe=de*me,be=Math.max(U/me,J*.4),Me=S/100,Lt=Math.sin(xe)*be,vt=(1-Math.cos(xe))*be*Me*.65,ei=(ne-(ee-1)/2)*(se+Math.min(m,50)),mt=K===we||le&&K===f[_]?1:0;$.lift+=(mt-$.lift)*X,Math.abs(mt-$.lift)>.002&&(I=!0),V.style.transform=`translate3d(${Lt}px,${ei}px,${vt+$.lift*20}px) rotateY(${-xe*180/Math.PI*Me}deg)`,V.style.zIndex=String(Math.round(vt)+(mt?1e3:1)),ce.style.transform=`scale(${1+$.lift*.035})`,V.style.opacity=Math.abs(xe)>1.6?"0":"1",V.style.visibility=Math.abs(xe)>1.6?"hidden":"visible"}else{let ne=K-ge,ie=K===we||le&&K===f[_]?1:0;$.lift+=(ie-$.lift)*X,Math.abs(ie-$.lift)>.002&&(I=!0);let de=-(25+S*.28)*(1-$.lift);V.style.transform=`translate3d(${ne*U}px,${-$.lift*14}px,${$.lift*110}px) rotateY(${de}deg)`,V.style.zIndex=String(ie?s+2:s-K),ce.style.transform="none"}}),I}function nt(p){if(he=0,B)return;let l=Math.min(.05,Math.max(.001,(p-(Ue||p-16.7))/1e3));Ue=p,et(l)&&Ee&&!document.hidden?Ce():Ue=0}function Ce(){!B&&!he&&!c&&(he=requestAnimationFrame(nt))}c&&x(k,"scroll",je,{passive:!0}),x(h,"click",()=>$e(_-1)),x(L,"click",()=>$e(_+1)),W&&x(W,"click",()=>dt(!ye)),x(k,"keydown",p=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(p.key))return;p.preventDefault();let l=p.key==="Home"?0:p.key==="End"?s-1:_+(p.key==="ArrowRight"?1:-1);$e(l,!0)}),x(k,"focusin",p=>{le=!0;let l=p.target.closest?.("[data-spatial-index]");l&&!Se&&Le(Number(l.dataset.spatialSourceIndex),!1,Number(l.dataset.spatialIndex)),Ce()}),x(k,"focusout",()=>{queueMicrotask(()=>{B||(le=k.contains(document.activeElement),Ce())})}),x(k,"pointerenter",p=>{p.pointerType!=="touch"&&(ve=!0,qe.inside=!0,Ce())}),x(k,"pointerleave",()=>{ve=!1,qe.inside=!1,we=-1,_e(),Ce()}),x(k,"pointermove",p=>{if(p.pointerType==="touch")return;let l=k.getBoundingClientRect();qe.x=p.clientX-l.left,qe.y=p.clientY-l.top,qe.inside=!0;let y=p.target.closest?.("[data-spatial-index]");we=y?Number(y.dataset.spatialIndex):-1,_e(we>=0?q[we].sourceIndex:_),Ce()}),x(k,"pointerdown",p=>{if(a.allowDragging===!1)return;let l=p.target.closest?.("[data-spatial-index]");l&&Le(Number(l.dataset.spatialSourceIndex),!1,Number(l.dataset.spatialIndex)),!(c||s<2||p.pointerType==="mouse"&&p.button!==0)&&(ae={id:p.pointerId,x:p.clientX,y:p.clientY,start:pe,moved:!1})}),x(window,"pointermove",p=>{if(!ae||p.pointerId!==ae.id)return;let l=p.clientX-ae.x,y=p.clientY-ae.y;if(!ae.moved){if(Math.abs(y)>12&&Math.abs(y)>Math.abs(l)*1.2){ae=null;return}if(Math.abs(l)<7)return;ae.moved=!0,k.classList.add("is-dragging"),k.setPointerCapture?.(p.pointerId)}p.cancelable&&p.preventDefault(),pe=ae.start-l/U,(n==="angled"||n==="wall"&&oe<=2)&&(pe=Ye(pe,0,n==="wall"?oe-1:s-1)),Ce()},{passive:!1});let Xe=p=>{if(!ae||p.pointerId!==ae.id)return;let l=ae.moved;if(ae=null,k.classList.remove("is-dragging"),k.hasPointerCapture?.(p.pointerId)&&k.releasePointerCapture(p.pointerId),l){Pe=performance.now()+350,pe=Math.round(pe);let y=n==="wall"?Math.round(pe)*ee+f[_]%ee:Math.round(pe),I=n==="wall"?Math.min(pt(y,oe*ee),g-1):pt(y,g);Le(q[I].sourceIndex,!0,I)}Ce()};x(window,"pointerup",Xe),x(window,"pointercancel",Xe),x(k,"click",p=>{performance.now()<Pe&&(p.preventDefault(),p.stopImmediatePropagation())},{capture:!0}),x(k,"dragstart",p=>p.preventDefault()),x(document,"visibilitychange",Ce);let Re=typeof ResizeObserver=="function"?new ResizeObserver(p=>{p.some(l=>l.target===k)?Ne():Ze()}):null;Re?.observe(k),j&&Re?.observe(j),Re||x(window,"resize",Ne);let tt=typeof IntersectionObserver=="function"?new IntersectionObserver(p=>{Ee=p[0]?.isIntersecting??!0,Ee&&Ce()},{rootMargin:"100px"}):null;return tt?.observe(e),Ne(),Le(0),{goTo:$e,setPlaying:dt,setSuspended:Qe,destroy(){B||(B=!0,cancelAnimationFrame(he),Re?.disconnect(),tt?.disconnect(),A.abort(),R.remove(),D.remove(),v.remove(),j?.remove(),r?O?.remove():k.remove(),e.classList.remove(...u),z.forEach((p,l)=>p?e.style.setProperty(l,p):e.style.removeProperty(l)))}}}var pr,Ye,pt,it,li,eo=Q(()=>{Rt();pr=0,Ye=(t,e,o)=>Math.max(e,Math.min(o,t)),pt=(t,e)=>(t%e+e)%e,it=(t,e)=>Number.isFinite(Number(t))?Number(t):e,li=Math.PI*2});function to({host:t,items:e,options:o,makeCard:r,onChange:i,nativeList:a}){let n=Number(o.stageHeight)||680,c=Math.max(300,n-120),s=Math.max(0,Number(o.gap)||0),d=Number.isFinite(Number(o.depth))?Number(o.depth):45,g=o.previewScroll===!1,f=g?window:t;t.classList.add("gc-stack"),t.style.height=g?"auto":n+"px",t.style.overflowY=g?"visible":"auto",t.style.overscrollBehavior=g?"":"contain",t.setAttribute("tabindex","0"),t.setAttribute("aria-label","Stacked cards. Scroll to explore.");let S=a?.track??document.createElement("div");S.classList.add("gc-stack-track"),t.append(S);let M=e.map((u,z)=>{let P=r(u,z,{caption:o.showTitles,description:!0}),k=a?.slot(P)??document.createElement("div");k.classList.add("gc-stack-slot"),P.parentElement!==k&&k.append(P),S.append(k),k.style.zIndex=z+1,P.style.width=`min(${o.stackCardWidth}px,calc(100% - 48px))`,P.style.minHeight=c+"px";let R=P.querySelectorAll(".gc-card-title, .gc-card-description, .list-item-content__title, .list-item-content__description, .list-item-content__button"),D=!Array.from(R).some(N=>!N.closest("[hidden]")&&N.textContent.trim());return P.classList.toggle("gc-stack-image-only",D),{card:P,wrap:k,imageOnly:D,start:0,duration:1/0}}),m=0;function E(){return g?-S.getBoundingClientRect().top:t.scrollTop}function A(){m=0;let u=E(),z=0;M.forEach(({card:P,start:k,duration:R},D)=>{let N=Math.max(0,Math.min(1,(u-k)/R));P.style.transform=o.reducedMotion?"none":`perspective(1300px) translateY(${N*-32}px) scale(${1-N*.14}) rotateX(${N*d*.25}deg)`,P.style.filter=`brightness(${1-N*.23})`,N>=.5&&(z=Math.min(D+1,M.length-1))}),M.length&&i?.(z)}function x(){m||(m=requestAnimationFrame(A))}function w(){if(o.cardSizing==="equal"&&M.length){for(let{card:R}of M)R.style.minHeight=c+"px";let k=Math.max(...M.map(({card:R})=>R.offsetHeight));for(let{card:R}of M)R.style.minHeight=k+"px"}let u=M.map(({card:k,wrap:R})=>({height:k.offsetHeight,rowHeight:R.offsetHeight})),z=g?window.innerHeight:t.clientHeight,P=S.clientTop+(parseFloat(getComputedStyle(S).paddingTop)||0);M.forEach((k,R)=>{let{height:D,rowHeight:N}=u[R],q=Math.min(40,z-24-D);k.wrap.style.top=q+"px",k.start=P-q,R&&(M[R-1].duration=Math.max(1,k.start-M[R-1].start));let v=k.imageOnly&&D<=z-64?D*.24:0,b=R<M.length-1?s-v:0;k.wrap.style.marginBottom=b+"px",P+=N+b,R===M.length-1&&(k.duration=1/0,S.style.paddingBottom=Math.max(40,z-q-N)+"px")}),x()}let C;return w(),typeof ResizeObserver<"u"&&(C=new ResizeObserver(w),C.observe(S,{box:"border-box"}),M.forEach(({card:u})=>C.observe(u,{box:"border-box"}))),window.addEventListener("resize",w),f.addEventListener("scroll",x,{passive:!0}),{goTo(u){let z=M[Math.max(0,Math.min(M.length-1,Math.round(u)))];if(!z)return;let P=g?window.scrollY+z.start-E():z.start;f.scrollTo({top:P,behavior:o.reducedMotion?"instant":"smooth"})},destroy(){C?.disconnect(),window.removeEventListener("resize",w),cancelAnimationFrame(m),f.removeEventListener("scroll",x),t.classList.remove("gc-stack"),t.removeAttribute("tabindex"),t.removeAttribute("aria-label"),t.style.overflowY="",t.style.overscrollBehavior="",S.remove()}}}var io=Q(()=>{});function Ht(t,e){return!t.src||e.showImage===!1||e.textPlacement==="card"||e.cardBackground||e.cardPadding>0||e.imageBorder||e.imageWidth!==100||e.imageAlign!=="center"||["original","circle"].includes(e.aspectRatio)}function di(t,e,o,r,i,a){t.beginPath(),t.roundRect(e,o,r,i,Math.max(0,Math.min(a,r/2,i/2)))}function gr(t,e,o){let r=[];for(let i of e.split(/\n/)){let a="";for(let n of i.split(/\s+/)){let c=a?a+" "+n:n;a&&t.measureText(c).width>o?(r.push(a),a=n):a=c}r.push(a)}return r}function oo(t,e,o){let r=Math.max(80,e.cardWidth),i=Math.min(e.cardPadding,r*.4),a=r-2*i,n=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,c=document.createElement("canvas").getContext("2d"),s=t.map(({item:g,image:f})=>{let S=[],M=(z,P,k,R,D,N,q=!1,v=o.bodyFamily)=>{if(!z)return;let b=k+" "+P+"px "+v;c.font=b;let h=gr(c,z,Math.max(1,a-(q?16:0)));S.push({font:b,size:P,color:R,align:D,lines:h,height:h.length*P*1.25+(q?10:0),gap:N,isButton:q})},m=a*e.imageWidth/100,E=f?.naturalWidth/f?.naturalHeight||1,[A,x]=e.aspectRatio.split(":").map(Number),w=e.aspectRatio==="circle"?1:A&&x?A/x:E,C=f&&e.showImage?{image:f,width:m,height:m/w,gap:0}:null;return(e.textPlacement==="card"||!g.src||!e.showImage)&&(e.showTitles&&M(g.title,e.titleCustom&&e.titleSize?e.titleSize*n:o.titleSize,e.titleCustom&&e.titleWeight!=="inherit"?e.titleWeight:o.titleWeight,e.titleCustom&&e.titlePalette==="custom"?e.titleColor:o.ink,e.titleAlign,0,!1,o.family),e.showDescription&&M(g.plain,e.bodyCustom&&e.descriptionSize?e.descriptionSize*n:o.size,e.bodyCustom&&e.descriptionWeight!=="inherit"?e.descriptionWeight:o.weight,e.bodyCustom&&e.descriptionCustom?e.descriptionColor:o.ink,e.descriptionAlign,S.length?e.titleGap:0),e.showButton&&g.buttonLabel&&g.link&&M(g.buttonLabel,o.size,o.weight,o.buttonInk,"center",e.buttonGap,!0)),C&&(e.cardOrder==="content"?(C.gap=S.length?e.mediaGap:0,S.push(C)):(S.length&&(S[0].gap+=e.mediaGap),S.unshift(C))),{pieces:S,height:Math.max(1,2*i+S.reduce((z,P)=>z+P.gap+P.height,0))}}),d=Math.max(1,...s.map(g=>g.height));return s.map(({pieces:g,height:f})=>{let S=document.createElement("canvas"),M=Math.min(2,2048/Math.max(r,d));S.width=Math.max(1,Math.round(r*M)),S.height=Math.max(1,Math.round(d*M));let m=S.getContext("2d");m.scale(M,M);let E=e.cardSizing==="equal"?d:f,A=(d-E)/2;e.cardBackground&&(m.fillStyle=e.cardColor,di(m,0,A,r,E,e.spiralRadius),m.fill());let x=A+i+(e.cardAlign==="bottom"?E-f:e.cardAlign==="middle"?(E-f)/2:0),w;for(let C of g){if(x+=C.gap,C.image){let u=C.image.naturalWidth/C.image.naturalHeight,z=e.fit==="contain"||e.fit==="fit",P=z?Math.min(C.width,C.height*u):C.width,k=z?P/u:C.height,R=i+(e.imageAlign==="left"?0:e.imageAlign==="right"?a-C.width:(a-C.width)/2)+(C.width-P)/2,D=x+(C.height-k)/2,N=e.aspectRatio==="circle"?C.width/2:e.imageRadius;if(e.shadowEnabled){m.save(),m.shadowColor=e.shadowColor,m.shadowBlur=e.shadowBlur*M;let h=e.shadowAngle*Math.PI/180;m.shadowOffsetX=Math.cos(h)*e.shadowDistance*M,m.shadowOffsetY=Math.sin(h)*e.shadowDistance*M;let L=e.shadowSpread;di(m,R-L,D-L,P+2*L,k+2*L,N+L),m.fillStyle=e.shadowColor,m.fill(),m.restore()}m.save(),e.aspectRatio==="circle"&&(m.beginPath(),m.arc(R+P/2,D+k/2,C.width/2,0,Math.PI*2),m.clip()),di(m,R,D,P,k,e.aspectRatio==="circle"?0:N),m.clip();let q=z?Math.min(P/C.image.naturalWidth,k/C.image.naturalHeight):Math.max(P/C.image.naturalWidth,k/C.image.naturalHeight),v=C.image.naturalWidth*q,b=C.image.naturalHeight*q;m.drawImage(C.image,R+(P-v)/2,D+(k-b)/2,v,b),e.overlayEnabled&&(m.fillStyle=e.imageTint,m.fillRect(R,D,P,k)),e.imageBorder&&(m.strokeStyle=e.imageBorderColor,m.lineWidth=2*e.imageBorderSize,m.stroke()),m.restore()}else{let u=C.align==="inherit"?"center":C.align;if(m.font=C.font,m.textBaseline="top",m.textAlign=u,m.fillStyle=C.color,C.isButton){let P=Math.min(a,Math.max(...C.lines.map(R=>m.measureText(R).width))+16),k=(r-P)/2;m.fillStyle=o.accent,m.fillRect(k,x,P,C.height),m.fillStyle=C.color,w={left:k/r,right:(k+P)/r,top:x/d,bottom:(x+C.height)/d}}let z=u==="left"?i:u==="right"?r-i:r/2;C.lines.forEach((P,k)=>m.fillText(P,z,x+(C.isButton?5:0)+k*C.size*1.25,a))}x+=C.height}return{canvas:S,buttonBounds:w,aspect:r/d}})}var ao=Q(()=>{});var ro,Wt,no=Q(()=>{ro='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Wt=class{constructor(e,o,r){this.root=e,this.cards=o,this.projects=r;let i=o[0].querySelector("img").src;this.assetDirectory=new URL(".",/^(https?:|file:)/.test(i)?i:document.baseURI),this.dialog=document.createElement("dialog"),this.dialog.className="project-dialog portfolio-project-dialog";let a=`${e.id}-project-title`;this.dialog.setAttribute("aria-labelledby",a),this.dialog.innerHTML=`<div class="project-topbar"><span class="project-frame-label" aria-live="polite"></span><button class="project-icon-button project-close" type="button" data-project-close aria-label="Close project" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div><div class="project-layout"><div class="project-gallery"><div class="project-image-stage"><img class="project-image" width="1600" height="900" alt="" draggable="false"><button class="project-icon-button project-gallery-prev" type="button" data-gallery-prev aria-label="Previous gallery image">${ro}</button><button class="project-icon-button project-gallery-next" type="button" data-gallery-next aria-label="Next gallery image">${ro}</button></div><div class="project-thumbnails" aria-label="Project gallery"></div></div><aside class="project-info"><p class="project-category"></p><h2 class="project-title" id="${a}"></h2><p class="project-summary"></p><div class="project-services"><h3>Project scope</h3><p></p></div><details class="project-notes"><summary>Project notes</summary><ul></ul></details><p class="project-demo-note">Portfolio preview \xB7 Project copy to come</p></aside></div>`,document.body.append(this.dialog),this.image=this.dialog.querySelector(".project-image"),this.thumbnails=this.dialog.querySelector(".project-thumbnails"),this.dialog.querySelector("[data-project-close]").addEventListener("click",()=>this.dialog.close()),this.dialog.querySelector("[data-gallery-prev]").addEventListener("click",()=>this.showFrame(this.frame-1)),this.dialog.querySelector("[data-gallery-next]").addEventListener("click",()=>this.showFrame(this.frame+1)),this.dialog.addEventListener("close",()=>{document.documentElement.style.overflow=this.previousOverflow,this.returnFocus?.focus({preventScroll:!0})}),this.dialog.addEventListener("click",c=>{if(c.target!==this.dialog)return;let s=this.dialog.getBoundingClientRect();(c.clientX<s.left||c.clientX>s.right||c.clientY<s.top||c.clientY>s.bottom)&&this.dialog.close()}),this.dialog.addEventListener("keydown",c=>{(c.key==="ArrowLeft"||c.key==="ArrowRight")&&(c.preventDefault(),this.showFrame(this.frame+(c.key==="ArrowRight"?1:-1)))});let n=this.dialog.querySelector(".project-image-stage");n.addEventListener("pointerdown",c=>{!c.isPrimary||c.target.closest("button")||(this.galleryPointer={id:c.pointerId,x:c.clientX,y:c.clientY},n.setPointerCapture(c.pointerId))}),n.addEventListener("pointerup",c=>{let s=this.galleryPointer;if(this.galleryPointer=null,!s||s.id!==c.pointerId)return;n.hasPointerCapture(c.pointerId)&&n.releasePointerCapture(c.pointerId);let d=c.clientX-s.x,g=c.clientY-s.y;Math.abs(d)>35&&Math.abs(d)>Math.abs(g)*1.2&&this.showFrame(this.frame+(d<0?1:-1))}),n.addEventListener("pointercancel",()=>{this.galleryPointer=null})}open(e){if(this.project=this.projects[e],!this.project)return;this.returnFocus=this.cards[e],this.dialog.querySelector(".project-category").textContent=this.project.category,this.dialog.querySelector(".project-title").textContent=this.project.title,this.dialog.querySelector(".project-summary").textContent=this.project.description,this.dialog.querySelector(".project-services p").textContent=this.project.services.join(" / "),this.dialog.querySelector(".project-services").hidden=!this.project.services.length,this.dialog.querySelector(".project-notes").hidden=!this.project.notes.length;let o=this.project.gallery.length>1;this.dialog.querySelector("[data-gallery-prev]").hidden=!o,this.dialog.querySelector("[data-gallery-next]").hidden=!o,this.thumbnails.hidden=!o,this.dialog.querySelector(".project-notes ul").replaceChildren(...this.project.notes.map(i=>{let a=document.createElement("li");return a.textContent=i,a})),this.dialog.querySelector("details").open=!1,this.thumbnails.replaceChildren(...this.project.gallery.map((i,a)=>{let n=document.createElement("button");n.type="button",n.className="project-thumbnail",n.setAttribute("aria-label",`Show ${i.label.toLowerCase()}`);let c=document.createElement("img");return c.src=new URL(i.file,this.assetDirectory).href,c.alt="",c.width=1600,c.height=900,n.append(c),n.addEventListener("click",()=>this.showFrame(a)),n})),this.showFrame(0),this.previousOverflow=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",this.dialog.showModal(),this.dialog.scrollTop=0}showFrame(e){this.frame=(e+this.project.gallery.length)%this.project.gallery.length;let o=this.project.gallery[this.frame];this.image.src=new URL(o.file,this.assetDirectory).href,this.image.alt=`${this.project.title} \u2014 ${o.label.toLowerCase()}`,this.dialog.querySelector(".project-frame-label").textContent=`${this.frame+1} / ${this.project.gallery.length} \u2014 ${o.label}`,[...this.thumbnails.children].forEach((r,i)=>r.setAttribute("aria-current",String(i===this.frame)))}destroy(){this.dialog.open&&(document.documentElement.style.overflow=this.previousOverflow,this.dialog.close()),this.dialog.remove()}}});var Je,St,Nt=Q(()=>{qt();Je=Object.freeze({...Tt,containerWidth:100,stageHeight:680,spiralWidth:87,cardWidth:280,spiralRise:52,spiralRiseUnit:"px",aspectRatio:"16:9",spiralGap:3,fit:"cover",imagePadding:0,showSlots:!1}),St=Object.freeze([{key:"containerWidth",label:"Container width",type:"range",min:50,max:100,step:1,unit:"%"},{key:"spiralWidth",label:"Spiral width",type:"range",min:60,max:100,step:1,unit:"%"},{key:"spiralRiseUnit",label:"Rise measured in",type:"select",choices:[{value:"px",label:"Pixels"},{value:"percent",label:"% of height"}]},{key:"spiralRise",label:"Rise per slot",type:"range",min:8,max:280,step:1,unit:"px",percent:{min:1,max:30,step:.1,unit:"%"}},{key:"aspectRatio",label:"Aspect ratio",type:"select",choices:["16:9","3:2","4:3","1:1","4:5","9:16"].map(t=>({value:t,label:t}))},{key:"spiralGap",label:"Gap between cards",type:"range",min:0,max:16,step:1,unit:"%"},{key:"imagePadding",label:"Image padding",type:"range",min:0,max:20,step:1,unit:"%"},{key:"showSlots",label:"Show slot outlines",type:"checkbox"}])});function so(t,e,{pauseOnHover:o=!0,interactionRestMs:r=6e3}={}){let i=t.querySelector("[data-orbit-toggle]"),a=new AbortController,n=(w,C,u)=>w.addEventListener(C,u,{signal:a.signal}),c={animateTo:e.animateTo,settleImmediately:e.settleImmediately,openProject:e.openProject};Object.assign(e,{manuallyPaused:!1,hovered:!1,keyboardFocused:!1,inView:!1,autoFrame:0,autoTime:0,resumeAt:0});let s=0,d=0,g=!1,f=w=>!!w&&t.contains(w)&&(w.matches(":focus-visible")||!!w.closest(".orbit-card")),S=()=>!g&&e.count>1&&e.inView&&!e.hovered&&!e.keyboardFocused&&!e.manuallyPaused&&!e.pointer&&!e.frame&&!e.viewer.dialog.open&&!document.hidden&&!e.reducedMotion.matches,M=()=>{cancelAnimationFrame(e.autoFrame),clearTimeout(s),e.autoFrame=0,s=0,e.autoTime=0,t.classList.remove("is-autoplaying"),e.status?.setAttribute("aria-live","polite")},m=w=>{if(e.autoFrame=0,!S()){M();return}let C=Math.min(.05,Math.max(0,(w-e.autoTime)/1e3));e.autoTime=w;let u=t.dataset.direction==="reverse"?-1:1;if(t.dataset.playbackMode==="step"){if(d+=C,d>=Number(t.dataset.interval||5)){d=0,e.autoTime=0,c.animateTo.call(e,Math.round(e.position)+u),s=setTimeout(E,100);return}}else e.position=(e.position+u*C*Number(t.dataset.rate||7.5)/60+e.count)%e.count;e.target=e.position,e.velocity=0,e.render(),e.autoFrame=requestAnimationFrame(m)},E=()=>{if(!S()){M(),e.frame&&!g&&(s=setTimeout(E,100));return}let w=e.resumeAt-performance.now();if(w>0){M(),s=setTimeout(E,w);return}e.autoFrame||(e.autoTime=performance.now(),t.classList.add("is-autoplaying"),e.status?.setAttribute("aria-live","off"),e.autoFrame=requestAnimationFrame(m))},A=(w=6e3)=>{M(),e.resumeAt=performance.now()+w};e.animateTo=function(...w){A(r),c.animateTo.apply(this,w),E()},e.settleImmediately=function(...w){c.settleImmediately.apply(this,w),E()},e.openProject=function(...w){A(),c.openProject.apply(this,w),E()},n(t,"pointerenter",w=>{w.pointerType!=="touch"&&(t.dataset.pauseOnHover==="true"||o)&&(e.hovered=!0,E())}),n(t,"pointerleave",w=>{w.pointerType!=="touch"&&(e.hovered=!1,E())}),n(t,"focusin",w=>{e.keyboardFocused=f(w.target),E()}),n(t,"focusout",w=>{e.keyboardFocused=f(w.relatedTarget),E()}),n(t,"pointerup",()=>{A(r),E()}),n(t,"pointercancel",()=>{A(r),E()}),n(e.viewer.dialog,"close",()=>{A(),E()}),n(document,"visibilitychange",E),n(e.reducedMotion,"change",E),n(i,"click",()=>{e.manuallyPaused=!e.manuallyPaused,e.resumeAt=0,i.dataset.paused=String(e.manuallyPaused),i.setAttribute("aria-label",e.manuallyPaused?"Resume carousel":"Pause carousel"),E()});let x=new IntersectionObserver(w=>{e.inView=w.some(C=>C.isIntersecting&&C.intersectionRatio>=.15),E()},{threshold:.15});return x.observe(e.stage),e.stopAutoplay=M,e.syncAutoplay=E,()=>{g=!0,M(),a.abort(),x.disconnect(),Object.assign(e,c)}}var co=Q(()=>{});var Ie,lo,pi,po,go,uo,ho,fo,mo,bo,yo,vo,xo,wo,Ot,ko,Ct,So,gi=Q(async()=>{Ie=await import("https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js"),lo=Ie.CanvasTexture,pi=Ie.BufferGeometry,po=Ie.Float32BufferAttribute,go=Ie.LineBasicMaterial,uo=Ie.LineLoop,ho=Ie.DoubleSide,fo=Ie.Mesh,mo=Ie.NoToneMapping,bo=Ie.PerspectiveCamera,yo=Ie.PlaneGeometry,vo=Ie.Raycaster,xo=Ie.Scene,wo=Ie.ShaderMaterial,Ot=Ie.SRGBColorSpace,ko=Ie.TextureLoader,Ct=Ie.Vector2,So=Ie.WebGLRenderer});var ur,Mt,Co=Q(async()=>{ur=await import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/index.js"),Mt=ur.default});var hr,ui,Mo=Q(async()=>{hr=await import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/CustomEase.js"),ui=hr.CustomEase});function Ao(t,e,o=64){let r=t/e,i=new yo(t,t*9/16,o,1),a=i.attributes.position,n=i.attributes.uv;for(let c=0;c<a.count;c++){let s=(n.getX(c)-.5)*e;a.setX(c,r*Math.sin(s)),a.setZ(c,r*(Math.cos(s)-1))}return i.computeVertexNormals(),i.computeBoundingSphere(),i}function Eo(t,e){return 2*Math.atan(t/(2*e))*180/Math.PI}var hi=Q(async()=>{await gi()});function At(t,e){let o=1-Math.max(0,Math.min(20,e))/100;return{cardWidth:t.slotWidth*o,panelArc:t.radiansPerSlide*o,height:t.slotHeight*o}}function $t(t,{radius:e,pitch:o,radiansPerSlide:r}){let i=t*r;return{x:Math.sin(i)*e,y:-t*o,z:(Math.cos(i)-1)*e,angle:i,taper:1,shade:(1-Math.cos(i))/2*.58}}function Po(t,e){let o=At(t,e);return Ao(o.cardWidth,o.panelArc)}function fi(t,e=64){let o=[];for(let r=0;r<=e;r++){let i=(r/e-.5)*t.radiansPerSlide;o.push(t.radius*Math.sin(i),t.slotHeight/2,t.radius*(Math.cos(i)-1))}for(let r=e;r>=0;r--){let i=(r/e-.5)*t.radiansPerSlide;o.push(t.radius*Math.sin(i),-t.slotHeight/2,t.radius*(Math.cos(i)-1))}return o}var Gt=Q(async()=>{await hi()});function mi(t,e){let o=Po(t,e);return o.scale(1,1/t.aspect/(9/16),1),o.computeVertexNormals(),o.computeBoundingSphere(),o}function Lo(t,e,o,r,i){let a=Math.min(t,e)*Math.min(40,Math.max(0,i))/100,n=t-2*a,c=e-2*a,s=n/c,d=r==="fit"?Math.max:Math.min,g=d(1,s/o),f=d(1,o/s);return{contentWidth:n,contentHeight:c,uvScaleX:g,uvScaleY:f,imageWidth:n/g,imageHeight:c/f,padding:a}}var zo=Q(async()=>{await Gt();await Gt()});function bi({stageWidth:t,stageHeight:e,spiralWidthPercent:o,cardWidth:r,aspect:i,rise:a,riseUnit:n}){let c=Math.max(1,t*o/200),s=Math.max(1,Math.min(r,c*Math.PI/3,e*.4*i)),d=Math.PI*2*c/s,g=n==="percent"?e*a/100:a*Math.min(1,t/640);return{radius:c,slotWidth:s,slotHeight:s/i,aspect:i,pitch:Math.max(s/i*1.25/d,g),radiansPerSlide:s/c,cardsPerTurn:Math.PI*2*c/s}}var jo=Q(()=>{});function To(t,e,o){let r=e.radius*2.4,i=r/(r+2*e.radius),a=Math.ceil((o/(2*i)+e.slotHeight/2)/e.pitch)+2,n=Math.floor(t);return{first:n-a,last:n+a,count:a*2+1}}function qo(t,e,o){let r=t*e.radiansPerSlide,i=r-o.panelArc/2,a=r+o.panelArc/2,n=Math.PI*2,c=A=>Math.ceil((i-A)/n)<=Math.floor((a-A)/n),s=c(0)?1:Math.max(Math.cos(i),Math.cos(a)),d=c(Math.PI)?-1:Math.min(Math.cos(i),Math.cos(a)),g=e.radius*2.4,f=g/(g+e.radius*(1-s)),S=g/(g+e.radius*(1-d)),M=-t*e.pitch,m=M+o.height/2,E=M-o.height/2;return{minY:Math.min(E*f,E*S),maxY:Math.max(m*f,m*S)}}function Bo(t,e){let o=Math.min(80,e*.08),r=a=>Math.max(0,Math.min(1,a)),i=Math.min(r((e/2-t.minY)/o),r((t.maxY+e/2)/o));return i*i*(3-2*i)}function Do(t,e,o,r){let i=o-e;return Math.abs(i)>r/2&&(i-=Math.round(i/r)*r),t+i}var Io,Fo=Q(async()=>{await Gt();jo();Io=(t,e)=>(t%e+e)%e});var Ho,Ro=Q(()=>{Ho=`.reference-carousel-shell .orbit-webgl{position:absolute;inset:0;display:none;width:100%;height:100%;touch-action:pan-y pinch-zoom}
.reference-carousel-shell .has-webgl-carousel .orbit-webgl{display:block}
/* Keep the original buttons in the accessibility tree and the sizing engine.
   Pointer hit-testing follows the actual curved mesh, not a flat DOM rectangle. */
.reference-carousel-shell .has-webgl-carousel .orbit-ring{opacity:0;pointer-events:none}
.reference-carousel-shell .has-webgl-carousel .orbit-card{pointer-events:none!important}
/* Match the current no-hover-growth behavior while CSS is loading or recovering.
   Saved CSS comparison routes do not have data-renderer and remain unchanged. */
.reference-carousel-shell .reference-carousel[data-renderer]:not(.is-moving):not(.is-dragging) .orbit-card.is-centered:hover .orbit-surface{transform:scale(1)}
`});function Wo(t,{textureSource:e=o=>o.querySelector("img").src}={}){let{root:o,stage:r}=t,i;try{i=new So({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return o.dataset.renderer="css-fallback",()=>{delete o.dataset.renderer}}i.outputColorSpace=Ot,i.toneMapping=mo,i.setClearColor(0,0);let a=i.domElement;a.style.removeProperty("display"),a.className="orbit-webgl",a.setAttribute("aria-hidden","true"),r.append(a);let n=new xo,c=new bo,s=new vo,d=new Ct,g=new AbortController,f=(F,J,G)=>F.addEventListener(J,G,{signal:g.signal}),S=t.render,M=t.pointerDown,m=new Map,E=new Map;function A(){for(let F of t.cards){let J=E.get(F);if(J?.image!==F.artwork&&(J?.dispose(),E.delete(F),F.artwork)){let G=new lo(F.artwork);G.colorSpace=Ot,E.set(F,G)}}}let x=[],w,C,u=t.position,z=t.position,P="",k=!1,R=!1,D=null,N=null,q=!1,v=!1;o.dataset.renderer="loading-webgl";let b=()=>bi({stageWidth:r.clientWidth,stageHeight:r.clientHeight,spiralWidthPercent:Number(o.dataset.spiralWidth),cardWidth:Number(o.dataset.cardWidth),aspect:Number(o.dataset.cardAspect),rise:Number(o.dataset.rise),riseUnit:o.dataset.riseUnit}),h=()=>{let F=t.cards[0],J=new wo({uniforms:{screenshot:{value:m.get(e(F))},dimensions:{value:new Ct},contentDimensions:{value:new Ct(1,1)},imageScale:{value:new Ct(1,1)},borderColor:{value:[0,0,0,1]},backColor:{value:[0,0,0,1]},imageTint:{value:[0,0,0,0]},mirrorColor:{value:[0,0,0,0]},showImage:{value:!0},solidBack:{value:!1},borderWidth:{value:0},cornerRadius:{value:0},fade:{value:1},shade:{value:0},focused:{value:0}},vertexShader:mr,fragmentShader:br,transparent:!0,side:ho,depthTest:!0,depthWrite:!0,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:0}),G=new fo(w,J),Z=new uo(C,new go({color:7438474,transparent:!0,opacity:.42,depthWrite:!1})),se={card:F,mesh:G,guide:Z,material:J,surface:{scale:0,target:0}};G.userData.panel=se,x.push(se),n.add(G,Z)},L=F=>{let J=To(u,F,r.clientHeight);for(;x.length<J.count;)h();for(;x.length>J.count;){let G=x.pop();n.remove(G.mesh,G.guide),G.material.dispose(),G.guide.material.dispose()}x.forEach((G,Z)=>{G.offset=J.first+Z-u,G.card=t.cards[Io(J.first+Z,t.count)],G.material.uniforms.screenshot.value=E.get(G.card)||m.get(e(G.card))})},H=()=>{let F=r.clientWidth,J=r.clientHeight,G=b(),Z=Number(o.dataset.slotGap||3);L(G);let se=At(G,Z),{cardWidth:U,panelArc:Y}=se,{radius:re}=G;o.dataset.slotMetrics=JSON.stringify({...G,cardArc:Y,cardWidth:U,cardHeight:se.height,gap:Z,imageFit:o.dataset.imageFit,imagePadding:Number(o.dataset.imagePadding||0)}),x.forEach(fe=>{fe.material.uniforms.dimensions.value.set(U,se.height);let Ae=fe.material.uniforms;Ae.cornerRadius.value=Math.min(Number(o.dataset.cornerRadius)||0,U/2,se.height/2),Ae.borderWidth.value=Number(o.dataset.borderWidth)||0,Ae.solidBack.value=o.dataset.backFace==="solid",Ae.showImage.value=!!fe.card.artwork||o.dataset.showImage!=="false";for(let ye of["backColor","borderColor","imageTint","mirrorColor"]){let ze=Ae[ye],ve=ye==="imageTint"&&fe.card.artwork?"#00000000":o.dataset[ye]||"#00000000";if(ze.hex!==ve){ze.hex=ve;let le=ve.length===7?ve+"ff":ve;ze.value=[1,3,5,7].map(Ee=>parseInt(le.slice(Ee,Ee+2),16)/255)}}let ue=fe.material.uniforms.screenshot.value.image;if(!ue)return;let ke=Lo(U,se.height,(ue.naturalWidth||ue.width)/(ue.naturalHeight||ue.height),fe.card.artwork?"fit":o.dataset.imageFit,fe.card.artwork?0:Number(o.dataset.imagePadding||0));fe.material.uniforms.contentDimensions.value.set(ke.contentWidth,ke.contentHeight),fe.material.uniforms.imageScale.value.set(ke.uvScaleX,ke.uvScaleY)});let ee=Math.min(window.devicePixelRatio||1,2),oe=`${F}:${J}:${U}:${Y}:${se.height}:${re}:${ee}`;if(oe===P||!F||!J)return;P=oe,i.setPixelRatio(ee),i.setSize(F,J,!1),c.position.set(0,0,re*2.4),c.fov=Eo(J,c.position.z),c.aspect=F/J,c.near=.1,c.far=re*12,c.updateProjectionMatrix(),c.updateMatrixWorld();let ge=w;w=mi(G,Z);let pe=C;C=new pi,C.setAttribute("position",new po(fi(G),3)),x.forEach(fe=>{fe.mesh.geometry=w,fe.guide.geometry=C,fe.material.uniforms.dimensions.value.set(U,se.height)}),ge?.dispose(),pe?.dispose()},W=()=>{if(!k||R||q||v||!t.geometry)return;v=!0,u=Do(u,z,t.position,t.count),z=t.position,H();let F=b(),J=At(F,Number(o.dataset.slotGap||3)),G=o.dataset.focusMode==="keyboard"&&o.contains(document.activeElement),Z=0;x.forEach(U=>{let{card:Y,mesh:re,material:ee}=U,oe=$t(U.offset,F),ge=qo(U.offset,F,J),pe=Bo(ge,r.clientHeight),fe=o.dataset.edgeMode==="preset"?pe:+(pe>0),Ae=G&&Y===t.cards[t.active]&&Math.abs(U.offset)<.5;ee.polygonOffsetUnits=Math.abs(U.offset)*8,re.position.set(oe.x,oe.y,oe.z),re.rotation.y=oe.angle;let ue=U===D&&!t.pointer&&!t.reducedMotion.matches,ke=Number(o.dataset.hoverAmount)||0,ye=ue?1:0;U.surface.target!==ye&&(U.surface.target=ye,Mt.to(U.surface,{scale:ye,duration:(Number(o.dataset.hoverDuration)||0)/1e3,ease:"power2.out",overwrite:!0,onUpdate:W})),re.scale.setScalar(o.dataset.hoverEffect==="zoom"?1+U.surface.scale*ke/100:1),o.dataset.hoverEffect==="lift"&&(re.position.y+=U.surface.scale*ke),re.visible=fe>.001&&!!ee.uniforms.screenshot.value.image,re.visible&&Z++,U.guide.position.copy(re.position),U.guide.rotation.copy(re.rotation),U.guide.visible=o.dataset.showSlots==="true"&&re.visible,U.guide.material.opacity=fe*.42,ee.uniforms.fade.value=fe,ee.uniforms.shade.value=oe.shade,ee.uniforms.focused.value=Ae?1:0});let se=JSON.stringify({cardsPerTurn:F.cardsPerTurn,visibleCount:Z,poolCount:x.length,stageWidth:r.clientWidth,stageHeight:r.clientHeight,cardWidth:J.cardWidth,cardHeight:J.height,pitch:F.pitch,radius:F.radius,uniqueCount:t.count});o.dataset.responsiveMetrics!==se&&(o.dataset.responsiveMetrics=se),N&&!t.pointer&&(D=j(N)),n.updateMatrixWorld(!0),i.render(n,c),v=!1},j=F=>{if(!k||q)return null;let J=a.getBoundingClientRect();d.set((F.clientX-J.left)/J.width*2-1,-(F.clientY-J.top)/J.height*2+1),s.setFromCamera(d,c);for(let G of s.intersectObjects(x.map(Z=>Z.mesh))){let Z=G.object.userData.panel;if(!G.object.visible||Z.material.uniforms.fade.value<=.25)continue;let{x:se,y:U}=Z.material.uniforms.dimensions.value,Y=Z.material.uniforms.cornerRadius.value,re=Math.abs((G.uv.x-.5)*se)-se/2+Y,ee=Math.abs((G.uv.y-.5)*U)-U/2+Y;if(!(Math.hypot(Math.max(re,0),Math.max(ee,0))+Math.min(Math.max(re,ee),0)>Y))return Z.hitUv=G.uv,Z}return null};t.render=function(){S.call(this),W()},t.pointerDown=function(F){if(M.call(this,F),k&&!q&&this.pointer?.id===F.pointerId){let J=j(F);this.pointer.card=J?.card||null;let G=J?.card.buttonBounds,Z=J?.hitUv;G&&Z.x>=G.left&&Z.x<=G.right&&1-Z.y>=G.top&&1-Z.y<=G.bottom&&(this.pointer.buttonLink=J.card.dataset.buttonLink)}N=null,D=null},f(a,"click",F=>{if(o.dataset.allowDragging!=="false")return;let J=j(F);if(!J)return;let G=J.card.buttonBounds,Z=J.hitUv;G&&Z.x>=G.left&&Z.x<=G.right&&1-Z.y>=G.top&&1-Z.y<=G.bottom?location.assign(J.card.dataset.buttonLink):t.openProject(Number(J.card.dataset.slideIndex))}),f(r,"pointermove",F=>{N=F.pointerType==="mouse"?{clientX:F.clientX,clientY:F.clientY}:null,D=F.pointerType==="mouse"&&!t.pointer?j(F):null;let J=D?.card.buttonBounds,G=D?.hitUv,Z=J&&D.card.dataset.buttonLink&&G.x>=J.left&&G.x<=J.right&&1-G.y>=J.top&&1-G.y<=J.bottom;o.closest(".gc-display-only-cards")?a.style.cursor=Z?"pointer":"default":a.style.cursor=t.pointer?.dragging?"grabbing":D?"pointer":o.dataset.allowDragging==="false"?"auto":"grab",W()}),f(r,"pointerleave",()=>{N=null,D=null,W()}),f(r,"pointerup",()=>{D=null,W()}),f(o,"focusin",W),f(o,"focusout",()=>queueMicrotask(W)),f(document,"keydown",()=>queueMicrotask(W)),f(document,"pointerdown",()=>queueMicrotask(W)),f(t.reducedMotion,"change",()=>{t.reducedMotion.matches&&x.forEach(({surface:F})=>{Mt.killTweensOf(F),F.scale=F.target}),W()}),f(o,"playground-change",()=>{a.style.cursor="",A(),W()}),f(o,"artwork-change",()=>{A(),W()}),f(o,"slot-guides-change",W),f(a,"webglcontextlost",F=>{F.preventDefault(),q=!0,o.classList.remove("has-webgl-carousel"),o.dataset.renderer="css-fallback"}),f(a,"webglcontextrestored",()=>{q=!1,k&&(o.classList.add("has-webgl-carousel"),o.dataset.renderer="webgl",W())});let T=new ResizeObserver(()=>W());T.observe(r);let O=new ko,B=!1,_=()=>{R||(B=!0,k=!1,o.classList.remove("has-webgl-carousel"),o.dataset.renderer="css-fallback")};for(let F of t.cards){let J=e(F);if(m.has(J))continue;let G=O.load(J,W,void 0,_);G.colorSpace=Ot,G.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),m.set(J,G)}return B||(w=mi(b(),Number(o.dataset.slotGap||3)),C=new pi,k=!0,o.classList.add("has-webgl-carousel"),o.dataset.renderer="webgl",W()),()=>{R=!0,g.abort(),T.disconnect(),t.render=S,t.pointerDown=M,o.classList.remove("has-webgl-carousel"),delete o.dataset.renderer,x.forEach(({material:F,surface:J,guide:G})=>{Mt.killTweensOf(J),F.dispose(),G.material.dispose()}),E.forEach(F=>F.dispose()),w?.dispose(),C?.dispose(),m.forEach(F=>F.dispose()),i.dispose(),i.forceContextLoss(),a.remove()}}var qn,mr,br,No=Q(async()=>{await gi();await Co();await Mo();await hi();await zo();await Fo();Mt.registerPlugin(ui);qn=ui.create("portfolio-surface",".2,.75,.25,1"),mr=`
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
`});var Oo=Q(()=>{(()=>{"use strict";let t=Math.PI*2,e=(a,n)=>(a%n+n)%n,o=(a,n,c)=>Math.min(c,Math.max(n,a));class r{constructor(n){this.root=n,this.stage=n.querySelector(".orbit-stage"),this.cards=[...n.querySelectorAll(".orbit-card")],this.count=this.cards.length,this.visualCards=[...this.cards],this.cards.forEach((c,s)=>{c.dataset.slideIndex=s;let d=c.cloneNode(!0);d.dataset.repeat="true",d.tabIndex=-1,d.setAttribute("aria-hidden","true"),d.removeAttribute("aria-pressed"),c.parentElement.append(d),this.visualCards.push(d)}),!(!this.count||!this.stage)&&(this.title=n.querySelector(".orbit-title"),this.description=n.querySelector(".orbit-description"),this.status=n.querySelector(".orbit-status"),this.viewer=new window.ProjectViewer(n,this.cards),this.pagination=n.querySelector(".orbit-pagination"),this.position=0,this.target=0,this.velocity=0,this.active=-1,this.frame=0,this.lastTime=0,this.pointer=null,this.ignoreClickUntil=0,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)"),this.events=new AbortController,this.options={signal:this.events.signal},this.tick=this.tick.bind(this),this.createCurvedPanels(),this.createPagination(),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.measure()),this.resizeObserver.observe(this.stage),this.measure())}createPagination(){this.dots=this.cards.map((n,c)=>{let s=document.createElement("button");return s.type="button",s.className="orbit-dot",s.setAttribute("aria-label",`Show ${n.dataset.title||`screenshot ${c+1}`}`),s.addEventListener("click",()=>this.goTo(c),this.options),this.pagination?.append(s),s}),this.count===1&&this.root.querySelectorAll(".orbit-arrow").forEach(n=>{n.disabled=!0})}bindEvents(){let n=(c,s,d,g={})=>c.addEventListener(s,d,{...this.options,...g});n(this.root.querySelector("[data-orbit-prev]"),"click",()=>this.step(-1)),n(this.root.querySelector("[data-orbit-next]"),"click",()=>this.step(1)),n(this.stage,"keydown",c=>{let s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1};c.key in s?(c.preventDefault(),this.step(s[c.key])):(c.key==="Home"||c.key==="End")&&(c.preventDefault(),this.goTo(c.key==="Home"?0:this.count-1))}),n(this.stage,"pointerdown",c=>this.pointerDown(c)),n(this.stage,"pointermove",c=>this.pointerMove(c),{passive:!1}),n(this.stage,"pointerup",c=>this.pointerUp(c)),n(this.stage,"pointercancel",c=>this.pointerUp(c,!0)),n(this.stage,"lostpointercapture",c=>this.pointerUp(c,!0)),n(this.stage,"dragstart",c=>c.preventDefault()),n(window,"blur",()=>{this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0)}),n(this.stage,"click",c=>{if(c.detail!==0&&performance.now()<this.ignoreClickUntil){c.preventDefault(),c.stopPropagation();return}let s=c.target.closest(".orbit-card");s&&this.openProject(Number(s.dataset.slideIndex))}),n(this.stage,"focusin",c=>{let s=this.cards.indexOf(c.target.closest(".orbit-card"));!this.pointer&&s>=0&&s!==this.active&&this.goTo(s)}),n(this.reducedMotion,"change",()=>{this.reducedMotion.matches&&this.settleImmediately()}),n(document,"visibilitychange",()=>{document.hidden&&(this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0),this.settleImmediately())})}createCurvedPanels(){this.segmentCount=20,this.panels=this.visualCards.map(n=>{let c=n.querySelector(".orbit-surface"),s=c.querySelector("img"),d=Array.from({length:this.segmentCount},(g,f)=>{let S=document.createElement("span");return S.className="orbit-strip",S.setAttribute("aria-hidden","true"),S.dataset.stripIndex=f,S.style.backgroundImage=`url("${s.src}")`,c.append(S),S});return n.classList.add("is-curved"),{card:n,strips:d}})}measure(){let n=this.stage.clientWidth,c=this.stage.clientHeight,s=n<=700;this.cards[0].style.removeProperty("width");let d=this.cards[0].offsetWidth,g=t/8,f=g*.88,S=d/f;this.geometry={radius:S,panelArc:f,cardWidth:d,pitch:o(c/13,36,52),halfWindow:6.5,radiansPerSlide:g,dragUnitX:Math.max(85,n*(s?.32:.18)),dragUnitY:o(c*.13,65,105)},this.stage.style.perspective=`${(S*2.4).toFixed(3)}px`;let M=f/this.segmentCount,m=2*S*Math.sin(M/2),E=d*9/16;this.panels.forEach(({card:A,strips:x})=>{A.style.width=`${d}px`,x.forEach((w,C)=>{let u=-f/2+(C+.5)*M,z=S*Math.sin(u),P=S*(Math.cos(u)-1);w.style.width=`${(m+.6).toFixed(4)}px`,w.style.backgroundSize=`${d}px ${E}px`,w.style.backgroundPosition=`${(-C*d/this.segmentCount).toFixed(4)}px 0px`,w.style.transform=`translateX(-50%) translate3d(${z.toFixed(4)}px, 0px, ${P.toFixed(4)}px) rotateY(${(u*180/Math.PI).toFixed(4)}deg)`})}),this.render()}render(){if(!this.geometry)return;let{radius:n,pitch:c,halfWindow:s,radiansPerSlide:d}=this.geometry;this.visualCards.forEach(f=>{let S=Number(f.dataset.slideIndex),M=e(S-this.position+this.count/2,this.count)-this.count/2;f.dataset.repeat&&(M+=M<0?this.count:-this.count);let m=M*d,E=Math.cos(m),A=Math.sin(m),x=(1-E)/2,w=1-M/s*.11,C=A*n*w,u=M*c,z=E*n*w-n,P=m*180/Math.PI,k=o((s-Math.abs(M))/.65,0,1);f.style.transform=`translate(-50%, -50%) translate3d(${C.toFixed(3)}px, ${u.toFixed(3)}px, ${z.toFixed(3)}px) rotateY(${P.toFixed(3)}deg) scale(${w.toFixed(4)})`,f.style.zIndex="auto",f.style.setProperty("--orbit-shade",String(x*.58)),f.style.setProperty("--orbit-fade",String(k)),f.style.opacity="1",f.style.visibility=k>0?"visible":"hidden",f.style.pointerEvents=k>.25?"auto":"none",f.toggleAttribute("data-gc-back-facing",E<0),f.dataset.offset=M.toFixed(5)});let g=e(Math.round(this.position),this.count);g!==this.active&&this.updateActive(g)}updateActive(n){let c=this.visualCards.includes(document.activeElement);this.active=n,this.cards.forEach((s,d)=>{let g=d===n;s.classList.toggle("is-centered",g),s.tabIndex=g?0:-1,s.setAttribute("aria-pressed",String(g)),this.dots[d].setAttribute("aria-current",String(g))}),this.title&&(this.title.textContent=this.cards[n].dataset.title||""),this.description&&(this.description.textContent=this.cards[n].dataset.caption||""),this.status&&(this.status.textContent=`${this.cards[n].dataset.title}, project ${n+1} of ${this.count}`),c&&!this.pointer&&this.cards[n].focus({preventScroll:!0}),this.root.dataset.activeIndex=String(n)}goTo(n){let c=e(n-this.position+this.count/2,this.count)-this.count/2;this.animateTo(this.position+c)}step(n){this.animateTo(Math.round(this.target)+n)}animateTo(n,c=0){if(this.target=Math.round(n),this.velocity=c,this.reducedMotion.matches||this.count<2){this.settleImmediately();return}this.root.classList.add("is-moving"),this.frame||(this.lastTime=performance.now(),this.frame=requestAnimationFrame(this.tick))}tick(n){this.frame=0;let c=Math.min((n-this.lastTime)/1e3,.032);this.lastTime=n;let s=(this.target-this.position)*95-this.velocity*20;if(this.velocity+=s*c,this.position+=this.velocity*c,Math.abs(this.target-this.position)<5e-4&&Math.abs(this.velocity)<.005){this.settleImmediately();return}this.render(),this.frame=requestAnimationFrame(this.tick)}settleImmediately(){cancelAnimationFrame(this.frame),this.frame=0,this.position=e(Math.round(this.target),this.count),this.target=this.position,this.velocity=0,this.root.classList.remove("is-moving"),this.render()}openProject(n){if(this.viewer.dialog.open||!Number.isInteger(n)||!this.cards[n])return;let c=e(n-this.position+this.count/2,this.count)-this.count/2;this.target=Math.round(this.position+c),this.settleImmediately(),this.viewer.open(n)}pointerDown(n){if(this.root.dataset.allowDragging!=="false"){if(!n.isPrimary){this.pointer&&this.pointerUp({pointerId:this.pointer.id},!0);return}n.button!==0||this.count<2||this.pointer||this.viewer.dialog.open||(cancelAnimationFrame(this.frame),this.frame=0,this.root.classList.remove("is-moving"),this.pointer={id:n.pointerId,x:n.clientX,y:n.clientY,startPosition:this.position,lastTime:performance.now(),lastMovement:performance.now(),speed:0,dragging:!1,axis:null,lastCoordinate:0,travel:0,card:n.target.closest(".orbit-card")},this.stage.setPointerCapture(n.pointerId))}}pointerMove(n){let c=this.pointer;if(!c||c.id!==n.pointerId)return;let s=n.clientX-c.x,d=n.clientY-c.y;if(!c.dragging){if(Math.max(Math.abs(s),Math.abs(d))<6)return;if(n.pointerType==="touch"&&Math.abs(s)<=Math.abs(d)){c.card=null;return}c.axis=Math.abs(d)>Math.abs(s)?"y":"x",c.lastCoordinate=c.axis==="x"?c.x:c.y,c.dragging=!0,this.root.classList.add("is-dragging")}n.preventDefault();let g=c.axis==="x"?n.clientX:n.clientY,f=c.axis==="x"?s:d,S=c.axis==="x"?this.geometry.dragUnitX:this.geometry.dragUnitY,M=n.pointerType==="touch"?o(S*.38,32,48):S,m=performance.now(),E=Math.max(8,m-c.lastTime),A=-(g-c.lastCoordinate)/M/E*1e3;c.speed=c.speed*.35+A*.65,c.lastMovement=m,c.lastTime=m,c.lastCoordinate=g,c.travel=f,this.position=c.startPosition-f/M,this.render()}pointerUp(n,c=!1){let s=this.pointer;if(!s||s.id!==n.pointerId)return;if(this.pointer=null,this.root.classList.remove("is-dragging"),this.ignoreClickUntil=performance.now()+500,this.stage.hasPointerCapture(s.id)&&this.stage.releasePointerCapture(s.id),!s.dragging){if(this.animateTo(Math.round(this.position)),!c&&s.buttonLink){location.assign(s.buttonLink);return}!c&&s.card&&this.openProject(Number(s.card.dataset.slideIndex));return}let d=c||performance.now()-s.lastMovement>90?0:o(s.speed,-10,10),g=Math.round(this.position+(this.reducedMotion.matches?0:d*(n.pointerType==="touch"?.32:.2))),f=this.position-s.startPosition;!c&&Math.abs(s.travel)>18&&Math.abs(f)>.12&&g===Math.round(s.startPosition)&&(g+=Math.sign(f)),this.animateTo(g,d)}destroy(){cancelAnimationFrame(this.frame),this.events.abort(),this.viewer.destroy(),this.panels.forEach(({card:n,strips:c})=>{c.forEach(s=>s.remove()),n.classList.remove("is-curved"),n.style.removeProperty("width")}),this.stage.style.removeProperty("perspective"),this.resizeObserver.disconnect(),this.pagination?.replaceChildren(),this.visualCards.filter(n=>n.dataset.repeat).forEach(n=>n.remove()),this.root.classList.remove("is-moving","is-dragging"),delete this.root.spiralCarousel}}function i(a=document){a.querySelectorAll("[data-spiral-carousel]").forEach(n=>{n.spiralCarousel||(n.spiralCarousel=new r(n))})}window.SpiralCarousel={init:i},i()})()});var Go,$o=Q(()=>{Go=`/* Generated selector scope; source geometry declarations are unchanged. */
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
`});var _o,Uo=Q(()=>{_o=`.project-dialog {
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
`});var Vo,Xo=Q(()=>{Vo=`.gc-spiral-root{margin-inline:auto;max-width:100%;min-width:0;isolation:isolate}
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
`});var Jo={};Ti(Jo,{mountSpiral:()=>Cr,spiralControls:()=>St,spiralDefaults:()=>Je});function yi(t,e,o){for(let r of Yo)t.removeAttribute(r);for(let[r,i]of Object.entries(e.imageAttrs||{}))Yo.has(r)&&i!=null&&t.setAttribute(r,String(i));t.src=e.src,t.alt=e.alt||"",t.draggable=!1,t.decoding="async",t.setAttribute("data-gc-spiral-source",e.src),t.isConnected&&o?.(t)}function vi(t){if(!t||t==="#")return null;try{let e=new URL(t,location.href);return["http:","https:","mailto:","tel:"].includes(e.protocol)?e.href:null}catch{return null}}function Cr(t){let{host:e,onChange:o=()=>{},loadImage:r}=t,i=t.items.filter(T=>T.src||T.title||T.description||T.link),a={...Je,...t.options},n=!1;if(!i.length){let T=document.createElement("p");return T.className="gc-spiral-empty",T.textContent="Add content to this source to preview the spiral.",e.append(T),{destroy(){T.remove()}}}let c=document.createElement("div");c.className="gc-spiral-root reference-carousel-shell";let s=document.createElement("div");s.className="orbit-carousel spiral-carousel slot-carousel",s.dataset.spiralCarousel="",s.id=`gc-spiral-${++kr}`,s.setAttribute("role","region"),s.setAttribute("aria-label","Spiral gallery"),s.innerHTML='<div class="orbit-stage" tabindex="0" aria-label="Drag to rotate or use the arrow keys"><div class="orbit-ring"></div></div><div class="orbit-controls"><button type="button" class="orbit-arrow" data-orbit-prev aria-label="Previous image"></button><button type="button" class="orbit-arrow orbit-toggle" data-orbit-toggle data-paused="false" aria-label="Pause carousel"></button><button type="button" class="orbit-arrow" data-orbit-next aria-label="Next image"></button></div><p class="orbit-title gc-spiral-caption"></p><p class="orbit-status orbit-sr-only" aria-live="polite"></p><div class="orbit-pagination" hidden></div>';let d=s.querySelector(".orbit-stage"),g=s.querySelector(".orbit-ring"),f=s.querySelector("[data-orbit-toggle]");Ve(s.querySelector("[data-orbit-prev]"),"previous"),Ve(s.querySelector("[data-orbit-next]"),"next"),Ve(f,"playback");let S=s.querySelector(".gc-spiral-caption"),M=document.createElement("div");M.className="gc-spiral-caption-space",S.before(M),M.append(S);let m=i.some(T=>!!T.title);for(let T of new Set(i.map(O=>O.title).filter(Boolean))){let O=S.cloneNode(!1);O.setAttribute("aria-hidden","true"),O.classList.add("gc-spiral-caption-measure"),O.textContent=T,M.append(O)}let E=document.createElement("div");E.className="gc-item-details",M.after(E);let A=i.map(T=>{let O=document.createElement("div");O.className="gc-item-detail";let B=document.createElement("p");B.className="gc-item-description",B.textContent=Ut(T.description);let _=document.createElement("a"),F=vi(T.link);return F&&(_.href=F),_.textContent=T.buttonLabel||"Open link",O.append(B,_),E.append(O),{group:O,body:B,link:_,href:F}}),x="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"></svg>'),w=[];i.forEach((T,O)=>{let B=document.createElement("button");B.className="orbit-card",B.type="button",B.dataset.title=T.title||"",B.dataset.imageSource=T.src||x,B.setAttribute("aria-label",T.title?`View ${T.title}`:`View image ${O+1}`);let _=document.createElement("span");_.className="orbit-surface";let F=document.createElement("img");T.src?yi(F,T):F.src=x,w.push(B),B.dataset.buttonLink=vi(T.link)||"",_.append(F),B.append(_),g.append(B)}),c.append(s),e.append(c);let C=new Map,u=0,z="";async function P(){let T=JSON.stringify(a);if(z===T)return;z=T;let O=++u,B=i.some(Y=>Ht(Y,a));if(s.dataset.composite=String(B),!B){for(let[Y,re]of w.entries())if(re.artwork=null,re.buttonBounds=null,re.hasAttribute("data-artwork")){for(let ee of g.querySelectorAll('[data-slide-index="'+Y+'"] img'))ee.src=i[Y].src||x;re.removeAttribute("data-artwork")}return}let _=Y=>!Y||!a.showImage?null:(C.has(Y)||C.set(Y,new Promise(re=>{let ee=new Image;ee.crossOrigin="anonymous",ee.onload=()=>re(ee),ee.onerror=()=>re(null),ee.src=Y})),C.get(Y));if(await new Promise(requestAnimationFrame),n||O!==u)return;let F=await Promise.all(i.map(async Y=>({item:{...Y,plain:Ut(Y.description)},image:await _(Y.src)})));if(n||O!==u)return;let J=a.typeSource==="native"?e.closest(".user-items-list-section"):null,G=getComputedStyle(J?.querySelector(".list-item-content__title")||S),Z=getComputedStyle(J?.querySelector(".list-item-content__description p")||A[0].body),se=getComputedStyle(e).color,U=oo(F,a,{family:G.fontFamily,bodyFamily:Z.fontFamily,ink:se,titleSize:parseFloat(G.fontSize)||16,titleWeight:G.fontWeight,size:parseFloat(Z.fontSize)||16,weight:Z.fontWeight,accent:getComputedStyle(f).color,buttonInk:getComputedStyle(f).backgroundColor==="rgba(0, 0, 0, 0)"?"white":getComputedStyle(f).backgroundColor});U.forEach(({canvas:Y,buttonBounds:re},ee)=>{if(w[ee].artwork=Y,w[ee].buttonBounds=re,w[ee].setAttribute("data-artwork",""),s.dataset.renderer!=="webgl"){let oe=Y.toDataURL();for(let ge of s.querySelectorAll('.orbit-card[data-slide-index="'+ee+'"] img'))ge.src=oe}}),g.querySelectorAll("[data-repeat]").forEach(Y=>{let re=w[Number(Y.dataset.slideIndex)];Y.buttonBounds=re?.buttonBounds}),s.dataset.cardAspect=String(U[0].aspect),s.style.setProperty("--gc-art-aspect",U[0].aspect),s.dispatchEvent(new Event("artwork-change"))}let k=jt(c,s.id),R=()=>{let T=a.textPlacement==="card",O=i.some(B=>Ht(B,a));k({...a,shadowEnabled:a.shadowEnabled&&!O,imageTint:a.overlayEnabled&&!O?a.imageTint:"#00000000"}),a.titleCustom?e.dataset.gcTitlePalette=a.titlePalette:(e.removeAttribute("data-gc-title-size"),e.removeAttribute("data-gc-title-weight"),e.dataset.gcTitlePalette="theme"),M.style.textAlign=a.titleAlign,c.style.setProperty("--gc-card-inset",a.carouselPadding+"px"),s.style.padding=a.carouselPadding+"px",s.style.overflow=a.surfaceRadius?"hidden":"",s.style.borderRadius=a.surfaceRadius+"px",s.style.backgroundColor=a.surfaceEnabled?a.surfaceColor:"",s.style.setProperty("--gc-hover-time",a.hoverDuration+"ms"),s.dataset.allowDragging=String(a.allowDragging!==!1),d.setAttribute("aria-label",a.allowDragging===!1?"Use the arrow keys to rotate":"Drag to rotate or use the arrow keys"),s.dataset.hoverDuration=a.hoverDuration,s.dataset.mirrorColor=a.mirrorOverlay?a.mirrorColor:"#00000000",s.dataset.playbackMode=a.playbackMode,s.dataset.rate=a.cardsPerMinute,s.dataset.interval=a.duration,s.dataset.direction=a.direction,s.dataset.pauseOnHover=String(a.pauseOnHover),s.dataset.customControlSize=String(!!(a.controlPadding||a.controlIconSize)),s.dataset.hideControlBackground=String(!a.controlBackground),s.style.setProperty("--gc-icon-size",a.controlIconSize?a.controlIconSize+"px":"calc(var(--gc-control-size) * .455)"),s.style.setProperty("--gc-button-padding",a.controlPadding+"px"),e.style.setProperty("--gc-detail-padding","0px");for(let B of M.children)B.style.textAlign=a.titleCustom?a.titleAlign:"",B.style.marginBottom=a.titleGap?a.titleGap+"px":"";for(let{body:B,link:_}of A)B.style.textAlign=a.bodyCustom?a.descriptionAlign:"",B.style.fontWeight=a.bodyCustom?a.descriptionWeight:"",B.style.color=a.bodyCustom&&a.descriptionCustom?a.descriptionColor:"inherit",B.style.fontSize=a.bodyCustom&&a.descriptionSize?a.descriptionSize+"rem":"",_.style.marginTop=a.buttonGap+"px";s.dataset.showImage=String(a.showImage!==!1),s.dataset.imageTint=a.overlayEnabled?a.imageTint:"#00000000",s.dataset.hoverEffect=a.reducedMotion?"none":a.hoverEffect,s.dataset.hoverAmount=a.hoverAmount;for(let[B,{body:_,link:F,href:J}]of A.entries())_.hidden=!a.showDescription||!_.textContent,F.hidden=!a.showButton||!J||!i[B].buttonLabel;E.hidden=T||A.every(({body:B,link:_})=>B.hidden&&_.hidden),s.dataset.edgeMode=a.edgeMode,s.dataset.backFace=a.backFace,s.dataset.cornerRadius=a.spiralRadius,s.dataset.borderWidth=a.cardBorderEnabled?a.borderWidth:0,s.dataset.borderColor=a.spiralRim,s.dataset.backColor=a.backColor,s.style.setProperty("--orbit-card-radius",a.spiralRadius+"px"),s.style.setProperty("--orbit-rim",a.spiralRim),c.style.width=`${ot(a.containerWidth,100,20,100)}%`,d.style.height=a.heightMode==="viewport"?ot(a.viewportHeight,65,15,100)+"vh":a.heightMode==="auto"?"clamp(160px,calc("+a.cardWidth+"px + "+a.spiralRise*4+"px),90svh)":ot(a.stageHeight,680,120,1600)+"px",s.style.setProperty("--orbit-card-width",`${ot(a.cardWidth,280,80,720)}px`),s.dataset.spiralWidth=String(ot(a.spiralWidth,87,20,100)),s.dataset.cardWidth=String(ot(a.cardWidth,280,80,720)),s.dataset.rise=String(ot(a.spiralRise,52,a.spiralRiseUnit==="percent"?1:8,a.spiralRiseUnit==="percent"?50:500)),s.dataset.riseUnit=a.spiralRiseUnit==="percent"?"percent":"px",(!w[0].artwork||!i.some(B=>Ht(B,a)))&&(s.dataset.cardAspect=String(Sr(a.aspectRatio))),s.dataset.imageFit=a.fit==="contain"||a.fit==="fit"?"fit":"fill",s.dataset.imagePadding=String(ot(a.imagePadding,0,0,20)),s.dataset.slotGap=String(ot(a.spiralGap,3,0,16)),s.dataset.showSlots=String(!!a.showSlots),M.hidden=T||!a.showTitles||!m,P(),s.classList.toggle("gc-spiral-reduced",!!a.reducedMotion)};R();let D=i.map(T=>({title:T.title||"",category:"",description:Ut(T.description),services:[],notes:[],gallery:[{file:T.src||x,label:"Image"}]}));class N extends Wt{constructor(O,B){super(O,B,D),this.dialog.classList.add("gc-spiral-dialog"),t.attachDialog?.(this.dialog),this.dialog.querySelector(".project-demo-note").remove(),this.dialog.querySelector(".project-category").hidden=!0,this.dialog.setAttribute("aria-label","Image details"),this.sourceLink=document.createElement("a"),this.sourceLink.className="gc-spiral-source-link",this.sourceLink.hidden=!0,this.dialog.querySelector(".project-info").append(this.sourceLink)}open(O){let B=i[O];if(!B||a.clickAction==="none"||a.clickAction==="source"&&e.dataset.sourceType!=="gallery")return;let _=vi(B.link);if(a.clickAction==="link"||a.clickAction==="source"){_&&location.assign(_);return}if(B.postUrl){t.openPost(B,O);return}super.open(O);let F=this.dialog.querySelector(".project-title");F.hidden=!B.title||!a.popupTitle,F.hidden?this.dialog.removeAttribute("aria-labelledby"):this.dialog.setAttribute("aria-labelledby",F.id),this.dialog.querySelector(".project-summary").hidden=!a.popupDescription||!Ut(B.description),this.dialog.querySelector(".project-gallery").hidden=!a.popupImage||!B.src,this.dialog.querySelector(".project-frame-label").hidden=!a.popupTitle,this.dialog.querySelector(".project-info").hidden=F.hidden&&this.dialog.querySelector(".project-summary").hidden&&!(_&&a.popupButton),this.sourceLink.hidden=!_||!a.popupButton,_?(this.sourceLink.href=_,this.sourceLink.textContent=B.buttonLabel||"Open link"):this.sourceLink.removeAttribute("href"),this.dialog.classList.toggle("gc-spiral-reduced",!!a.reducedMotion)}showFrame(O){super.showFrame(O);let B=D.indexOf(this.project),_=i[B];_?.src&&(yi(this.image,_,r),this.dialog.querySelectorAll(".project-thumbnail img").forEach(F=>yi(F,_,r)),this.dialog.querySelector(".project-frame-label").textContent=_.title||"")}}let q=window.ProjectViewer;window.ProjectViewer=N;try{wr.init(c)}finally{q===void 0?delete window.ProjectViewer:window.ProjectViewer=q}let v=s.spiralCarousel;s.querySelectorAll("img").forEach(T=>r?.(T));let b=()=>{for(let[T,O]of w.entries()){if(!O.artwork)continue;let B=O.artwork.toDataURL();for(let _ of g.querySelectorAll('[data-slide-index="'+T+'"] img'))_.src=B}};d.addEventListener("webglcontextlost",b,!0);let h=v.updateActive;v.updateActive=function(T){h.call(this,T),A.forEach(({group:O},B)=>{O.inert=B!==T,O.style.visibility=B===T?"visible":"hidden"}),this.status.textContent=`${i[T]?.title?`${i[T].title}, `:""}image ${T+1} of ${i.length}`,o(T)},v.updateActive(v.active);let L=v.animateTo;v.animateTo=function(T,O=0){a.reducedMotion?(this.target=Math.round(T),this.settleImmediately()):L.call(this,T,O)};let H=Wo(v,{textureSource:T=>T.dataset.imageSource}),W=so(s,v,{pauseOnHover:!1,interactionRestMs:0});function j(T){a.autoplay=!!T,v.manuallyPaused=!T||!!a.reducedMotion,v.resumeAt=0,f.disabled=!!a.reducedMotion||v.reducedMotion.matches||i.length<2,f.dataset.paused=String(v.manuallyPaused),f.setAttribute("aria-label",v.manuallyPaused?"Resume carousel":"Pause carousel"),v.syncAutoplay()}return j(!!a.autoplay),{update(T){let O=a;a={...a,...T},R(),v.measure(),s.dispatchEvent(new Event("playground-change")),s.dispatchEvent(new Event("slot-guides-change")),v.updateActive(v.active),(O.autoplay!==a.autoplay||O.reducedMotion!==a.reducedMotion)&&j(!!a.autoplay)},goTo(T){n||v.goTo(T)},setPlaying:j,getMetrics(){try{return JSON.parse(s.dataset.responsiveMetrics||"null")}catch{return null}},getStatus(){return s.dataset.renderer||"loading"},destroy(){n||(n=!0,d.removeEventListener("webglcontextlost",b,!0),W(),H(),v.destroy(),c.remove())}}}var wr,kr,ot,Sr,Ut,Yo,Ko=Q(async()=>{ao();ii();no();Rt();Nt();Nt();co();await No();Oo();wr=window.SpiralCarousel,kr=0,ot=(t,e,o,r)=>Number.isFinite(Number(t))?Math.max(o,Math.min(r,Number(t))):e,Sr=t=>{if(typeof t=="number"&&t>0)return t;let[e,o]=String(t||"16:9").split(":").map(Number);return e>0&&o>0?e/o:16/9},Ut=t=>{let e=document.createElement("template");return e.innerHTML=String(t||""),e.content.textContent.trim()},Yo=new Set(["alt","width","height","srcset","sizes","data-src","data-image","data-image-dimensions","data-image-focal-point","data-load","data-loader"])});function Zo(t){let{host:e}=t,o={...t.options},r=null,i=null,a=!1,n="loading",c=document.createElement("p");return c.className="gc-empty",c.setAttribute("role","status"),c.textContent="Loading spiral\u2026",e.append(c),Ko().then(()=>Jo).then(s=>{a||(c.remove(),i=s.mountSpiral({...t,options:o}),r!==null&&i.goTo?.(r))}).catch(s=>{a||(n="error",c.textContent="The spiral could not load.",e.replaceChildren(c),console.warn("Gallery Studio: spiral unavailable",s))}),{update(s){o={...o,...s},i?.update?.(o)},goTo(s){r=s,i?.goTo?.(s)},setPlaying(s){o.autoplay=s,i?.setPlaying?.(s)},getStatus(){return i?.getStatus?.()??n},getMetrics(){return i?.getMetrics?.()??null},destroy(){a=!0,c.remove(),i?.destroy()}}}var Qo=Q(()=>{});function gt(t,e=location.href){if(!t||!t.trim()||t.trim()==="#")return"";try{let o=new URL(t,e);return/^(https?:|mailto:|tel:)$/.test(o.protocol)?o.href:""}catch{return""}}function Xt(t){let e=document.createElement("template");return e.innerHTML=t||"",e.content.querySelectorAll("script,style,iframe,object,embed,form,input,button,link,meta").forEach(o=>o.remove()),e.content.querySelectorAll("*").forEach(o=>{for(let r of[...o.attributes])(/^on/i.test(r.name)||r.name==="style"||r.name==="id")&&o.removeAttribute(r.name);if(o.hasAttribute("href")){let r=gt(o.getAttribute("href"));r?o.setAttribute("href",r):o.removeAttribute("href")}}),e.innerHTML}function ea(t){if(!t)return{src:"",alt:"",imageAttrs:{}};let e={};for(let o of["data-src","data-image","data-image-dimensions","data-image-focal-point","width","height","srcset","sizes"])t.hasAttribute(o)&&(e[o]=t.getAttribute(o));return{src:t.getAttribute("data-src")||t.getAttribute("data-image")||t.getAttribute("src")||"",alt:t.getAttribute("alt")||"",imageAttrs:e}}function Et(t,e){let o=_t[e];if(!t||!o)return null;let r=t.closest(o);if(!r){let s=t.querySelectorAll(o);if(s.length!==1)return null;r=s[0]}let i=e==="list"?r:r.querySelector(":scope > .sqs-block-content");if(!i)return null;let a=s=>Array.from(i.querySelectorAll(s)).filter(d=>d.closest(o)===r&&(!d.closest(".gc-embed")||d.hasAttribute("data-gc-native-track")));if(e==="summary"){let s=a(".summary-block-wrapper");if(s.length!==1)return null;let d=a(".summary-item").filter(g=>s[0].contains(g)&&!g.closest(".sqs-gallery-design-carousel-slide-clone,.slick-cloned"));return{source:r,originals:s,rows:d}}let n=e==="list"?".list-item":".slide",c=a(e==="list"?"ul.user-items-list-item-container.user-items-list-simple":".sqs-gallery-container");if(e==="gallery"&&!c.length&&(c=a(".sqs-gallery")),c.length===1){let s=Array.from(c[0].querySelectorAll(n)).filter(d=>d.closest(o)===r&&!d.hasAttribute("data-gc-repeat"));return{source:r,originals:c,rows:s}}if(e==="gallery"&&!c.length){let s=a(n);if(s.length&&s.every(d=>d.parentElement===s[0].parentElement))return{source:r,originals:s,rows:s}}return null}function ut(t,e,o=location.href,r=!1){return(Et(t,e)?.rows||[]).map(a=>{let n=a.querySelector("img[data-src],img[data-image],img");if(e==="summary"){let g=a.querySelector(".summary-title-link,.summary-thumbnail-container,.summary-read-more-link"),f=gt(g?.getAttribute("href"),o),S=r&&!!g&&!(g.getAttribute("href")||"").trim();return{...ea(n),sample:S,title:a.querySelector(".summary-title")?.textContent.trim()||n?.alt||"",description:Xt(a.querySelector(".summary-excerpt")?.innerHTML),link:f,postUrl:f,buttonLabel:"Read post"}}let c=a.querySelector(e==="list"?".list-item-content__title":".image-slide-title")?.textContent.trim()||"",s=Xt(a.querySelector(e==="list"?".list-item-content__description":".image-slide-description")?.innerHTML||""),d=a.querySelector(e==="list"?".list-item-content__button":".image-slide-anchor");return{...ea(n),title:c,description:s,link:gt(d?.getAttribute("href"),o),buttonLabel:e==="list"&&d?.textContent.trim()||""}}).filter(a=>e==="summary"?!!(a.link||a.sample&&(a.src||a.title||a.description)):e==="list"||!!(a.src||a.title||a.link))}function Mr(t,e){let o=e==="list"?t.getAttribute("data-section-id"):t.id;if(!o?.trim())return"";let r=e==="list"?'section[data-section-id="'+CSS.escape(o)+'"]':"#"+CSS.escape(o);return t.ownerDocument.querySelectorAll(r).length===1?r:""}function xi(t=document,e=null){let o={list:0,gallery:0,summary:0};return Array.from(t.querySelectorAll(Object.values(_t).join(","))).filter(r=>!r.closest(".gc-embed")).flatMap(r=>{let i=r.matches(_t.list)?"list":r.matches(_t.summary)?"summary":"gallery",a=Mr(r,i);if(!a||r!==e&&!Et(r,i))return[];let n=++o[i];return{name:(i==="list"?"List Section":i==="summary"?"Summary Block":"Gallery Block")+(n>1?" "+n:""),type:i,selector:a,root:r,items:ut(r,i)}})}function Vt(t,{nativeCard:e=!1}={}){if(!t?.isConnected)return;let o=t.ownerDocument.defaultView?.ImageLoader;if(o&&typeof o.load=="function")try{o.load(t,{load:!0})}catch(r){console.warn("Gallery Studio: native image loader",r)}e||(t.style.cssText="width:100%;height:100%;display:block;position:static;opacity:1;object-fit:var(--gc-fit,cover);object-position:"+ta(t.getAttribute("data-image-focal-point"))+";",t.classList.contains("project-image")&&(t.style.objectFit="contain"))}function ta(t){let e=(t||".5,.5").split(",").map(Number);return`${(Number.isFinite(e[0])?e[0]:.5)*100}% ${(Number.isFinite(e[1])?e[1]:.5)*100}%`}function wi(t){let e=document.createElement("img");for(let[o,r]of Object.entries(t.imageAttrs||{}))/^(data-(src|image|image-dimensions|image-focal-point)|width|height|srcset|sizes)$/.test(o)&&e.setAttribute(o,r);return e.src=t.src,e.alt=t.alt||"",e.decoding="async",e.loading="eager",e.draggable=!1,e.style.objectPosition=ta(t.imageAttrs?.["data-image-focal-point"]),e}var _t,ki=Q(()=>{_t={list:"section.user-items-list-section",gallery:".sqs-block-gallery",summary:".sqs-block-summary-v2"}});function ia(t,e,o){let r=new WeakMap,i=new WeakMap,a=Array.from(e.childNodes),n=o.map(A=>Array.from(A.childNodes)),c=[];function s(A,x){A&&c.push([A,x.map(w=>[w,A.getAttribute(w)])])}let d=new Set,g=!1;function f(){s(e,["class","style","role","aria-label","aria-describedby","data-gc-native-track"]);for(let A of o)s(A,["class","style"]);e.setAttribute("data-gc-native-track",""),e.replaceChildren(),g=!0}function S(A,x,w,C,u){let z=o[x],P=d.has(x),k=P?z.cloneNode(!1):z,R=document.createElement("div");if(R.className="gc-card gc-native-card",R.tabIndex=0,R.setAttribute("role","group"),A.imageAttrs?.["data-image-focal-point"]){let[L,H]=A.imageAttrs["data-image-focal-point"].split(",").map(Number);Number.isFinite(L)&&Number.isFinite(H)&&R.style.setProperty("--gc-native-focus",L*100+"% "+H*100+"%")}let D=A.title||A.alt||`Item ${x+1}`;if(R.setAttribute("aria-label",D),P){k.removeAttribute("id"),k.setAttribute("data-gc-repeat","");for(let L of n[x])R.append(L.cloneNode(!0));R.querySelectorAll("[id]").forEach(L=>L.removeAttribute("id"))}else d.add(x),R.append(...n[x]);k.replaceChildren(R),r.set(R,k);let N=R.querySelector(".list-item-media"),q=R.querySelector(".list-item-content"),v=R.querySelector(".list-item-content__title"),b=R.querySelector(".list-item-content__description");if(!P){for(let L of[N,q])s(L,["class"]);for(let L of[v,b])s(L,["class","hidden"])}if(N?.classList.add("gc-card-media"),q?.classList.add("gc-card-copy"),C.typeSource!=="native"&&(v?.classList.add("gc-card-title"),b?.classList.add("gc-card-description")),v&&(!C.showTitles||w.caption===!1)&&(v.hidden=!0),b&&!w.description&&(b.hidden=!0),N&&!C.showImage&&(P||s(N,["hidden"]),N.hidden=!0),!C.showButton){let L=R.querySelector(".list-item-content__button-wrapper")||R.querySelector(".list-item-content__button");L&&(P||s(L,["hidden"]),L.hidden=!0)}w.thumbnail&&q&&(!A.title||w.caption===!1)&&!C.showDescription&&!C.showButton&&(P||s(q,["hidden"]),q.hidden=!0);let h=Array.from(R.querySelectorAll("a[href],button,input,select,textarea,[tabindex]"));if(!P)for(let L of h)s(L,["tabindex"]);if(i.set(R,h.map(L=>[L,L.getAttribute("tabindex")])),C.clickAction!=="none"&&C.clickAction!=="source"&&(C.clickAction!=="link"||A.link)){let L=document.createElement("button");L.type="button",L.className="gc-native-action",L.tabIndex=-1,L.setAttribute("aria-label",(C.clickAction==="link"?"Open link for ":"Open ")+D),L.addEventListener("click",()=>u(A,x)),R.append(L),R.setAttribute("aria-keyshortcuts","Enter Space"),R.addEventListener("click",H=>{H.defaultPrevented||H.target.closest("a,button,input,select,textarea,label")||u(A,x)}),R.addEventListener("keydown",H=>{H.target!==R||!["Enter"," "].includes(H.key)||(H.preventDefault(),L.click())})}return R}function M(A){let x=A.tabIndex===0&&A.getAttribute("aria-hidden")!=="true";for(let[w,C]of i.get(A)||[]){let u=x?C:"-1";w.getAttribute("tabindex")!==u&&(u===null?w.removeAttribute("tabindex"):w.setAttribute("tabindex",u))}}function m(A){if(!g)return;let x=A!=="native";e.querySelectorAll(".list-item-content__title").forEach(w=>w.classList.toggle("gc-card-title",x)),e.querySelectorAll(".list-item-content__description").forEach(w=>w.classList.toggle("gc-card-description",x))}function E(){if(e.classList.remove("gc-native-items-hidden"),!!g){o.forEach((A,x)=>A.replaceChildren(...n[x])),e.replaceChildren(...a);for(let[A,x]of c)for(let[w,C]of x)A.getAttribute(w)!==C&&(C===null?A.removeAttribute(w):A.setAttribute(w,C));t.after(e),c.length=0,d.clear(),g=!1}}return{track:e,begin:f,makeCard:S,slot:A=>r.get(A),syncFocus:M,setType:m,restore:E}}var oa=Q(()=>{});function aa(t,e,o){if(!o.closest(".fluid-engine > .fe-block"))return()=>{};o.classList.add("gc-block-bound"),t.classList.add("gc-block-slot"),e.classList.add("gc-block-fit");let i=0,a=!1,n=new WeakSet,c=S=>{S&&!n.has(S)&&(n.add(S),d.observe(S))},s=()=>{!i&&!a&&(i=requestAnimationFrame(f))},d=new ResizeObserver(s),g=new MutationObserver(s);function f(){if(i=0,a||!e.isConnected)return;let S=e.querySelector(".orbit-stage,.gc-carousel-stage,.gc-spatial-canvas");if(!S)return;let M=S.classList.contains("gc-carousel-stage"),m=S.parentElement;m.classList.contains("gc-block-stage-window")&&(m=m.parentElement),c(m),c(S);let E=0;for(let x of m.children){if(x===S||x.contains(S))continue;c(x);let w=getComputedStyle(x);w.display==="none"||["absolute","fixed"].includes(w.position)||(E+=x.offsetHeight+(parseFloat(w.marginTop)||0)+(parseFloat(w.marginBottom)||0))}let A=Math.max(1,t.clientHeight-E);if(M){let x=S.parentElement;x.classList.contains("gc-block-stage-window")||(x=document.createElement("div"),x.className="gc-block-stage-window",S.before(x),x.append(S));let w=Math.min(1,A/Math.max(1,S.offsetHeight));x.style.height=A+"px",S.style.setProperty("--gc-block-scale",String(w)),S.style.setProperty("--gc-block-top",Math.max(0,(A-S.offsetHeight*w)/2)+"px")}else e.style.setProperty("--gc-block-stage-height",A+"px")}return c(t),g.observe(e,{childList:!0,subtree:!0}),s(),()=>{a=!0,cancelAnimationFrame(i),d.disconnect(),g.disconnect(),o.classList.remove("gc-block-bound"),t.classList.remove("gc-block-slot"),e.classList.remove("gc-block-fit"),e.style.removeProperty("--gc-block-stage-height");let S=e.querySelector(".gc-block-stage-window");if(S){let M=S.firstElementChild;M.style.removeProperty("--gc-block-scale"),M.style.removeProperty("--gc-block-top"),S.replaceWith(M)}}}var ra=Q(()=>{});function na(t,e,o,r){let i=o.ownerDocument,a=i.defaultView,n=r!=="list"?o.closest(".fluid-engine > .fe-block"):null;n?.classList.add("gc-viewport-cell");let c=[],s=n||o;for(let f=t.parentElement;f&&(["hidden","clip","auto","scroll"].includes(a.getComputedStyle(f).overflowX)&&c.push(f),f!==s);f=f.parentElement);function d(){let f=i.documentElement.clientWidth;if(!f||!t.isConnected||!t.getClientRects().length)return;for(let m of c){let E=m.getBoundingClientRect().left+a.scrollX+m.clientLeft,A=E>.5||E+m.clientWidth<f-.5;m.classList.toggle("gc-viewport-unclip",A)}let S=-(t.getBoundingClientRect().left+a.scrollX),M=(m,E)=>{e.style.getPropertyValue(m)!==E&&e.style.setProperty(m,E)};M("--gc-viewport-width",f+"px"),M("--gc-viewport-offset",S+"px")}d();let g=a.ResizeObserver?new a.ResizeObserver(d):null;return g?.observe(t),g?.observe(i.documentElement),a.addEventListener("resize",d),()=>{g?.disconnect(),a.removeEventListener("resize",d);for(let f of c)f.classList.remove("gc-viewport-unclip");n?.classList.remove("gc-viewport-cell"),e.style.removeProperty("--gc-viewport-width"),e.style.removeProperty("--gc-viewport-offset")}}var sa=Q(()=>{});var la,ca=Q(()=>{la=`.gc-stage.gc-finish .gc-card{border-radius:var(--gc-finish-radius)}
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
`});function da(t,e){if(t.classList.toggle("gc-finish",e.preset!=="spiral"),!document.getElementById("gc-finish-css")){let r=document.createElement("style");r.id="gc-finish-css",r.textContent=la,document.head.append(r)}t.dataset.gcEdges=e.edgeMode,t.dataset.gcBack=e.backFace,t.dataset.gcControlShape=e.controlShape,t.dataset.gcArrows=e.arrowStyle,t.dataset.gcControlPalette=e.controlPalette,t.dataset.gcTitlePalette=e.titlePalette,t.toggleAttribute("data-gc-title-size",e.titleSize>0),t.toggleAttribute("data-gc-title-weight",e.titleWeight!=="inherit"),t.toggleAttribute("data-gc-popup-colors",!!e.popupCustom),t.toggleAttribute("data-gc-popup-padding",e.popupPadding>0);let o={"--gc-detail-padding":e.cardPadding+"px","--gc-detail-size":e.descriptionSize>0?e.descriptionSize+"rem":"inherit","--gc-detail-color":e.descriptionCustom?e.descriptionColor:"inherit","--gc-popup-padding":e.popupPadding+"px","--gc-popup-radius":e.popupRadius+"px","--gc-popup-color":e.popupColor,"--gc-popup-ink":e.popupInk,"--gc-hover-scale":1+e.hoverAmount/100,"--gc-hover-rise":-e.hoverAmount+"px","--gc-edge-direction":["wall","spiral"].includes(e.preset)?"to bottom":"to right","--gc-edge-fade":e.edgeFade+"%","--gc-back-color":e.backColor,"--gc-control-size":e.controlSize+"px","--gc-control-fill":e.controlFill,"--gc-control-ink":e.controlInk,"--gc-title-size":e.titleSize+"rem","--gc-title-weight":e.titleWeight,"--gc-title-color":e.titleColor};for(let[r,i]of Object.entries(o))t.style.setProperty(r,i);t.dataset.gcShadow=e.shadow,t.dataset.gcHover=e.hoverEffect,t.toggleAttribute("data-gc-still",!!e.reducedMotion),t.style.setProperty("--gc-finish-radius",e.radius+"px"),t.style.setProperty("--gc-line-size",e.borderWidth+"px"),t.style.setProperty("--gc-line-color",e.borderColor),t.style.setProperty("--gc-tint",e.overlayColor),t.style.setProperty("--gc-tint-opacity",Number(e.overlayOpacity)/100)}var Si,pa=Q(()=>{ca();Si={borderWidth:0,borderColor:"#263448",shadow:"preset",overlayColor:"#142036",overlayOpacity:0,hoverEffect:"preset",spiralRadius:0,spiralRim:"#263448",backFace:"mirror",backColor:"#263448",edgeMode:"preset",edgeFade:12,controlSize:44,controlShape:"circle",arrowStyle:"arrow",controlPalette:"theme",controlFill:"#263448",controlInk:"#ffffff",titleSize:0,titleWeight:"inherit",titlePalette:"theme",titleColor:"#263448"}});function Yt(t){t.setAttribute("data-lenis-prevent","");for(let e of["wheel","touchmove"])t.addEventListener(e,o=>o.stopPropagation(),{passive:!0})}var Ci=Q(()=>{});function ga(t,e){let o=t.classList.contains("gc-embed"),r=o&&e.colorSource==="section";r?t.dataset.gcColorSource="section":delete t.dataset.gcColorSource,o&&e.typeSource==="native"?t.dataset.gcTypeSource="native":delete t.dataset.gcTypeSource;let i=t.style;i.setProperty("--gc-custom-background",e.background),i.setProperty("--gc-custom-ink",e.ink),i.setProperty("--gc-custom-accent",e.accent),i.setProperty("--gc-background",r?"var(--gc-section-surface)":e.background),i.setProperty("--gc-ink",r?"var(--gc-section-body)":e.ink),i.setProperty("--gc-accent",r?"var(--gc-section-action)":e.accent),i.setProperty("--gc-muted",r?"var(--gc-section-body)":"color-mix(in srgb,"+e.ink+" 67%, transparent)"),i.setProperty("--gc-spatial-surface","var(--gc-background)"),i.setProperty("--gc-spatial-ink","var(--gc-ink)"),r&&(i.setProperty("--gc-line-color","var(--gc-section-line)"),i.setProperty("--gc-tint","var(--gc-section-body)")),i.background=r?"transparent":e.background,i.color=r?"var(--gc-section-body)":e.ink;for(let a of t.querySelectorAll(":scope > dialog"))ua(t,a)}function ua(t,e){for(let o of["gcColorSource","gcTypeSource"])t.dataset[o]?e.dataset[o]=t.dataset[o]:delete e.dataset[o]}function Mi(t,e){Yt(e);let o=t.classList.contains("gc-embed")?t:t.ownerDocument.body;ua(t,e),e.parentElement!==o&&o.append(e)}var ha=Q(()=>{Ci()});var ma,fa=Q(()=>{ma=`.gc-stage{position:relative;width:100%;min-width:0;font-family:Arial,Helvetica,sans-serif;isolation:isolate;--gc-fit:cover;--gc-ink:#1b2838;--gc-accent:#345bf2;color:var(--gc-ink)}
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
`});var ya,ba=Q(()=>{ya=`.gc-post-dialog {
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
`});var xa,va=Q(()=>{xa=`/* Squarespace assigns complete color values to these inheritable section roles. */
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
`});var ka,wa=Q(()=>{ka=`/* Simple List headings, descriptions and CTAs keep their original Squarespace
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
`});var Ca,Sa=Q(()=>{Ca=`.gc-carousel {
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
`});var Aa,Ma=Q(()=>{Aa=`.gc-spatial {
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
`});function rt(t){return["infinite","arc","arc-tabs","showcase","timed"].includes(t)}function Jt(t,e){let o=rt(e.preset??t.preset),r=o===rt(t.preset)?t.stageHeight:o?0:590;return{...e.preset==="spiral"?Je:{},...t,...e,stageHeight:e.stageHeight??r}}function Ea(t){return!t||t==="stack"?"common":t==="spiral"?"spiral":["wall","ring","angled"].includes(t)?"spatial":"carousel"}function Pa(t){let e=document.getElementById("gc-runtime-css");e||(e=document.createElement("style"),e.id="gc-runtime-css",e.textContent=[ma,xa,ka,ya].join(`
`),document.head.append(e));let o=Ea(t);if(o==="common")return()=>{};let r=`gc-runtime-${o}-css`,i=document.getElementById(r);i||(i=document.createElement("style"),i.id=r,o==="carousel"?i.textContent=Ca:o==="spatial"?i.textContent=Aa:i.textContent=[Go,Ho,_o,Vo].join(`
`),e.after(i)),i.dataset.gcOwners=String(Number(i.dataset.gcOwners||0)+1);let a=!1;return()=>{if(a)return;a=!0;let n=Number(i.dataset.gcOwners)-1;n>0?i.dataset.gcOwners=String(n):i.remove()}}function Tr(t){let e=document.createElement("template");return e.innerHTML=t||"",e.content.textContent||""}function La(t,e,o={},r=null){let i=Jt({...at,...wt(o.preset??at.preset,o)},o),a=null,n=null,c=null,s=null,d=0,g=0,f,S,M;t.classList.add("gc-stage"),t.setAttribute("role","region"),t.setAttribute("aria-label","Gallery preview");function m(){n&&(c?.destroy(),c=null,n.close(),n.remove(),n=null,a?.setSuspended?.(!1),s?.focus({preventScroll:!0}))}function E(v,b){if(i.clickAction==="none"||i.clickAction==="source"&&!v.link)return;if(i.clickAction==="link"||i.clickAction==="source"){let O=gt(v.link);O&&window.open(O,"_blank","noopener,noreferrer");return}let h=document.activeElement;if(n&&m(),s=h,v.postUrl){c=Yi(v.postUrl,z(),m),n=c.dialog,A(),c.load();return}n=document.createElement("dialog"),n.className="gc-dialog"+(i.preset==="showcase"?" gc-dialog-drawer":""),n.setAttribute("aria-label",v.title||"Image preview");let L=document.createElement("button");L.className="gc-dialog-close",L.type="button",L.textContent="Close \xD7",L.addEventListener("click",m);let H=document.createElement("div");H.className="gc-dialog-content";let W=document.createElement("div");W.className="gc-dialog-media",v.src&&i.popupImage!==!1&&(W.append(wi(v)),H.append(W));let j=document.createElement("div");if(j.className="gc-dialog-copy",v.title&&i.popupTitle!==!1){let O=document.createElement("h2");O.textContent=v.title,j.append(O)}if(v.description&&i.popupDescription!==!1){let O=document.createElement("div");O.innerHTML=Xt(v.description),j.append(O)}if(v.link&&i.popupButton!==!1){let O=document.createElement("a");O.href=gt(v.link),O.textContent=v.buttonLabel||"Open link",O.target="_blank",O.rel="noopener noreferrer",j.append(O)}let T=document.createElement("p");T.className="gc-dialog-count",T.textContent=`${b+1} / ${e.length}`,j.append(T),H.append(j),n.append(L,H),A(),Vt(W.querySelector("img")),L.focus()}function A(){Mi(t,n),n.showModal(),a?.setSuspended?.(!0),n.addEventListener("cancel",v=>{v.preventDefault(),m()}),n.addEventListener("click",v=>{if(v.target===n){let b=n.getBoundingClientRect();(v.clientX<b.left||v.clientX>b.right||v.clientY<b.top||v.clientY>b.bottom)&&m()}})}function x(v,b,h={}){if(h={...h,description:i.showDescription},r)return r.makeCard(v,b,h,i,E);let L=i.showButton&&v.buttonLabel&&gt(v.link),H=!!L,W=document.createElement(H?"div":"button");H?(W.tabIndex=0,W.setAttribute("role","group")):W.type="button",W.className="gc-card",W.setAttribute("aria-label",v.title||`Image ${b+1}`);let j=document.createElement("span");j.className="gc-card-media",v.src&&i.showImage!==!1&&(j.append(wi(v)),W.append(j));let T=document.createElement("span");if(T.className="gc-card-copy",h.caption!==!1&&i.showTitles&&v.title){let B=document.createElement("span");B.className="gc-card-title",B.textContent=v.title,T.append(B)}if(h.description&&v.description){let B=document.createElement("span");B.className="gc-card-description",B.textContent=Tr(v.description),T.append(B)}if(H){let B=document.createElement("a");B.className="gc-card-button",B.href=L,B.textContent=v.buttonLabel,T.append(B)}T.childNodes.length&&W.append(T);let O=()=>{(i.clickAction!=="source"||!v.buttonLabel)&&E(v,b)};return W.addEventListener("click",B=>{B.target.closest("a")||O()}),H&&W.addEventListener("keydown",B=>{B.target===W&&["Enter"," "].includes(B.key)&&(B.preventDefault(),O())}),W}function w(v,b,h){let L=x(v,b,h);if(i.aspectRatio==="original"){let H=L.querySelector(".gc-card-media img");if(H){let W=(T,O)=>{T>0&&O>0&&L.style.setProperty("--gc-original-ratio",T+" / "+O)},j=H.dataset.imageDimensions?.split("x").map(Number);j?.length===2?W(...j):H.naturalWidth?W(H.naturalWidth,H.naturalHeight):H.addEventListener("load",()=>W(H.naturalWidth,H.naturalHeight),{once:!0})}}return L}let C=matchMedia("(prefers-reduced-motion: reduce)"),u=matchMedia("(max-width: 660px)");function z(){let v={...Ui(t,i),reducedMotion:i.reducedMotion||C.matches};if(u.matches&&i.mobileSizing){for(let[b,h]of[["carouselPadding","mobileCarouselPadding"],["cardPadding","mobileCardPadding"]])i[h]!=null&&(v[b]=i[h]);i.preset==="spiral"&&i.mobileSpiralWidth!=null&&(v.spiralWidth=i.mobileSpiralWidth),i.mobileHeightMode&&i.mobileHeightMode!=="inherit"&&(v.heightMode=i.mobileHeightMode,v.stageHeight=i.mobileStageHeight??v.stageHeight,v.viewportHeight=i.mobileViewportHeight),i.mobileCardWidth!=null&&(v.cardWidth=i.mobileCardWidth),i.mobileGap!=null&&(v[i.preset==="spiral"?"spiralGap":"gap"]=i.mobileGap)}return i.preset!=="spiral"&&(v.heightMode==="viewport"&&(v.stageHeight=innerHeight*v.viewportHeight/100),v.heightMode==="auto"&&(v.stageHeight=rt(i.preset)?0:Math.min(innerHeight,i.preset==="stack"?680:590))),v.phoneWidthOverride=u.matches&&i.mobileSizing&&i.mobileCardWidth!=null,i.preset==="stack"&&(v.stackCardWidth=u.matches&&i.mobileSizing&&i.mobileCardWidth!=null?i.mobileCardWidth:Math.max(360,i.cardWidth*2.2)),v}function P(){t.classList.toggle("gc-display-only-cards",i.allowDragging===!1&&i.clickAction==="none"),t.classList.toggle("gc-hide-controls",i.showControls===!1);let v=z();da(t,v),ga(t,v),i.preset!=="spiral"&&(Hi(t,v),(v.overlayEnabled||v.shadowEnabled||M)&&(M??=jt(t,"gc-image-"+crypto.randomUUID()),M({...v,cardShadow:!1,imageTint:v.overlayEnabled?v.imageTint:"#00000000"}))),t.style.setProperty("--gc-fit",i.fit),t.style.setProperty("--gc-card-radius",i.radius+"px")}function k(v=0){m(),a?.destroy(),a=null,r?.restore(),cancelAnimationFrame(g),t.replaceChildren(),M=null,t.classList.add("gc-stage"),t.style.height="";let b=Ea(i.preset);b!==f&&(S?.(),S=Pa(i.preset),f=b),P(),t.setAttribute("aria-label",i.previewScroll===!1?"Gallery":"Gallery preview");let h=r&&i.preset!=="spiral"?r:null;h?h.begin():r&&r.track.classList.add("gc-native-items-hidden");let L={host:t,items:e,openPost:E,initialIndex:v,nativeList:h,attachDialog:H=>Mi(t,H),options:z(),makeCard:w,loadImage:Vt,onChange(H){d=H,i.onChange?.(H)}};if(!e.length){let H=document.createElement("p");H.className="gc-empty",H.textContent="Add images to your source to start exploring.",t.append(H);return}i.preset==="spiral"?a=Zo(L):i.preset==="stack"?a=to(L):["wall","ring","angled"].includes(i.preset)?(a=Qi(L),v&&a.goTo(v)):a=Ki(L),i.preset!=="spiral"&&(g=requestAnimationFrame(()=>t.querySelectorAll("img").forEach(H=>{Vt(H,{nativeCard:!!h})})))}let R=()=>k(d);function D(){if(i.preset!=="spiral"){i.mobileSizing&&k(d);return}a?.setGeometry?a.setGeometry(z()):i.preset==="spiral"?a?.update(z()):k(d)}try{k()}catch(v){throw S?.(),r?.restore(),v}let N=innerHeight;function q(){if(N===innerHeight)return;N=innerHeight;let v=z().heightMode;i.preset!=="spiral"&&["viewport","auto"].includes(v)&&k(d)}return window.addEventListener("resize",q),C.addEventListener("change",R),u.addEventListener("change",D),{update(v){let b=i.preset,h=z();i=Jt(i,v);let L=z(),H=Object.keys(L).filter(j=>!["mobileCardWidth","mobileGap","galleryWidth"].includes(j)&&L[j]!==h[j]);if(!H.length)return;if(a?.setGeometry&&H.every(j=>["cardWidth","gap","phoneWidthOverride"].includes(j))){a.setGeometry(L);return}let W=j=>["colorSource","typeSource","background","ink","accent"].includes(j);if(H.every(j=>W(j)||b!=="spiral"&&(j==="radius"||Object.hasOwn(Si,j)))){P(),H.includes("typeSource")&&r?.setType(i.typeSource);return}b==="spiral"&&i.preset==="spiral"&&a?.update?(P(),a.update(L)):k(b===i.preset?d:0)},goTo(v){a?.goTo?.(v)},setPlaying(v){i.autoplay=v,a?.setPlaying?.(v)},getOptions(){return{...i}},getActive(){return d},destroy(){window.removeEventListener("resize",q),m(),cancelAnimationFrame(g),a?.destroy(),r?.restore(),C.removeEventListener("change",R),u.removeEventListener("change",D),t.replaceChildren(),t.classList.remove("gc-stage","gc-hide-controls"),S?.()}}}function qr(t,e){let o=e.closest("section")||e,r=[];for(let i=t.parentElement;i;i=i.parentElement){let a=Te.scrollBoundaries.get(i)||0;if((a||["hidden","auto","scroll","overlay"].includes(getComputedStyle(i).overflowY))&&(Te.scrollBoundaries.set(i,a+1),i.classList.add("gc-stack-page-scroll"),r.push(i)),i===o)break}return()=>{for(let i of r){let a=Te.scrollBoundaries.get(i)-1;a?Te.scrollBoundaries.set(i,a):(Te.scrollBoundaries.delete(i),i.classList.remove("gc-stack-page-scroll"))}}}function Ke(){return document.body.classList.contains("sqs-edit-mode-active")||document.documentElement.classList.contains("sqs-edit-mode-active")}function Ai(t){if(!Te.editListeners?.size){Te.editListeners=new Set;let e=Ke();Te.editObserver=new MutationObserver(()=>{let o=Ke();if(o!==e){e=o;for(let r of Te.editListeners)try{r(o)}catch(i){console.warn("Gallery Studio: could not resume a list layout.",i)}}});for(let o of[document.body,document.documentElement])Te.editObserver.observe(o,{attributes:!0,attributeFilter:["class"]})}return Te.editListeners.add(t),()=>{Te.editListeners.delete(t),Te.editListeners.size||Te.editObserver.disconnect()}}function Ei({selector:t,type:e="gallery",options:o={},previewSamples:r=!1}={}){let i=t;if(typeof t=="string")try{let h=document.querySelectorAll(t);if(h.length!==1)return null;i=h[0]}catch{return null}if(!i?.isConnected||typeof i.closest!="function")return null;let a=Et(i,e);if(!a)return null;let{source:n}=a,c=Te.mounts.get(n);if(c)return c.instance.update(o),c;if(!ut(n,e,location.href,r).length)return null;let s=document.createElement("div"),d=document.createElement("div");s.dataset.sourceType=e,s.className="gc-embed",d.className="gc-viewport-slot",d.append(s);let g={...Jt({...at,...wt(o.preset??at.preset,o),...e==="summary"?{showButton:!1}:{}},o),previewScroll:!1},f=null,S=null,M=null,m=null,E=null,A=!1,x=[],w=null,C=!1,u=null;function z(){g.galleryWidth==="source"?(M?.(),M=null,w&&(d.classList.add("user-items-list-simple"),d.dataset.layoutWidth=w.mode,d.style.maxWidth=w.maximum)):M||(d.classList.remove("user-items-list-simple"),delete d.dataset.layoutWidth,d.style.removeProperty("max-width"),M=na(d,s,n,e))}function P(){return e!=="list"&&g.preset!=="stack"&&g.galleryHeight!=="custom"&&!!n.closest(".fluid-engine > .fe-block")}function k(){P()?m||(m=aa(d,s,n)):(m?.(),m=null)}function R(h){h==="stack"?S||(S=qr(s,n)):S&&(S(),S=null)}function D(){try{f?.destroy()}finally{f=null,m?.(),m=null,R(null),M?.(),M=null,x.forEach(h=>h.classList.remove("gc-native-items-hidden")),x=[],u?.remove(),u=null,d.remove(),d.replaceChildren(s),s.inert=!1}}function N(){if(A||f||!n.isConnected)return;let h=Et(n,e),L=ut(n,e,location.href,r);if(!h||!L.length)return;h.originals[0].before(d),Pa();let H=h.originals[0];w=e==="list"?{mode:H.dataset.layoutWidth||"full",maximum:H.style.maxWidth}:null,z();let W=null;if(e==="list"){let j=C?H.cloneNode(!0):H;C&&(u=j,j.removeAttribute("id"),j.querySelectorAll("[id]").forEach(T=>T.removeAttribute("id")),d.append(j)),W=ia(d,j,C?[...j.querySelectorAll(".list-item")]:h.rows)}(!W||C)&&(x=h.originals,x.forEach(j=>j.classList.add("gc-native-items-hidden"))),k(),R(g.preset),f=La(s,L,g,W),s.inert=C}function q(){if(!A){A=!0,n.classList.remove("gc-edit-preview");try{D()}finally{E?.(),Te.mounts.delete(n)}}}let b={instance:{update(h={}){if(A)return;let L=g.galleryWidth;g={...Jt(g,h),previewScroll:!1},f&&(g.galleryWidth!==L&&z(),k(),R(g.preset),f.update(g))},setEditPreview(h){if(!A){if(!Ke()){h?N():f&&D();return}if(h!==C){if(C=h,n.classList.toggle("gc-edit-preview",h),!h){D();return}try{N()}catch(L){throw this.setEditPreview(!1),L}}}},goTo(h){f?.goTo(h)},setPlaying(h){g.autoplay=h,f?.setPlaying(h)},getOptions(){return{...g}},getActive(){return f?.getActive()??0},destroy:q},host:s,source:n,destroy:q};try{E=Ai(h=>{if((C||h)&&D(),C=!1,n.classList.remove("gc-edit-preview"),!h)try{N()}catch(L){throw D(),L}}),Ke()||N(),Te.mounts.set(n,b)}catch(h){throw q(),h}return b}var Pt,at,Te,Pi=Q(()=>{ii();Wi();oi();Ft();Ji();Zi();eo();io();Qo();Nt();ki();oa();ra();sa();pa();ha();fa();ba();va();wa();Sa();Ma();Xo();$o();Uo();Ro();Pt=[{id:"stack",name:"Stacking cards",category:"Scroll",hint:"Scroll through the card stack",width:360},{id:"infinite",name:"Infinite slider",category:"Drag",hint:"Drag to explore \xB7 Click the active image to open",width:360},{id:"arc",name:"Arc gallery",category:"Rotate",hint:"Drag to rotate \xB7 Click the active image to open",width:280},{id:"arc-tabs",name:"Arc with tabs",category:"Rotate",hint:"Choose a title or drag to rotate",width:360},{id:"showcase",name:"Stacked showcase",category:"Depth",hint:"Drag to explore \xB7 Click the active card for details",width:430},{id:"timed",name:"Timed carousel",category:"Autoplay",hint:"Choose a slide or press play",width:700},{id:"wall",name:"3D gallery wall",category:"Immersive",hint:"Drag to look around \xB7 Click an image to open",width:230},{id:"spiral",name:"Spiral carousel",category:"Rotate",hint:"Drag to rotate \xB7 Click the active image to open",width:280},{id:"ring",name:"Interactive ring",category:"Hover",hint:"Move over the images \xB7 Drag to rotate",width:150},{id:"angled",name:"Angled gallery",category:"Perspective",hint:"Drag to explore \xB7 Hover to bring an image forward",width:240}],at={...Bt,...Si,popupDesktopLayout:"split",colorSource:"custom",typeSource:"preset",preset:"arc-tabs",galleryWidth:"full",galleryHeight:"source",navigation:"auto",showControls:!0,cardWidth:360,gap:28,mobileCardWidth:null,mobileGap:null,radius:16,depth:48,stageHeight:0,duration:5,autoplay:!1,showTitles:!0,fit:"cover",clickAction:"preview",background:"#edf0f4",ink:"#1b2838",accent:"#345bf2",reducedMotion:!1};Te=window[Symbol.for("gallery-studio.inline")]??={mounts:new WeakMap,scrollBoundaries:new WeakMap};window.GalleryStudioRuntime={mountGallery:La,embed:Ei,presets:Pt,loadPostData:It}});var ja,za=Q(()=>{ja=`:host {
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
`});function te(t,e,o){let r=document.createElement(t);return e&&(r.className=e),o!==void 0&&(r.textContent=o),r}function Be(t,e,o){let r=te("button",t,e);return r.type="button",o&&r.setAttribute("aria-label",o),r}function Ia(t){let e=te("span","select-box");return e.append(t),e}function De(t,e,o,r,i,a=""){return{key:t,label:e,type:"range",min:o,max:r,step:i,unit:a}}function Ge(t,e,o){return{key:t,label:e,type:"select",choices:Object.entries(o).map(([r,i])=>({value:r,label:i}))}}function ht(t,e,o){return{key:t,label:e,type:"color",when:o,independent:!0}}function Kt(t,e){let o=t.preset,r=rt(o),i=[{key:"galleryWidth",label:"Gallery width",type:"select",choices:[{value:"full",label:"Full page"},{value:"source",label:"Follow section or block"}]},De("cardWidth","Card width",80,o==="timed"?960:o==="spiral"?720:560,1,"px"),De("stageHeight",r?"Minimum gallery height":"Gallery height",r?0:300,1200,1,"px")];if(e!=="list"&&(i.splice(1,0,{key:"galleryHeight",label:"Height sizing",type:"select",choices:[{value:"source",label:"Follow block"},{value:"custom",label:"Custom height"}]}),t.galleryHeight!=="custom"&&i.splice(i.findIndex(s=>s.key==="stageHeight"),1)),o==="spiral")i.push(...St);else if(i.push(De("gap","Spacing",0,100,1,"px")),o!=="infinite"&&o!=="timed"){let s={ring:"Flip strength",angled:"Perspective",stack:"Tilt strength"}[o]||"Depth";i.push(De("depth",s,0,100,1))}let a=[{key:"clickAction",label:"Click action",type:"select",choices:[{value:"preview",label:e==="summary"?"Open blog post":o==="showcase"?"Open details panel":"Open image preview"},{value:"link",label:"Follow item link"},{value:"none",label:"None"}]}];(o==="arc-tabs"||o==="timed")&&a.unshift({key:"navigation",label:"Navigation",type:"select",choices:[{value:"auto",label:"Auto"},{value:"tabs",label:"Title tabs"},{value:"dots",label:"Dots"}]}),o!=="stack"&&(a.push({key:"showControls",label:"Show controls",type:"checkbox"}),a.push({key:"autoplay",label:"Autoplay",type:"checkbox"}),o!=="spiral"&&a.push({...De("duration","Time per image",2,15,.5,"s"),when:["autoplay",!0]})),a.push({key:"reducedMotion",label:"Reduce motion",type:"checkbox"});let n=ai.has(o),c=[{title:"Size & spacing",fields:i},{title:"Mobile overrides",fields:[{...i.find(s=>s.key==="cardWidth"),key:"mobileCardWidth",label:"Mobile card width",inherits:"cardWidth"},{...i.find(s=>s.key===(o==="spiral"?"spiralGap":"gap")),key:"mobileGap",label:"Mobile spacing",inherits:o==="spiral"?"spiralGap":"gap"}]},{title:"Interaction",fields:a},{title:"Appearance",fields:[{key:"colorSource",label:"Color source",type:"select",choices:[{value:"section",label:"Section theme"},{value:"custom",label:"Custom colors"}]},{key:"typeSource",label:"Type source",type:"select",choices:[{value:"native",label:"Native list / site type"},{value:"preset",label:"Layout preset"}]},{key:"fit",label:"Image fit",type:"select",choices:Dr},...o==="spiral"?[De("spiralRadius","Corner radius",0,64,1,"px"),De("borderWidth","Border width",0,12,1,"px"),ht("spiralRim","Border color")]:[De("radius","Corner radius",0,64,1,"px"),De("borderWidth","Border width",0,12,1,"px"),{key:"borderColor",label:"Border color",type:"color"},{key:"shadow",label:"Drop shadow",type:"select",choices:[{value:"preset",label:"Layout default"},{value:"none",label:"None"},{value:"soft",label:"Soft"},{value:"deep",label:"Deep"}]},{key:"overlayColor",label:"Image overlay",type:"color"},De("overlayOpacity","Overlay opacity",0,100,1,"%"),{key:"hoverEffect",label:"Hover effect",type:"select",choices:[{value:"preset",label:"Layout default"},{value:"zoom",label:"Zoom image"},{value:"lift",label:"Lift card"}]}],...["spiral","ring"].includes(o)?[Ge("backFace","Card back",{mirror:"Reversed image",solid:"Solid color"}),ht("backColor","Back color",["backFace","solid"])]:[],...o==="stack"?[]:[Ge("edgeMode","Stage edges",{preset:"Layout default",hard:"Hard edge",gradient:"Gradient fade"}),{...De("edgeFade","Fade width at each edge",1,40,1,"%"),when:["edgeMode","gradient"]}],...n?[]:[{key:"showTitles",label:"Show titles",type:"checkbox"}],{key:"background",label:"Background",type:"color"},{key:"ink",label:"Text color",type:"color"},{key:"accent",label:"Accent color",type:"color"}]},...o==="stack"?[]:[{title:"Control styling",fields:[De("controlSize","Button size",44,72,1,"px"),Ge("controlShape","Button shape",{circle:"Circle",rounded:"Rounded square",square:"Square"}),Ge("arrowStyle","Arrow style",{arrow:"Arrow",chevron:"Chevron"}),Ge("controlPalette","Button colors",{theme:"Use layout colors",custom:"Custom"}),ht("controlFill","Button background",["controlPalette","custom"]),ht("controlInk","Button icon",["controlPalette","custom"])]}],{title:"Title styling",fields:[...n?[De("titleSize","Title size",0,4,.05,"rem")]:[{key:"titleSize",label:"Title size",type:"select",numeric:!0,choices:[{value:0,label:"Use layout size"},...[.875,1,1.25,1.5,2,2.5,3,4].map(s=>({value:s,label:s+" rem"}))]}],Ge("titleWeight","Title weight",{inherit:"Use layout weight",400:"Regular",500:"Medium",600:"Semibold",700:"Bold"}),Ge("titlePalette","Title color",{theme:"Use layout color",custom:"Custom"}),ht("titleColor","Custom title color",["titlePalette","custom"])]},...n?Gi({range:De,select:Ge,swatch:ht}):[]];if(n){c=$i(t,e,{range:De,select:Ge,swatch:ht},c);for(let s of c)if(s.title==="Mobile")for(let d of s.fields.slice(1))d.condition=g=>g.mobileSizing,d.mobileRange=!!d.inherits}if(e==="summary"){let s={...Ge("popupDesktopLayout","Desktop layout",{split:"Split panel",drawer:"Slide-in drawer"}),when:["clickAction","preview"]},d=c.find(g=>g.title==="Popup");d?d.fields.unshift(s):c.push({title:"Popup",fields:[s]})}if(n){for(let s of c)if(s.fields=s.fields.flatMap(d=>{if(d.type!=="color"||!Dt.includes(d.key))return[d];let g=d.when||(d.independent?void 0:["colorSource","custom"]);return[{...Ge(d.key+"Swatch",d.label+" palette",{custom:"Custom",...ri}),type:"palette",when:g,condition:d.condition},{...d,when:g,condition:d.condition,customFor:d.key+"Swatch"},{...De(d.key+"Opacity",d.label+" opacity",0,100,1,"%"),when:g}]}),s.typography)for(let d of s.fields)d.typography=s.typography}return c}function Ta(t){return{...at,stageHeight:rt(t.preset??at.preset)?0:590,...t.preset==="spiral"?Je:{},colorSource:"section",typeSource:"native",...t}}function Fr(t){let e=t.type==="list"?"List Section":t.type==="summary"?"Summary Block":"Gallery Block",o=t.name?.trim()||e,r=t.items?.length||0,i=o.toLowerCase().includes(e.toLowerCase())?o:`${o} \xB7 ${e}`;return t.items?.some(a=>a.sample)?i+" \xB7 Previewing sample items. Choose a collection in the Summary Block settings to show your posts.":!r&&t.type==="summary"?i+" \xB7 Choose a collection in the block settings to preview its posts.":`${i} \xB7 ${r} ${r===1?"item":"items"}`}function Rr(t){let e=window.frameElement;if(!e||e.id!=="sqs-site-frame")return()=>{};let o=e.ownerDocument,r=o.defaultView,i=0;function a(){i=0;let d=e.getBoundingClientRect();if(!d.width||!d.height||!e.offsetHeight)return;let g=d.height/e.offsetHeight,f=t.getBoundingClientRect(),S=d.width/e.offsetWidth,M=Math.min(d.bottom,r.innerHeight),m=M;for(let E of[.1,.5,.9]){let A=d.left+(f.left+f.width*E)*S,x=o.elementFromPoint(A,M-2);if(!(!x||x===e))for(;x&&!x.contains(e);){let w=x.getBoundingClientRect();w.bottom>=M-2&&w.height>0&&w.height<d.height/2&&(m=Math.min(m,w.top)),x=x.parentElement}}t.style.setProperty("--gc-editor-bottom",Math.max(0,Math.ceil((d.bottom-m)/g))+"px")}function n(){i||(i=requestAnimationFrame(a))}let c=new ResizeObserver(n);c.observe(e),c.observe(o.documentElement);let s=new MutationObserver(n);return s.observe(o.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden","class","style"]}),r.addEventListener("resize",n),r.addEventListener("transitionend",n),a(),()=>{c.disconnect(),s.disconnect(),r.removeEventListener("resize",n),r.removeEventListener("transitionend",n),cancelAnimationFrame(i)}}function qa({source:t,options:e,trigger:o,onPreset:r,onOption:i,onClose:a,onRestore:n,onSave:c,getSaveState:s,getCode:d,getStyle:g,applyStyle:f}){let S=document.activeElement,M=t,m=Ta(e),E=!1,A=!1,x=0,w=new Map,C=[],u=new Map;function z(){for(let[l,y]of u)l.hidden=!m[y]}let P=new Map,k=te("div");k.setAttribute("data-gc-author-panel",""),Yt(k);let R=k.attachShadow({mode:"open"}),D=te("style");D.textContent=ja;let N=te("aside","panel");N.setAttribute("aria-labelledby","gc-author-heading");let q=te("header","header"),v=te("div","heading"),b=te("h2","","Gallery settings");b.id="gc-author-heading";let h=te("p","target"),L=te("p","save-state");L.setAttribute("role","status"),v.append(b,h,L);function H(l=s()){L.textContent!==l&&(L.textContent=l,L.dataset.saved=String(l==="Saved to page"))}let W=te("div","header-actions"),j=Be("icon-button","\u2212","Minimize settings");j.setAttribute("aria-controls","gc-author-controls"),j.setAttribute("aria-expanded","true");let T=Be("icon-button","\xD7","Close settings");W.append(j,T),q.append(v,W);let O=te("div","controls");O.id="gc-author-controls";let B=te("div","scroll");B.tabIndex=0,B.setAttribute("aria-label","Layout settings");let _=te("label","preset-row"),F=te("select","preset-select");F.setAttribute("aria-label","Layout");for(let l of Pt.filter(y=>t.type==="list"||y.id!=="stack")){let y=te("option","",l.name);y.value=l.id,F.append(y)}_.append(te("span","field-label","Layout"),Ia(F));let J=te("div","groups"),G=te("div","style-actions"),Z=Be("text-button","Copy style"),se=Be("text-button","Paste style");G.append(Z,se);let U=te("div","style-transfer");U.hidden=!0;let Y=te("textarea");Y.setAttribute("aria-label","Gallery style"),Y.spellcheck=!1;let re=Be("secondary","Apply style"),ee=Be("text-button","Close","Close style transfer"),oe=te("p","field-error","Paste a gallery style created with Copy style.");oe.id="gc-style-error",oe.hidden=!0,oe.setAttribute("role","alert");function ge(){oe.hidden=!0,Y.removeAttribute("aria-invalid"),Y.removeAttribute("aria-describedby")}Y.addEventListener("input",ge),U.append(Y,oe,re,ee),B.append(_,G,U,J);let pe=te("footer","footer"),fe=te("div","export-actions"),Ae=Be("primary","Save to page"),ue=Be("secondary","Copy code"),ke=Be("text-button","Download header backup");ke.hidden=!0;let ye=null,ze=Be("secondary","View code");ze.setAttribute("aria-expanded","false"),ze.setAttribute("aria-controls","gc-author-code"),fe.append(Ae,ue);let ve=te("div","code-view");ve.id="gc-author-code",ve.hidden=!0;let le=te("label","code-label","Page Header Code Injection"),Ee=te("textarea");Ee.readOnly=!0,Ee.spellcheck=!1,Ee.setAttribute("aria-label","Page header code"),le.append(Ee),ve.append(le);let ae=te("div","footer-line"),Pe=te("span","status");Pe.setAttribute("role","status");let he=Be("text-button","Reset preview");ae.append(Pe,he);let Ue=te("div","backup-actions"),we=Be("text-button","Remove layout");we.hidden=s()==="Not saved yet",Ue.append(ze,ke,we);let Se=te("div","removal");Se.hidden=!0,Se.append(te("p","","Restore the native "+M.name+" and remove its saved layout from this page?"));let qe=Be("secondary","Keep layout"),_e=Be("secondary","Remove saved layout");Se.append(qe,_e),pe.append(fe,Ue,ve,Se,ae),O.append(B,pe),N.append(q,O),R.append(D,N),document.body.append(k);let Ze=Rr(k);function Le(l){let{definition:y,input:I,output:X,row:$}=l,K=m[y.key];if(y.when&&($.hidden=m[y.when[0]]!==y.when[1]),y.condition&&($.hidden=y.when&&m[y.when[0]]!==y.when[1]||!y.condition(m)),y.type==="palette"){l.refresh?.();for(let V of I.children)V.setAttribute("aria-pressed",String(V.value===K));return}if(y.customFor&&m[y.customFor]!=="custom"){$.hidden=!0;return}if(y.type==="checkbox"){I.checked=!!K;return}if(y.type==="range"){let V=y.key==="spiralRise"&&m.spiralRiseUnit==="percent"?{...y,...y.percent}:y;I.min=String(V.min),I.max=String(V.max),I.step=String(V.step);let ce=y.inherits&&K==null;l.enable&&(l.enable.checked=!ce,I.disabled=!!ce),I.value=String(ce?m[y.inherits]:K);let ie=["descriptionSize","popupPadding","titleSize","stageHeight"].includes(V.key)&&V.min===0&&Number(I.value)===0?"Auto":`${I.value}${V.unit||""}`;X.textContent=ce?`Inherit \xB7 ${ie}`:ie,I.setAttribute("aria-valuetext",ie);return}I.value=String(K),y.type==="color"&&(y.independent||($.hidden=m.colorSource==="section"),X.textContent=I.value.toUpperCase())}function dt(){H(),x+=1,Pe.textContent="",ve.hidden||(Ee.value=d())}function Qe(l,y){let I=m.spiralRiseUnit,X=w.get(l)?.definition.typography;if(X&&!m[X]&&(m[X]=!0,i(X,!0)),m={...m,[l]:y},l==="spiralRiseUnit"&&I!==y){let V=Math.max(1,m.stageHeight),ce=y==="percent"?Math.max(1,Math.min(30,Math.round(m.spiralRise/V*1e3)/10)):Math.max(8,Math.min(280,Math.round(m.spiralRise*V/100)));m.spiralRise=ce,i(l,y),i("spiralRise",ce),Le(w.get("spiralRise"))}else i(l,y);let $=l.replace(/Swatch$|Opacity$/,""),K=$==="titleColor"?"titlePalette":$==="descriptionColor"?"descriptionCustom":null;if(K){let V=K==="titlePalette"?"custom":!0;m[K]=V,i(K,V)}l==="galleryHeight"&&(Oe(),w.get(l)?.input.focus({preventScroll:!0})),l==="colorSource"?w.forEach(Le):Le(w.get(l));for(let V of w.values())(V.definition.inherits===l||V.definition.when?.[0]===l||V.definition.customFor===l)&&Le(V);w.forEach(Le),z(),dt()}function ft(l){let{key:y,label:I,type:X}=l,$=te(l.inherits||X==="palette"?"div":"label",`field field-${X}`);l.when&&$.setAttribute("data-subsetting","");let K=te("span","field-label",I);if(X==="palette"){let ie=te("div","palette-chips"),de=getComputedStyle(M.root);ie.setAttribute("role","group"),ie.setAttribute("aria-label",I);for(let xe of l.choices){let be=Be("palette-chip",xe.value==="custom"?"+":"",xe.label);be.value=xe.value,be.title=xe.label;let Me=de.getPropertyValue("--"+xe.value+"-hsl").trim();Me?be.style.backgroundColor="hsl("+Me+")":xe.value!=="custom"&&(be.textContent=xe.label),be.addEventListener("click",()=>Qe(y,xe.value)),ie.append(be)}$.append(K,ie);let me={definition:l,row:$,input:ie};return w.set(y,me),Le(me),$}let V=te(X==="select"?"select":"input");if(V.setAttribute("aria-label",I),V.dataset.option=y,X==="select")for(let ie of l.choices){let de=te("option","",ie.label);de.value=ie.value,V.append(de)}else V.type=X;let ce;(X==="range"||X==="color")&&(ce=te("output","value"),ce.setAttribute("aria-hidden","true")),$.append(K),ce&&$.append(ce),$.append(X==="select"?Ia(V):V);let ne={definition:l,input:V,output:ce,row:$};if(l.inherits&&!l.mobileRange){let ie=te("input");ie.type="checkbox",ie.setAttribute("aria-label","Customize "+I.toLowerCase());let de=te("label","override-toggle");de.append(ie,K),$.prepend(de),ne.enable=ie,ie.addEventListener("change",()=>Qe(y,ie.checked?m[l.inherits]:null))}return w.set(y,ne),Le(ne),V.addEventListener(X==="range"||X==="color"?"input":"change",()=>{let ie=X==="range"||l.numeric?Number(V.value):X==="checkbox"?V.checked:V.value;Qe(y,ie)}),$}function Oe(){let l=new Map([...P].map(([y,I])=>[y,I.open]));C.splice(0).forEach(y=>y()),u.clear(),w.clear(),P.clear(),J.replaceChildren();for(let y of Kt(m,M.type)){let I=te("details","group");I.open=l.get(y.title)??["Elements","Size & spacing"].includes(y.title);let X=te("summary","",y.title),$=te("div","group-body"),K={Image:"showImage",Title:"showTitles",Description:"showDescription","Control styling":"showControls"}[y.title];K&&u.set(I,K);let V;for(let ce of y.fields){let ne=ft(ce);if(ce.type==="palette"){let ie=ce.key.slice(0,-6),de=te("div","paint-row"),me=Be("paint-trigger","",ce.label.replace(/ palette$/,"")),xe=te("span","field-label",ce.label.replace(/ palette$/,""));V=te("div","paint-popup"),V.popover="auto",me.popoverTargetElement=V,de.append(xe,me,V),$.append(de),V.append(ne);let be=()=>{de.hidden=ne.hidden;let ei=m[ce.key],mt=getComputedStyle(M.root).getPropertyValue("--"+ei+"-hsl");if(me.style.setProperty("--chip",mt?"hsl("+mt+")":m[ie]),me.style.setProperty("--alpha",m[ie+"Opacity"]/100),!Me.matches(":popover-open"))return;let bt=me.getBoundingClientRect(),Ii=Me.offsetWidth,ti=Me.offsetHeight;Me.style.left=Math.max(8,Math.min(innerWidth-Ii-8,bt.right-Ii))+"px",Me.style.top=Math.max(8,Math.min(innerHeight-ti-8,bt.bottom+ti+8<=innerHeight?bt.bottom+4:bt.top-ti-4))+"px"},Me=V,Lt=new ResizeObserver(be),vt=()=>{Lt.disconnect(),window.removeEventListener("scroll",be,!0),window.removeEventListener("resize",be)};C.push(vt),V.addEventListener("toggle",()=>{Me.matches(":popover-open")?(Lt.observe(Me),window.addEventListener("scroll",be,!0),window.addEventListener("resize",be),be()):vt()}),w.get(ce.key).refresh=be,be()}else V&&(ce.customFor||ce.key.endsWith("Opacity"))?(V.append(ne),ce.customFor||(V=null)):(V=null,$.append(ne))}I.append(X,$),J.append(I),P.set(y.title,I)}z()}function We(l){if(A)return;let y=m.preset;M=l.source??M,l.options&&(m=Ta(l.options)),h.textContent=Fr(M),h.title=M.selector||h.textContent,F.value=m.preset,!w.size||y!==m.preset?Oe():(w.forEach(Le),z()),dt()}function je(l){ve.hidden=!l,ze.textContent=l?"Hide code":"View code",ze.setAttribute("aria-expanded",String(l)),l&&(Ee.value=d(),Ee.focus({preventScroll:!0}),Ee.select())}let $e=new Set([document,o?.ownerDocument]);window.frameElement?.id==="sqs-site-frame"&&$e.add(window.parent.document);function Ne(l){let y=l.composedPath();!y.includes(k)&&!y.includes(o)&&a(!1)}function et(){for(let l of $e)l?.removeEventListener("click",Ne,!0);window.removeEventListener("pagehide",et)}function nt(l=!0){if(A)return;A=!0,x+=1;let y=l&&document.activeElement===k;et(),document.removeEventListener("keydown",Xe),C.splice(0).forEach(I=>I()),Ze(),k.remove(),y&&S?.isConnected&&S.focus({preventScroll:!0})}function Ce(l){if(!A)try{l()}finally{nt()}}function Xe(l){if(!(l.key!=="Escape"||l.defaultPrevented||l.isComposing)&&!R.querySelector(".paint-popup:popover-open")){if(!Se.hidden){l.preventDefault(),p(!1);return}document.querySelector("dialog[open]")||l.composedPath().some(y=>y?.getAttribute?.("aria-modal")==="true")||(l.preventDefault(),!U.hidden&&(U.contains(R.activeElement)||ve.hidden)?(U.hidden=!0,(Y.readOnly?Z:se).focus()):ve.hidden?Ce(a):(je(!1),ze.focus()))}}j.addEventListener("click",()=>{E=!E,O.hidden=E,k.toggleAttribute("data-minimized",E),j.textContent=E?"+":"\u2212",j.setAttribute("aria-expanded",String(!E)),j.setAttribute("aria-label",E?"Expand settings":"Minimize settings")}),T.addEventListener("click",()=>Ce(a)),he.addEventListener("click",()=>Ce(n)),F.addEventListener("change",()=>r(F.value)),ze.addEventListener("click",()=>je(ve.hidden));function Re(l,y){ge(),U.hidden=!1,re.hidden=l,Y.readOnly=l,Y.value=y,Y.placeholder=l?"":"Paste the copied gallery style",Y.focus(),l&&Y.select()}Z.addEventListener("click",async()=>{let l=g();try{await navigator.clipboard.writeText(l),A||(U.hidden=!0,Pe.textContent="Style copied")}catch{if(A)return;Re(!0,l),Pe.textContent="Style selected. Choose Copy."}}),se.addEventListener("click",()=>{Pe.textContent="",Re(!1,"")}),ee.addEventListener("click",()=>{U.hidden=!0,(Y.readOnly?Z:se).focus()}),re.addEventListener("click",()=>{if(!f(Y.value)){oe.hidden=!1,Y.setAttribute("aria-invalid","true"),Y.setAttribute("aria-describedby",oe.id),Y.focus();return}U.hidden=!0,Pe.textContent="Style applied to this preview",se.focus()}),ke.addEventListener("click",()=>{if(!ye)return;let l=URL.createObjectURL(new Blob([ye.header],{type:"text/plain"})),y=document.createElement("a");y.href=l,y.download="gallery-header-backup-"+ye.collectionId+".txt",y.click(),setTimeout(()=>URL.revokeObjectURL(l),1e3)});async function tt(l=!1){if(l&&p(!1),!Ae.disabled){Ae.disabled=he.disabled=we.disabled=!0,B.inert=!0,Ae.textContent="Saving\u2026",H(l?"Removing\u2026":"Saving\u2026"),Pe.textContent=l?"Removing layout\u2026":"Saving to page header\u2026";try{await c(y=>{ye=y,A||(ke.hidden=!1)},l),A||(Pe.textContent="Saved to page header")}catch(y){A||(Pe.textContent=y.message||"Save failed. Copy code is still available.")}finally{A||(Ae.disabled=he.disabled=we.disabled=!1,we.hidden=s()==="Not saved yet",B.inert=!1,Ae.textContent="Save to page",H())}}}Ae.addEventListener("click",()=>tt());function p(l){Se.hidden=!l,B.inert=l,fe.hidden=Ue.hidden=ae.hidden=l,l?(je(!1),qe.focus()):we.focus()}we.addEventListener("click",()=>p(!0)),qe.addEventListener("click",()=>p(!1)),_e.addEventListener("click",()=>tt(!0)),ue.addEventListener("click",async()=>{let l=++x,y=d();try{await navigator.clipboard.writeText(y),!A&&l===x&&(Pe.textContent="Page code copied")}catch{if(A||l!==x)return;je(!0),Pe.textContent="Code selected. Choose Copy."}});for(let l of $e)l?.addEventListener("click",Ne,!0);return window.addEventListener("pagehide",et),document.addEventListener("keydown",Xe),We({source:t,options:e}),F.focus({preventScroll:!0}),{element:k,update:We,destroy:nt}}var Dr,Ba=Q(()=>{Ci();qt();Ft();Pi();za();Dr=[{value:"cover",label:"Fill the card"},{value:"contain",label:"Fit the whole image"}]});function Da({activate:t,configure:e,installed:o}){let r=window.parent.document,i="gc-editor-blocks:"+location.pathname,a=new Set;try{a=new Set(JSON.parse(sessionStorage.getItem(i)||"[]"))}catch{}let n=".sqs-block-summary-v2[id],.sqs-block-gallery[id]",c="[data-fluid-engine-block][data-block-id]",s=()=>document.querySelector(".sqs-edit-mode-active")||document.documentElement.classList.contains("sqs-edit-mode-active"),d=r.createElement("button");d.type="button",d.style.cssText="align-self:center;background:white;color:#222;border:0;border-left:1px solid #ddd;padding:8px 10px;font:500 13px system-ui;cursor:pointer;white-space:nowrap";let g=0;function f(){let x=document.querySelectorAll(c+'[data-is-selected="true"]');return x.length===1?x[0].querySelector(n):null}function S(){g=0;for(let z of document.querySelectorAll(n))a.has(z.id)||o(z)?(z.classList.add("gc-editor-bound"),t(z)):z.classList.remove("gc-editor-bound");let x=s()&&f(),w=x&&r.querySelector('[data-test="block-toolbar"]');if(!w){d.remove();return}let C=x.classList.contains("gc-editor-bound"),u=C?e?"Configure carousel":"\u2713 Carousel enabled":"Use as carousel";d.disabled=C&&!e,d.title=d.disabled?"Resize this block here. Choose Configure layout after exiting Edit mode.":"",d.textContent!==u&&(d.textContent=u),d.parentElement!==w&&w.append(d)}function M(){g||(g=requestAnimationFrame(S))}function m(){try{sessionStorage.setItem(i,JSON.stringify([...a]))}catch{}}d.onpointerdown=x=>x.stopPropagation(),d.onclick=x=>{x.stopPropagation();let w=f();w&&(w.classList.contains("gc-editor-bound")||(a.add(w.id),m(),S()),e?.(w,d))};let E=new MutationObserver(M);E.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-is-selected"]});let A=new MutationObserver(M);return A.observe(r.body,{childList:!0,subtree:!0}),M(),{forget(x){a.delete(x.id),m(),M()},destroy(){E.disconnect(),A.disconnect(),cancelAnimationFrame(g),d.remove(),document.querySelectorAll(".gc-editor-bound").forEach(x=>x.classList.remove("gc-editor-bound"))}}}var Fa=Q(()=>{});var Ha,Ra=Q(()=>{Ha=`.gc-config-position{position:relative!important}
button.gc-config-launch{all:unset;box-sizing:border-box;position:absolute;inset:12px 12px auto auto;z-index:12;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:35px;padding:0 13px;border:1px solid #ffffff4a;border-radius:999px;background:#172331;color:white;box-shadow:0 2px 9px #12203233;font:550 12px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.01em;cursor:pointer;touch-action:manipulation}
.gc-config-launch svg{height:16px;width:16px}
button.gc-config-launch:hover,button.gc-config-launch[aria-expanded=true]{background:#2547b3}
button.gc-config-launch:focus-visible{outline:3px solid #6281ff;outline-offset:3px}
button.gc-config-launch:disabled{opacity:.65;cursor:default}
.sqs-edit-mode-active .gc-config-launch,.sqs-edit-mode-active [data-gc-author-panel]{display:none!important}
@media(max-width:700px){button.gc-config-launch{min-height:40px;inset:8px 8px auto auto}}

.gc-view-dock{position:fixed;bottom:max(12px,env(safe-area-inset-bottom));right:max(12px,env(safe-area-inset-right));z-index:2147483000}
.gc-view-dock[data-corner=left]{right:auto;left:max(12px,env(safe-area-inset-left))}
.gc-view-dock[hidden]{display:none!important}
.gc-view-dock button{box-sizing:border-box;background:#172331;color:white;border:1px solid #ffffff60;cursor:pointer}
button.gc-edit-eye{display:grid;place-items:center;width:32px;height:32px;padding:0;border-radius:50%}
.gc-edit-eye svg{width:17px;height:17px}
.gc-edit-eye[data-active=true] .gc-eye-slash{display:none}
.gc-view-move{position:absolute;bottom:100%;right:0;white-space:nowrap;padding:6px 9px;border-radius:6px;font:12px/1.4 system-ui;visibility:hidden}
.gc-view-dock[data-corner=left] .gc-view-move{right:auto;left:0}
.gc-view-dock:is(:hover,:focus-within) .gc-view-move{visibility:visible}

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
`});var Ua={};Ti(Ua,{startInline:()=>ji});function lt(t,e={},o){let r=Qt.get(t),i={...at,...t==="spiral"?Je:wt(t,e),preset:t,colorSource:"section",typeSource:"native",...o==="summary"?{showButton:!1}:{},cardWidth:r.width,stageHeight:rt(t)?0:t==="spiral"?680:t==="wall"?660:540,autoplay:t==="timed",...t==="wall"?{background:"#101720",ink:"#f2f5f8"}:{}};for(let[a,n]of Object.entries(e))a.startsWith("mobile")&&i[a]===null?Number.isFinite(n)&&n>=0&&(i[a]=n):a!=="preset"&&Object.hasOwn(i,a)&&typeof n==typeof i[a]&&(i[a]=n);return i.popupDesktopLayout!=="drawer"&&(i.popupDesktopLayout="split"),t==="spiral"&&("mobileSizing"in e||(i.mobileSizing=i.mobileGap!=null||i.mobileCardWidth!=null),"titleCustom"in e||(i.titleCustom=!!(i.titleSize||i.titlePalette==="custom"||i.titleWeight!=="inherit")),"bodyCustom"in e||(i.bodyCustom=!!(i.descriptionCustom||i.descriptionSize)),"overlayEnabled"in e||(i.overlayEnabled=i.imageTintOpacity>0),"cardBorderEnabled"in e||(i.cardBorderEnabled=i.borderWidth>0)),i}function $a(t){return Kt(t).flatMap(e=>e.typography?[...e.fields,{key:e.typography,type:"checkbox"}]:e.fields).filter(e=>!Oa.has(e.key))}function Wr(t){let e=Object.fromEntries($a(t).map(({key:o})=>[o,t[o]]));return JSON.stringify({format:"gallery-studio-style",version:1,preset:t.preset,values:e})}function Nr(t,e){let o;try{o=JSON.parse(t)}catch{return null}if(o?.format!=="gallery-studio-style"||o.version!==1||!Qt.has(o.preset)||!o.values||typeof o.values!="object"||Array.isArray(o.values))return null;let r=lt(o.preset);for(let i of Oa)r[i]=e[i];for(let i of $a(r)){let a=o.values[i.key];if(a!==void 0){if(i.type==="range"){if(i.inherits&&a===null)continue;let n=i.percent&&o.values.spiralRiseUnit==="percent"?i.percent:i;if(!Number.isFinite(a)||a<n.min||a>n.max)return null}else{if(i.type==="checkbox"&&typeof a!="boolean")return null;if(["select","palette"].includes(i.type)&&!i.choices.some(n=>n.value===a))return null}if(i.type==="color"&&!/^#[0-9a-f]{6}$/i.test(a))return null;r[i.key]=a}}return r}function Ga(t){return t.replace(/^spiralRim/,"borderColor").replace(/^spiralRadius$/,"radius")}function zi(t,e){let o=new Map;for(let r of Kt(t,e))if(["Elements","Image","Title","Description","Card","Control styling","Theme"].includes(r.title)){for(let i of r.fields)i.key!=="cardWidth"&&o.set(Ga(i.key),i);r.typography&&o.set(r.typography,{key:r.typography})}for(let r of["titlePalette","descriptionCustom"])o.set(r,{key:r});return o}function Li(t,e){let o=lt(e.preset,{},t.source.type);for(let[r,i]of zi(e,t.source.type))e[i.key]!==o[i.key]&&t.shared.set(r,e[i.key])}function Wa(t,e){return lt(t.preset,{...t,colorSource:t.colorSource==="section"?"section":"custom",typeSource:t.typeSource==="native"?"native":"preset"},e)}function Zt(t,e){let o=lt(e.preset,{},t.type),r={preset:e.preset,colorSource:e.colorSource,typeSource:e.typeSource};for(let a of["mobileSizing","titleCustom","bodyCustom","overlayEnabled","cardBorderEnabled"])r[a]=e[a];["wall","ring","angled"].includes(e.preset)&&(r.cardsPerMinute=e.cardsPerMinute),rt(e.preset)&&(r.stageHeight=e.stageHeight);for(let a of Object.keys(o))e.colorSource==="section"&&Na.has(a)||e[a]!==o[a]&&(r[a]=e[a]);t.editorBlockFit&&(r.editorBlockFit=!0);let i={v:1,selector:t.selector,type:t.type,options:r};return`<script type="application/json" data-gallery-layout>
`+JSON.stringify(i,null,2).replaceAll("<","\\u003c")+`
<\/script>`}function ji(){let t=window.GalleryStudioInline;if(t?.editorBlocks)return t;t&&t.destroy();let e=window.self!==window.top&&window.frameElement?.id==="sqs-site-frame"&&!!document.querySelector('script[type="application/json"][data-gallery-configure],script[type="application/json"][data-gallery-editor]'),o=document.querySelectorAll('script[type="application/json"][data-gallery-layout]');if(!e&&!o.length)return null;let r=xi(),i=new Map(r.map(u=>[u.root,{source:u,installed:null,options:null,mounted:null,presets:new Map,shared:new Map}])),a=null,n=null,c=null,s=!1,d=null,g=[],f=!1,S=null,M=()=>{};function m(u,z){return u.mounted?u.mounted.instance.update({...z,previewScroll:!1}):u.mounted=Ei({selector:u.source.selector,type:u.source.type,options:z,previewSamples:e}),(u.mounted||u.source.editorBlockFit)&&(u.options={...z}),S!==null&&u.mounted?.instance.setEditPreview(S),M(),!!u.mounted}function E(u=!0){if(!n)return;let z=n;n=null,a?.destroy(u),a=null,z.button?.setAttribute("aria-expanded","false"),u&&z.button?.focus({preventScroll:!0})}function A(u){E(),u.installed||(u.source.editorBlockFit=!1,d?.forget(u.source.root)),u.presets.clear(),u.shared.clear(),u.installed?(m(u,u.installed),Li(u,u.installed)):(u.mounted?.destroy(),u.mounted=null,u.options=null),M()}function x(u,z=u.button){if(Ke()&&!f)return;if(n===u){E();return}E(!1);let{source:P}=u;if((!u.mounted||P.type==="summary")&&(P.items=ut(P.root,P.type,location.href,e)),!P.items.length&&!P.editorBlockFit){let D="Add items in Squarespace, then try again";u.button.querySelector("span").textContent=D,u.button.setAttribute("aria-label",D);return}u.button.querySelector("span").textContent="Configure layout",u.button.setAttribute("aria-label","Configure "+P.name+" layout");let k=u.options||u.installed||lt("arc-tabs",P.type!=="list"?{galleryWidth:"source"}:{},P.type);if(P.type!=="list"&&k.preset==="stack"&&(k=lt("arc-tabs",{galleryWidth:"source"}),m(u,k)),!u.mounted&&!m(u,k)&&!P.editorBlockFit){u.button.textContent="No supported layout here";return}n=u;let R=D=>{m(u,D),u.presets.set(D.preset,{...D})};a=qa({source:P,trigger:z,options:{...u.options},onClose:E,onRestore:()=>A(u),onPreset:D=>{if(!Qt.has(D)||P.type!=="list"&&D==="stack")return;u.presets.set(u.options.preset,{...u.options});let N={...u.presets.get(D)||lt(D,{},P.type),galleryWidth:u.options.galleryWidth,galleryHeight:u.options.galleryHeight},q=zi(N,P.type);for(let[v,b]of u.shared){let h=q.get(v);h&&(!h.choices||h.choices.some(L=>L.value===b))&&(N[h.key]=b)}R(N),a.update({source:P,options:{...u.options}})},onOption:(D,N)=>{if(!Object.hasOwn(u.options,D)||D==="preset")return;let q={...u.options,[D]:N},v=Ga(D);zi(u.options,P.type).has(v)&&u.shared.set(v,N),R(q)},getSaveState:()=>u.installed?Zt(P,u.options)===Zt(P,u.installed)?"Saved to page":"Unsaved changes":"Not saved yet",getCode:()=>Zt(P,u.options),onSave:async(D,N=!1)=>{if(s)throw Error("Another gallery is still saving. Please wait.");let q={...u.options},v=Di();s=!0;try{await Fi({snippet:Zt(P,q),context:v,onBackup:D,remove:N}),N?(w.delete(P.selector),P.editorBlockFit=!1,u.installed=null,n===u?A(u):(u.presets.clear(),u.shared.clear(),u.mounted?.destroy(),u.mounted=null,u.options=null)):u.installed=q,d?.forget(P.root)}finally{s=!1}},getStyle:()=>Wr(u.options),applyStyle:D=>{let N=Nr(D,u.options);return!N||P.type!=="list"&&N.preset==="stack"?!1:(u.presets.set(u.options.preset,{...u.options}),u.shared.clear(),Li(u,N),R(N),a.update({source:P,options:u.options}),!0)}}),a.element.setAttribute("data-gc-author-panel",""),u.button.setAttribute("aria-expanded","true")}let w=new Map;for(let u of o)try{let z=JSON.parse(u.textContent),P=document.querySelectorAll(z.selector),k=P.length===1&&i.get(P[0]);if(z.v!==1||!Qt.has(z.options?.preset)||((z.type==="gallery"||z.type==="summary")&&w.set(z.selector,z),!k||z.type!==k.source.type))continue;k.source.editorBlockFit=z.options.editorBlockFit===!0,k.installed=Wa(z.options,z.type),Li(k,k.installed)}catch{console.warn("Gallery Studio: skipped an invalid page layout.")}for(let u of i.values())u.installed&&m(u,u.installed);if(e){let k=function(){let b=[...i.values()].filter(H=>H.mounted),h=S??(!Ke()||b.some(H=>H.source.root.classList.contains("gc-edit-preview"))),L=h?Ke()?"Edit native content":"Show native content":"Show carousels";u.dataset.active=String(h),u.setAttribute("aria-label",L),u.title=L,z.hidden=!b.length},R=function(b){if(!b.mounted||b.source.root.isConnected)return;let h=b.source.root,L=document.querySelectorAll(b.source.selector);if(L.length!==1)return;let H=L[0];b.mounted.destroy(),b.mounted=null,b.source.root=H,i.delete(h),i.set(H,b),m(b,b.options);let W=H.querySelector(b.source.type==="list"?".user-items-list":".sqs-block-content")||H;b.button&&(getComputedStyle(W).position==="static"&&W.classList.add("gc-config-position"),W.append(b.button))},N=function(b){let{source:h}=b;if(!h.selector)return;let L=h.root.querySelector(h.type==="list"?".user-items-list":".sqs-block-content")||h.root,H=getComputedStyle(L).position==="static";H&&L.classList.add("gc-config-position");let W=document.createElement("button");W.type="button",W.className="gc-config-launch",W.setAttribute("aria-expanded","false"),W.setAttribute("aria-label","Configure "+h.name+" layout"),W.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6h7m4 0h5M2 14h3m4 0h9"/><circle cx="11" cy="6" r="2"/><circle cx="7" cy="14" r="2"/></svg><span>Configure layout</span>',W.addEventListener("click",()=>x(b)),L.append(W),b.button=W,g.push(()=>{W.remove(),H&&L.classList.remove("gc-config-position")})},q=function(b){if(i.has(b))return i.get(b);let h=[...i.values()].find(j=>j.source.root.id===b.id&&!j.source.root.isConnected);if(h){let j=h.options;return h.mounted?.destroy(),h.mounted=null,i.delete(h.source.root),h.source.root=b,i.set(b,h),N(h),j&&m(h,j),h}let L=xi(document,b).find(j=>j.root===b);if(!L)return null;let H={source:L,installed:null,options:null,mounted:null,presets:new Map,shared:new Map},W=w.get(L.selector);return W&&W.type===L.type&&(H.installed=Wa(W.options,L.type)),i.set(b,H),N(H),H};c=document.createElement("style"),c.textContent=Ha,document.head.append(c);let u=document.createElement("button");u.type="button",u.className="gc-edit-eye";let z=document.createElement("div");z.className="gc-view-dock";let P=document.createElement("button");P.type="button",P.className="gc-view-move",P.textContent="Move to other corner";try{z.dataset.corner=localStorage.getItem("gc-view-corner")||"right"}catch{}P.onclick=()=>{z.dataset.corner=z.dataset.corner==="left"?"right":"left";try{localStorage.setItem("gc-view-corner",z.dataset.corner)}catch{}u.focus({preventScroll:!0})},u.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="gc-eye-slash" d="M3 3l18 18"/></svg>',M=k,u.onclick=()=>{let b=u.dataset.active!=="true";S=b,E(!1);for(let h of[...i.values()])R(h),h.mounted?.instance.setEditPreview(b);k()},z.append(u,P),document.body.append(z),k();let D=Ai(b=>{b&&!f&&E(!1),requestAnimationFrame(()=>{if(z.isConnected){for(let h of[...i.values()])R(h),S!==null&&h.mounted?.instance.setEditPreview(S);k()}}),k()});g.push(()=>{D(),z.remove()});for(let b of i.values())N(b);let v=new WeakSet;d=Da({installed(b){let h=i.get(b)?.installed||w.get("#"+CSS.escape(b.id))?.options;return!!(h&&h.galleryHeight!=="custom"&&(i.get(b)?.source.editorBlockFit||w.get("#"+CSS.escape(b.id))?.options.editorBlockFit))},activate(b){let h=q(b);if(h&&(h.source.editorBlockFit=!0,h.button?.isConnected||N(h),!(!f&&!h.options&&!h.installed))){if(h.mounted&&v.has(h.mounted)&&b.classList.contains("gc-edit-preview")&&!h.mounted.host.isConnected&&(h.mounted.destroy(),h.mounted=null),h.mounted&&h.source.items.some(L=>L.sample)&&b.querySelector('.summary-block-wrapper .summary-title-link[href]:not([href=""]),.summary-block-wrapper .summary-thumbnail-container[href]:not([href=""])')&&(h.mounted.destroy(),h.mounted=null),!h.mounted){if(h.source.items=ut(b,h.source.type,location.href,e),!h.source.items.length||!m(h,h.options||h.installed||lt("arc-tabs",{galleryWidth:"source"},h.source.type)))return;n===h&&a?.update({source:h.source,options:h.options})}Ke()&&!v.has(h.mounted)?(h.mounted.instance.setEditPreview(S??!0),v.add(h.mounted),k()):Ke()||v.delete(h.mounted)}},configure:f?(b,h)=>{let L=q(b);L&&(x(L,h),a?.element.classList.add("gc-editor-panel"))}:null}),g.push(()=>d.destroy()),window.addEventListener("pagehide",()=>d.destroy(),{once:!0})}let C={version:1,editorBlocks:!0,destroy(){E(!1);for(let u of i.values())u.mounted?.destroy();for(let u of g)u();c?.remove(),delete window.GalleryStudioInline}};return window.GalleryStudioInline=C,C}var Qt,Na,Oa,_a=Q(()=>{Ri();Pi();ki();Ba();Fa();Ra();Ft();Qt=new Map(Pt.map(t=>[t.id,t])),Na=new Set(["background","ink","accent"]);Oa=new Set([...Na,"colorSource","typeSource","clickAction","popupDesktopLayout"]);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ji,{once:!0}):ji()});var Or;document.querySelector('script[type="application/json"][data-gallery-configure], script[type="application/json"][data-gallery-layout], script[type="application/json"][data-gallery-editor]')&&(Or=(await Promise.resolve().then(()=>(_a(),Ua))).startInline);export{Or as startInline};
