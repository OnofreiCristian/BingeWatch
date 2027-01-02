"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[45013],{309494:(e,t,a)=>{a.d(t,{A:()=>D});var r=a(406029),o=a(756702),i=a(497897),n=a(512918),s=a(455729),l=a(433358),c=a(316643),d=a(246139),p=a(75828),g=a.n(p),h=a(228066),m=a(883701);let u=m.A[Math.floor(Math.random()*m.A.length)],b=()=>{let e=(0,h.AX)(),[t,a]=s.useState();return s.useEffect(()=>{a((()=>{if("u">typeof document)return document.head.querySelector("[property*='imdb:pageRequestId']")?.getAttribute("content")||void 0})())},[]),(0,r.jsxs)(w,{className:"has-info",children:[(0,r.jsx)("div",{className:"faux-nav",children:(0,r.jsx)("div",{className:"faux-nav__inner",children:(0,r.jsx)("a",{href:"/",children:(0,r.jsx)(c.Logo,{})})})}),(0,r.jsx)(f,{orientContent:"center",children:(0,r.jsxs)(x,{children:[(0,r.jsxs)(v,{children:[(0,r.jsxs)("span",{children:["Something went wrong. Please reload the page and try again.","\xa0"]}),(0,r.jsx)(c.TextLink,{href:"/",text:"Go to the homepage"})]}),!!t&&(0,r.jsxs)("div",{"data-testid":"error-page-request-id",className:g()("opacity-60 break-all pb-l",e.type("bodySmall")),children:["Request ID",": ",t]}),(0,r.jsxs)(C,{children:[(0,r.jsx)(k,{children:(0,r.jsxs)(_,{children:[(0,r.jsx)("h1",{"data-testid":"error-page-title",children:"Error"}),u.quote]})}),(0,r.jsx)(S,{})]}),(0,r.jsxs)(y,{children:[u.character,",\xa0",(0,r.jsx)(c.TextLink,{href:`/title/${u.tconst}/`,text:u.title})]})]})})]})},f=(0,l.default)(c.PageContentContainer).withConfig({componentId:"sc-e63c0842-0"})(["position:relative;"]),x=l.default.div.withConfig({componentId:"sc-e63c0842-1"})(["width:100%;margin:0 auto;padding:0 ",";","{padding:0;width:80%;}"],d.spacing.m,d.mediaQueries.breakpoints.above.l),v=l.default.div.withConfig({componentId:"sc-e63c0842-2"})([""," padding:"," 0;"],(0,d.setTypographyType)("body"),d.spacing.l),y=l.default.div.withConfig({componentId:"sc-e63c0842-3"})([""," text-align:right;"],(0,d.setTypographyType)("bodySmall")),C=l.default.div.withConfig({componentId:"sc-e63c0842-4"})(["position:relative;margin-bottom:2rem;opacity:0.6;transition:opacity 0.2s;"]),_=l.default.div.withConfig({componentId:"sc-e63c0842-5"})([""," margin:auto;padding:",";opacity:0;transform:translateY(1rem);transition:all 0.3s;h1{font-size:2.5em;line-height:1em;opacity:0.5;margin-bottom:",";margin-top:0;}","{max-width:80%;padding:"," ",";h1{font-size:1em;}}"],(0,d.setTypographyType)("headline5"),d.spacing.l,d.spacing.s,d.mediaQueries.breakpoints.above.m,d.spacing.xl,d.spacing.l),k=l.default.div.withConfig({componentId:"sc-e63c0842-6"})([""," border-radius:3px;margin:0 auto;min-height:150px;position:relative;width:100%;z-index:2;"],(0,d.setPropertyToColorVar)("background","ipt-on-baseAlt-accent1-color")),S=l.default.div.withConfig({componentId:"sc-e63c0842-7"})(["width:0;height:0;bottom:-2rem;position:absolute;z-index:1;background:transparent;border-color:transparent;"," border-style:solid;border-width:2rem;left:10%;","{left:66%;}"],(0,d.setPropertyToColorVar)("border-right-color","ipt-on-baseAlt-accent1-color"),d.mediaQueries.breakpoints.above.m),w=l.default.div.withConfig({componentId:"sc-e63c0842-8"})([".faux-nav{background:black;height:48px;display:flex;align-items:center;&__inner{height:32px;max-width:",";margin:0 auto;width:100%;padding:0 ",";}}&.has-info{","{opacity:1;}","{opacity:1;transform:translateY(0);}}"],d.breakpoints.sizes.xl,d.spacing.s,C,_);var T=a(479551),M=a(202790),A=a(815783),N=a(130615);let D=e=>(0,o.isDevNodeEnv)()?(0,r.jsx)(r.Fragment,{children:e.children}):(0,r.jsx)(E,{...e});class E extends s.Component{static{this.contextType=A.bb}static getDerivedStateFromError(e){return{error:e}}constructor(e){super(e),this.reportedMetricNames=new Set;const{parent:t,name:a}=e;this.logName=["Catch",t,a].filter(Boolean).join("::"),this.state={error:void 0}}componentDidCatch(e,t){let a=this.context.context.pageType,r=this.context.context.subPageType,o=this.context.context.pageConst;(0,i.sendErrorData)({message:`${this.logName} - ${e.message}`,stack:t.componentStack??void 0,pageType:a,subPageType:r,pageConst:o,truncateMessage:!1,truncateStack:!1});{let t=window;t.ueLogError&&"function"==typeof t.ueLogError&&t.ueLogError(e,{logLevel:"ERROR",attribution:"IMDbNext",message:"getClientSideLogger reported: "})}if(!(0,n.getIsNode)()){let t=e=>{this.reportedMetricNames.has(e)||(this.reportedMetricNames.add(e),(0,N.PS)({metricName:e,unit:M.Unit.COUNT,value:1,pageType:a,subPageType:r,time:new Date().getTime(),dimensions:[{name:this.logName}]}))};t((e?.message??"").includes("Converting circular structure to JSON")?M.NextClientMetrics.CATCH_COMPONENT_CIRCULAR_JSON_ERROR:M.NextClientMetrics.CATCH_COMPONENT_ERROR),e.toString().includes("NonContextualAdSlot")&&t(M.NextClientMetrics.CATCH_COMPONENT_ERROR_NON_CONTEXTUAL_AD_SLOT)}}render(){let{errorMessageType:e,children:t}=this.props,{error:a}=this.state;return a&&!e?null:(0,r.jsxs)(r.Fragment,{children:[!!a&&!!e&&(0,r.jsx)("inline"===e?j:b,{}),!!a&&!!e&&(0,o.isDevNodeEnv)()&&(0,r.jsxs)("pre",{style:{color:"#FF5555",fontSize:20,overflow:"auto"},children:["Render Failed: ",a.message," ",a.stack]}),!a&&t]})}}let j=(0,l.default)(T.D).withConfig({componentId:"sc-22b8a45a-0"})(["&&{margin-top:12vh;margin-bottom:12vh;}"])},479551:(e,t,a)=>{a.d(t,{D:()=>n});var r=a(406029),o=a(316643);a(455729);var i=a(642953);let n=({className:e})=>(0,r.jsx)(o.EmptyStateSection,{className:e,children:(0,r.jsx)(i.F,{id:"error_network_message",defaultMessage:"We are unable to load this content at this time. Please refresh the page or try again later."})})},630813:(e,t,a)=>{a.d(t,{NP:()=>b,DP:()=>f});var r=a(406029),o=a(455729),i=a(26732),n=a(789968),s=a(28743),l=a(704612),c=a(75822),d=a(564184),p=a(729234);let g={weblabID:s.Fs.IMDB_THEMING_780259,treatments:{T2:!0}},h=e=>!!e&&(0,l.v$)(g,e),m=e=>{if(e&&!h(e)||"function"!=typeof window.matchMedia)return null;try{if(window.matchMedia("(prefers-color-scheme: dark)").matches)return p.Sx.Dark;return p.Sx.Default}catch{return null}},u=(0,o.createContext)(void 0),b=({children:e,initialTheme:t=p.Sx.Default,onThemeChange:a})=>{let[g,b]=(0,o.useState)(t),[f,x]=(0,o.useState)(null),[v,y]=(0,o.useState)(!1),[C,_]=(0,o.useState)(!1),k=(0,n.pm)(),S=(0,l.kM)({weblabID:s.Fs.IMDB_THEMING_780259,treatments:{T2:!0}});(0,o.useEffect)(()=>{if(C||!S)return;let{theme:e,isSystemPreference:r,systemTheme:o}=((e=p.Sx.Default)=>{let t,a=(e=>{if(e&&!h(e)||"u"<typeof document)return null;let t=(0,c.vu)(d.vj);if(null==t||"string"!=typeof t)return null;try{let e=decodeURIComponent(t);if(Object.values(p.Sx).includes(e))return e}catch{}return null})(void 0),r=m(void 0),o=!1;return null!==a?(t=a,o=a===r):null!==r?(t=r,o=!0):(t=e,o=!1),{theme:t,isSystemPreference:o,systemTheme:r}})(t);r&&o&&k({pageAction:"system-theme-detected",refMarkerSuffix:[i.xf.THEME,i.xf.PROVIDER]}),x(o),y(r),_(!0),b(e),a(e,r)},[t,k,a,C,S]),(0,o.useEffect)(()=>{if(S){if("function"!=typeof window.matchMedia)return()=>{};let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{(e=>{if(x(e),v){let t=e||p.Sx.Default;b(t),a(t,null!==e)}})(m(void 0))};return e.addEventListener("change",t),()=>{e.removeEventListener("change",t)}}},[v,a,S]);let w=(0,o.useCallback)(e=>{S&&(b(e),null!==f&&e===f?("u">typeof document&&(0,c.od)(d.vj,"shared"),y(!0)):((e=>{if("u"<typeof document)return;let t=new Date(864e13);(0,c._r)(d.vj,e,t,"shared")})(e),y(!1)),k({pageAction:"theme-change",refMarkerSuffix:i.xf.THEME}),a(e,null!==f&&e===f))},[f,k,a,S]),T=(0,o.useCallback)(()=>{S&&(k({pageAction:"theme-toggle-click",refMarkerSuffix:[i.xf.THEME,i.xf.TOGGLE]}),w(g===p.Sx.Dark?p.Sx.Default:p.Sx.Dark))},[g,w,k,S]),M={currentTheme:S?g:p.Sx.Default,toggleTheme:T,setTheme:w,isSystemPreference:!!S&&v,systemTheme:S?f:null};return(0,r.jsx)(u.Provider,{value:M,children:e})},f=()=>{let e=(0,o.useContext)(u);if(void 0===e)throw Error("useTheme must be used within a ThemeProvider. Make sure to wrap your component with <ThemeProvider> higher in the component tree.");return e}},642953:(e,t,a)=>{a.d(t,{F:()=>i});var r=a(406029);a(455729);var o=a(559871);let i=e=>(0,r.jsx)(o.sA,{...e})},729234:(e,t,a)=>{a.d(t,{Am:()=>o,Bb:()=>s,IR:()=>g,LL:()=>u,Sx:()=>p,Tm:()=>c,U3:()=>i,f5:()=>l,iu:()=>h,nl:()=>m,pq:()=>r,ry:()=>n});let r={id:"common_ariaLabel_closePrompt",defaultMessage:"Close Prompt"},o={id:"common_learnMore",defaultMessage:"Learn more"},i={id:"common_theme_explanation",defaultMessage:"Customize your experience by choosing how you want IMDb to look."},n={id:"common_theme_explanation2",defaultMessage:"Please note that this feature is currently in Beta and may not appear for all users or on all pages."},s={id:"common_theme_linkText",defaultMessage:"Change site theme"},l={id:"common_theme_promptHeader",defaultMessage:"Change site theme (Beta)"},c={id:"common_theme_selectLabel",defaultMessage:"Select theme"};var d,p=((d={}).Default="default",d.Barbie="classic",d.Dark="dark",d.Light="light",d.Pro="pro",d);let g={Default:{id:"common_theme_themeLabel_defaultTheme",defaultMessage:"IMDb default"},Barbie:{id:"common_theme_themeLabel_classicTheme",defaultMessage:"Barbie pink"},Dark:{id:"common_theme_themeLabel_darkTheme",defaultMessage:"Dark theme"},Light:{id:"common_theme_themeLabel_lightTheme",defaultMessage:"Light theme"}},h="https://help.imdb.com",m="prompt-open",u="prompt-close"},740016:(e,t,a)=>{a.d(t,{k:()=>p});var r=a(246139),o=a(433358),i=a(729234);let n=`
    :root, html {
        --ipt-on-base-accent1-rgb: 95,199,237;
        
        --ipt-on-baseAlt-accent1-rgb: 95,199,237;
        
        --ipt-accent1-rgb: 95,199,237;
        --ipt-on-accent1-rgb: 0,0,0;
        
        --ipt-accent2-rgb: 14,99,190;
        --ipt-on-accent2-rgb: 255,255,255;

        --ipt-mediaRadius: 4px;
        --ipt-buttonRadius: 4px;
    }
`,s=`
    html:root {
        --ipc-pageSection-bottomMargin: var(--spacing-xxs);
    }

    .ipc-page-section:not([class*='--tp-']):not(.ipc-page-section--compact):not([class*='__']):not([class*='sc-']) {
        padding-top: var(--spacing-s);
    }

    .ipc-page-section:not([class*='--bp-']):not(.ipc-page-section--compact):not([class*='__']):not([class*='sc-']) {
        padding-bottom: var(--spacing-s);
    }

    .ipc-title:not(.ipc-title--m-none):not([class*='__']):not([class*='sc-']) {
        margin-bottom: var(--spacing-s);
    }

    /* No --spacing-* token matches these compact row values. */
    .ipc-metadata-list:not(.ipc-metadata-list--compact) .ipc-metadata-list__item {
        min-height: 2.25rem;
        padding-top: 0.375rem;
        padding-bottom: 0.375rem;
    }
`,l=`
    :root, html {
        --ipt-base-rgb: ${(0,r.getColorVarValue)("ipt-baseAlt-rgb")};
        --ipt-base-shade1-rgb: ${(0,r.getColorVarValue)("ipt-baseAlt-shade1-rgb")};
        --ipt-base-shade2-rgb: ${(0,r.getColorVarValue)("ipt-baseAlt-shade2-rgb")};
        --ipt-base-shade3-rgb: ${(0,r.getColorVarValue)("ipt-baseAlt-shade3-rgb")};
        
        --ipt-on-base-rgb: ${(0,r.getColorVarValue)("ipt-on-baseAlt-rgb")};
    }
`,c=`
    :root, html {
        --ipt-baseAlt-rgb: ${(0,r.getColorVarValue)("ipt-base-rgb")};
        --ipt-baseAlt-shade1-rgb: ${(0,r.getColorVarValue)("ipt-base-shade1-rgb")};
        --ipt-baseAlt-shade2-rgb: ${(0,r.getColorVarValue)("ipt-base-shade2-rgb")};
        --ipt-baseAlt-shade3-rgb: ${(0,r.getColorVarValue)("ipt-base-shade3-rgb")};
        
        --ipt-on-baseAlt-rgb: ${(0,r.getColorVarValue)("ipt-on-base-rgb")};
    }
`,d=`
    :root, html {
        --ipt-font-family: 'Comic Sans MS', 'Comic Sans', cursive;

        --ipt-base-rgb: 245, 240, 240;
        --ipt-base-shade1-rgb: 245,245,245;
        --ipt-base-shade2-rgb: 245,245,245;
        --ipt-base-shade3-rgb: 245,245,245;
        
        --ipt-on-base-rgb: 0,0,0;
        --ipt-on-base-accent1-rgb: 206, 28, 126;
        --ipt-on-base-accent2-rgb: 206, 28, 126;
        
        --ipt-baseAlt-rgb: 245, 240, 240;
        --ipt-baseAlt-shade1-rgb: 245,245,245;
        --ipt-baseAlt-shade2-rgb: 240,240,240;
        --ipt-baseAlt-shade3-rgb: 240,240,240;
        
        --ipt-on-baseAlt-rgb: 0,0,0;
        --ipt-on-baseAlt-accent1-rgb: 206, 28, 126;
        --ipt-on-baseAlt-accent2-rgb: 206, 28, 126;
        
        --ipt-accent1-rgb: 206, 28, 126;
        --ipt-on-accent1-rgb: 255,255,255;

        --ipt-accent2-rgb: 206, 28, 126;
        --ipt-on-accent2-rgb: 255,255,255;
    }
`,p=(0,o.createGlobalStyle)(["*,*::before,*::after{box-sizing:border-box;}html{scroll-behavior:smooth;background:rgb(0 0 0);background:",";}h1,h2,h3,h4,h5,h6{margin:0;","}ul{list-style:none;padding:0;}iframe{border:none}"," #nprogress{pointer-events:none;display:",";.bar{",";position:fixed;z-index:99999;top:0;left:0;width:100%;height:2px;}.peg{display:block;position:absolute;right:0;width:100px;height:100%;box-shadow:0 0 10px ",",0 0 5px ",";opacity:1.0;transform:rotate(3deg) translate(0,-4px);}}"],(0,r.getColorVarValue)("ipt-baseAlt-bg"),(0,r.setTypographyType)("body"),({selectedTheme:e,isProPage:t,isProDensityEnabled:a})=>(function(e,t,a=!1){let r;switch(t?i.Sx.Pro:e){case i.Sx.Pro:r=n;break;case i.Sx.Dark:r=l;break;case i.Sx.Light:r=c;break;case i.Sx.Barbie:r=d;break;case i.Sx.Default:r=""}return t&&a?r+s:r})(e,t,a),({hideNavigationProgressBar:e})=>e?"none":"initial",(0,r.setPropertyToColorVar)("background","ipt-accent1-bg"),(0,r.getColorVarValue)("ipt-accent1-bg"),(0,r.getColorVarValue)("ipt-accent1-bg"))}}]);