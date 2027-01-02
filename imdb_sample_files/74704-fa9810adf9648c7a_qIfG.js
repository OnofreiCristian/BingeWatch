"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[74704],{137781:(e,t,a)=>{a.d(t,{P:()=>r});var i=a(726626);let r=(0,i.Ay)`
    fragment Title_BoxOffice on Title {
        id
        titleType {
            id
        }
        productionBudget {
            budget {
                amount
                currency
            }
        }
        lifetimeGross(boxOfficeArea: DOMESTIC) {
            total {
                amount
                currency
            }
        }
        openingWeekendGross(boxOfficeArea: DOMESTIC) {
            gross {
                total {
                    amount
                    currency
                }
            }
            weekendEndDate
        }
        worldwideGross: lifetimeGross(boxOfficeArea: WORLDWIDE) {
            total {
                amount
                currency
            }
        }
    }
`},318696:(e,t,a)=>{a.d(t,{U:()=>l,r:()=>d});var i=a(406029),r=a(726626);a(455729);var o=a(433358),n=a(207171),s=a(689701);let d=(0,r.Ay)`
    fragment BaseTitlePrompt__Track on Title {
        id
        trackNotificationPreferences @include(if: $isProPage) {
            ...TrackPreferences
        }
    }
    ${s.oI}
`,l=({data:e})=>e?(0,i.jsx)(c,{id:e.id,data:e.trackNotificationPreferences,displayTrackOptionsMenu:!1,buttonProps:{width:"full-width"},buttonType:"secondaryButton"}):null,c=(0,o.default)(n.Ay).withConfig({componentId:"sc-e967ba0e-0"})(["width:100%;"])},509842:(e,t,a)=>{a.d(t,{O:()=>r});var i=a(660746);let r=({preferredServiceIds:e})=>{let t=(0,i.DB)();return!t||t&&0===e.length}},569967:(e,t,a)=>{a.d(t,{t:()=>c});var i=a(406029),r=a(316643),o=a(455729),n=a(559871),s=a(338268),d=a(246932),l=a(603789);let c=({title:e})=>{let t=(0,n.tz)(),a=(0,s.H)({originalTitleText:e?.originalTitleText,titleText:e?.titleText}),[c,p]=(0,o.useState)(!1);return e&&a?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r.SecondaryButton,{width:"full-width",preIcon:"playlist-add-check","data-testid":l.Y9.ADD_TO_LIST,onSelect:()=>p(!0),children:t.formatMessage(l.n5.addToList)}),(0,i.jsx)(d.A,{constId:e.id,primaryImage:e.primaryImage,primaryText:a,imageType:"name",isRatable:e.canRate?.isRatable,isOpen:c,onClose:()=>{p(!1)}})]}):null}},595658:(e,t,a)=>{a.d(t,{w:()=>p});var i=a(406029),r=a(316643),o=a(246139),n=a(455729),s=a(559871),d=a(433358),l=a(907918);let c=({labelTitle:e,listContent:t,"data-testid":a})=>(0,i.jsxs)(f,{"data-testid":a,children:[(0,i.jsx)(u,{children:e}),(0,i.jsx)(h,{children:t?.filter(e=>"object"==typeof e&&null!==e&&"text"in e).map((e,t)=>{let a=e.text,r=t>0?` • ${a}`:a;return(0,i.jsx)(n.Fragment,{children:r},a)})})]}),p=({data:e})=>{let t=(0,s.tz)(),a=e?.productionBudget?.budget.amount,r=e?.lifetimeGross?.total.amount,o=e?.openingWeekendGross?.gross.total.amount,n=e?.worldwideGross?.total.amount,d=(0,l.kB)(e?.productionBudget),p=(0,l.DC)(e?.lifetimeGross),f=(0,l.AB)(e?.openingWeekendGross),u=(0,l.Di)(e?.worldwideGross);return a||r||o||n?(0,i.jsx)(g,{"data-testid":"title-boxoffice-section",children:(0,i.jsxs)(m,{children:[!!a&&!!d&&(0,i.jsx)(c,{labelTitle:t.formatMessage(d.label),listContent:d.props.listContent,"data-testid":d.props["data-testid"]}),!!r&&!!p&&(0,i.jsx)(c,{labelTitle:t.formatMessage(p.label),listContent:p.props.listContent,"data-testid":p.props["data-testid"]}),!!o&&!!f&&(0,i.jsx)(c,{labelTitle:t.formatMessage(f.label),listContent:f.props.listContent,"data-testid":f.props["data-testid"]}),!!n&&!!u&&(0,i.jsx)(c,{labelTitle:t.formatMessage(u.label),listContent:u.props.listContent,"data-testid":u.props["data-testid"]})]})}):null},g=d.default.div.withConfig({componentId:"sc-f2be31d6-0"})(["margin:0 "," "," ",";","{margin:0 0 "," 0;}"],o.spacing.s,o.spacing.m,o.spacing.s,o.mediaQueries.breakpoints.above.m,o.spacing.m),m=d.default.div.withConfig({componentId:"sc-f2be31d6-1"})(["display:flex;flex-direction:column;","{flex-flow:row wrap;}"],o.mediaQueries.breakpoints.above.m),f=d.default.div.withConfig({componentId:"sc-f2be31d6-2"})(["display:grid;margin-bottom:",";","{width:50%;}"],o.spacing.s,o.mediaQueries.breakpoints.above.m),u=d.default.div.withConfig({componentId:"sc-f2be31d6-3"})([""," font-weight:bold;"],(0,r.setTypographyType)("bodySmall")),h=d.default.div.withConfig({componentId:"sc-f2be31d6-4"})(["",""],(0,r.setTypographyType)("bodySmall"))},603789:(e,t,a)=>{a.d(t,{Y9:()=>i,n5:()=>r,xu:()=>o});let i={ADD_TO_LIST:"btp_atl",TRAILER:"btp_trlr",RETRY:"btp_ta",RATING_ROW:"btp_rt",RATING_DISPLAY:"btp_rt_ds",RATE_TRIGGER:"btp_rt_tg",METADATA_LIST:"btp_ml",GENRE_LIST:"btp_gl",PRODUCTION_STATUS:"btp_ps",SET_PREFERRED_SERVICES:"btp_sps"},r={ratingButtonRatedAriaLabel:{id:"common_ariaLabels_ratingButtonRated",defaultMessage:"Your rating: {rating}"},ratingButtonUnratedAriaLabel:{id:"common_ariaLabels_ratingButtonUnrated",defaultMessage:"Rate {titleName}"},ratingPromptRateLabel:{id:"common_ratingPrompt_rate",defaultMessage:"Rate"},closePrompt:{id:"common_ariaLabel_closePrompt",defaultMessage:"Close Prompt"},addToList:{id:"common_add_to_list_buttonText",defaultMessage:"Add to list"},trailer:{id:"common_buttons_trailer",defaultMessage:"Trailer"}},o="released"},624340:(e,t,a)=>{a.d(t,{A:()=>c});var i=a(406029),r=a(643611),o=a(246139);a(455729);var n=a(169367),s=a(660746),d=a(349619),l=a(383332);let c=({refSuffix:e,"data-testid":t,preferredServicesIds:a,className:c})=>{let p=(0,s.DB)(),{preferencesPreferredServicesLinkBuilder:g}=(0,d.ySo)(),m=p&&(!a||a.length>0),f=(0,n._)(m?l.n5.editPreferredServicesButtonText:l.n5.setYourPreferredServicesButtonText);return(0,i.jsx)(r.TextButton,{alignContent:"left",href:g({refSuffix:e}),preIcon:m?o.ICONS.EDIT:o.ICONS.SETTINGS,"data-testid":t,ariaLabel:f,className:c,children:f})}},774704:(e,t,a)=>{a.d(t,{io:()=>eu,pc:()=>eg,VR:()=>ef});var i=a(406029),r=a(643611),o=a(246139),n=a(726626),s=a(455729),d=a(559871),l=a(433358),c=a(137781),p=a(660746),g=a(114291),m=a(249807),f=a(148339),u=a(999951),h=a(804050),x=a(894038),b=a(470636),T=a(275071),y=a(603789),_=a(569967),I=a(316643),w=a(387095),C=a(169367),v=a(439089),S=a(571145),j=a(349619),P=a(26732),R=a(338268),A=a(572210),O=a(902127);let B=e=>{let{originalTitleText:t,titleText:a,id:r,primaryImage:n,titleType:d,titleGenres:l,ratingsSummary:c,canRate:p}=e.titleData,{palette:{baseColor:m}}=(0,s.useContext)(I.ThemeContext),f=(0,g.A$)(),{titleMainLinkBuilder:u}=(0,j.ySo)(),{rating:h}=(0,I.useRatingsContext)(r),x=(0,w.K9)(h,"user"),b=(0,w.K9)(c?.aggregateRating,"imdb"),T=(0,R.H)({originalTitleText:t,titleText:a}),_=(0,C._)(y.n5.ratingButtonRatedAriaLabel,{rating:x||""}),B=(0,C._)(y.n5.ratingButtonUnratedAriaLabel,{titleName:T}),N=(0,C._)(y.n5.ratingPromptRateLabel),W=u({tconst:r,refSuffix:P.xf.TEXT}),G=u({tconst:r,refSuffix:P.xf.POSTER}),U=function(e){let t=[],{releaseYear:a,runtime:i,certificate:r}=e,o=(0,S.Q)(a,e.titleType?.canHaveEpisodes);return o&&t.push(o),i?.seconds&&t.push((0,v.a)(i.seconds,v.j.HOURS_MINUTES_EXPLICIT)),r?.rating&&t.push(r.rating),t}(e.titleData);return(0,i.jsxs)(E,{className:m,children:[(0,i.jsx)(k,{children:(0,i.jsx)(I.Poster,{imageProps:{imageModel:(0,A.o7)(n,T),imageType:d?.id,size:"xs"},dynamicWidth:!0,ariaLabel:T,href:G})}),(0,i.jsxs)(L,{children:[(0,i.jsx)(M,{href:W,titleTextClass:"prompt-title-text",typographyType:(T?.length??0)>65?`${(0,o.setTypographyType)("subtitle")}`:"",children:T}),U.length>0&&(0,i.jsx)(I.InlineList,{showDividers:!0,inline:!0,noWrap:!0,"data-testid":y.Y9.METADATA_LIST,children:U.map(e=>(0,i.jsx)(I.InlineListItem,{children:e},e))}),!!l&&l.genres.length>0&&(0,i.jsx)(I.InlineList,{showDividers:!0,inline:!0,noWrap:!0,"data-testid":y.Y9.GENRE_LIST,children:l.genres.map(e=>(0,i.jsx)(I.InlineListItem,{children:e.genre.text},`${e.genre.text}`))}),!!(b||p?.isRatable)&&(0,i.jsxs)(D,{"data-testid":y.Y9.RATING_ROW,children:[!!b&&(0,i.jsx)(I.RatingStar,{className:y.Y9.RATING_DISPLAY,formattedRating:b,maxRating:10}),!!p?.isRatable&&!!T&&!f&&(0,i.jsx)(O.I,{title:{id:r,titleText:T,canRate:p.isRatable},ratingTriggerComponent:({onUserRatingClick:e})=>(0,i.jsx)($,{ariaLabelRated:_,ariaLabelUnrated:B,formattedRating:x,className:b?void 0:"standalone-star",onClick:e,rateLabel:N})})]})]})]})},k=l.default.div.withConfig({componentId:"sc-ce965b08-0"})(["width:4.5rem;"]),E=l.default.div.withConfig({componentId:"sc-ce965b08-1"})(["display:flex;"," margin-bottom:",";margin-top:",";max-width:100%;padding-left:",";padding-right:",";","{padding-left:0;padding-right:0;margin-top:0;}&.base{","}&.baseAlt{","}"],(0,o.setTypographyType)("bodySmall"),o.spacing.s,o.spacing.xxs,o.spacing.s,o.spacing.s,o.mediaQueries.breakpoints.above.m,(0,o.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color"),(0,o.setPropertyToColorVar)("color","ipt-on-baseAlt-textSecondary-color")),L=l.default.div.withConfig({componentId:"sc-ce965b08-2"})(["display:flex;flex-direction:column;padding-left:",";overflow:hidden;"],o.spacing.s),M=(0,l.default)(I.Title).withConfig({componentId:"sc-ce965b08-3"})(["margin-bottom:",";padding:0;"," .prompt-title-text{max-height:7.4rem;}"],o.spacing.xxs,e=>(0,l.css)(["",""],e.typographyType)),D=l.default.div.withConfig({componentId:"sc-ce965b08-4"})([""," .standalone-star{padding:0;min-width:0;}"],(0,o.setTypographyType)("body")),$=(0,l.default)(I.RateButton).withConfig({componentId:"sc-ce965b08-5"})(["height:fit-content;"]);var N=a(595658),W=a(318696);let G=(0,n.Ay)`
    fragment BaseTitlePrompt__Trailer on Title {
        id
        latestTrailer @skip(if: $isProPage) {
            id
        }
    }
`,U=({data:e})=>{let t=(0,d.tz)(),{videoSingleLinkBuilder:a}=(0,j.ySo)(),r=e?.latestTrailer?.id,o=r?a({viconst:r,refSuffix:P.xf.TRAILER}):void 0;return o?(0,i.jsx)(I.SecondaryButton,{width:"full-width",preIcon:"play-arrow",href:o,"data-testid":y.Y9.TRAILER,children:t.formatMessage(y.n5.trailer)}):null};var Y=a(925197);let z=({titleId:e})=>e?(0,i.jsx)(Y.O,{titleId:e}):null;var Q=a(956714),V=a(305068);let F=({titleId:e,category:t,watchOptions:a,refMarker:r})=>{let o=t.toUpperCase().replace("IMDB","IMDb"),n=(0,Q.S)();return(0,i.jsxs)(X,{"data-testid":"watchoptionscategory-container",children:[(0,i.jsx)(Z,{"data-testid":`${o}-title`,children:o}),(0,i.jsx)(I.List,{"data-testid":`${o}-list`,children:!!e&&a.map(a=>{let o=n({titleId:e,watchOption:a,refMarker:r}),s="shw"===a.provider.refTagFragment?a.title.value:a.provider.name.value,d=a.provider?.logos?.icon;return(0,i.jsx)(J,{...o,children:(0,i.jsxs)(ee,{children:[!!d?.url&&!!d?.width&&!!d?.height&&(0,i.jsx)(et,{imageModel:{caption:s,url:d.url,maxWidth:d.width,maxHeight:d.height},size:50}),(0,i.jsxs)(ea,{children:[(0,i.jsx)(ei,{children:s}),(0,i.jsx)(er,{children:a.description?.value})]})]})},`${t}-${a.link}`)})})]})},H=({titleId:e,watchOptionsCategories:t,isLoading:a,refMarker:r,preferredProviderIds:o=[]})=>{let n=(0,d.tz)(),{organizedWatchOptions:s}=(0,V._)({watchOptionsCategories:t||[],preferredProviderIds:o});return a?(0,i.jsx)(K,{"data-testid":"loader-container",children:(0,i.jsx)(I.Loader,{})}):t&&0!==t.length?(0,i.jsx)(i.Fragment,{children:s.map(t=>(0,i.jsx)(F,{titleId:e,category:t.categoryName.value,watchOptions:t.watchOptions,refMarker:r},t.categoryName.value))}):(0,i.jsx)(eo,{title:n.formatMessage({id:"error_emptyStates_watchOptions_title",defaultMessage:"Watch Options are currently unavailable"}),message:n.formatMessage({id:"error_common_refreshOrTryAgain",defaultMessage:"Please refresh the page or try again later."})})},q=(0,n.Ay)`
    fragment WatchOptionCategories on CategorizedWatchOptions {
        categoryName {
            value
            language
        }
        watchOptions {
            title {
                value
                language
            }
            link(platform: WEB)
            shortTitle {
                value
                language
            }
            description {
                value
                language
            }
            provider {
                id
                name {
                    value
                    language
                }
                logos {
                    icon {
                        url
                        height
                        width
                    }
                }
                refTagFragment
            }
        }
    }
`;H.fragments={watchOptionsCategories:q};let K=l.default.div.withConfig({componentId:"sc-5723370a-0"})(["align-items:flex-start;display:flex;height:100%;margin:3rem 0;justify-content:center;"]),X=l.default.div.withConfig({componentId:"sc-5723370a-1"})(["",""],(0,o.setTypographyType)("body")),Z=l.default.div.withConfig({componentId:"sc-5723370a-2"})([""," "," text-transform:none;font-size:13px;margin:0;padding:13px 0 7px 15px;","{padding:13px 0 7px;}"],(0,o.setTypographyType)("overline"),(0,o.setPropertyToColorVar)("color","ipt-on-baseAlt-accent1-color"),o.mediaQueries.breakpoints.above.m),J=(0,l.default)(I.ListItem).withConfig({componentId:"sc-5723370a-3"})(["&:first-of-type{border-top:1px solid rgba(",",0.1);}border-bottom:1px solid rgba(",",0.1);height:4rem;","{padding:0;}"],(0,o.getColorVarValue)("ipt-base-rgb"),(0,o.getColorVarValue)("ipt-base-rgb"),o.mediaQueries.breakpoints.above.m),ee=l.default.div.withConfig({componentId:"sc-5723370a-4"})(["display:flex;"]),et=(0,l.default)(I.PhotoImage).withConfig({componentId:"sc-5723370a-5"})(["min-width:","px;margin-top:auto;margin-bottom:auto;margin-right:0.5rem;border-radius:0.25rem;"],50),ea=l.default.div.withConfig({componentId:"sc-5723370a-6"})(["margin-top:auto;margin-bottom:auto;"]),ei=l.default.div.withConfig({componentId:"sc-5723370a-7"})(["",""],(0,o.setTypographyType)("subtitle")),er=l.default.div.withConfig({componentId:"sc-5723370a-8"})([""," "," ","{max-width:260px;}"],(0,o.setPropertyToColorVar)("color","ipt-on-baseAlt-textHint-color"),(0,o.setTypographyType)("bodySmall"),o.mediaQueries.breakpoints.above.m),eo=(0,l.default)(h.W).withConfig({componentId:"sc-5723370a-9"})([""," background:initial;"],(0,o.setTypographyType)("body"));var en=a(624340),es=a(509842),ed=a(70269);let el=(0,n.Ay)`
    fragment BaseTitlePrompt__WatchOptions on Title {
        id
        watchOptionsByCategory(location: $location) @skip(if: $isProPage) {
            categorizedWatchOptionsList {
                ...WatchOptionCategories
            }
        }
    }
    ${q}
`,ec=({data:e})=>{let{value:t}=(0,P.fQ)(),a=e?.user?.preferredStreamingProviders?(0,ed.Z)({preferredStreamingProviders:e.user.preferredStreamingProviders}):[],r=(0,es.O)({preferredServiceIds:a});if(!e)return null;let o=e.watchOptionsByCategory?.categorizedWatchOptionsList,n=o&&o.length>0;return(0,i.jsxs)(i.Fragment,{children:[!!r&&(0,i.jsx)(ep,{refSuffix:[P.xf.BUTTON],"data-testid":y.Y9.SET_PREFERRED_SERVICES,preferredServicesIds:a}),!!n&&(0,i.jsx)(H,{titleId:e.id,watchOptionsCategories:o,preferredProviderIds:a,refMarker:{prefix:t}})]})},ep=(0,l.default)(en.A).withConfig({componentId:"sc-b077d543-0"})(["margin:"," 0;"],o.spacing.xxs),eg=(0,n.Ay)`
    fragment BaseTitlePromptShared on Title {
        id
        plot {
            plotText {
                plainText
            }
        }
        productionStatus(useEntitlement: false) {
            currentProductionStage {
                id
                text
            }
        }
        ...BaseTitlePrompt__Track
        ...BaseTitlePrompt__Trailer
        ...BaseTitlePrompt__WatchOptions
    }
    ${G}
    ${el}
    ${W.r}
`,em=(0,n.Ay)`
    query Base_Title_Prompt(
        $id: ID!
        $location: WatchOptionsLocation
        $isProPage: Boolean!
        $includeUserPreferredServices: Boolean! = false
        $includeBoxOfficeData: Boolean!
    ) {
        title(id: $id) {
            ...BaseTitlePromptShared
        }
        boxOffice: title(id: $id) @include(if: $includeBoxOfficeData) {
            ...Title_BoxOffice
        }
        user @include(if: $includeUserPreferredServices) {
            ...UserPreferredServices
        }
    }
    ${eg}
    ${b.PA}
    ${c.P}
`,ef=({titleId:e,pause:t=!1,queryOverride:a})=>{let i=(0,f.S4)(),r=(0,g.A$)(),o=(0,p.DB)(),n=!r&&o,s=r&&o,[d,l]=(0,m.j)({query:em,variables:{id:e,location:i,isProPage:r,includeUserPreferredServices:n,includeBoxOfficeData:s},context:{serverSideCacheable:!1,personalized:r||n},pause:t,...a});return[d,l]},eu=({title:e,baseTitlePromptData:t,onClose:a,isOpen:o,queryOverride:n,contentOverride:s,actionOverride:l})=>{let c=(0,d.tz)(),p=(0,g.A$)(),[m,f]=ef({titleId:e?.id||"",pause:!!t||!e||!o,queryOverride:n});if((0,T.c)(o),!e||!e.titleText?.text)return null;let u=t?.title??m.data?.title,b=t?.user??m.data?.user,I=m.data?.boxOffice,w=m.fetching,C=m.error,v=u?.productionStatus?.currentProductionStage.id,S=u?.productionStatus?.currentProductionStage.text,j=v&&S&&v!==y.xu;return(0,i.jsx)(eT,{onCloseClicked:a,baseColor:p?"base":"baseAlt",isOpen:o,closePromptLabel:c.formatMessage(y.n5.closePrompt),children:(0,i.jsxs)(eh,{children:[(0,i.jsx)(B,{titleData:e}),!!w&&(0,i.jsx)(x.QA,{height:"feature"}),!w&&(0,i.jsxs)(i.Fragment,{children:[!!u?.plot?.plotText?.plainText&&(0,i.jsx)(eb,{children:u.plot.plotText.plainText}),!!j&&(0,i.jsx)(ey,{"data-testid":y.Y9.PRODUCTION_STATUS,children:S}),!!s&&s(m?.data||{}),!!p&&!!I&&(0,i.jsx)(N.w,{data:I}),(0,i.jsxs)(ex,{children:[!l&&!p&&!!u&&(0,i.jsx)(U,{data:u}),!!p&&(l?l(m?.data||{}):(0,i.jsx)(_.t,{title:e})),!p&&(0,i.jsx)(z,{titleId:e.id}),!!p&&!!u&&(0,i.jsx)(W.U,{data:u}),!!l&&!p&&l(m?.data||{})]}),!p&&!!u&&(0,i.jsx)(ec,{data:{...u,user:b}})]}),!w&&!!C&&(0,i.jsx)(h.W,{title:c.formatMessage({id:"error_common_sorryTryAgain",defaultMessage:"Sorry, there was an error. Please try again."}),displayType:"compact",action:(0,i.jsx)(r.TextLink,{onClick:()=>f(),text:c.formatMessage({id:"common_buttons_retry",defaultMessage:"Try again"}),"data-testid":y.Y9.RETRY})})]})})},eh=l.default.div.withConfig({componentId:"sc-81b752c4-0"})(["padding-bottom:",";"],o.spacing.l),ex=l.default.div.withConfig({componentId:"sc-81b752c4-1"})(["display:flex;margin-bottom:",";padding-left:",";padding-right:",";","{padding-left:0;padding-right:0;}& > :nth-child(1):not(:last-child){margin-right:",";}"],o.spacing.xs,o.spacing.s,o.spacing.s,o.mediaQueries.breakpoints.above.m,o.spacing.xs),eb=l.default.div.withConfig({componentId:"sc-81b752c4-2"})([""," margin-bottom:",";padding-left:",";padding-right:",";","{padding-left:0;padding-right:0;}"],(0,u.I)(4),o.spacing.s,o.spacing.s,o.spacing.s,o.mediaQueries.breakpoints.above.m),eT=(0,l.default)(r.Prompt).withConfig({componentId:"sc-81b752c4-3"})(["",""],(0,o.setTypographyType)("bodySmall")),ey=l.default.div.withConfig({componentId:"sc-81b752c4-4"})(["margin:",";","{margin-left:0;margin-right:0;}"],o.spacing.s,o.mediaQueries.breakpoints.above.m)},907918:(e,t,a)=>{a.d(t,{AB:()=>m,DC:()=>g,Di:()=>f,kB:()=>p,sn:()=>l});var i=a(559871);let r={id:"title_main_boxoffice_estimated",defaultMessage:"{budget} (estimated)"},o={id:"title_main_boxoffice_budget",defaultMessage:"Budget"},n={id:"title_main_boxoffice_grossdomestic",defaultMessage:"Gross US & Canada"},s={id:"title_main_boxoffice_openingweekenddomestic",defaultMessage:"Opening weekend US & Canada"},d={id:"title_main_boxoffice_cumulativeworldwidegross",defaultMessage:"Gross worldwide"},l=(e,t,a)=>{let i=Number.isInteger(t)?{maximumFractionDigits:0}:{};return e.formatNumber(t,{style:"currency",currency:a,...i})},c=(e,t)=>{let a=(0,i.tz)();if(e&&t)return l(a,e,t)},p=e=>{let t=(0,i.tz)(),a=c(e?.budget.amount,e?.budget.currency);if(a)return{label:o,props:{listContent:[{text:t.formatMessage(r,{budget:a})}],"data-testid":"title-boxoffice-budget"}}},g=e=>{let t=c(e?.total.amount,e?.total.currency)??"";if(e)return{label:n,props:{listContent:[{text:t}],"data-testid":"title-boxoffice-grossdomestic"}}},m=e=>{let t=(0,i.tz)(),a=c(e?.gross.total.amount,e?.gross.total.currency)??"";if(e)return{label:s,props:{listContent:[{text:a},{text:t.formatDate(e?.weekendEndDate,{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"})}],"data-testid":"title-boxoffice-openingweekenddomestic"}}},f=e=>{let t=c(e?.total.amount,e?.total.currency)??"";if(e)return{label:d,props:{listContent:[{text:t}],"data-testid":"title-boxoffice-cumulativeworldwidegross"}}}}}]);