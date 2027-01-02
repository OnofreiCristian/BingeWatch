"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[81120],{336692:(e,t,i)=>{i.d(t,{KW:()=>g,Ts:()=>m,hC:()=>s,og:()=>d});var a,r,n=i(812364),l=i.n(n),o=i(572210),s=((a={}).TITLE="title",a.NAME="name",a),d=((r={}).NAMES="names/",r.TITLES="titles/",r.ALL="",r);async function c(e,t){let i=function(e){if(e){let t=e.toLowerCase();return t.length>40&&(t=t.substr(0,40)),encodeURIComponent(t=t.replace(/^\s*/,""))}return""}(e);if(""===i)return[];let a=`https://v3.sg.media-imdb.com/suggestion/${t}x/${i}.json`,r=await fetch(a,{method:"GET",headers:{}});return r?.json()}let g=async(e,t)=>{var i=await c(e,t);let a=[];for(let{id:e,i:t,l:r,s:n,q:l,y:s}of i?.d??[])a.push({id:e,displayText:s&&1?`${r} (${s})`:r,metaText:n,entityType:l?"title":"name",imageModel:(0,o.gC)({caption:r,height:t?.height,width:t?.width,url:t?.imageUrl})});return a},m=l()(async(e,t,i)=>{i(await g(e,t))},200)},338268:(e,t,i)=>{i.d(t,{E:()=>l,H:()=>n});var a=i(815783),r=i(710364);function n({originalTitleText:e,titleText:t}){let i=(0,a._8)().context;if(e||t)return l(i,e,t)}function l(e,t,i){return(0,r.Ay)(e)?o(t):o(i)}function o(e){if(e)return"string"==typeof e?e:e.text}},428795:(e,t,i)=>{i.d(t,{I:()=>r,j:()=>n});var a=i(726626);let r=(0,a.Ay)`
    fragment NameListItemMetadata on Name {
        id
        primaryImage {
            url
            caption {
                plainText
            }
            width
            height
        }
        nameText {
            text
        }
        primaryProfessions {
            category {
                text
            }
        }
        professions {
            profession {
                text
            }
        }
        knownForV2(limit: 1) {
            credits {
                title {
                    id
                    originalTitleText {
                        text
                    }
                    titleText {
                        text
                    }
                    titleType {
                        canHaveEpisodes
                    }
                    releaseYear {
                        year
                        endYear
                    }
                }
                episodeCredits(first: 0) {
                    yearRange {
                        year
                        endYear
                    }
                }
            }
        }
        bio {
            displayableArticle {
                body {
                    plaidHtml(
                        queryParams: $refTagQueryParam
                        showOriginalTitleText: $originalTitleText
                    )
                }
            }
        }
    }
`,n=(0,a.Ay)`
    fragment NameMeterRanking on Name {
        meterRanking {
            currentRank
            rankChange {
                changeDirection
                difference
            }
        }
    }
`},571145:(e,t,i)=>{function a(e,t,i){let a="";return e&&t?a=e===t?e.toString():`${e}–${t}`:e&&i&&!t?a=`${e}– `:e&&(a=`${e}`),a}function r(e,t){if(e)return a(e.year,e.endYear,t)}i.d(t,{M:()=>a,Q:()=>r})},572210:(e,t,i)=>{i.d(t,{gC:()=>n,o7:()=>r,yb:()=>a});let a=(e,t,i=!1)=>{let a;if(e&&e.url&&e.height&&e.width){let r=e.caption?.plainText||t;a={url:e.url,maxHeight:e.height,maxWidth:e.width,caption:i?t:r}}return a},r=(e,t)=>{let i;return e&&e.url&&e.height&&e.width&&t&&(i={url:e.url,maxHeight:e.height,maxWidth:e.width,caption:t}),i},n=e=>{let t;return e&&e.url&&e.height&&e.width&&e.caption&&(t={url:e.url,maxHeight:e.height,maxWidth:e.width,caption:e.caption}),t}},623403:(e,t,i)=>{i.d(t,{Ay:()=>T,qE:()=>g});var a=i(406029),r=i(756702),n=i(316643),l=i(62452),o=i(246139),s=i(455729),d=i(433358),c=i(169367);let g=({className:e,name:t,error:i,errorMessage:o,onClickRetry:d,canRetry:g})=>{let T=(0,r.isProdStage)(),f=(0,c._)({id:"error_common_sorryLoadingPage",defaultMessage:"Sorry, there was an error loading the page."}),p=(0,c._)({id:"common_buttons_retry",defaultMessage:"Try again"}),h=(0,c._)({id:"error_500_title",defaultMessage:"Error"}),y=s.useContext(l.Theme),x=`color-${y.palette.baseColor}`;return(0,a.jsxs)("div",{className:e,"data-testid":"retry-error",children:[(0,a.jsx)(u,{className:x,children:o??f}),!!g&&(0,a.jsx)(m,{"data-testid":"retry",onColor:"textPrimary",onClick:e=>d(e),children:p}),!T&&(0,a.jsxs)("div",{"data-testid":"retry-error-debug",children:[(0,a.jsx)(n.SectionTitle,{children:h}),(0,a.jsx)(u,{className:x,children:`"${t}" failed to load. Reason: "${i?.message}" Check console for errors.`})]})]})},m=(0,d.default)(n.SecondaryButton).withConfig({componentId:"sc-adc8abd9-0"})(["display:block;margin:0 auto;"]),u=(0,d.default)(n.ErrorMessage).withConfig({componentId:"sc-adc8abd9-1"})(["padding-top:5rem;padding-bottom:1.5rem;text-align:center;&.color-base{","}&.color-baseAlt{","}"],(0,o.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,o.setPropertyToColorVar)("color","ipt-on-baseAlt-textPrimary-color")),T=g},631170:(e,t,i)=>{i.d(t,{De:()=>d,JB:()=>c,L_:()=>s,Mh:()=>l,TF:()=>o,bx:()=>n,xy:()=>g});var a=i(726626),r=i(728711);let n=(0,a.Ay)`
    fragment TitleTopCastAndCrew on Title {
        id
        principalCreditsV2(
            filter: { mode: "NARROWED" }
            useEntitlement: false
        ) {
            grouping {
                groupingId
                text
            }
            credits(limit: 4) {
                name {
                    id
                    nameText {
                        text
                    }
                }
            }
        }
    }
`,l=(0,a.Ay)`
    fragment TitleMeterRanking on Title {
        meterRanking {
            currentRank
            rankChange {
                changeDirection
                difference
            }
        }
    }
`,o=(0,a.Ay)`
    fragment TitleListItemMetadataEssentials on Title {
        ...BaseTitleCard
        series {
            displayableEpisodeNumber {
                displayableSeason {
                    text
                }
                episodeNumber {
                    text
                }
            }
            series {
                id
                originalTitleText {
                    text
                }
                releaseYear {
                    endYear
                    year
                }
                titleText {
                    text
                }
            }
        }
    }
    ${r.is}
`,s=(0,a.Ay)`
    fragment TitleListItemMetadata on Title {
        ...TitleListItemMetadataEssentials
        latestTrailer {
            id
        }
        plot {
            plotText {
                plainText
            }
        }
        releaseDate {
            day
            month
            year
        }
        productionStatus(useEntitlement: false) {
            currentProductionStage {
                id
                text
            }
        }
    }
    ${o}
`,d=(0,a.Ay)`
    fragment TitleListItemMetascore on Title {
        metacritic {
            metascore {
                score
            }
        }
    }
`,c=(0,a.Ay)`
    fragment TitleTotalEpisodes on Title {
        episodes {
            episodes(first: 0) {
                total
            }
        }
    }
`,g=(0,a.Ay)`
    fragment TitleListFacetFields on TitleListItemSearchConnection {
        genres: facet(facetField: GENRES) {
            filterId
            text
            total
        }

        keywords: facet(facetField: KEYWORDS) {
            filterId
            text
            total
        }

        watchOptions: facet(facetField: WATCH_PROVIDERS) {
            filterId
            text
            total
        }

        titleTypes: facet(facetField: TITLE_TYPE) {
            filterId
            text
            total
        }
    }
`},710364:(e,t,i)=>{i.d(t,{Ay:()=>l,TL:()=>n,a7:()=>r});var a=i(815783);let r=e=>!!e.sidecar?.localizationResponse?.isOriginalTitlePreferenceSet,n=()=>{let{context:e}=(0,a._8)();return r(e)},l=r},728711:(e,t,i)=>{i.d(t,{NN:()=>l,Ob:()=>n,is:()=>r});var a=i(726626);let r=(0,a.Ay)`
    fragment BaseTitleCard on Title {
        id
        titleText {
            text
        }
        titleType {
            id
            text
            canHaveEpisodes
            displayableProperty {
                value {
                    plainText
                }
            }
        }
        originalTitleText {
            text
        }
        primaryImage {
            id
            width
            height
            url
            caption {
                plainText
            }
        }
        releaseYear {
            year
            endYear
        }
        ratingsSummary {
            aggregateRating
            voteCount
        }
        runtime {
            seconds
        }
        originalRuntime {
            seconds
        }
        certificate {
            rating
        }
        canRate {
            isRatable
        }
        titleGenres {
            genres(limit: 3) {
                genre {
                    text
                }
            }
        }
    }
`,n=(0,a.Ay)`
    fragment TitleCardTrailer on Title {
        latestTrailer {
            id
        }
    }
`,l=(0,a.Ay)`
    fragment PersonalizedTitleCardUserRating on Title {
        userRating @include(if: $includeUserRating) {
            value
        }
    }
`}}]);