"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[53631],{482775:(e,t,a)=>{a.d(t,{hG:()=>s,sJ:()=>n});var i=a(71434),r=a.n(i);let n={actor:"Actor",actress:"Actress",animation_department:"Animation Department",art_department:"Art Department",art_director:"Art Director",assistant_director:"Second Unit Director or Assistant Director",camera_department:"Camera and Electrical Department",casting_department:"Casting Department",casting_director:"Casting Director",choreographer:"Choreographer",cinematographer:"Cinematographer",composer:"Composer",costume_department:"Costume and Wardrobe Department",costume_designer:"Costume Designer",costume_supervisor:"Costume Supervisor",director:"Director",editor:"Editor",editorial_department:"Editorial Department",electrical_department:"Electrical Department",hair_stylist:"Hair Stylist",intimacy_coordinator:"Intimacy Coordinator",location_management:"Location Management",make_up_artist:"Make-Up Artist",make_up_department:"Make-Up Department",miscellaneous:"Additional Crew",music_department:"Music Department",music_supervisor:"Music Supervisor",producer:"Producer",production_department:"Production Department",production_designer:"Production Designer",production_manager:"Production Manager",property_master:"Property Master",script_department:"Script and Continuity Department",script_supervisor:"Script Supervisor",self:"Self",set_decorator:"Set Decorator",showrunner:"Showrunner",sound_department:"Sound Department",soundtrack:"Soundtrack",special_effects:"Special Effects",stunt_coordinator:"Stunt Coordinator",stunts:"Stunts",thanks:"Thanks",transportation_department:"Transportation Department",visual_effects:"Visual Effects",writer:"Writer",accountant:"Accountant",assistant:"Assistant",executive:"Executive",legal:"Legal",manager:"Manager",music_artist:"Music Artist",podcaster:"Podcaster",publicist:"Publicist",talent_agent:"Talent Agent"};r().invert(n);let s={CAST:"amzn1.imdb.concept.name_credit_group.7caf7d16-5db9-4f4f-8864-d4c6e711c686",CREATOR:"amzn1.imdb.concept.name_credit_group.85198717-6c2d-481e-93a5-47858774bcce",DIRECTOR:"amzn1.imdb.concept.name_credit_category.ace5cb4c-8708-4238-9542-04641e7c8171",STAR:"amzn1.imdb.concept.name_credit_group.7510356e-fde9-438e-b3ad-0099ba6bc8ce",WRITER:"amzn1.imdb.concept.name_credit_category.c84ecaff-add5-4f2e-81db-102a41881fe3"}},570218:(e,t,a)=>{a.d(t,{S:()=>d});var i=a(406029),r=a(316643);a(455729);var n=a(559871),s=a(964901);let o={id:"common_featureHeader_ariaLabel_editLink",defaultMessage:"{featureTitle}: edit"},l={id:"common_featureHeader_ariaLabel_editDrawer",defaultMessage:"{featureTitle} list"},c={id:"common_featureHeader_link_info",defaultMessage:"More information"},d=e=>{let t=(0,n.tz)(),a="string"==typeof e.title?e.title:t.formatMessage(e.title),d=t.formatMessage(o,{featureTitle:a}),u=t.formatMessage(l,{featureTitle:a}),p=t.formatMessage(c),m=null;e.editDropdownItems?m=(0,i.jsx)(s.j,{buttonType:"dropdown",editDropdownItems:e.editDropdownItems,ariaLabel:d,drawerAriaLabel:u}):e.editHref?m=(0,i.jsx)(s.j,{editHref:e.editHref,ariaLabel:d,drawerAriaLabel:u,buttonType:"editButton",bypassUberEdit:e.bypassUberEdit}):e.infoHref?m=(0,i.jsx)(r.IconButton,{name:"help-outline",label:p,href:e.infoHref}):e.overrideButton&&(m=e.overrideButton);let f=e.shouldSupportDeepLink&&e.id?{linkType:"hash",href:`#${e.id}`}:{},b=e.titleComponent?r.Title:r.SectionTitle;return(0,i.jsx)(b,{...e.subtitleProps,...f,description:e.description,"data-testid":e["data-testid"],actions:m,className:e.className,children:(0,i.jsx)("span",{id:e.id,children:a})})}},571945:(e,t,a)=>{a.d(t,{K:()=>n,l:()=>r});var i=a(726626);let r=(0,i.Ay)`
    fragment TitlePageMetaData on Title {
        id
        canRate {
            isRatable
        }
        certificate {
            rating
        }
        runtime {
            seconds
        }
        ratingsSummary {
            aggregateRating
            voteCount
        }
        titleGenres {
            genres(limit: 3) {
                genre {
                    text
                }
            }
        }
        meta {
            canonicalId
            publicationStatus
        }
        titleType {
            id
            text
            canHaveEpisodes
            isSeries
            isEpisode
        }
        titleText {
            text
        }
        originalTitleText {
            text
        }
        releaseYear {
            year
            endYear
        }
        plot {
            plotText {
                plainText
            }
            machineTranslatedText {
                value {
                    plainText
                }
            }
        }
        primaryImage {
            url
            height
            width
            caption {
                plainText
            }
        }
        series {
            episodeNumber {
                episodeNumber
                seasonNumber
            }
            nextEpisode {
                id
            }
            previousEpisode {
                id
            }
            series {
                id
                titleText {
                    text
                }
                originalTitleText {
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
        }
        productionStatus(useEntitlement: false) {
            restriction {
                restrictionReason
                unrestrictedTotal
            }
            currentProductionStage {
                id
            }
        }
        countriesOfOrigin {
            countries(limit: 1) {
                id
            }
        }
        castV2: principalCreditsV2(
            filter: { mode: "TOP_CAST" }
            useEntitlement: false
        ) {
            credits(limit: 4) {
                name {
                    id
                    nameText {
                        text
                    }
                }
            }
        }
        crewV2: principalCreditsV2(
            filter: { mode: "NARROWED", includeAppearances: false }
            useEntitlement: false
        ) {
            grouping {
                groupingId
            }
            credits {
                name {
                    id
                    nameText {
                        text
                    }
                }
            }
        }
    }
`,n=(0,i.Ay)`
    fragment TitleSubNav on Title {
        subNavCredits: credits(first: 0) {
            total
        }
        subNavReviews: reviews(first: 0) {
            total
        }
        subNavTrivia: trivia(first: 0) {
            total
        }
        subNavFaqs: faqs(first: 0) {
            total
        }
    }
`},964901:(e,t,a)=>{a.d(t,{j:()=>u});var i=a(406029),r=a(316643);a(455729);var n=a(555538),s=a(534431),o=a(28743),l=a(704612),c=a(861430),d=a(469911);let u=e=>{let{ariaLabel:t,drawerAriaLabel:a,testId:u,className:p,bypassUberEdit:m,disabled:f}=e,b="editHref"in e?e.editHref:void 0,T="menuItem"===e.buttonType?e.indentLevel:void 0,_="responsiveButton"===e.buttonType?e.iconName:void 0,g=(0,l.kM)({weblabID:o.Fs.IMDB_UBER_EDIT_NEXT_1228775,treatments:{T1:!0}}),{canUseUberEdit:S}=(0,d.EU)(),x=b?.startsWith((0,s.Ki)());if(g&&S&&!m){if("dropdown"===e.buttonType)return(0,i.jsx)(n.f,{ariaLabel:t,drawerAriaLabel:a,buttonType:e.buttonType,editDropdownItems:e.editDropdownItems,label:e.label,className:p,testId:u});if(x)switch(e.buttonType){case"menuItem":return(0,i.jsx)(n.f,{contributionLink:{url:b},ariaLabel:t,drawerAriaLabel:a,buttonType:e.buttonType,label:e.label,indentLevel:T,className:p,testId:u});case"responsiveButton":return(0,i.jsx)(n.f,{contributionLink:{url:b},ariaLabel:t,drawerAriaLabel:a,buttonType:e.buttonType,label:e.label,iconName:_,className:p,testId:u});case"editButton":return(0,i.jsx)(n.f,{contributionLink:{url:b},ariaLabel:t,drawerAriaLabel:a,buttonType:e.buttonType,label:e.label,className:p,testId:u});default:return(0,i.jsx)(n.f,{contributionLink:{url:b},ariaLabel:t,drawerAriaLabel:a,buttonType:e.buttonType??"button",label:e.label,className:p,testId:u})}}switch(e.buttonType){case"dropdown":return null;case"editButton":return(0,i.jsx)(c.l,{ariaLabel:t,href:b,className:p,testId:u,isLinkOut:e.isLinkOut,disabled:f});case"menuItem":return(0,i.jsx)(r.MenuListItem,{href:b,target:"_blank",className:p,id:u,indentLevel:T,postIconName:"launch",children:e.label});case"textButton":return(0,i.jsx)(r.TextButton,{ariaLabel:t,href:b,className:p,"data-testid":u,children:e.label});case"secondaryButton":return(0,i.jsx)(r.SecondaryButton,{ariaLabel:t,href:b,className:p,"data-testid":u,children:e.label});case"responsiveButton":return(0,i.jsx)(r.ResponsiveButton,{ariaLabel:t,href:b,className:p,"data-testid":u,iconName:e.iconName??"edit",transitionAt:"m",onColor:"textSecondary",width:"half-padding",label:e.label});default:return(0,i.jsx)(r.TextButton,{ariaLabel:t,href:b,className:p,"data-testid":u,radius:"none",height:"large",onColor:"accent2",children:e.label})}}},979582:(e,t,a)=>{a.d(t,{Ay:()=>A,N7:()=>$,N_:()=>y,is:()=>N,rG:()=>M,s8:()=>I});var i=a(406029);a(455729);var r=a(559871),n=a(576309),s=a(169367),o=a(482775),l=a(439089),c=a(571145),d=a(901425),u=a(349619),p=a(26732),m=a(30750),f=a(470045),b=a(338268),T=a(82120),_=a(28743),g=a(704612),S=a(190870),x=a(626716),E=a(571945);function h(e){return(0,b.H)({originalTitleText:e?.originalTitleText,titleText:e?.titleText})}function v(e){if(!e?.titleType)return;let t=e.titleType.id;return t&&t!==n.$z.MOVIE?e.titleType.text:void 0}function y(e,t){let a=e.titleData,i=function(e){let t;if(!e?.titleType)return x.p.Website;switch(e.titleType.id){case n.$z.MUSIC_ALBUM:case n.$z.MUSIC_EP:t=x.p.MusicAlbum;break;case n.$z.MUSIC_RECORDING:case n.$z.MUSIC_SINGLE:case n.$z.MUSIC_SONG:t=x.p.MusicSong;break;case n.$z.TV_EPISODE:case n.$z.TV_PILOT:case n.$z.WEB_EPISODE:t=x.p.VideoEpisode;break;case n.$z.MOVIE:case n.$z.SHORT:case n.$z.TV_MOVIE:t=x.p.VideoMovie;break;case n.$z.VIDEO:case n.$z.VIDEO_GAME:t=x.p.VideoOther;break;case n.$z.TV_MINI_SERIES:case n.$z.TV_SEASON:case n.$z.TV_SERIES:case n.$z.TV_SHORT:case n.$z.TV_SPECIAL:case n.$z.WEB_SERIES:t=x.p.VideoTvShow;break;default:t=x.p.Website}return t}(a);if(!a||!t||e.subPageTitleString)return{type:i};let r=t,s=a?.ratingsSummary?.aggregateRating;s&&(r+=` ⭐ ${String(s.toPrecision(2))}`);let o=a?.titleGenres?.genres;if(o&&o.length){for(let e of(r+=" | ",o))r+=`${e.genre.text}, `;r=r.slice(0,-2)}let c="",d=a?.runtime?.seconds;d&&(c+=(0,l.a)(d,l.j.HOURS_MINUTES_EXPLICIT_SHORT));let u=a?.certificate?.rating;return u&&(c+=` | ${u}`),{type:i,enhancedTitle:r,enhancedDescription:c}}function I(e,t,a){if(!e)return;let i=(0,b.E)(a,e.originalTitleText,e.titleText);if(!i)return;let r=(0,f.d)(a,e.series),n=r?`"${r}" ${i}`:`${i}`,s=v(e),o=(0,c.Q)(e.releaseYear,e.titleType?.canHaveEpisodes),l=(0,u.tcJ)(a)({tconst:t,refSuffix:p.xf.SEE_MORE});return D(`<a href="${l}">${n}</a>`,s,o)}function D(e,t,a){return t&&a?`${e} (${t} ${a})`:t?`${e} (${t})`:a?`${e} (${a})`:`${e}`}function M(e){let t=(0,f.Y)(e?.series),a=h(e);if(e&&a)return D(t?`"${t}" ${a}`:`${a}`,v(e),(0,c.Q)(e.releaseYear,e.titleType?.canHaveEpisodes))}function L(e,t){return e?.crewV2?.find(e=>t===e.grouping.groupingId)}function $(e){let t=(0,r.tz)(),a=h(e),i=(0,g.kM)({weblabID:_.Fs.IMDB_MACHINE_TRANSLATE_1371427,treatments:{T1:!0}});if(!e)return;let n=i?e.plot?.machineTranslatedText?.value?.plainText??e.plot?.plotText?.plainText:e.plot?.plotText?.plainText,s=e.castV2?.[0]?.credits.map(e=>e.name.nameText?.text),l=[L(e,o.hG.DIRECTOR)?.credits.map(e=>e.name.nameText?.text)],c=[L(e,o.hG.CREATOR)?.credits.map(e=>e.name.nameText?.text)],d=e.titleType?.canHaveEpisodes?c:l,u=s?s.filter(e=>!!e).join(", "):void 0,p=d?.[0]?d[0].filter(e=>!!e).join(", "):void 0;if(!a&&!p&&!u&&!n)return;let m=a&&(p||u||n)?`${a}:`:void 0,f=e.titleType?.canHaveEpisodes?{id:"title_main_page_description_with_writer",defaultMessage:"Created by {directorsOrCreatorsString}."}:{id:"title_main_page_description_with_director",defaultMessage:"Directed by {directorsOrCreatorsString}."};return[m,p?t.formatMessage(f,{directorsOrCreatorsString:p}):void 0,u?t.formatMessage({id:"title_main_page_description_with_cast",defaultMessage:"With {castString}."},{castString:u}):void 0,n?`${n}`:void 0].filter(e=>!!e).join(" ")}function w(e,t=!0){let a=M(e.titleData),i=$(e.titleData);return{title:(a?[a,e.subPageTitleString,t?"IMDb":""].filter(e=>!!e).join(" - "):void 0)||void 0,description:(e.subPageDescriptionString?[a,e.subPageDescriptionString].filter(e=>!!e).join(" - "):i)||void 0,canonicalPath:e.canonicalPath,canonicalQuery:e.canonicalQuery}}let C={id:"title_main_meta_keywords",defaultMessage:"Reviews, Showtimes, DVDs, Photos, User Ratings, Synopsis, Trailers, Credits"},N=e=>{let{title:t,description:a,canonicalPath:r=m.Mk.TITLE_MAIN,canonicalQuery:n}=w(e),{subPageKeywords:o,structuredData:l,templateData:c}=e,u=w(e,!1).title,p=y(e,u),f=(0,s._)(C),b=e.titleData?.meta?.canonicalId??"",_=(0,T.PZ)(r,{tconst:b,...c},n),g=(0,d.h)(_);return(0,i.jsx)(S.$g,{title:t,canonicalUrl:r?_:void 0,description:a,image:e.titleData?.primaryImage,structuredData:l,openGraphData:p,keywords:o||f,hrefLangEntries:g,noIndex:e.noIndex})},A=N;N.fragments={titleData:E.l}}}]);