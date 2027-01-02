(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6800,76655],{4508:(e,t,a)=>{"use strict";a.d(t,{K:()=>l,D:()=>r});var s=a(406029),i=a(726626);a(455729);var o=a(399233);let n=({data:e})=>{if(!e)return null;let t={id:e.id,titleType:e?.titleType?.id,canHaveEpisodes:e?.titleType?.canHaveEpisodes};return(0,s.jsx)(o.A,{...t})},r=(0,i.Ay)`
    fragment TitleContribution on Title {
        id
        titleType {
            id
            canHaveEpisodes
        }
    }
`,l={component:function(e){return(0,s.jsx)(n,{...e})},fragment:{name:"TitleContribution",gql:r}}},93507:(e,t,a)=>{"use strict";a.d(t,{$H:()=>f,Bk:()=>D,E5:()=>m,El:()=>w,Ew:()=>h,H7:()=>n,IX:()=>b,LZ:()=>E,MR:()=>u,Ng:()=>Y,O5:()=>R,QY:()=>d,RU:()=>I,SV:()=>_,UB:()=>A,Xv:()=>k,_o:()=>j,c8:()=>O,e8:()=>S,gQ:()=>y,jz:()=>N,kD:()=>T,ml:()=>C,mr:()=>c,of:()=>v,ok:()=>g,pk:()=>$,u_:()=>l,uk:()=>L,v8:()=>x,xB:()=>P,y$:()=>M,yH:()=>p,z3:()=>r});var s=a(202790),i=a(349619),o=a(26732);let n=(e,t)=>{let{nameAwardsLinkBuilder:a,titleAwardsLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_subNav_awards_link",defaultMessage:"Awards"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavAwardNominations||e.subNavAwardNominations?.total>0}},r=e=>{let{nameBioLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_subNav_biography_link",defaultMessage:"Biography"},href:(a,s,i)=>t({nconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>!!e?.subNavBio?.id}},l=(e,t)=>{let{nameExternalSitesLinkBuilder:a,titleExternalSitesLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_subNav_externalSites_link",defaultMessage:"External sites"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavExternalLinks||e?.subNavExternalLinks?.total>0}},d=e=>{let{searchCommonLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_subNav_creditedWith_link",defaultMessage:"Credited With"},href:(a,s,i)=>t({refSuffix:i??o.xf.EMPTY,query:{name:e}}),hasDataFunction:()=>!0}},c=(e,t)=>{let{nameNewsLinkBuilder:a,titleNewsLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_subNav_news_link",defaultMessage:"News"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavNews||e?.subNavNews?.total>0}},p=e=>{let{nameOtherWorksLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_subNav_otherWorks_link",defaultMessage:"Other works"},href:(a,s,i)=>t({nconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavOtherWorks||e?.subNavOtherWorks?.total>0}},f=e=>{let{namePublicityLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_subNav_publicity_link",defaultMessage:"Publicity listings"},href:(a,s,i)=>t({nconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavPublicityListings||e?.subNavPublicityListings?.total>0}},u=(e,t)=>{let{nameMediaIndexLinkBuilder:a,titleMediaIndexLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_subNav_photos_link",defaultMessage:"Photos"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavImages||e?.subNavImages?.total>0}},g=(e,t)=>{let{nameTriviaLinkBuilder:a,titleTriviaLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_trivia",defaultMessage:"Trivia"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavTrivia||e?.subNavTrivia?.total>0}},m=e=>{let{nameFaqLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_name_faq",defaultMessage:"FAQ"},href:(a,s,i)=>t({nconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavFaqs?.total>0,hideOnEmptyData:!0}},x=e=>({text:{id:"common_subNav_contactInfo_link",defaultMessage:"Contact info"},href:()=>`https://pro.imdb.com/name/${e}/`,hasDataFunction:()=>!0}),h=(e,t)=>{let{nameVideoGalleryLinkBuilder:a,titleVideoGalleryLinkBuilder:n}=(0,i.ySo)();return{text:{id:"common_subNav_videos_link",defaultMessage:"Videos"},href:(i,r,l)=>e===s.PageType.NAME?a({nconst:t,refSuffix:l??o.xf.EMPTY}):n({tconst:t,refSuffix:l??o.xf.EMPTY}),hasDataFunction:e=>!e?.subNavVideos||e?.subNavVideos?.total>0}},y=e=>{let{titleFullCreditsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_subnav_fullCreditsLink",defaultMessage:"Cast & crew"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavCredits?.total>0}},b=e=>{let{titleTriviaLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_trivia",defaultMessage:"Trivia"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavTrivia?.total>0}},T=e=>{let{titleTaglinesLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_taglinesLink",defaultMessage:"Taglines"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavTaglines?.total>0}},S=e=>{let{titlePlotLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_plotLink",defaultMessage:"Plot"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavPlots?.total>0}},E=e=>{let{titleKeywordsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_keywordsLink",defaultMessage:"Keywords"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavKeywords?.total>0}},v=e=>{let{titleParentalGuideLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_parentsGuide_label",defaultMessage:"Parents guide"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavParentsGuide?.guideItems?.total>0}},_=e=>{let{titleReleaseInfoLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_releaseDatesLink",defaultMessage:"Release dates"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavReleaseDates?.total>0}},w=e=>{let{titleCompanyCreditsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_companyCreditsLink",defaultMessage:"Company credits"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavCompanyCredits?.total>0}},I=e=>{let{titleLocationsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_filmingProductionLink",defaultMessage:"Filming & production"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavFilmingLocations?.total>0||e?.subNavProductionDates?.total>0||e?.subNavFilmingDates?.total>0}},D=e=>{let{titleTechnicalSpecsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"common_tech_specs_heading_short",defaultMessage:"Tech specs"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavTechnicalSpecifications?.aspectRatios>0||e?.subNavTechnicalSpecifications?.cameras>0||e?.subNavTechnicalSpecifications?.colorations?.total>0||e?.subNavTechnicalSpecifications?.filmLengths?.total>0||e?.subNavTechnicalSpecifications?.laboratories?.total>0||e?.subNavTechnicalSpecifications?.negativeFormats?.total>0||e?.subNavTechnicalSpecifications?.printedFormats?.total>0||e?.subNavTechnicalSpecifications?.processes?.total>0||e?.subNavTechnicalSpecifications?.soundMixes?.total>0}},M=e=>{let{titleExternalSitesLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_externalSitesLink",defaultMessage:"External sites"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavExternalLinks?.total>0}},N=e=>{let{titleGoofsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_goofsLink",defaultMessage:"Goofs"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavGoofs?.total>0}},C=e=>{let{titleCrazyCreditsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_crazyCreditsLink",defaultMessage:"Crazy credits"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavCrazyCredits?.total>0}},P=e=>{let{titleQuotesLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_quotesLink",defaultMessage:"Quotes"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavQuotes?.total>0}},j=e=>{let{titleAlternateVersionsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_alternateVersionsLink",defaultMessage:"Alternate versions"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavAlternateVersions?.total>0}},R=e=>{let{titleConnectionsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_connectionsLink",defaultMessage:"Connections"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavConnections?.total>0}},A=e=>{let{titleSoundtrackLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_soundTracksLink",defaultMessage:"Soundtracks"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavSoundtrack?.total>0}},$=e=>{let{titleFaqLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_faqLink",defaultMessage:"FAQ"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavFaqs?.total>0}},k=e=>{let{titleUserReviewsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_userReviewsLink",defaultMessage:"User reviews"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavReviews?.total>0}},L=e=>{let{titleUserRatingsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_userRatingsLink",defaultMessage:"User ratings"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavRatings?.aggregateRating}},Y=e=>{let{titleExternalReviewsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_externalReviewsLink",defaultMessage:"External reviews"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavExternalReviews?.total>0}},O=e=>{let{titleCriticReviewsLinkBuilder:t}=(0,i.ySo)();return{text:{id:"title_main_hero_allTopics_metacriticReviewsLink",defaultMessage:"Metacritic reviews"},href:(a,s,i)=>t({tconst:e,refSuffix:i??o.xf.EMPTY}),hasDataFunction:e=>e?.subNavMetacritic?.metascore}}},162901:(e,t,a)=>{"use strict";a.d(t,{H:()=>o});var s=a(202790),i=a(253868);function o(e,t,a,o,n){let r=o?o.toLowerCase():a.toLowerCase();if(t===s.PageType.TITLE)return e.formatMessage(i.vZ,{section:r});let l=n?i.Vo:i.cs;return e.formatMessage(l,{section:r})}},218905:(e,t,a)=>{"use strict";a.d(t,{S:()=>n,e:()=>r});var s=a(789968),i=a(81378),o=a(692775);function n(e){let t=e.closest(`.${o.Ns}`)?.parentElement?.previousElementSibling,a=t?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')??[];a.length>0&&a[a.length-1].focus({preventScroll:!0})}let r=()=>{let e=(0,s.pm)();return(t,a,s)=>{e({pageAction:s?`${i.t2.SPOILERS}-${i.t2.SEE_ALL}`:i.t2.SEE_ALL,refMarkerString:`${t}${a?`-${a.replaceAll("_","-")}`:""}-${s?"spoiler-see-all":"see-all"}`})}}},253868:(e,t,a)=>{"use strict";a.d(t,{Vo:()=>n,cs:()=>o,k:()=>s,ro:()=>i,vZ:()=>r});let s={id:"common_subpages_contributeAction",defaultMessage:"Be the first to contribute."},i={id:"common_learnMore",defaultMessage:"Learn more"},o={id:"common_subpages_name_contributePrompt",defaultMessage:"It looks like we don't have any {section} for this person yet."},n={id:"common_subpages_ownPage_name_contributePrompt",defaultMessage:"It looks like we don't have any of your {section} yet."},r={id:"common_subpages_title_contributePrompt",defaultMessage:"It looks like we don't have any {section} for this title yet."}},387549:(e,t,a)=>{"use strict";a.d(t,{Ay:()=>u,LK:()=>g,hi:()=>m});var s=a(406029);a(455729);var i=a(559871),o=a(815783),n=a(901425),r=a(30750),l=a(82120),d=a(190870),c=a(626716),p=a(837456),f=a(817751);let u=e=>{let{nameData:t,canonicalPath:a=r.Mk.NAME_MAIN,additionalKeywords:c,subPageTitle:u,pageTitleOverride:x}=e,h=(0,i.tz)(),y=(0,o._8)().context,b=t?.meta?.canonicalId??"",T=(0,l.PZ)(a,{nconst:b}),S=(0,n.h)(T);if(!t)return null;let E=x??g({data:t,subPageTitle:u}),v=(0,p.f)(t),_=e.subPageDescriptionString?[E,e.subPageDescriptionString].filter(e=>!!e).join(" - "):v,w=(0,f.d)({data:t,pageSpecificMetaData:e.structuredData,requestContext:y}),I=m({nameData:t,intl:h}),D=[t.nameText?.text,u];return c&&(D=D.concat(c.split(", "))),D=D.filter(Boolean),(0,s.jsx)(d.$g,{title:E,canonicalUrl:a?T:void 0,description:_,image:t?.primaryImage,structuredData:w,openGraphData:I,keywords:0!==D.length?D.join(", "):void 0,noIndex:t.searchIndexing?.disableIndexing,hrefLangEntries:S})};function g({data:e,subPageTitle:t,appendImdbTag:a=!0,isProPage:s=!1}){let i=s?"IMDbPro":"IMDb",o=s?` | ${i}`:` - ${i}`;if(e?.nameText?.text&&t){let s=`${e.nameText.text} - ${t}`;return a&&(s+=o),s}if(e?.nameText?.text){let t=`${e.nameText.text}`;return a&&(t+=o),t}return a?i:""}function m({nameData:e,intl:t,isProPage:a=!1}){let s,i=c.p.Profile,o=g({data:e,appendImdbTag:!1,isProPage:a}),n=e.professions?.map(e=>e.profession?.text),r=[o,n?.filter(Boolean).join(", ")].filter(Boolean).join(" | ")||void 0,l=e?.knownForV2?.credits.map(e=>e.title),d=l?.map(e=>e.titleText?.text).filter(Boolean).join(", ");if(t&&d){let e=t.formatMessage({id:"name_page_metadata_known_for",defaultMessage:"Known for: "});s=`${e}${d}`}return{type:i,enhancedTitle:r,enhancedDescription:s}}},432830:(e,t,a)=>{"use strict";a.d(t,{$:()=>i,Q:()=>o});var s=a(572802);let i=(0,s.J1)`
    fragment EpisodesWidget on Episodes {
        seasons {
            number
        }
        years {
            year
        }
        totalEpisodes: episodes(first: 0) {
            total
        }
        unknownSeasonEpisodes: episodes(
            filter: { includeSeasons: ["unknown"] }
            first: 0
        ) {
            total
        }
        topRated: episodes(first: 1, sort: { by: RATING, order: DESC }) {
            edges {
                node {
                    ratingsSummary {
                        aggregateRating
                    }
                }
            }
        }
    }
`,o=(0,s.J1)`
    fragment EpisodesWidget_EpisodeDetails on Title {
        id
        titleText {
            text
        }
        originalTitleText {
            text
        }
        releaseDate {
            day
            month
            year
        }
        plot {
            plotText {
                plainText
            }
        }
        ratingsSummary {
            aggregateRating
            voteCount
        }
        canRate {
            isRatable
        }
        series {
            episodeNumber {
                episodeNumber
                seasonNumber
            }
        }
        primaryImage {
            url
            width
            height
            caption {
                plainText
            }
        }
    }
`},438994:(e,t,a)=>{"use strict";a.d(t,{A:()=>u,N:()=>f});var s=a(406029),i=a(316643);a(455729);var o=a(559871),n=a(534431),r=a(72915),l=a(26732),d=a(253868),c=a(534828),p=a(162901);let f=({pageTitle:e,categoryTitle:t,contributionSection:a,helpSection:f,editUrlOverride:u,isOwnPage:g})=>{let m=(0,o.tz)(),{makeRefMarker:x}=(0,l.fQ)(),{pageType:h,pageConst:y}=(0,r.y)(),b=u??`${(0,n.Ki)()}/updates?ref_=${x([l.xf.CONTRIBUTION,l.xf.EDIT])}&edit=legacy%2F${h}%2F${y}%2F${a||""}`,T=(0,p.H)(m,h,e,t,g),S=m.formatMessage(d.k),E=m.formatMessage(d.ro);return(0,s.jsx)(c.L,{mainMessageText:T,contributionComponent:(0,s.jsx)(i.TextLink,{text:S,href:b,inline:!0}),secondaryComponent:f?(0,s.jsx)(i.TextLink,{text:E,href:`${(0,n.Ki)()}/updates/guide/${f}?ref_=${x(l.xf.EMPTY_MESSAGE)}`,inline:!0}):void 0})},u=f},441848:(e,t,a)=>{"use strict";a.d(t,{$:()=>r});var s=a(560449),i=a.n(s),o=a(455729),n=a(249807);let r=({query:e,queryContext:t,queryVariables:a,maxPagesToFetch:s,onDataReceived:r,onError:l,onFetching:d,pathToPageInfo:c,triggerRequest:p})=>{let[f,u]=(0,o.useState)(!1),[g,m]=(0,o.useState)(a),[x,h]=(0,o.useState)(0),[{data:y,error:b,fetching:T}]=(0,n.j)({query:e,variables:g,context:t,pause:!p&&!f});(0,o.useEffect)(()=>{m(a)},[a.after]),(0,o.useEffect)(()=>{if(T)d&&d();else if(y){let{hasNextPage:e,endCursor:t}=i()(y,c)??{},a=x+1,o="number"==typeof s&&a===s;e&&!o?(m({...g,after:t}),u(!0)):u(!1),h(a),r(y,!e)}else b&&(l&&l(b,g.after),u(!1))},[y,b,T])}},534828:(e,t,a)=>{"use strict";a.d(t,{L:()=>n});var s=a(406029),i=a(246139);a(455729);var o=a(433358);let n=({mainMessageText:e,contributionComponent:t,secondaryComponent:a})=>(0,s.jsxs)(r,{children:[(0,s.jsxs)("p",{children:[e,!!t&&(0,s.jsxs)(s.Fragment,{children:[" ",t]})]}),!!a&&(0,s.jsx)(s.Fragment,{children:a})]}),r=o.default.article.withConfig({componentId:"sc-a750b45a-0"})(["margin:0 ",";"],(0,i.getSpacingVar)("ipt-pageMargin"))},691536:(e,t,a)=>{"use strict";a.d(t,{Ay:()=>l});var s=a(406029);a(455729);var i=a(82120),o=a(180744),n=a(581533);let r=(e,t,a)=>{let s=/ref_=([^&]*)$/.test(a)?`${a}_${e}`:a;return(0,i.Py)((0,i.cQ)(s,"site",t,!0),"mobile"===t?window.location.href:(0,n.HB)(),!0)},l=({component:e})=>{let t=e.props.href,a={contributeButton:e,contributeUrl:r("fo","web",t),iframeClassName:"contribute-edit-iframe",smallBreakpointAction:()=>{let e=r("mobile","mobile",t);window.open(e,"_self")}};return(0,s.jsx)(o.A,{...a})}},692775:(e,t,a)=>{"use strict";a.d(t,{Ns:()=>x,Ay:()=>h});var s=a(406029),i=a(246139),o=a(455729),n=a(559871),r=a(433358),l=a(309494),d=a(75828),c=a.n(d),p=a(26732),f=a(218905),u=a(849875);let g=(0,r.default)(u.A).withConfig({componentId:"sc-e2b012eb-0"})(["display:inline-block;button{padding:0;}"]);var m=a(884796);let x="pagination-container",h=e=>{let t=(0,n.tz)(),[a,i]=(0,o.useState)(!1),{onDataReceived:r,total:d,fetched:c,pageSize:p,paginationType:f="both",onError:u}=e,g=()=>{u?.(),i(!0)},h=e=>{r(e),i(!1)},S="single-page"===f||"both"===f?(0,s.jsx)(m.A,{...e,onError:g,onDataReceived:h}):null,E=null;return(("all-results"===f||"both"===f||"auto-load-all"===f)&&(E=(0,s.jsx)(T,{...e,onDataReceived:h,onError:g,hide:void 0!==d&&d-c<=p,autoLoadAll:"auto-load-all"===f})),S||E)?(0,s.jsx)(l.A,{name:"Feature::Pagination",children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(b,{className:x,children:[S,E]}),!!a&&(0,s.jsx)(y,{children:t.formatMessage({id:"error_common_fetching_data_sorryTryAgain",defaultMessage:"Sorry, there was an error fetching more data. Please try again."})})]})}):null},y=r.default.div.withConfig({componentId:"sc-214bbbd5-0"})(["color:",";"],(0,i.getColorVar)("ipt-on-base-accent3-color")),b=r.default.div.withConfig({componentId:"sc-214bbbd5-1"})(["display:flex;flex-direction:row;gap:",";margin:"," 0;"],i.spacing.s,i.spacing.xs),T=(0,r.default)(({className:e,query:t,queryContext:a,queryVariables:i,pathToPageInfo:o,onDataReceived:r,onError:l,categoryId:d,autoLoadAll:u,spoilers:m=!1})=>{let x=(0,n.tz)(),{value:h}=(0,p.fQ)(),y=(0,f.e)();return(0,s.jsx)(g,{className:c()(`chained-see-more-button${d?`-${d}`:""}`,e),label:x.formatMessage({id:"common_buttons_see_all",defaultMessage:"See all"}),query:t,queryVariables:i,queryContext:a??{serverSideCacheable:!0,personalized:!1},onDataReceived:r,onError:l,onTrigger:e=>{(0,f.S)(e.target),y(h,d,m)},pathToPageInfo:o??"",autoLoadAll:u})}).withConfig({componentId:"sc-214bbbd5-2"})(["",""],e=>e.hide&&(0,r.css)(["display:none;"]))},706800:(e,t,a)=>{"use strict";a.d(t,{y:()=>O,A:()=>F});var s=a(406029),i=a(455729),o=a(399233),n=a(202790),r=a(72915),l=a(677852);let d=()=>(0,s.jsx)(l.y,{});var c=a(158098),p=a(238712);let f=({countriesOfOrigin:e,productionStatus:t})=>{let a=(0,p.tt)(e),i=(0,c.b)(t);return(0,s.jsxs)(s.Fragment,{children:[!!a&&(0,s.jsx)(p.Ay,{}),!i&&(0,s.jsx)(l.y,{})]})},u=({titleSidebarProps:e})=>{switch((0,r.y)().pageType){case n.PageType.TITLE:if(!e)return null;return(0,s.jsx)(f,{...e});case n.PageType.NAME:return(0,s.jsx)(d,{});case n.PageType.GALLERY:return(0,s.jsx)(l.y,{});default:return null}};var g=a(772966),m=a(228893),x=a(309494),h=a(252937),y=a(343581),b=a(316643),T=a(246139),S=a(75828),E=a.n(S),v=a(559871),_=a(433358),w=a(108969),I=a(26732),D=a(479551),M=a(570218),N=a(99297);let C=({links:e})=>{let t=(0,i.useRef)(null),a=(0,v.tz)(),{pageType:o,pageConst:l,subPageType:d}=(0,r.y)(),{value:c}=(0,I.fQ)(),p=o===n.PageType.TITLE,[{data:f,fetching:u,error:g}]=(0,w.E)({queryOptions:{query:p?N.N:N.e,variables:{pageConst:l},context:{serverSideCacheable:!0,personalized:!1}},ref:t,options:{disableAds:!0}});if(!e.length||!l)return null;let m=o===n.PageType.TITLE?a.formatMessage({id:"feature_moreFrom_title_header",defaultMessage:"More from this title"}):a.formatMessage({id:"feature_moreFrom_name_header",defaultMessage:"More from this person"});return(0,s.jsxs)(P,{baseColor:"base","data-testid":"more-from-section",children:[(0,s.jsx)(M.S,{title:m,"data-testid":"more-from-header"}),(0,s.jsxs)(j,{ref:t,children:[(0,s.jsxs)(b.InlineList,{showDividers:!0,children:[!!u&&(0,s.jsx)(b.Loader,{}),!u&&!!g&&(0,s.jsx)($,{}),!u&&!g&&e.map((e,t)=>{let i=f&&e.hasDataFunction(f?.[o]),n=i||!i&&!e.hideOnEmptyData,r=e.href(l,o,{t:I.xf.SEE_ALL,n:t+1});return n?(0,s.jsx)(b.InlineListItem,{children:(0,s.jsx)(A,{text:a.formatMessage(e.text),href:r,className:E()({"more-from-link-no-data":!i}),"data-testid":"more-from-item"})},t):null})]}),o===n.PageType.NAME&&d===n.SubPageType.BIO&&(0,s.jsx)(R,{children:(0,s.jsx)(b.MetaDataListItem,{labelTitle:a.formatMessage({id:"name_bio_pro_link",defaultMessage:"View agent, publicist, legal and company contact details on IMDbPro"}),labelLink:`https://pro.imdb.com/name/${l}/?ref_=${c}_sa_4`,labelLinkType:"external"})})]})]})},P=(0,_.default)(b.PageSection).withConfig({componentId:"sc-1eacc17c-0"})(["","{&&{margin-bottom:",";}}"],T.mediaQueries.breakpoints.above.l,T.spacing.l),j=_.default.div.withConfig({componentId:"sc-1eacc17c-1"})(["margin:0 ",";"],(0,T.getSpacingVar)("ipt-pageMargin")),R=(0,_.default)(b.MetaDataList).withConfig({componentId:"sc-1eacc17c-2"})(["margin:"," 0;"],T.spacing.m),A=(0,_.default)(b.TextLink).withConfig({componentId:"sc-1eacc17c-3"})(["&&.more-from-link-no-data{",";}"],(0,T.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),$=(0,_.default)(D.D).withConfig({componentId:"sc-1eacc17c-4"})(["",";"],(0,T.setTypographyType)("body"));var k=a(387549),L=a(979582);let Y=({pageMetadata:e,entityMetadata:t})=>{let{pageType:a}=(0,r.y)(),i=a===n.PageType.NAME,o=a===n.PageType.TITLE;return(0,s.jsxs)(s.Fragment,{children:[!!i&&(0,s.jsx)(k.Ay,{nameData:t,subPageTitle:e?.subPageTitleString,canonicalPath:e?.canonicalPath,subPageDescriptionString:e?.descriptionString,additionalKeywords:e?.keywords,structuredData:e?.structuredData,pageTitleOverride:e?.pageTitleOverride}),!!o&&(0,s.jsx)(L.Ay,{titleData:t,subPageTitleString:e?.subPageTitleString,canonicalPath:e?.canonicalPath,canonicalQuery:e?.canonicalQuery,subPageDescriptionString:e?.descriptionString,subPageKeywords:e?.keywords,structuredData:e?.structuredData,noIndex:e?.noIndex,templateData:e?.templateData})]})},O=({pageMetadata:e,pageTitle:t,contentData:a,...i})=>(0,s.jsxs)(s.Fragment,{children:[!!a.entityMetadata&&(0,s.jsx)(Y,{entityMetadata:a.entityMetadata,pageMetadata:{...e,subPageTitleString:e?.subPageTitleString??t}}),(0,s.jsx)(h.o,{onlyShowInline40OnDesktop:!0,aboveTheFold:(0,s.jsx)(x.A,{name:"SubPageLayout::ATF",children:(0,s.jsx)(y.Ay,{backButtonProps:i.backButtonProps,title:t,entityMetadata:a.entityMetadata})}),belowTheFold:{mainColumn:(0,s.jsxs)(x.A,{name:"SubPageLayout::MainColumn",children:[i.children,(0,s.jsx)(g.z0,{onlyShowAtMediumMinusBreakpoints:!0,name:m.o.INLINE40,nasConfig:{classNames:[m.o.INLINE40_MAIN]}}),!!a.contributionData&&(0,s.jsx)(o.A,{...a.contributionData}),!!i.moreFromLinks&&(0,s.jsx)(C,{links:i.moreFromLinks})]}),sidebar:(0,s.jsx)(x.A,{name:"SubPageLayout::Sidebar",children:(0,s.jsx)(u,{...a.sidebarProps})})}})]}),F=O},715625:e=>{e.exports={watchedButton:"Item_watchedButton___G5pJ"}},719920:(e,t,a)=>{"use strict";a.d(t,{A:()=>eY});var s,i=a(406029),o=a(316643),n=a(246139),r=a(455729),l=a(559871),d=a(433358),c=a(72915),p=a(349619),f=a(26732);let u={id:"feature_episodes_title",defaultMessage:"Episodes"},g={id:"common_cta_addPlot",defaultMessage:"Add a plot"},m={id:"common_mostRecent",defaultMessage:"Most recent"},x={id:"common_title_topRated",defaultMessage:"Top-rated"},h={id:"feature_episodes_topRated_short",defaultMessage:"Top"},y={id:"feature_episodes_browseEpisodes",defaultMessage:"Browse episodes"},b={id:"common_season_count",defaultMessage:"{totalSeasons, plural, one {{totalSeasons} season} other {{totalSeasons} seasons}}"},T={id:"feature_episodes_years",defaultMessage:"{count} years"},S={id:"common_buttons_see_all",defaultMessage:"See all"},E={id:"common_season_episode_number",defaultMessage:"S{seasonNumber}.E{episodeNumber}"};var v=((s={}).HEADER="episodes-header",s.NEXT_EPISODE_DETAILS="episodes-next-details",s.CARDS_CONTAINER="episodes-cards-container",s.BROWSE_EPISODES="episodes-browse-episodes",s.TOP_RATED_CARD="episodes-top-rated-card",s.MOST_RECENT_CARD="episodes-most-recent-card",s.CARDS_CONTENT_LINK="episodes-cards-content-link",s.EPISODE_SEASONS="browse-episodes-season",s.EPISODES_WIDGET="episodes-widget",s.EPISODE_YEARS="browse-episodes-year",s);let _=new Date,w=new Date(_);w.setDate(w.getDate()-1);let I=new Date(_);I.setDate(I.getDate()-14);let D=_.getDate()+1,M=_.getMonth()+1,N=_.getFullYear(),C=_.getDate(),P=_.getMonth()+1,j=_.getFullYear();w.getDate(),w.getMonth(),w.getFullYear();let R=I.getDate(),A=I.getMonth()+1,$=I.getFullYear(),k="SEE_ALL",L=({seasons:e,years:t,topRated:a,totalEpisodes:s,unknownSeasonEpisodes:n})=>{var r,d,u,g;let{pageConst:m=""}=(0,c.y)(),{formatMessage:E}=(0,l.tz)(),{titleEpisodesLinkBuilder:_,searchTitleLinkBuilder:w}=(0,p.ySo)();if(0===e.length&&0===t.length)return null;let I=E(b,{totalSeasons:e.length}),D=1===e.length?(0,i.jsx)(o.TextButton,{href:_({tconst:m,query:{season:String(e[0].number)},refSuffix:{t:f.xf.SEASON,n:e[0].number}}),children:I}):(0,i.jsx)(q,{label:I,ariaLabel:I,value:"",id:v.EPISODE_SEASONS,onChange:e=>{let t=e===k?_({tconst:m,refSuffix:[f.xf.SEASON,f.xf.SEE_ALL]}):_({tconst:m,query:{season:e},refSuffix:{t:f.xf.SEASON,n:Number(e)}});window.open(t,"_self")},options:[{value:k,text:E(S)},...e.slice().reverse().map(e=>({value:String(e.number),text:String(e.number)}))],includeEmptyOption:!0}),M=1===t.length?(0,i.jsx)(o.TextButton,{href:_({tconst:m,query:{year:String(t[0].year)},refSuffix:{t:f.xf.YEAR,n:t[0].year}}),children:t[0].year}):(0,i.jsx)(q,{label:E(T,{count:t.length}),ariaLabel:E(T,{count:t.length}),value:"",id:v.EPISODE_YEARS,onChange:e=>{let t=e===k?_({tconst:m,refSuffix:[f.xf.YEAR,f.xf.SEE_ALL]}):_({tconst:m,query:{year:e},refSuffix:{t:f.xf.YEAR,n:Number(e)}});window.open(t,"_self")},options:[{value:k,text:E(S)},...t.slice().reverse().map(e=>({value:String(e.year),text:String(e.year)}))],includeEmptyOption:!0});return(0,i.jsxs)(Y,{"data-testid":v.BROWSE_EPISODES,children:[(0,i.jsx)(O,{children:E(y)}),(0,i.jsxs)(V,{children:[(r=a?.edges?.[0]?.node?.ratingsSummary??void 0,!!r?.aggregateRating&&(0,i.jsxs)(o.TextButton,{href:w({query:{series:m,view:"simple",count:"250",sort:"user_rating,desc"},refSuffix:f.xf.SEE_MORE}),children:[(0,i.jsx)(B,{children:E(h)}),(0,i.jsx)(F,{children:E(x)})]})),e.length>0&&(d=e.length,u=s?.total??0,g=n?.total??0,!!(0===u||Number.isNaN(u)||0===d||Number.isNaN(d))||!(u/d>375)&&!(g>375))&&D,t.length>0&&M]})]})},Y=d.default.div.withConfig({componentId:"sc-6ca864-0"})(["align-items:center;display:flex;flex-direction:row;","{flex-direction:column;align-items:flex-start;}"],n.mediaQueries.breakpoints.below.m),O=d.default.div.withConfig({componentId:"sc-6ca864-1"})(["",";margin-right:",";"],(0,n.setTypographyType)("overline"),n.spacing.s),F=d.default.span.withConfig({componentId:"sc-6ca864-2"})(["display:inline;","{display:none;}"],n.mediaQueries.breakpoints.below.s),B=d.default.span.withConfig({componentId:"sc-6ca864-3"})(["display:none;","{display:inline;}"],n.mediaQueries.breakpoints.below.s),V=d.default.div.withConfig({componentId:"sc-6ca864-4"})(["display:flex;flex-direction:row;","{margin-top:",";}"],n.mediaQueries.breakpoints.below.m,n.spacing.xxs),q=(0,d.default)(o.SimpleSelect).withConfig({componentId:"sc-6ca864-5"})(["",";"],(0,n.setPropertyToShapeVar)("border-radius","ipt-buttonRadius"));var Q=a(512918),z=a(249807),U=a(949632),W=a(532906),H=a(135141),K=a(465914),G=a(534431),X=a(824550),Z=a(338268),J=a(999951);let ee=({data:e,refTagSuffix:t})=>{let a=(0,K.Ul)("component_EpisodeCard"),{titleMainLinkBuilder:s}=(0,p.ySo)(),{makeRefMarker:n}=(0,f.fQ)(),r=(0,l.tz)(),d=t===f.xf.TOP,c="";try{e.releaseDate&&(c=(0,X.nC)(e.releaseDate,r))}catch(t){a.error("EpisodeCard: Failed to generate release date string",{error:t,titleId:e.id})}let u=(0,Z.H)(e);if(!u)return null;let h=d?r.formatMessage(x):r.formatMessage(m),y=r.formatMessage(g),b=r.formatMessage(E,{seasonNumber:e.series?.episodeNumber?.seasonNumber,episodeNumber:e.series?.episodeNumber?.episodeNumber});return(0,i.jsxs)(o.ListCard,{span:4,"data-testid":d?v.TOP_RATED_CARD:v.MOST_RECENT_CARD,borderType:"shadow",actionProps:{children:(0,i.jsx)(ec,{ratingsSummary:{aggregateRating:e.ratingsSummary?.aggregateRating},titleId:e.id,titleText:u,canRate:!!e.canRate?.isRatable})},children:[(0,i.jsxs)(ei,{children:[(0,i.jsx)(H.A,{titleId:e.id,onImage:!1}),(0,i.jsxs)(eo,{children:[(0,i.jsx)(o.Signpost,{text:h,alignment:"left"}),!!c&&(0,i.jsx)(ep,{children:c})]})]}),e.plot?.plotText?(0,i.jsx)(es,{href:s({tconst:e.id,refSuffix:t}),"data-testid":v.CARDS_CONTENT_LINK,children:(0,i.jsxs)(en,{children:[(0,i.jsxs)(er,{showDividers:!0,noWrap:!0,children:[!!e.series?.episodeNumber&&(0,i.jsx)(et,{className:"no-text-overflow",children:b}),(0,i.jsx)(o.InlineListItem,{children:u})]}),(0,i.jsx)(ed,{children:(0,i.jsx)(el,{children:e.plot.plotText.plainText})})]})}):(0,i.jsxs)(en,{children:[(0,i.jsxs)(er,{showDividers:!0,children:[!!e.series?.episodeNumber&&(0,i.jsx)(et,{className:"no-text-overflow",children:(0,i.jsx)(ea,{href:s({tconst:e.id,refSuffix:t}),children:b})}),(0,i.jsx)(o.InlineListItem,{children:(0,i.jsx)(ea,{href:s({tconst:e.id,refSuffix:t}),children:u})})]}),(0,i.jsx)(ed,{children:(0,i.jsx)(o.TextLink,{text:y,href:`${(0,G.Ki)()}/updates?update=${e.id}%3Aplot.add.1&ref_=${n(t)}`})})]})]})},et=(0,d.default)(o.InlineListItem).withConfig({componentId:"sc-d952fb58-0"})(["&.no-text-overflow{overflow:visible;}"]),ea=d.default.a.withConfig({componentId:"sc-d952fb58-1"})([""," text-decoration:none;&:hover{","}"],(0,n.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),es=d.default.a.withConfig({componentId:"sc-d952fb58-2"})([""," text-decoration:none;&:hover{","}"],(0,n.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),ei=d.default.div.withConfig({componentId:"sc-d952fb58-3"})(["display:flex;flex-direction:row;"]),eo=d.default.div.withConfig({componentId:"sc-d952fb58-4"})(["display:flex;flex-direction:column;margin-left:",";"],n.spacing.s),en=d.default.div.withConfig({componentId:"sc-d952fb58-5"})(["display:flex;flex-direction:column;margin-top:",";cursor:pointer;"],n.spacing.m),er=(0,d.default)(o.InlineList).withConfig({componentId:"sc-d952fb58-6"})(["",""],(0,n.setTypographyType)("subtitle")),el=d.default.div.withConfig({componentId:"sc-d952fb58-7"})([""," "," ",""],(0,J.I)(2),(0,n.setTypographyType)("body"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),ed=d.default.div.withConfig({componentId:"sc-d952fb58-8"})(["margin-top:",";"],n.spacing.xxs),ec=(0,d.default)(W.tj).withConfig({componentId:"sc-d952fb58-9"})(["margin-left:",";"],n.spacing.s),ep=d.default.div.withConfig({componentId:"sc-d952fb58-10"})([""," "," margin-top:",";"],(0,n.setTypographyType)("bodySmall"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color"),n.spacing.xs);var ef=a(726626),eu=a(432830);let eg=(0,ef.Ay)`
    fragment EpisodesWidget_EpisodesCardContainer on Episodes {
        topRated: episodes(first: 2, sort: { by: RATING, order: DESC }) {
            edges {
                node {
                    ...EpisodesWidget_EpisodeDetails
                }
            }
        }
        mostRecent: episodes(
            first: 1
            sort: { by: RELEASE_DATE, order: DESC }
            filter: {
                releasedOnOrBefore: {
                    day: $episodesNowDateDay
                    month: $episodesNowDateMonth
                    year: $episodesNowDateYear
                }
                releasedOnOrAfter: {
                    day: $mostRecentEpisodeAfterDateDay
                    month: $mostRecentEpisodeAfterDateMonth
                    year: $mostRecentEpisodeAfterDateYear
                }
            }
        ) {
            edges {
                node {
                    ...EpisodesWidget_EpisodeDetails
                }
            }
        }
    }
    ${eu.Q}
`,em=(0,ef.Ay)`
    query EpisodesWidget_EpisodesCardContainer(
        $const: ID!
        $episodesNowDateDay: Int!
        $episodesNowDateMonth: Int!
        $episodesNowDateYear: Int!
        $mostRecentEpisodeAfterDateDay: Int!
        $mostRecentEpisodeAfterDateMonth: Int!
        $mostRecentEpisodeAfterDateYear: Int!
    ) {
        title(id: $const) {
            episodes {
                ...EpisodesWidget_EpisodesCardContainer
            }
        }
    }
    ${eg}
`,ex=(e,t)=>!!e&&e.edges.length>t&&e.edges[t]?.node?.ratingsSummary?.aggregateRating,eh=()=>{let e,t,{pageConst:a}=(0,c.y)(),[s]=(0,z.j)({query:em,variables:{const:a??"",episodesNowDateDay:C,episodesNowDateMonth:P,episodesNowDateYear:j,mostRecentEpisodeAfterDateDay:R,mostRecentEpisodeAfterDateMonth:A,mostRecentEpisodeAfterDateYear:$},context:{serverSideCacheable:!1,personalized:!1},pause:!(0,Q.getIsBrowser)()}),[o,n]=r.useState([]);(0,U.N)(o);let l=s.data??{},d=l.title?.episodes?.mostRecent,p=l.title?.episodes?.topRated;return((0,r.useEffect)(()=>{let a=[];e&&e.data&&a.push(e.data),t&&t.data&&a.push(t.data),n(a)},[s]),d?.edges?.[0]?.node?(e={data:d.edges[0].node,refTagSuffix:f.xf.RECENT},p&&ex(p,0)&&(t={data:p.edges[0].node,refTagSuffix:f.xf.TOP})):p&&ex(p,0)&&(e={data:p.edges[0].node,refTagSuffix:f.xf.TOP},p&&ex(p,1)&&(t={data:p.edges[1].node,refTagSuffix:f.xf.TOP})),e)?(0,i.jsx)(ey,{wraps:!1,"data-testid":v.CARDS_CONTAINER,children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ee,{...e}),!!t&&(0,i.jsx)(ee,{...t})]})}):null},ey=(0,d.default)(o.SubGrid).withConfig({componentId:"sc-a0e2f2cb-0"})(["padding:1px;position:relative;overflow:hidden;","{padding:"," "," "," ",";}"],n.mediaQueries.breakpoints.above.l,n.spacing.xxs,n.spacing.m,n.spacing.xxs,n.spacing.xxs),eb=({data:e,tuneInMessage:t,refTagSuffix:a})=>{let s,n=(0,l.tz)(),{titleMainLinkBuilder:r}=(0,p.ySo)(),{makeRefMarker:d}=(0,f.fQ)(),c=(0,K.Ul)("EpisodeDetails"),u=(0,Z.H)(e??{titleText:void 0,originalTitleText:void 0});if(!e||!u)return null;let m="";try{e.releaseDate&&(m=(0,X.nC)(e.releaseDate,n))}catch(t){c.error("EpisodeDetails: Failed to generate release date string",{error:t,titleId:e.id})}return e.primaryImage?.url&&e.primaryImage?.width&&e.primaryImage?.height&&e.primaryImage?.caption?.plainText&&(s={url:e.primaryImage.url,maxWidth:e.primaryImage.width,maxHeight:e.primaryImage.height,caption:e.primaryImage.caption.plainText}),(0,i.jsxs)(e_,{"data-testid":v.NEXT_EPISODE_DETAILS,children:[!!t&&(0,i.jsx)(eI,{className:"episode-season-title-above-image",children:t}),!!s&&(0,i.jsx)(ew,{children:(0,i.jsx)(o.Slate,{imageProps:{imageModel:s,dynamicWidth:!0},dynamicWidth:!0,ariaLabel:u,href:r({tconst:e.id,refSuffix:a})})}),(0,i.jsxs)(eT,{children:[!!t&&(0,i.jsx)(eI,{className:"episode-season-title-next-to-image",children:t}),(0,i.jsxs)(eD,{children:[(0,i.jsx)(eE,{titleId:e.id,refOverride:a,onImage:!1}),(0,i.jsxs)(eM,{children:[(0,i.jsxs)(eN,{showDividers:!0,noWrap:!0,children:[!!e.series?.episodeNumber&&(0,i.jsx)(eS,{className:"no-text-overflow",children:(0,i.jsx)(ev,{href:r({tconst:e.id,refSuffix:a}),children:n.formatMessage(E,{seasonNumber:e.series.episodeNumber.seasonNumber,episodeNumber:e.series.episodeNumber.episodeNumber})})}),(0,i.jsx)(o.InlineListItem,{children:(0,i.jsx)(ev,{href:r({tconst:e.id,refSuffix:a}),children:u})})]}),!!m&&(0,i.jsx)(ej,{children:m})]})]}),(0,i.jsx)(eP,{children:e.plot?.plotText?(0,i.jsx)(eC,{children:e.plot.plotText.plainText}):(0,i.jsx)(o.TextLink,{text:n.formatMessage(g),href:`${(0,G.Ki)()}/updates?update=${e.id}%3Aplot.add.1&ref_=${d(a)}`})})]})]})},eT=d.default.div.withConfig({componentId:"sc-504a66de-0"})(["display:flex;flex-direction:column;overflow:hidden;"]),eS=(0,d.default)(o.InlineListItem).withConfig({componentId:"sc-504a66de-1"})(["&.no-text-overflow{overflow:visible;}"]),eE=(0,d.default)(H.A).withConfig({componentId:"sc-504a66de-2"})(["flex-shrink:0;"]),ev=d.default.a.withConfig({componentId:"sc-504a66de-3"})([""," text-decoration:none;&:hover{","}"],(0,n.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),e_=d.default.div.withConfig({componentId:"sc-504a66de-4"})(["display:flex;flex-direction:row;","{.episode-season-title-above-image{display:none;}.episode-season-title-next-to-image{display:flex;margin-bottom:",";}}","{flex-direction:column;.episode-season-title-above-image{display:flex;margin-bottom:",";}.episode-season-title-next-to-image{display:none;}}"],n.mediaQueries.breakpoints.above.m,n.spacing.s,n.mediaQueries.breakpoints.below.m,n.spacing.s),ew=d.default.div.withConfig({componentId:"sc-504a66de-5"})(["display:flex;align-self:flex-start;flex-shrink:0;","{width:12rem;}","{width:13rem;}","{width:14rem;}","{width:100%;margin-bottom:",";}","{margin-right:",";}","{margin-right:",";}","{margin-right:",";}"],n.mediaQueries.breakpoints.below.l,n.mediaQueries.breakpoints.above.l,n.mediaQueries.breakpoints.above.xl,n.mediaQueries.breakpoints.below.m,n.spacing.s,n.mediaQueries.breakpoints.only.xl,n.spacing.l,n.mediaQueries.breakpoints.only.l,n.spacing.m,n.mediaQueries.breakpoints.only.m,n.spacing.s),eI=d.default.div.withConfig({componentId:"sc-504a66de-6"})(["",";"],(0,n.setTypographyType)("overline")),eD=d.default.div.withConfig({componentId:"sc-504a66de-7"})(["display:flex;flex-direction:row;"]),eM=d.default.div.withConfig({componentId:"sc-504a66de-8"})(["display:flex;flex-direction:column;overflow:hidden;margin-left:",";"],n.spacing.s),eN=(0,d.default)(o.InlineList).withConfig({componentId:"sc-504a66de-9"})(["",""],(0,n.setTypographyType)("subtitle")),eC=d.default.div.withConfig({componentId:"sc-504a66de-10"})([""," ",""],(0,J.I)(2),(0,n.setTypographyType)("body")),eP=d.default.div.withConfig({componentId:"sc-504a66de-11"})(["margin-top:",";"],n.spacing.s),ej=d.default.div.withConfig({componentId:"sc-504a66de-12"})([""," "," margin-top:",";"],(0,n.setTypographyType)("bodySmall"),(0,n.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color"),n.spacing.xxs);var eR=a(945083);let eA=({isOngoing:e,nextEpisode:t,mostRecentEpisode:a})=>{let s=(0,eR.iD)({series:t?.series??void 0,releaseDate:t?.releaseDate??void 0},{series:a?.series??void 0,releaseDate:a?.releaseDate??void 0});return e&&t&&s?(0,i.jsx)(i.Fragment,{children:s.title}):null},e$=(0,ef.Ay)`
    query EpisodesWidget_NextEpisode(
        $const: ID!
        $episodesTomorrowDateDay: Int!
        $episodesTomorrowDateMonth: Int!
        $episodesTomorrowDateYear: Int!
        $episodesNowDateDay: Int!
        $episodesNowDateMonth: Int!
        $episodesNowDateYear: Int!
        $mostRecentEpisodeAfterDateDay: Int!
        $mostRecentEpisodeAfterDateMonth: Int!
        $mostRecentEpisodeAfterDateYear: Int!
    ) {
        title(id: $const) {
            episodes {
                isOngoing
                next: episodes(
                    first: 1
                    filter: {
                        releasedOnOrAfter: {
                            day: $episodesTomorrowDateDay
                            month: $episodesTomorrowDateMonth
                            year: $episodesTomorrowDateYear
                        }
                    }
                ) {
                    edges {
                        node {
                            ...EpisodesWidget_EpisodeDetails
                        }
                    }
                }
                mostRecent: episodes(
                    first: 1
                    sort: { by: RELEASE_DATE, order: DESC }
                    filter: {
                        releasedOnOrBefore: {
                            day: $episodesNowDateDay
                            month: $episodesNowDateMonth
                            year: $episodesNowDateYear
                        }
                        releasedOnOrAfter: {
                            day: $mostRecentEpisodeAfterDateDay
                            month: $mostRecentEpisodeAfterDateMonth
                            year: $mostRecentEpisodeAfterDateYear
                        }
                    }
                ) {
                    edges {
                        node {
                            ...EpisodesWidget_EpisodeDetails
                        }
                    }
                }
            }
        }
    }
    ${eu.Q}
`,ek=()=>{let{pageConst:e}=(0,c.y)(),[t]=(0,z.j)({query:e$,variables:{const:e??"",episodesTomorrowDateDay:D,episodesTomorrowDateMonth:M,episodesTomorrowDateYear:N,episodesNowDateDay:C,episodesNowDateMonth:P,episodesNowDateYear:j,mostRecentEpisodeAfterDateDay:R,mostRecentEpisodeAfterDateMonth:A,mostRecentEpisodeAfterDateYear:$},context:{serverSideCacheable:!1,personalized:!1},pause:!(0,Q.getIsBrowser)()}),a=t.data??{},s=a.title?.episodes?.next?.edges?.[0]?.node,o=a.title?.episodes?.mostRecent?.edges?.[0]?.node;return a.title?.episodes?.isOngoing&&s?(0,i.jsx)(eb,{data:s,tuneInMessage:(0,i.jsx)(eA,{isOngoing:!0,nextEpisode:s,mostRecentEpisode:o}),refTagSuffix:f.xf.NEXT}):null},eL=({data:e,fetching:t,hideNavigation:a,hideFeatureHeader:s})=>{let o=(0,l.tz)(),{pageConst:n=""}=(0,c.y)(),{titleEpisodesLinkBuilder:r}=(0,p.ySo)();return e&&!t&&(e?.totalEpisodes?.total??0)>0?(0,i.jsxs)(eO,{"data-testid":v.EPISODES_WIDGET,sidePadding:"pageMargin",children:[!s&&(0,i.jsx)(eF,{padding:"none",subText:e?.totalEpisodes?.total?.toString(),href:r({tconst:n,refSuffix:f.xf.EMPTY}),"data-testid":v.HEADER,children:o.formatMessage(u)}),(0,i.jsx)(ek,{}),(0,i.jsx)(eh,{}),!a&&(0,i.jsx)(L,{seasons:e.seasons,years:e.years,topRated:e.topRated,totalEpisodes:e.totalEpisodes,unknownSeasonEpisodes:e.unknownSeasonEpisodes})]}):null},eY=e=>(0,i.jsx)(f.g$,{value:f.xf.EPISODES,children:(0,i.jsx)(eL,{...e})}),eO=(0,d.default)(o.PageSection).withConfig({componentId:"sc-d313039e-0"})(["display:flex;flex-direction:column;gap:",";"],n.spacing.s),eF=(0,d.default)(o.SectionTitle).withConfig({componentId:"sc-d313039e-1"})(["margin-bottom:",";"],n.spacing.s)},748821:(e,t,a)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/title/[tconst]/episodes",function(){return a(992866)}])},817751:(e,t,a)=>{"use strict";a.d(t,{d:()=>f});var s=a(30750),i=a(82120),o=a(837456),n=a(869835),r=a(265256);let l={"@context":"https://schema.org"},d={"@type":"Person"},c={"@type":"Article"},p={"@type":"Organization",name:"IMDb",logo:{"@type":"ImageObject",url:n.tL}},f=e=>{let t,a,n,f,{data:u,pageSpecificMetaData:g,requestContext:m}=e,x=(t=(0,i.Af)(m,s.Mk.NAME_MAIN,{nconst:u.id}),a=u.nameText?.text,n=u.primaryImage?.url,f=(0,o.f)(u),{url:t,...a&&{name:a},...n&&{image:n},...f&&{description:f}}),h="object"==typeof g?g:((e,t,a)=>{let o,n,f=e.primaryVideos?.edges[0]?.node??null,{name:u}=t,g=e.primaryProfessions?.map(e=>e.category.text),m=((e,t)=>{if(!e)return null;if(!t||!t.length)return e;let a=t.join(", ");return`${e} - ${a}`})(u,g);return{...(e=>({"@context":"https://schema.org",...c,publisher:p,author:{"@type":"Organization",name:"IMDb",url:(0,i.Af)(e,s.Mk.HOME,{})}}))(a),...f&&{video:(0,r.L)(f,a)},...m&&{headline:m},mainEntity:(o=e.birthDate?.date,n=e.deathDate?.date,{...l,...d,...t,...g?.length&&{jobTitle:g},...o&&{birthDate:o},...n&&{deathDate:n}})}})(u,x,m);return{...x,...h}}},837456:(e,t,a)=>{"use strict";a.d(t,{f:()=>i});var s=a(370745);function i(e,t){let a=[];if(!e)return;e.nameText&&e.nameText?.text&&a.push(e.nameText.text),t&&a.push(t);let i=e.knownForV2?.credits?.[0]?.creditedRoles?.edges?.[0]?.node.category.text,o=e.knownForV2?.credits?.[0]?.title.titleText?.text;if(i&&o&&a.push(`${i}: ${o}`),e.bio&&e.bio.text&&e.bio.text.plainText&&a.push(e.bio.text.plainText),a.length)return(0,s.W_)(a.join(". "),70)}},849875:(e,t,a)=>{"use strict";a.d(t,{A:()=>l});var s=a(406029),i=a(316643),o=a(455729),n=a(559871),r=a(441848);let l=({className:e,label:t,query:a,queryVariables:l,queryContext:d,onDataReceived:c,onError:p,onFetching:f,onTrigger:u,pathToPageInfo:g,autoLoadAll:m=!1})=>{let x=(0,n.tz)(),[h,y]=(0,o.useState)(m),[b,T]=(0,o.useState)(m);return(0,o.useEffect)(()=>{T(m)},[m]),(0,r.$)({query:a,queryVariables:l,queryContext:d,onDataReceived:(e,t)=>{c(e,t),t&&(y(!1),T(!1))},onError:(e,t)=>{y(!1),T(!1),p&&p(e,t)},onFetching:f,pathToPageInfo:g,triggerRequest:b}),(0,s.jsx)(i.SeeMoreButton,{className:e,isLoading:h,onClick:e=>{y(!0),T(!0),u&&u(e)},ariaLabel:h?x.formatMessage({id:"common_ariaLabel_loading",defaultMessage:"Loading"}):void 0,text:t??x.formatMessage({id:"common_buttons_see_all",defaultMessage:"See all"})})}},883913:(e,t,a)=>{"use strict";a.d(t,{A:()=>d});var s=a(406029),i=a(316643),o=a(246139);a(455729);var n=a(433358),r=a(999951),l=a(135141);let d=({slateProps:e,watchlistRibbonProps:t,signpostProps:a,href:i,title:o,subTitle:n,cornerText:r,body:l,bottom:d})=>(0,s.jsx)(c,{ariaLabel:o,children:(0,s.jsxs)(p,{children:[!!t&&(0,s.jsx)(u,{...t,size:"m",onImage:!0}),(0,s.jsx)(f,{...e}),(0,s.jsxs)(g,{children:[!!a&&(0,s.jsx)(x,{...a}),(0,s.jsxs)(m,{children:[(0,s.jsx)(h,{"data-testid":"slate-list-card-title",children:i?(0,s.jsx)(y,{href:i,linkType:"no_icon",tag:"div",children:o}):o}),!!r&&(0,s.jsx)(T,{children:r})]}),!!n&&(0,s.jsx)(b,{children:n}),!!l&&(0,s.jsx)(S,{children:l}),!!d&&(0,s.jsx)(E,{children:d})]})]})}),c=(0,n.default)(i.ListCard).withConfig({componentId:"sc-45db149-0"})(["border:none;box-shadow:none;margin:0;padding:0;position:relative;"]),p=n.default.div.withConfig({componentId:"sc-45db149-1"})(["display:flex;flex-direction:column;flex-wrap:nowrap;align-items:flex-start;align-content:flex-start;","{flex-direction:row;gap:",";}"],o.mediaQueries.breakpoints.above.m,o.spacing.s),f=(0,n.default)(i.Slate).withConfig({componentId:"sc-45db149-2"})(["flex:1;z-index:1;"]),u=(0,n.default)(l.A).withConfig({componentId:"sc-45db149-3"})(["position:absolute;z-index:2;"]),g=n.default.div.withConfig({componentId:"sc-45db149-4"})(["flex:3;display:flex;flex-direction:column;gap:",";padding:",";position:relative;","{padding:0;}"],o.spacing.xs,o.spacing.xs,o.mediaQueries.breakpoints.above.m),m=n.default.div.withConfig({componentId:"sc-45db149-5"})(["display:flex;flex-direction:column;gap:",";justify-content:space-between;","{flex-direction:row;}"],o.spacing.xs,o.mediaQueries.breakpoints.above.m),x=(0,n.default)(i.Signpost).withConfig({componentId:"sc-45db149-6"})(["width:fit-content;"]),h=n.default.h4.withConfig({componentId:"sc-45db149-7"})([""," margin:0;"],(0,o.setTypographyType)("subtitle")),y=(0,n.default)(i.Title).withConfig({componentId:"sc-45db149-8"})([""," "," font-size:1rem;padding-left:0;padding-right:",";margin-bottom:0;white-space:break-spaces;"],(0,o.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,r.I)(2),o.spacing.xs),b=n.default.h5.withConfig({componentId:"sc-45db149-9"})([""," "," margin:0;"],(0,o.setTypographyType)("bodySmall"),(0,o.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),T=n.default.span.withConfig({componentId:"sc-45db149-10"})([""," "," text-wrap:nowrap;"],(0,o.setTypographyType)("bodySmall"),(0,o.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),S=n.default.div.withConfig({componentId:"sc-45db149-11"})([""," ",""],(0,o.setTypographyType)("body"),(0,o.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),E=n.default.div.withConfig({componentId:"sc-45db149-12"})(["",""],(0,o.setTypographyType)("body"))},884796:(e,t,a)=>{"use strict";a.d(t,{A:()=>g});var s=a(406029),i=a(316643),o=a(246139),n=a(455729),r=a(559871),l=a(433358),d=a(249807),c=a(26732),p=a(789968),f=a(81378),u=a(218905);let g=({query:e,queryVariables:t,total:a,fetched:i,pageSize:o,onDataReceived:l,onError:g,queryContext:x,categoryId:h,spoilers:y=!1})=>{let b=(0,r.tz)(),{value:T}=(0,c.fQ)(),[S,E]=(0,n.useState)(!0),v=(0,p.pm)(),[_]=(0,d.j)({query:e,variables:t,context:x??{serverSideCacheable:!0,personalized:!1},pause:S});return(0,n.useEffect)(()=>{_?.data?l(_.data):_?.error&&g?.(),E(!0)},[_?.data,_?.error]),(0,s.jsx)(m,{className:`single-page-see-more-button${h?`-${h}`:""}`,text:void 0!==a?b.formatMessage({id:"common_pagination_remaining",defaultMessage:"{remaining} more"},{remaining:Math.min(o,a-i)}):b.formatMessage({id:"common_buttons_see_more",defaultMessage:"See more"}),isLoading:_.fetching,onClick:e=>{E(!1),v({pageAction:y?`${f.t2.SPOILERS}-${f.t2.SEE_MORE}`:f.t2.SEE_MORE,refMarkerString:`${T}${h?`-${h.replaceAll("_","-")}`:""}${y?"-spoilers":""}-seemore`}),(0,u.S)(e.target)}})},m=(0,l.default)(i.SeeMoreButton).withConfig({componentId:"sc-4d428d35-0"})(["display:inline-block;button{padding:",";}"],o.spacing.xxs)},910788:(e,t,a)=>{"use strict";a.d(t,{z:()=>i});var s=a(756702);let i=(e,t,a,i)=>{let o=(0,s.isLocalStage)()?void 0:i;a.metaKey||a.ctrlKey||(a.preventDefault(),t.push(e,o,{scroll:!1}))}},980429:(e,t,a)=>{"use strict";a.d(t,{m:()=>i});var s=a(559871);let i=({canonicalPath:e,metaTitle:t,metaTitleValues:a,metaDescription:i,metaDescriptionValues:o,metaKeywords:n,sharedItem:r,templateData:l})=>{let{formatMessage:d}=(0,s.tz)(),c={canonicalPath:e,templateData:l,...t&&{subPageTitleString:d(t,a)},...i&&{descriptionString:d(i,o)},...n&&{keywords:d(n)}};return r&&(c.descriptionString=r.plainText??c.descriptionString,c.canonicalQuery=new URLSearchParams({item:r.id})),c}},992866:(e,t,a)=>{"use strict";a.r(t),a.d(t,{__N_SSP:()=>ef,default:()=>eu});var s,i,o,n=a(406029),r=a(455729),l=a(202790),d=a(316643),c=a(246139),p=a(559871),f=a(433358),u=a(581533),g=a(706800),m=a(438994),x=a(719920),h=a(692775),y=a(534431),b=a(92890),T=a(72915),S=a(349619),E=a(26732),v=a(30750),_=a(980429),w=a(981278);a(243957).I.TITLE_EPISODES;let I=(0,p.YK)({title:{id:"title_subpage_episodes_title",defaultMessage:"Episode list"},metaDescription:{id:"common_meta_description",defaultMessage:"Movies, TV, Celebs, and more..."},metaKeywords:{id:"title_subpage_episodes_metaKeywords",defaultMessage:"Episodes"},showMore:{id:"common_show_more",defaultMessage:"Show more"}});var D=((s={}).TopRated="topRated",s.Year="year",s.Season="season",s);let M="Unknown";var N=((i={}).TopRatedTab="tab-top-rated",i.YearsTab="tab-years",i.SeasonsTab="tab-seasons",i.SeasonEntry="tab-season-entry",i.YearEntry="tab-year-entry",i.PreviousSeason="previous-season-btn",i.NextSeason="next-season-btn",i.PreviousYear="previous-year-btn",i.NextYear="next-year-btn",i),C=((o={}).TopRated="top-rated",o.Years="years",o.Seasons="seasons",o);let P=e=>{let{pageConst:t=""}=(0,T.y)(),a=(0,w.useRouter)(),{titleEpisodesLinkBuilder:s}=(0,S.ySo)();if(!e.section||e.section.topRated)return null;let i=[];if(e.section.selectedTab===C.Seasons&&e.section.currentSeason&&(e.section.seasons.length??0)>1){let o=e.section.seasons.map(e=>e.value),n=o.length??1,r=o.indexOf(e.section.currentSeason);r>0&&i.push({id:N.PreviousSeason,children:o[r-1],preIcon:"chevron-left",onClick:()=>a.push(s({tconst:t,query:{[D.Season]:o[r-1]},refSuffix:[E.xf.EPISODE,E.xf.SEASON,E.xf.PREVIOUS]}),void 0)}),r<n-1&&i.push({id:N.NextSeason,children:o[r+1],postIcon:"chevron-right",onClick:()=>a.push(s({tconst:t,query:{[D.Season]:o[r+1]},refSuffix:[E.xf.EPISODE,E.xf.SEASON,E.xf.NEXT]}),void 0)})}if(e.section.selectedTab===C.Years&&e.section.currentYear&&(e.section?.currentYear?.length??0)>0){let o=e.section.years.map(e=>e.value),n=o.length,r=o.indexOf(e.section.currentYear);r>0&&i.push({id:N.PreviousYear,children:o[r-1],preIcon:"chevron-left",onClick:()=>a.push(s({tconst:t,query:{[D.Year]:o[r-1]},refSuffix:[E.xf.EPISODE,E.xf.YEAR,E.xf.PREVIOUS]}),void 0)}),r<n-1&&i.push({id:N.NextYear,children:o[r+1],postIcon:"chevron-right",onClick:()=>a.push(s({tconst:t,query:{[D.Year]:o[r+1]},refSuffix:[E.xf.EPISODE,E.xf.YEAR,E.xf.NEXT]}),void 0)})}return i.length?(0,n.jsx)(j,{children:i.map(e=>(0,n.jsx)(d.TextButton,{...e},e.id))}):null},j=f.default.section.withConfig({componentId:"sc-d169d2b0-0"})(["align-items:center;place-content:center center;display:flex;flex-direction:row;gap:",";margin-top:",";width:100%;"],c.spacing.m,c.spacing.m);var R=a(883913),A=a(691536),$=a(774704),k=a(532906),L=a(72784),Y=a(465914),O=a(374837),F=a(824550),B=a(715625),V=a.n(B);let q=({episode:e,topRated:t,position:a})=>{let[s,i]=(0,r.useState)(!1),o=(0,p.tz)(),{titleMainLinkBuilder:l}=(0,S.ySo)(),{value:c,makeRefMarker:f}=(0,E.fQ)(),u=(0,Y.Ul)("TitleSubpageEpisodeItem"),[g]=(0,$.VR)({titleId:e.id,queryOverride:{context:{personalized:!0,serverSideCacheable:!1}}}),m=g.data?.title,x=g.fetching,h=g.error,b=m?.watchOptionsByCategory?.categorizedWatchOptionsList,T=b&&b.length>0,v=[a||void 0,(0,O.Q)(e.season,e.episode,o.formatMessage),e.titleText].filter(Boolean).join(" ∙ "),_="";try{e.releaseDate&&(_=(0,F.nC)(e.releaseDate,o))}catch(t){u.error("EpisodeDetails: Failed to generate release date string",{error:t,titleId:e.id})}let w={dynamicWidth:!0,imageProps:{imageModel:e.image,imageType:e.type},href:l({tconst:e.id,refSuffix:{t:E.xf.EPISODE,n:Number(e.episode)}}),ariaLabel:e.titleText};return e.image||(w={...w,imageProps:{imageModel:e.image,imageType:"none"},overlayProps:{children:(0,n.jsx)(A.Ay,{component:(0,n.jsxs)(H,{href:`${e.contributionUrl}&ref_=${c}`,children:[(0,n.jsx)(K,{children:(0,n.jsx)(d.Icon,{name:"add"})}),(0,n.jsx)("span",{children:o.formatMessage({id:"common_add_image",defaultMessage:"Add image"})})]})}),gradientType:"none",contentClassName:"episode-slate-image-overlay-content"},href:""}),(0,n.jsxs)(z,{className:"episode-item-wrapper",children:[(0,n.jsx)(R.A,{href:l({tconst:e.id,refSuffix:{t:E.xf.EPISODE,n:Number(e.episode)}}),slateProps:w,watchlistRibbonProps:{titleId:e.id},signpostProps:t?{text:o.formatMessage({id:"common_title_topRated",defaultMessage:"Top-rated"})}:void 0,title:v,cornerText:_,body:e.plot?(0,n.jsx)(d.OverflowText,{height:"short",children:(0,n.jsx)(d.HTMLContent,{html:e.plot,display:"inline"})}):(0,n.jsx)(Q,{href:`${(0,y.Ki)()}/updates/edit?update=${e.id}:outlines.add.1.locale~en-US&ref_=${f({t:E.xf.EPISODE,n:Number(e.episode)})}`,children:o.formatMessage({id:"common_cta_addPlot",defaultMessage:"Add a plot"})}),bottom:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"flex flex-wrap items-center gap-x-xs",children:[(0,n.jsx)(W,{canRate:e.canRate,titleId:e.id,titleText:e.titleText,ratingsSummary:{aggregateRating:e.aggregateRating,voteCount:e.voteCount}}),!!e.canRate&&(0,n.jsx)(L.I,{titleId:e.id,titleText:e.titleText,className:V().watchedButton})]}),!!T&&!x&&!h&&(0,n.jsx)(U,{onClick:()=>i(!0),width:"half-padding",children:o.formatMessage({id:"common_buttons_watchOptions",defaultMessage:"Watch options"})})]})},e.id),!!s&&(0,n.jsx)($.io,{isOpen:!0,title:{id:e.id,titleText:{text:v},canRate:{isRatable:e.canRate},primaryImage:e.image?{id:e.id,url:e.image.url,height:e.image.maxHeight,width:e.image.maxWidth,caption:{plainText:e.image.caption}}:void 0,ratingsSummary:{aggregateRating:e.aggregateRating,voteCount:e.voteCount??0},releaseYear:{year:e.releaseYear},titleType:{id:e.id,canHaveEpisodes:!1,text:v,displayableProperty:{value:{plainText:""}}}},baseTitlePromptData:g.data||void 0,refMarker:{prefix:c,suffix:`ep${e.episode}`,id:e.id},onClose:()=>i(!1)})]})},Q=(0,f.default)(d.TextButton).withConfig({componentId:"sc-2a1dde00-0"})(["min-height:1rem;padding:",";margin-left:-",";"],c.spacing.xs,c.spacing.xs),z=f.default.article.withConfig({componentId:"sc-2a1dde00-1"})(["&.episode-item-wrapper + .episode-item-wrapper{border-top:1px solid ",";padding-top:",";}.episode-slate-image-overlay-content{width:100%;height:100%;display:flex;justify-content:center;cursor:pointer;}"],(0,c.getColorVarValue)("ipt-base-border-color"),c.spacing.xs),U=(0,f.default)(d.TextButton).withConfig({componentId:"sc-2a1dde00-2"})(["margin-left:-",";"],c.spacing.xs),W=(0,f.default)(k.tj).withConfig({componentId:"sc-2a1dde00-3"})(["display:flex;gap:",";&:has(.standalone-star){margin:-",";}.standalone-star{padding:",";}"],c.spacing.xs,c.spacing.xs,c.spacing.xs),H=f.default.a.withConfig({componentId:"sc-2a1dde00-4"})(["display:flex;flex-direction:column;align-items:center;color:",";height:100%;width:100%;& > *{flex-grow:1;}"],(0,c.getColorVarValue)("ipt-on-base-color")),K=f.default.div.withConfig({componentId:"sc-2a1dde00-5"})(["display:flex;justify-content:flex-end;flex-direction:column;"]);var G=a(910788);let X=e=>{let{pageConst:t=""}=(0,T.y)(),{formatMessage:a}=(0,p.tz)(),s=(0,w.useRouter)(),{titleEpisodesLinkBuilder:i}=(0,S.ySo)();if(!e.section||!t)return null;let{selectedTab:o}=e.section,r=(e.section?.seasons.length??0)>=1,l=(e.section?.years.length??0)>0,c=[];if(e.section.episodes.hasRatedEpisode&&c.push({id:C.TopRated,label:a({id:"common_title_topRated",defaultMessage:"Top-rated"}),href:i({tconst:t,query:{[D.TopRated]:"DESC"},refSuffix:E.xf.EMPTY}),"data-testid":N.TopRatedTab}),l){let s=e.section?.currentYear||e.section?.years?.[0]?.value;c.push({id:C.Years,label:a({id:"common_years",defaultMessage:"Years"}),href:i({tconst:t,query:{[D.Year]:s},refSuffix:E.xf.EMPTY}),"data-testid":N.YearsTab})}if(r){let s=e.section?.currentSeason||e.section?.seasons?.[0]?.value;c.push({id:C.Seasons,label:a({id:"common_seasons",defaultMessage:"Seasons"}),href:i({tconst:t,query:{[D.Season]:s},refSuffix:E.xf.EMPTY}),"data-testid":N.SeasonsTab})}return(0,n.jsxs)(Z,{children:[(0,n.jsx)(J,{tabs:c.reverse(),value:o,disableUppercase:!0,onChange:(e,t,a)=>{let i=c.find(t=>t.id===e);i&&(0,G.z)(i.href,s,a)}}),o===C.Seasons&&(0,n.jsx)(d.Tabs,{tabs:e.section?.seasons.map(e=>{let s=e.value===M?a({id:"common_unknown",defaultMessage:"Unknown"}):e.value;return{id:e.value,href:i({tconst:t,query:{[D.Season]:e.value},refSuffix:E.xf.EMPTY}),label:s,"data-testid":N.SeasonEntry}}),onChange:(e,a,o)=>{(0,G.z)(i({tconst:t,query:{[D.Season]:e},refSuffix:E.xf.EMPTY}),s,o)},display:"chip",value:e.section?.currentSeason,disableUppercase:!0,backgroundColor:"inherit"}),o===C.Years&&(0,n.jsx)(d.Tabs,{tabs:e.section?.years.map(e=>{let s=e.value===M?a({id:"common_unknown",defaultMessage:"Unknown"}):e.value;return{id:e.value,href:i({tconst:t,query:{[D.Year]:e.value},refSuffix:E.xf.EMPTY}),label:s,"data-testid":N.YearEntry}}),display:"chip",value:e.section?.currentYear,onChange:(e,a,o)=>{(0,G.z)(i({tconst:t,query:{[D.Year]:e},refSuffix:E.xf.EMPTY}),s,o)},disableUppercase:!0,backgroundColor:"inherit"})]})},Z=f.default.section.withConfig({componentId:"sc-637cd81c-0"})(["display:flex;flex-direction:column;gap:",";margin-bottom:",";"],c.spacing.s,c.spacing.m),J=(0,f.default)(d.Tabs).withConfig({componentId:"sc-637cd81c-1"})(["",""],(0,c.setPropertyToColorVar)("background","ipt-base-shade1-bg"));var ee=a(726626),et=a(571945),ea=a(4508),es=a(432830);let ei=(0,ee.Ay)`
    fragment EpisodeItem on Title {
        id
        titleText {
            text
        }
        titleType {
            id
        }
        plot {
            plotText {
                plaidHtml(showOriginalTitleText: $originalTitleText)
            }
        }
        releaseDate {
            month
            day
            year
        }
        canRate {
            isRatable
        }
        ratingsSummary {
            aggregateRating
            voteCount
        }
        series {
            displayableEpisodeNumber {
                episodeNumber {
                    id
                    displayableProperty {
                        value {
                            plainText
                        }
                    }
                }
                displayableSeason {
                    id
                    displayableProperty {
                        value {
                            plainText
                        }
                    }
                }
            }
        }
        primaryImage {
            url
            height
            width
            caption {
                plainText(showOriginalTitleText: $originalTitleText)
            }
        }
        # Title.images defaults to useEntitlement: true; this consumer
        # subpage is server-cached under a viewer-blind key, so read the
        # public set.
        images(
            first: 1
            filter: { types: ["still_frame"] }
            useEntitlement: false
        ) {
            edges {
                node {
                    caption {
                        plainText(showOriginalTitleText: $originalTitleText)
                    }
                    height
                    width
                    url
                }
            }
        }
        imageUploadLink(
            contributionContext: {
                isInIframe: true
                returnUrl: $returnUrl
                business: "consumer"
            }
        ) {
            url
        }
    }
`,eo=(0,ee.Ay)`
    fragment EpisodesItems on EpisodeConnection {
        total
        pageInfo {
            hasNextPage
            endCursor
        }
        edges {
            node {
                ...EpisodeItem
            }
        }
    }
    ${ei}
`;(0,ee.Ay)`
    query TitleEpisodesSubPageInitial($const: ID!) {
        title(id: $const) {
            ...TitlePageMetaData
            ...TitleSubNav
            ...TitleContribution
            episodes {
                ...EpisodesWidget
                displayableYears(first: 1) {
                    total
                    edges {
                        node {
                            text
                        }
                    }
                }
                displayableSeasons(first: 1) {
                    total
                    edges {
                        node {
                            text
                        }
                    }
                }
                topTenEpisodes: episodes(
                    first: 10
                    sort: { by: RATING, order: DESC }
                ) {
                    edges {
                        node {
                            id
                            ratingsSummary {
                                aggregateRating
                                voteCount
                            }
                        }
                    }
                }
            }
        }
    }
    ${et.l}
    ${et.K}
    ${ea.D}
    ${es.$}
`,(0,ee.Ay)`
    query TitleEpisodesSubPage(
        $const: ID!
        $first: Int!
        $originalTitleText: Boolean!
        $seasonCount: Int!
        $yearCount: Int!
        $showCurrentSeason: Boolean!
        $currentSeason: String!
        $showCurrentYear: Boolean!
        $currentYear: Int!
        $showTopRated: Boolean!
        $topRatedSortOrder: SortOrder = DESC
        $showUnknownReleaseDateEpisodes: Boolean = false
        $returnUrl: URL!
    ) {
        title(id: $const) {
            episodes {
                displayableYears(first: $yearCount) {
                    edges {
                        node {
                            id
                            displayableProperty {
                                value {
                                    plainText
                                }
                            }
                        }
                    }
                }
                displayableSeasons(first: $seasonCount) {
                    edges {
                        node {
                            id
                            displayableProperty {
                                value {
                                    plainText
                                }
                            }
                        }
                    }
                }
                currentSeasonEpisodes: episodes(
                    first: $first
                    filter: { includeSeasons: [$currentSeason] }
                    sort: { by: EPISODE_THEN_RELEASE, order: ASC }
                ) @include(if: $showCurrentSeason) {
                    ...EpisodesItems
                }
                currentYearEpisodes: episodes(
                    first: $first
                    filter: {
                        releasedOnOrAfter: { year: $currentYear }
                        releasedOnOrBefore: { year: $currentYear }
                    }
                    sort: { by: EPISODE_THEN_RELEASE, order: ASC }
                ) @include(if: $showCurrentYear) {
                    ...EpisodesItems
                }
                topRatedEpisodes: episodes(
                    first: $first
                    sort: { by: RATING, order: $topRatedSortOrder }
                ) @include(if: $showTopRated) {
                    ...EpisodesItems
                }
                unknownReleaseDateEpisodes: episodes(
                    first: $first
                    filter: { unknownReleaseDate: UNKNOWN_ONLY }
                    sort: { by: EPISODE_THEN_RELEASE, order: ASC }
                ) @include(if: $showUnknownReleaseDateEpisodes) {
                    ...EpisodesItems
                }
            }
        }
    }
    ${eo}
`;let en=(0,ee.Ay)`
    query TitleEpisodesSubPagePagination(
        $const: ID!
        $originalTitleText: Boolean!
        $first: Int!
        $after: ID!
        $filter: EpisodesFilter
        $sort: EpisodesSort
        $returnUrl: URL!
    ) {
        title(id: $const) {
            episodes {
                episodes(
                    first: $first
                    after: $after
                    filter: $filter
                    sort: $sort
                ) {
                    ...EpisodesItems
                }
            }
        }
    }
    ${eo}
`;a(672679);var er=a(572210),el=a(93507);let ed=({contentData:e})=>{var t,a,s;let i=(0,p.tz)(),{pageConst:o=""}=(0,T.y)(),c=[(0,el.Ew)(l.PageType.TITLE,o),(0,el.gQ)(o),(0,el.MR)(l.PageType.TITLE,o),(0,el.IX)(o)],{searchTitleLinkBuilder:f}=(0,S.ySo)(),{value:w}=(0,E.fQ)(),{section:D,contributionData:M}=e,[N,j]=(0,r.useState)(D?.episodes?.items??[]),[R,A]=(0,r.useState)(D?.queryVariables.after),$=i.formatMessage(I.title),k=(0,_.m)({canonicalPath:v.Mk.TITLE_EPISODES,metaDescription:I.metaDescription,metaKeywords:I.metaKeywords}),L=(t=D?.selectedTab,a=D?.currentSeason,s=D?.currentYear,t===C.Seasons&&a?new URLSearchParams({season:a.toLowerCase()}):t===C.Years&&s?new URLSearchParams({year:s.toLowerCase()}):void 0),[Y,O]=(0,r.useState)([]),F=(0,b.T)(Y.slice(0,50).map(({id:e})=>e),!0);(0,r.useEffect)(()=>{F?.data&&O(Y.slice(50))},[F?.data]),(0,r.useEffect)(()=>{j(D?.episodes?.items??[]),A(D?.queryVariables.after),O(D?.episodes?.items?.map(e=>({id:e.id}))??[])},[D]);let B=D?.topRated?[]:D?.topTen??[],V=(D?.episodes.total??0)>N.length,Q=(D?.episodesWidgetData?.totalEpisodes?.total??0)>(N.length??0);return(0,n.jsxs)(g.A,{pageTitle:$,backButtonProps:{routeArgs:{tconst:o},routeConfig:v.Mk.TITLE_MAIN},contentData:e,pageMetadata:{...k,canonicalQuery:L},moreFromLinks:c,children:[!!D?.episodesWidgetData&&(0,n.jsx)(x.A,{data:D.episodesWidgetData,fetching:!1,hideNavigation:!0,hideFeatureHeader:!0}),(0,n.jsxs)(d.PageSection,{sidePadding:"pageMargin",children:[(0,n.jsx)(X,{section:D}),0===N.length&&(0,n.jsx)(m.A,{pageTitle:$,contributionSection:M?.contributionSection,helpSection:M?.helpSection,editUrlOverride:`${(0,y.Ki)()}/updates?ref_=${w}_cn_eps&update=episode&parent=${o}`}),(0,n.jsxs)(ec,{children:[N.map((e,t)=>(0,n.jsx)(q,{episode:e,topRated:B.includes(e.id),position:D?.topRated?`#${t+1}`:void 0},e.id)),!!V&&(0,n.jsx)("article",{children:(0,n.jsx)(h.Ay,{query:en,queryVariables:{...D?.queryVariables??{},returnUrl:(0,u.HB)(),after:R},total:D?.episodes.total??0,onDataReceived:e=>{if(e.title?.episodes?.episodes?.edges){let t=e.title.episodes.episodes.edges.map(({node:e})=>{let t,a,s,i,o;return a=t=e.primaryImage,s=(t?.height??0)>(t?.width??0),i=e.images?.edges?.[0]?.node,o=(i?.width??0)>(i?.height??0),s&&o&&(a=i),{id:e.id,type:e.titleType?.id??"none",season:e.series?.displayableEpisodeNumber.displayableSeason.displayableProperty.value.plainText??"",episode:e.series?.displayableEpisodeNumber.episodeNumber.displayableProperty.value.plainText??"",titleText:e.titleText?.text??"",releaseDate:e.releaseDate,releaseYear:e.releaseDate?.year??void 0,image:(0,er.o7)(a,a?.caption?.plainText),plot:e.plot?.plotText?.plaidHtml??void 0,aggregateRating:e.ratingsSummary?.aggregateRating??void 0,voteCount:e.ratingsSummary?.voteCount,canRate:!!e.canRate?.isRatable,contributionUrl:e.imageUploadLink?.url}});j([...N,...t]),O(t.map(e=>({id:e.id})))}e.title?.episodes?.episodes?.pageInfo.hasNextPage&&e.title?.episodes?.episodes?.pageInfo.endCursor&&A(e.title.episodes.episodes.pageInfo.endCursor)},fetched:N.length,pageSize:50,pathToPageInfo:"title.episodes.episodes.pageInfo",paginationType:"both"})}),!!Q&&D?.selectedTab===C.TopRated&&(0,n.jsx)(d.TextButton,{href:f({refSuffix:[E.xf.EPISODE,E.xf.TRAILER],query:{series:o,count:"250",sort:"user_rating,desc"}}),postIcon:"chevron-right",alignContent:"left",children:i.formatMessage(I.showMore)})]}),(0,n.jsx)(P,{section:D})]})]})},ec=f.default.section.withConfig({componentId:"sc-9736f9c1-0"})(["display:flex;flex-direction:column;gap:",";"],c.spacing.xs);var ep=a(201565),ef=!0;let eu=e=>(0,n.jsx)(ep.A,{baseColor:"base",orientContent:"full",hideAdWrap:!0,cti:l.CTIS.TITLE_SUBPAGES_CTI,children:(0,n.jsx)(ed,{...e})})}},e=>{e.O(0,[46593,52818,65516,36619,51621,46792,80070,45013,831,81120,67804,84333,66184,52937,4386,2546,11916,46932,7171,23172,43581,53631,74704,91165,90636,38792],()=>e(e.s=748821)),_N_E=e.O()}]);