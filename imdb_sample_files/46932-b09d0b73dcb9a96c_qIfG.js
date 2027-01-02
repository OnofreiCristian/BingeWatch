"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[46932],{246932:(e,t,a)=>{a.d(t,{A:()=>ec});var s=a(406029),o=a(563382),i=a(316643),r=a(246139),l=a(726626),n=a(455729),d=a(559871),c=a(433358),m=a(672679),g=a(642953),p=a(695992),u=a(114291),f=a(72915),b=a(249807),x=a(349619),h=a(26732),I=a(789968),T=a(81378),C=a(572210),y=a(82120),L=a(804050),v=a(275071),P=a(649677),M=a(545816),$=a(202790),A=a(689155),_=a(668531),j=a(872103),E=a(472751),V=a(944530);let N=(0,l.Ay)`
    fragment AddConstToListMenuItem on List {
        id
        name {
            originalText
        }
    }
`,S=({listData:e,isElementInList:t,constId:a,listClass:o,onError:r,primaryText:l})=>{let c=(0,d.tz)(),{value:g}=(0,h.fQ)(),p=(0,j.w)()??"",b=(0,_.e)(),{onClick:I}=(0,E.g)(a,l??""),{listMainLinkBuilder:T,userCheckinsLinkBuilder:C,userFavoritePeopleLinkBuilder:y}=(0,x.ySo)(),{palette:{baseColor:L}}=(0,n.useContext)(i.ThemeContext),{pageType:v}=(0,f.y)(),N=(0,u.A$)()&&v===$.PageType.NAME,S=e.id,w=e.name?.originalText||"",k=c.formatMessage({id:"addConstToListMenuItem_goToList_ariaLabel",defaultMessage:"Go to list: {listTitle}"},{listTitle:w}),[Y,H]=(0,n.useState)(t),{addConstToList:W,removeConstFromList:Q}=(0,A.HY)({overrideRefTag:N?g+`_${S}`:g}),{addToWatchedTitles:B}=(0,M.J)(),{executeAddConstToList:q,addConstToListResult:U}=W,{executeRemoveConstFromList:K,removeConstFromListResult:G}=Q,J=U?.error||G?.error,X=()=>{o===m.mbz.FavoriteActors?(I(),H(!Y)):Y?(K(S,a),H(!1)):(q(S,a),H(!0),o===m.mbz.CheckIns&&B(a))},Z=T({lsconst:S,refSuffix:h.xf.EMPTY});return(o===m.mbz.CheckIns?Z=C({urconst:b??p,refSuffix:h.xf.EMPTY}):o===m.mbz.FavoriteActors&&(Z=y({urconst:b??p,refSuffix:h.xf.EMPTY})),J)?(r(J),null):(0,s.jsxs)(D,{className:L,children:[(0,s.jsxs)(F,{onClick:X,onKeyDown:e=>{(0,P.isEnterOrSpaceKey)(e)&&X()},role:"button",tabIndex:0,"data-titleinlist":Y,className:L,children:[!!Y&&(0,s.jsx)(z,{name:"playlist-add-check",className:L}),!Y&&(0,s.jsx)(O,{name:"add"}),(0,V.P6)(e,c,!0)]}),(0,s.jsx)(R,{href:Z,"aria-label":k,className:L,children:(0,s.jsx)(i.Icon,{name:"chevron-right"})})]})};S.fragments={addConstToListMenuItem:N};let w=`
    &:focus {
        ${(0,r.focusOnBaseAlt)()}
    }

    &:hover {
        background: rgba(
            ${(0,r.getColorVarValue)("ipt-on-baseAlt-rgb")},
            ${(0,r.getColorVarValue)("ipt-baseAlt-hover-opacity")}
        );
        background: rgba(
            ${(0,r.getColorVar)("ipt-on-baseAlt-rgb")},
            ${(0,r.getColorVar)("ipt-baseAlt-hover-opacity")}
        );
    }

    &:active {
        background: rgba(
            ${(0,r.getColorVarValue)("ipt-on-baseAlt-rgb")},
            ${(0,r.getColorVarValue)("ipt-baseAlt-pressed-opacity")}
        );
        background: rgba(
            ${(0,r.getColorVar)("ipt-on-baseAlt-rgb")},
            ${(0,r.getColorVar)("ipt-baseAlt-pressed-opacity")}
        );
    }
`,k=`
    &:focus {
        ${(0,r.focusOnBase)()}
    }

    &:hover {
        background: rgba(
            ${(0,r.getColorVarValue)("ipt-on-base-rgb")},
            ${(0,r.getColorVarValue)("ipt-base-hover-opacity")}
        );
        background: rgba(
            ${(0,r.getColorVar)("ipt-on-base-rgb")},
            ${(0,r.getColorVar)("ipt-base-hover-opacity")}
        );
    }

    &:active {
        background: rgba(
            ${(0,r.getColorVarValue)("ipt-on-base-rgb")},
            ${(0,r.getColorVarValue)("ipt-base-pressed-opacity")}
        );
        background: rgba(
            ${(0,r.getColorVar)("ipt-on-base-rgb")},
            ${(0,r.getColorVar)("ipt-base-pressed-opacity")}
        );
    }
`,D=c.default.div.withConfig({componentId:"sc-b590be85-0"})(["display:flex;align-items:center;width:100%;&.base{","}&.baseAlt{","}"],k,w),F=c.default.div.withConfig({componentId:"sc-b590be85-1"})(["flex-grow:1;cursor:pointer;padding:0.75rem 1rem 0.75rem 0.75rem;position:relative;text-overflow:ellipsis;overflow:hidden;word-break:break-all;white-space:nowrap;&::after{position:absolute;content:'';right:0;top:20%;height:60%;width:1px;}&.base::after{","}&.baseAlt::after{","}"],(0,r.setPropertyToColorVar)("background-color","ipt-base-border-color"),(0,r.setPropertyToColorVar)("background-color","ipt-baseAlt-border-color")),O=(0,c.default)(i.Icon).withConfig({componentId:"sc-b590be85-2"})(["margin-right:0.5rem;"]),z=(0,c.default)(O).withConfig({componentId:"sc-b590be85-3"})(["&.base{","}&.baseAlt{","}"],(0,r.setPropertyToColorVar)("color","ipt-on-base-accent4-color"),(0,r.setPropertyToColorVar)("color","ipt-on-baseAlt-accent4-color")),R=c.default.a.withConfig({componentId:"sc-b590be85-4"})(["padding:0.75rem 1rem;flex-shrink:0;&.base{"," ","}&.baseAlt{"," ","}"],(0,r.setPropertyToColorVar)("color","ipt-on-base-textHint-color"),k,(0,r.setPropertyToColorVar)("color","ipt-on-baseAlt-textHint-color"),w),Y={id:"common_add_to_list_buttonText",defaultMessage:"Add to list"},H={id:"addConstToListPrompt_label_createList",defaultMessage:"Create new list"},W={id:"error_emptyStates_addConstToList_title",defaultMessage:"There was a problem. Please try again."},Q={id:"common_label_viewWatchlist",defaultMessage:"View Watchlist"},B={id:"error_signedOut_addConstToList_title",defaultMessage:"Sign in to create or view a list."},q={id:"common_ariaLabel_closePrompt",defaultMessage:"Close Prompt"},U={id:"addConstToListPrompt_no_lists_found",defaultMessage:"No lists found"},K={id:"addConstToListPrompt_no_lists_found_search",defaultMessage:"No lists match your search"},G={id:"addConstToListPrompt_search_lists_placeholder",defaultMessage:"Search lists..."},J="actlp-error",X="actlp-creat-list",Z="actlp-watchlist",ee="actlp-no-list",et="addConstToListPrompt__panel",ea=(0,l.Ay)`
    query ACTLP_Prompt(
        $count: Int!
        $constId: ID!
        $after: ID
        $listElementType: ListTypeId
        $classTypes: [ListClassId!]
    ) {
        lists(
            first: $count
            filter: {
                listElementType: $listElementType
                classTypes: $classTypes
            }
            after: $after
        ) {
            total
            edges {
                node {
                    ...AddConstToListMenuItem
                    isElementInList(itemElementId: $constId)
                    listClass {
                        id
                    }
                }
            }
            pageInfo {
                hasNextPage
                endCursor
            }
        }
    }
    ${S.fragments.addConstToListMenuItem}
`,es={hasNextPage:!0,listItems:[],endCursor:null},eo=e=>{let t,a,{isOpen:r,onClose:l,primaryImage:c,primaryText:L,imageType:P,isRatable:M=!1}=e,$=c?.caption?.plainText||"",A=(0,p.D)(),_=(0,u.A$)(),j=(0,d.tz)(),{makeRefMarker:E}=(0,h.fQ)(),{listCreateLinkBuilder:V,listWatchlistLinkBuilder:N,registrationSignInLinkBuilder:w}=(0,x.ySo)(),{pageType:k,pageConst:D}=(0,f.y)(),F=e.constId||D,O=F?.startsWith("tt")??!1,z=F?.startsWith("nm")??!1,R=O&&M,eo=_?[m.mbz.ProList]:[m.mbz.FavoriteActors,...R?[m.mbz.CheckIns]:[],m.mbz.List],ec=(0,I.pm)();(0,v.c)(r);let em="poster";O&&(t=m.OI4.Titles),z&&(t=m.OI4.People,em="avatar");let[eg,ep]=(0,n.useState)(es),[eu,ef]=(0,n.useState)(""),eb=(0,n.useMemo)(()=>{let e=R?eg.listItems:eg.listItems.filter(e=>e.node?.listClass?.id!==m.mbz.CheckIns);return _&&eu.trim()?e.filter(e=>{let t=e.node?.name?.originalText||"";return z&&e?.node?.listClass?.id===m.mbz.FavoriteActors?(a=e,!1):t.toLowerCase().includes(eu.toLowerCase())}):e},[eg.listItems,eu,_,R]),[ex]=(0,b.j)({query:ea,requestPolicy:"network-only",variables:{constId:F,count:100,after:eg.endCursor,listElementType:t,classTypes:eo},context:{serverSideCacheable:!1,personalized:!0},pause:!r||!A||!F}),[eh,eI]=(0,n.useState)(void 0),eT=ex.fetching,eC=ex.error||eh,ey=ex.data?.lists?.total,eL=k&&F?(0,s.jsx)(i.TextLink,{href:w({refSuffix:[h.xf.LIST,h.xf.MENU],query:{u:`/${k}/${F}/`}}),text:j.formatMessage(B)}):null,ev=j.formatMessage(W);(0,n.useEffect)(()=>{r&&!eT&&ex.data?.lists&&eg.hasNextPage&&ep({listItems:ex.data?.lists?.edges?eg.listItems.concat(ex.data.lists.edges):eg.listItems,hasNextPage:ex.data?.lists?.pageInfo?.hasNextPage,endCursor:ex.data?.lists?.pageInfo?.endCursor})},[eg.hasNextPage,ex.data]),(0,n.useEffect)(()=>{r?ec({pageAction:T.t2.ADD_TO_LIST_OPEN,hitType:o.HitType.POP_UP,refMarkerSuffix:h.xf.EMPTY}):(ep({...es}),_&&ef(""))},[r]);let eP=!eC&&r&&A&&ey!==eg.listItems.length;return(0,s.jsxs)(ei,{"data-testid":"styled-list-prompt",isOpen:r,onCloseClicked:()=>{l(),ec({pageAction:T.t2.ADD_TO_LIST_CLOSE,hitType:o.HitType.POP_UP,refMarkerSuffix:h.xf.EMPTY})},panelClassName:et,baseColor:_?"base":"baseAlt",header:(0,s.jsx)(er,{type:em,subtitle:L,reverseTitleOrder:!0,title:j.formatMessage(Y),ariaLabel:$,imageModel:(0,C.yb)(c,$),imageType:P}),closePromptLabel:j.formatMessage(q),children:[(()=>A?(0,s.jsxs)(i.MenuList,{children:[!!_&&(0,s.jsx)(i.MenuListDivider,{}),!!O&&!_&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.MenuListItem,{className:Z,"data-testid":Z,href:N({refSuffix:h.xf.WATCHLIST}),postIconName:"chevron-right",children:(0,s.jsx)(g.F,{...Q})}),(0,s.jsx)(i.MenuListDivider,{})]}),(0,s.jsx)(i.MenuListItem,{className:X,"data-testid":X,href:_?(0,y.rM)(`${y.Nu}/list/`,E(h.xf.NEW),{}):V({refSuffix:h.xf.NEW}),target:_?"_blank":void 0,postIconName:_?"launch":"chevron-right",children:(0,s.jsx)(g.F,{...H})}),(0,s.jsx)(i.MenuListDivider,{}),!!_&&eg.listItems.length>0&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(ed,{children:(0,s.jsx)(i.TextInput,{name:"listSearch",placeholder:j.formatMessage(G),value:eu,onChange:e=>ef(e.target.value),ariaLabel:"Search existing lists"})}),(0,s.jsx)(i.MenuListDivider,{})]}),!!eC&&(0,s.jsx)(el,{className:J,"data-testid":J,title:eh?.graphQLErrors[0]?.extensions?.code==="FORBIDDEN"?eL:ev}),!eP&&0===eg.listItems.length&&!eu.trim()&&(0,s.jsx)(el,{className:ee,"data-testid":ee,title:(0,s.jsx)(g.F,{...U})}),!eP&&!!_&&eg.listItems.length>0&&0===eb.length&&eu.trim()&&(0,s.jsx)(el,{className:ee,"data-testid":ee,title:(0,s.jsx)(g.F,{...K})}),!!z&&!_&&!!a&&!!F&&(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(S,{listData:a.node,listClass:a.node?.listClass?.id,isElementInList:a.node.isElementInList||!1,constId:F,onError:eI,primaryText:L},a.node.id)}),!eC&&!!F&&eb.map(e=>(0,s.jsx)(S,{listData:e.node,listClass:e.node?.listClass?.id,isElementInList:e.node.isElementInList||!1,constId:F,onError:eI},e.node.id))]}):(0,s.jsx)(el,{className:J,"data-testid":J,title:eL}))(),!!eP&&(0,s.jsx)(en,{"data-testid":"actlp-loader",children:(0,s.jsx)(i.Loader,{})})]})},ei=(0,c.default)(i.Prompt).withConfig({componentId:"sc-cbb66409-0"})([".","{padding:0;",";min-height:18rem;}"],et,(0,r.setPropertyToShapeVar)("border-radius","ipt-cornerRadius")),er=(0,c.default)(i.PromptHeader).withConfig({componentId:"sc-cbb66409-1"})([""," ",""],(0,r.setPropertyToShapeVar)("border-top-left-radius","ipt-cornerRadius"),(0,r.setPropertyToShapeVar)("border-top-right-radius","ipt-cornerRadius")),el=(0,c.default)(L.W).withConfig({componentId:"sc-cbb66409-2"})([""," background:initial;min-height:7rem;padding:3rem;"],(0,r.setTypographyType)("body")),en=c.default.div.withConfig({componentId:"sc-cbb66409-3"})(["display:flex;min-height:7rem;justify-content:center;padding:3rem;"]),ed=c.default.div.withConfig({componentId:"sc-cbb66409-4"})(["padding:",";background:initial;"],r.spacing.m),ec=e=>(0,s.jsx)(h.g$,{value:h.xf.LIST,children:(0,s.jsx)(eo,{...e})})},469857:(e,t,a)=>{a.d(t,{u:()=>o});var s=a(726626);let o=(0,s.Ay)`
    fragment ImageListItemMetadata on Image {
        id
        url
        height
        width
        caption {
            plainText
        }
        names(limit: 4) {
            id
            nameText {
                text
            }
        }
        titles(limit: 1) {
            id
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
        }
    }
`},644107:(e,t,a)=>{a.d(t,{a:()=>o});var s=a(726626);let o=(0,s.Ay)`
    fragment VideoListItemMetadata on Video {
        id
        thumbnail {
            url
            width
            height
        }
        name {
            value
            language
        }
        description {
            value
            language
        }
        runtime {
            unit
            value
        }
        primaryTitle {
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
    }
`},689155:(e,t,a)=>{a.d(t,{HY:()=>x});var s=a(726626),o=a(469857),i=a(428795),r=a(34785),l=a(631170),n=a(644107),d=a(202790),c=a(815783),m=a(114291),g=a(26732),p=a(789968),u=a(960311);let f="list-item-add",b="list-item-delete",x=e=>{let[t,a]=(0,u.A)(h),[s,o]=(0,u.A)(I),i=(0,c._8)().context,{makeRefMarker:r}=(0,g.fQ)(),l=(0,p.pm)(),n=(0,m.A$)()&&i.pageType===d.PageType.NAME,x=!!i.sidecar?.localizationResponse.isOriginalTitlePreferenceSet;return{addConstToList:{executeAddConstToList:(t,s)=>{let o=e.overrideRefTag??r([g.xf.ADD,g.xf.ITEMS]);return l({refMarkerString:o,pageAction:e.overrideAddPageAction??(n?`${f}-${s}`:f),customPageMetadata:{id:s}}),a({listId:t,constId:s,includeListItemMetadata:!!e.includeListItemMetadata,refTagQueryParam:o,originalTitleText:x})},addConstToListResult:t},removeConstFromList:{executeRemoveConstFromList:(t,a)=>(l({refMarkerString:e.overrideRefTag??r([g.xf.DELETE,g.xf.ITEMS]),pageAction:e.overrideRemovePageAction??(n?`${b}-${a}`:b),customPageMetadata:{id:a}}),o({listId:t,constId:a})),removeConstFromListResult:s}}},h=(0,s.Ay)`
    mutation AddConstToList(
        $listId: ID!
        $constId: ID!
        $includeListItemMetadata: Boolean!
        $refTagQueryParam: String
        $originalTitleText: Boolean
    ) {
        addItemToList(
            input: { listId: $listId, item: { itemElementId: $constId } }
        ) {
            listId
            modifiedItem {
                ...EditListItemMetadata
                listItem @include(if: $includeListItemMetadata) {
                    ... on Title {
                        ...TitleListItemMetadata
                    }
                    ... on Name {
                        ...NameListItemMetadata
                    }
                    ... on Image {
                        ...ImageListItemMetadata
                    }
                    ... on Video {
                        ...VideoListItemMetadata
                    }
                }
            }
        }
    }

    ${r.ry}
    ${l.L_}
    ${i.I}
    ${o.u}
    ${n.a}
`,I=(0,s.Ay)`
    mutation RemoveConstFromList($listId: ID!, $constId: ID!) {
        removeElementFromList(
            input: { listId: $listId, itemElementId: $constId }
        ) {
            listId
        }
    }
`},804050:(e,t,a)=>{a.d(t,{W:()=>m});var s=a(406029),o=a(316643),i=a(246139),r=a(75828),l=a.n(r),n=a(455729),d=a(433358),c=a(228066);let m=e=>{let{palette:{baseColor:t}}=(0,n.useContext)(o.ThemeContext),{title:a,message:i,className:r,action:d,displayType:m,icon:f}=e,{color:b}=(0,c.AX)();return(0,s.jsx)(u,{className:l()(r,t),baseColor:"none",children:(0,s.jsxs)("div",{className:"inner",children:[!!f&&(0,s.jsx)("div",{className:"flex justify-center mb-m","aria-hidden":"true",children:(0,s.jsx)(o.Icon,{name:f,className:l()("size-xxxl",b("textIcon"))})}),(0,s.jsx)("div",{className:"title",role:"alert",children:a}),!!e.message&&(0,s.jsx)("div",{className:"message",role:"alert",children:i}),!!d&&(0,s.jsx)("compact"===m?g:p,{children:d})]})})},g=d.default.div.withConfig({componentId:"sc-46bafec0-0"})(["margin-top:",";"],i.spacing.s),p=d.default.div.withConfig({componentId:"sc-46bafec0-1"})(["margin-top:",";"],i.spacing.l),u=(0,d.default)(o.PageSection).withConfig({componentId:"sc-46bafec0-2"})([".inner{max-width:480px;margin:0 auto;text-align:center;}.message{margin-top:",";}&.base{.title{",";}.message{",";}}&.baseColor{.title{",";}.message{",";}}"],i.spacing.m,(0,i.setPropertyToColorVar)("color","ipt-on-base-textPrimary-color"),(0,i.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color"),(0,i.setPropertyToColorVar)("color","ipt-on-baseAlt-textPrimary-color"),(0,i.setPropertyToColorVar)("color","ipt-on-baseAlt-textSecondary-color"))}}]);