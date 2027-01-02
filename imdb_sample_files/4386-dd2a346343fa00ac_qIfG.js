(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[4386],{2691:(e,t,a)=>{"use strict";a.d(t,{JA:()=>n,cH:()=>s,xF:()=>i});var r=a(406029),o=a(455729),l=a(798323);let i=o.createContext(void 0),n=({children:e,...t})=>{let a=(0,l.V2)(t);return(0,r.jsx)(i.Provider,{value:a,children:e})},s=()=>{let e=(0,o.useContext)(i);if(!e)throw Error("useUIWorkflowEngineContext must be used within a UIWorkflowEngineProvider");return e}},12165:e=>{e.exports={label:"AttributesSummary_label__7TNH6",summaryWrapper:"AttributesSummary_summaryWrapper__5kkLM",hasError:"AttributesSummary_hasError__6HayM",summaryBox:"AttributesSummary_summaryBox__ZAeKv",editButtonContainer:"AttributesSummary_editButtonContainer__4hMVE",summaryList:"AttributesSummary_summaryList__lidlw",summaryItem:"AttributesSummary_summaryItem__8gHeS"}},18861:(e,t,a)=>{"use strict";a.d(t,{A:()=>s});var r=a(406029),o=a(316643),l=a(75828),i=a.n(l);a(455729);var n=a(228066);let s=({className:e="h-full",iconClassName:t="size-xxl",palette:a,testId:l})=>{let s=(0,n.AX)(a);return(0,r.jsx)("div",{className:i()("flex aspect-square items-center justify-center rounded-media bg-current/10",s.color("default"),e),"data-testid":l,children:(0,r.jsx)(o.Icon,{name:"business",className:i()("text-current/10",t)})})}},28766:(e,t,a)=>{"use strict";a.d(t,{C:()=>r});let r=(0,a(455729).createContext)(void 0)},39863:(e,t,a)=>{"use strict";a.d(t,{a:()=>l});var r=a(455729),o=a(666710);let l=(e,t)=>{(0,r.useEffect)(()=>{e.current?.querySelectorAll("a").forEach(o.oQ)},t)}},45329:(e,t,a)=>{"use strict";a.d(t,{wJ:()=>u});var r=a(406029),o=a(316643),l=a(246139);a(455729);var i=a(433358),n=a(177511),s=a(18861),d=a(999951);let c="ui-workflow-context-header-poster",u=({subjectName:e,subjectMetadataList:t,heading:a,subjectImage:l})=>{let i="company"===l.imageType&&(!l.imageModel||(0,n.R)(l.imageModel));return(0,r.jsxs)(p,{"data-testid":"ui-workflow-context-header",children:[i?(0,r.jsx)("div",{className:"flex shrink-0 self-center","data-testid":c,children:(0,r.jsx)(f,{imageModel:l.imageModel})}):"none"!==l.imageType&&(0,r.jsx)(h,{"data-testid":c,children:(0,r.jsx)(m,{imageType:l.imageType,imageModel:l.imageModel})}),(0,r.jsxs)(g,{className:i?"self-center":void 0,children:[(0,r.jsx)(x,{"data-testid":"ui-workflow-context-header-subject-name",children:e}),(0,r.jsx)(w,{showDividers:!0,"data-testid":"ui-workflow-context-header-subject-metadata-list",children:t.map(e=>(0,r.jsx)(o.InlineListItem,{children:e},e))}),!!a.trim()&&(0,r.jsx)(b,{"data-testid":"ui-workflow-context-header-heading",children:a})]})]})},m=({imageType:e,imageModel:t})=>"name"===e?(0,r.jsx)(o.AvatarImage,{imageModel:t,size:55}):(0,r.jsx)(o.PosterImage,{imageType:e,imageModel:t,size:40}),f=({imageModel:e})=>e?(0,r.jsx)(o.PhotoImage,{imageModel:e,size:55}):(0,r.jsx)("div",{style:{width:55,height:55},children:(0,r.jsx)(s.A,{className:"size-full",iconClassName:"size-[70%]",palette:"dark",testId:"ui-workflow-context-header-logo-placeholder"})}),p=i.default.div.withConfig({componentId:"sc-6ca3956f-0"})(["display:flex;align-items:flex-start;gap:",";padding:",";background-color:",";border-bottom:1px solid ",";"],l.spacing.xs,l.spacing.s,(0,l.getColorVarValue)("ipt-baseAlt-bg"),(0,l.getColorVarValue)("ipt-baseAlt-border-color")),h=i.default.div.withConfig({componentId:"sc-6ca3956f-1"})(["flex-shrink:0;margin-top:",";"],l.spacing.xxs),g=i.default.div.withConfig({componentId:"sc-6ca3956f-2"})(["display:flex;flex:1;flex-direction:column;justify-content:flex-start;min-width:0;"]),x=i.default.h1.withConfig({componentId:"sc-6ca3956f-3"})([""," "," color:",";"],(0,d.I)(2),(0,l.setTypographyType)("subtitle"),(0,l.getColorVarValue)("ipt-on-baseAlt-textSecondary-color")),w=(0,i.default)(o.InlineList).withConfig({componentId:"sc-6ca3956f-4"})([""," font-size:0.75rem;color:",";"],(0,l.setTypographyType)("bodySmall"),(0,l.getColorVarValue)("ipt-on-baseAlt-textSecondary-color")),b=i.default.h2.withConfig({componentId:"sc-6ca3956f-5"})([""," "," color:",";font-size:1.125rem;"],(0,d.I)(2),(0,l.setTypographyType)("headline6"),(0,l.getColorVarValue)("ipt-base-color"))},48152:e=>{e.exports={list:"TextList_list__mFqjx",listItem:"TextList_listItem__hIFnl",iconContainer:"TextList_iconContainer__Hq5u_"}},50950:(e,t,a)=>{"use strict";a.d(t,{Y:()=>n});var r=a(16124),o=a(202790),l=a(130615),i=a(132212);let n=(e,t)=>{let a=(0,r.createLogger)(t.requestContext)(t.loggerName),n=[t.loggerName,(0,i.e)(e)?"graph-error":"component-error"].filter(Boolean).join(" ");a.error(n,s(e),t.otherDetailsToLog),(0,l.PS)({metricName:t.metricName,unit:o.Unit.COUNT,value:1,pageType:t.requestContext.pageType,subPageType:t.requestContext.subPageType,time:new Date().getTime(),dimensions:t.dimensions})},s=e=>{let t={name:e.name,message:e.message,stack:e.stack};return(0,i.e)(e)?{...t,graphQLErrors:e.graphQLErrors.map(s),networkError:e.networkError?s(e.networkError):void 0,response:e.response}:t}},63754:(e,t,a)=>{"use strict";a.d(t,{Bx:()=>o,MG:()=>i,ZV:()=>l,zF:()=>r});let r="creditedAs",o="detail",l="detailTags",i="segments"},68698:e=>{e.exports={autoCompleteContainer:"SearchAutocomplete_autoCompleteContainer__PfNWu",inputContainer:"SearchAutocomplete_inputContainer__7hA36",inputLoader:"SearchAutocomplete_inputLoader__zNLJV",suggestionsContainer:"SearchAutocomplete_suggestionsContainer__Vw4qF",suggestionsList:"SearchAutocomplete_suggestionsList__tIJAX"}},98764:e=>{e.exports={autoCompleteContainer:"UIWorkflowSearchFormElement_autoCompleteContainer__0fKYY",loaderContainer:"UIWorkflowSearchFormElement_loaderContainer__EIdo2",fieldRow:"UIWorkflowSearchFormElement_fieldRow__9qKJG",fieldContent:"UIWorkflowSearchFormElement_fieldContent__wUGQi",suggestionsContainer:"UIWorkflowSearchFormElement_suggestionsContainer__FLJn0",suggestionsList:"UIWorkflowSearchFormElement_suggestionsList__sQ_8z",noResults:"UIWorkflowSearchFormElement_noResults__WH0CG",inputContainer:"UIWorkflowSearchFormElement_inputContainer__WIENK",inputContainerFetching:"UIWorkflowSearchFormElement_inputContainerFetching___Z9Ra",inputLoader:"UIWorkflowSearchFormElement_inputLoader__HMKD3"}},98948:(e,t,a)=>{"use strict";a.d(t,{$:()=>l});var r=a(406029);a(455729);var o=a(220441);let l=({isOpen:e,onClickConfirm:t,onClickAbort:a})=>(0,r.jsx)(o.C,{isOpen:e,heading:"You haven’t submitted your changes",description:"If you leave, any unsubmitted changes you have made here will be discarded.",abortButtonText:"Resume",confirmButtonText:"Leave",onClickAbort:a,onClickConfirm:t})},132212:(e,t,a)=>{"use strict";a.d(t,{e:()=>r});let r=e=>e instanceof Error&&"CombinedError"===e.name&&"graphQLErrors"in e&&Array.isArray(e.graphQLErrors)},153819:e=>{e.exports={container:"SlideInPanel_container__0W0Ie",content:"SlideInPanel_content__GfZQW",slideIn:"SlideInPanel_slideIn__zjbbF","slide-in":"SlideInPanel_slide-in__UO6wn",slideOut:"SlideInPanel_slideOut__d7vS8","slide-out":"SlideInPanel_slide-out__SMuJE"}},159828:e=>{e.exports={container:"UIWorkflowHappyOrNotElement_container__EBYOd",prompt:"UIWorkflowHappyOrNotElement_prompt__mpecd",happyFace:"UIWorkflowHappyOrNotElement_happyFace___q1yV",neutralFace:"UIWorkflowHappyOrNotElement_neutralFace__i2YE5",unhappyFace:"UIWorkflowHappyOrNotElement_unhappyFace__XH4Nu",faceButton:"UIWorkflowHappyOrNotElement_faceButton__ieJem",iconWrapper:"UIWorkflowHappyOrNotElement_iconWrapper__fYlNO",faceIcon:"UIWorkflowHappyOrNotElement_faceIcon__uGtgo"}},177511:(e,t,a)=>{"use strict";a.d(t,{R:()=>r});let r=e=>{let t=e?.maxWidth,a=e?.maxHeight;return!!t&&!!a&&100*Math.abs(t-a)<=+a}},185871:(e,t,a)=>{"use strict";a.d(t,{A:()=>d});var r=a(406029),o=a(455729),l=a(815783),i=a(386541),n=a(50950);class s extends o.Component{static{this.contextType=l.bb}constructor(e){super(e),this.state={error:void 0}}static getDerivedStateFromError(e){return{error:e}}componentDidCatch(e,t){let{context:a}=this.context;(0,n.Y)(e,{requestContext:a,loggerName:this.props.loggerName,metricName:this.props.metricName,otherDetailsToLog:{errorInfo:t}})}render(){return this.state.error?this.props.render?this.props.render(this.state.error):(0,r.jsx)(i.zb,{show:!0,error:this.state.error}):this.props.children}}let d=s},220441:(e,t,a)=>{"use strict";a.d(t,{C:()=>s});var r=a(406029),o=a(316643),l=a(246139);a(455729);var i=a(433358),n=a(467531);let s=({isOpen:e,heading:t,description:a,abortButtonText:l,confirmButtonText:i,onClickConfirm:s,onClickAbort:f})=>(0,r.jsx)(n.X,{isOpen:e,children:(0,r.jsxs)(u,{"data-testid":"ui-workflow-confirmation-prompt",children:[(0,r.jsx)(d,{"data-testid":"ui-workflow-confirmation-prompt-heading",children:t}),(0,r.jsx)(c,{"data-testid":"ui-workflow-confirmation-prompt-description",children:a}),(0,r.jsxs)(m,{children:[(0,r.jsx)(o.Button,{"data-testid":"ui-workflow-confirmation-prompt-abort-button",baseColor:"accent2",width:"full-width",onClick:f,children:l}),(0,r.jsx)(o.SecondaryButton,{"data-testid":"ui-workflow-confirmation-prompt-confirm-button",onColor:"accent2",width:"full-width",onClick:s,children:i})]})]})}),d=i.default.div.withConfig({componentId:"sc-5e04edbb-0"})(["",""],(0,l.setTypographyType)("headline6")),c=i.default.div.withConfig({componentId:"sc-5e04edbb-1"})(["",""],(0,l.setTypographyType)("body")),u=i.default.div.withConfig({componentId:"sc-5e04edbb-2"})(["display:flex;flex-direction:column;gap:",";max-width:22rem;"],l.spacing.m),m=i.default.div.withConfig({componentId:"sc-5e04edbb-3"})(["display:flex;gap:",";padding-top:",";border-top:0.1rem solid ",";"],l.spacing.xs,l.spacing.s,(0,l.getColorVarValue)("ipt-base-border-color"))},286567:(e,t,a)=>{"use strict";a.d(t,{f:()=>o});var r=a(455729);let o=({isVisible:e,fadeInClass:t,fadeOutClass:a,fadeInDuration:o,fadeOutDuration:l,onFadeInAnimationComplete:i,onFadeOutAnimationComplete:n})=>{let[s,d]=(0,r.useState)(!1),[c,u]=(0,r.useState)(t);return(0,r.useLayoutEffect)(()=>{let r;return e?(d(!0),u(t),r=setTimeout(()=>{i?.()},o)):s&&(u(a),r=setTimeout(()=>{d(!1),n?.()},l)),()=>clearTimeout(r)},[e]),{shouldRender:s,animationClass:c}}},299654:e=>{e.exports={fieldRow:"UIWorkflowTextInputFormElement_fieldRow__D7O7y",fieldContent:"UIWorkflowTextInputFormElement_fieldContent__NnwNX"}},307709:(e,t,a)=>{"use strict";a.d(t,{B8:()=>o,Nf:()=>i,Y3:()=>s,_R:()=>n,sP:()=>r,y$:()=>d,zH:()=>c});let r="sdui-ui-workflow",o="imdb-web-next-contribution";var l,i=((l={}).TERMINATED="terminated",l.AWAITING_INPUT="awaitingInput",l.CANCELLED="cancelled",l);let n={id:"imdbpro_about_refreshing",defaultMessage:"Refreshing page..."},s=["contribute__title__user_review__add_user_review","contribute__title__user_review__edit_user_review"],d="sdui-link-click",c="discussion-cta-view"},320164:(e,t,a)=>{"use strict";a.d(t,{PD:()=>f,_W:()=>p});var r=a(406029),o=a(455729),l=a(801909),i=a(672679),n=a(666710),s=a(2691),d=a(98948),c=a(307709);let u=()=>{let{formState:{dirtyFields:e,submitCount:t}}=(0,l.xW)(),{result:a}=(0,s.cH)();return a.data?.workflowState.status!==c.Nf.TERMINATED&&(Object.keys(e).length>0||t>0)},m=(0,o.createContext)(void 0),f=({onWorkflowClose:e,children:t,shouldCancelUIWorkflow:a,onAbortUIWorkflowCancelConfirmation:c,onElementAction:f})=>{let{result:p,updateUIWorkflow:h}=(0,o.useContext)(s.xF),{handleSubmit:g}=(0,l.xW)(),x=u(),{disableBrowserConfirmationAlertBeforeUnload:w}=(()=>{let[e,t]=(0,o.useState)(!0),a=u(),r=(0,o.useCallback)(t=>{a&&e&&t.preventDefault()},[a,e]);return(0,o.useEffect)(()=>(window.addEventListener("beforeunload",r),()=>{window.removeEventListener("beforeunload",r)}),[r]),{disableBrowserConfirmationAlertBeforeUnload:()=>{t(!1)}}})(),[b,y]=(0,o.useState)({isOpen:!1});(0,o.useEffect)(()=>{a&&k()},[a]);let k=e=>{x?y({isOpen:!0,cancelActionId:e}):v(e,!1)},v=(t,a)=>{t&&h(t,[]),w(),o.startTransition(()=>{e?.({status:p.data?.workflowState?.status,hadUnsavedChanges:a??!1})})},I=(0,o.useCallback)(e=>{"UPDATE"===e.operation?h(e.actionKey,e.data??[]):f?.(e)},[f,h]);return(0,r.jsxs)(m.Provider,{value:{handleWorkflowAction:(e,t,a)=>{switch(e){case i.oVO.Cancel:k(a);break;case i.oVO.Primary:case i.oVO.Secondary:if(t)g(e=>{h(a,(0,n.vM)(e,p.data?.body.elements??[]))})();else h(a,[]);break;default:throw Error(`Unknown UiWorkflowActionType ${e} with ${a}`)}},uiWorkflowEngineState:p,onElementAction:f?I:void 0},children:[t,(0,r.jsx)(d.$,{isOpen:b.isOpen,onClickConfirm:()=>{v(b.cancelActionId,!0),y({isOpen:!1})},onClickAbort:()=>{y({isOpen:!1}),c?.()}})]})},p=()=>{let e=(0,o.useContext)(m);if(!e)throw Error("useUIWorkflowActionContext must be used within a UIWorkflowActionProvider");return e}},337354:(e,t,a)=>{"use strict";a.d(t,{Ec:()=>i,s2:()=>n});var r=a(202790),o=a(132212);let l=["Failed to fetch","Load failed","NetworkError when attempting to fetch resource"],i=e=>{if(!(0,o.e)(e))return!1;let t=e.graphQLErrors??[];return t.length>0&&t.every(e=>e.extensions?.code==="UNAUTHENTICATED")},n=e=>i(e)?r.NextClientMetrics.UI_WORKFLOW_AUTH_ERROR:(e=>{let t=e;for(;(0,o.e)(t);)t=t.networkError;let a=t;return a instanceof Error&&"TypeError"===a.name&&l.some(e=>a.message.startsWith(e))})(e)?r.NextClientMetrics.UI_WORKFLOW_NETWORK_ERROR:r.NextClientMetrics.UI_WORKFLOW_ERROR},367002:(e,t,a)=>{"use strict";a.d(t,{As:()=>l,BT:()=>r,hh:()=>o});let r=e=>{if(!e)return"";try{let t=JSON.stringify(JSON.parse(e)),a=encodeURIComponent(t).replace(/%([0-9A-F]{2})/g,(e,t)=>String.fromCharCode(parseInt(t,16)));return btoa(a)}catch{return""}},o=e=>{if(!e)return{};try{let t=atob(e),a=decodeURIComponent(t.split("").map(e=>"%"+("00"+e.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(a)}catch{try{return JSON.parse(atob(e))}catch{return{}}}},l=e=>JSON.stringify(e,null,4)},372559:(e,t,a)=>{"use strict";a.d(t,{n:()=>r});let r=(0,a(455729).createContext)(()=>!0)},386541:(e,t,a)=>{"use strict";a.d(t,{zb:()=>f});var r=a(406029),o=a(316643),l=a(246139),i=a(75828),n=a.n(i);a(455729);var s=a(559871),d=a(433358),c=a(228066),u=a(518495),m=a(467531);let f=({show:e,error:t,onRetryButtonClick:a})=>{let l=(0,s.tz)(),i=(0,c.AX)(),d=l.formatMessage({id:"ui_workflow_error_screen_heading",defaultMessage:"This is unexpected"}),f=l.formatMessage({id:"ui_workflow_error_screen_description",defaultMessage:"We apologize, we’re having issues on our end. Try again later."}),x=l.formatMessage({id:"common_buttons_retry",defaultMessage:"Try again"});return(0,r.jsx)(m.X,{isOpen:e,background:"solid",children:(0,r.jsxs)(p,{"data-testid":"ui-workflow-error-screen",children:[(0,r.jsxs)(h,{children:[(0,r.jsx)(o.Icon,{name:"sentiment-dissatisfied"}),(0,r.jsx)(g,{"data-testid":"ui-workflow-error-screen-heading",children:d})]}),(0,r.jsx)("div",{"data-testid":"ui-workflow-error-screen-description",className:n()("text-center",i.color("textSecondary"),i.type("bodySmall")),children:f}),!!a&&(0,r.jsx)(o.Button,{"data-testid":"ui-workflow-error-screen-retry-button",baseColor:"accent2",onClick:a,children:x}),(0,r.jsx)(u.O,{error:t})]})})},p=d.default.div.withConfig({componentId:"sc-b8cdc184-0"})(["display:flex;flex-direction:column;gap:",";justify-content:center;align-items:center;max-width:18rem;"],l.spacing.m),h=d.default.div.withConfig({componentId:"sc-b8cdc184-1"})(["align-items:center;display:flex;gap:",";"],l.spacing.xxs),g=d.default.div.withConfig({componentId:"sc-b8cdc184-2"})(["",""],(0,l.setTypographyType)("headline6"))},393074:e=>{e.exports={fieldRow:"UIWorkflowNumberInputFormElement_fieldRow__VgjpR",fieldContent:"UIWorkflowNumberInputFormElement_fieldContent__UNBw1"}},396543:e=>{e.exports={suggestionItem:"SearchSuggestionItem_suggestionItem__a2hn2",highlighted:"SearchSuggestionItem_highlighted__czKKZ",imageWrapper:"SearchSuggestionItem_imageWrapper__dKXTh",contentWrapper:"SearchSuggestionItem_contentWrapper__ae46U",displayText:"SearchSuggestionItem_displayText___jwQR",metaText:"SearchSuggestionItem_metaText__KWqkt",customEntrySuggestion:"SearchSuggestionItem_customEntrySuggestion__H3FLu"}},422580:e=>{e.exports={fieldRow:"UIWorkflowSelectFormElement_fieldRow__k0Zq3",fieldContent:"UIWorkflowSelectFormElement_fieldContent__AEOlz"}},429319:(e,t,a)=>{"use strict";a.d(t,{Ef:()=>i,LK:()=>P,VN:()=>n,a_:()=>H,cb:()=>L,jK:()=>M,jz:()=>G,nL:()=>o,oL:()=>l});var r=a(726626);let o=(0,r.Ay)`
    fragment UIWorkflowTitleSearchResult on Title {
        id
        titleText {
            text
        }
        titleType {
            text
        }
        releaseYear {
            year
        }
        runtime {
            displayableProperty {
                value {
                    plainText
                }
            }
        }
        certificate {
            rating
        }
        series {
            displayableEpisodeNumber {
                displayableSeason {
                    text
                }
                episodeNumber {
                    text
                }
            }
        }
        primaryImage {
            id
            url
            width
            height
            caption {
                plainText
            }
        }
    }
`,l=(0,r.Ay)`
    fragment UIWorkflowNameSearchResult on Name {
        id
        nameText {
            text
        }
        primaryProfessions {
            category {
                text
            }
            profession {
                text
            }
        }
        knownFor(first: 1) {
            edges {
                node {
                    title {
                        titleText {
                            text
                        }
                        releaseYear {
                            year
                        }
                    }
                }
            }
        }
        creditsV2(
            first: 1
            creditSort: { by: "RELEASE_DATE", order: DESC }
            filter: { titleLevelFilter: { projectStatus: ["PREVIOUS"] } }
        ) {
            edges {
                node {
                    title {
                        titleText {
                            text
                        }
                        releaseYear {
                            year
                        }
                    }
                    creditedRoles(first: 1) {
                        edges {
                            node {
                                category {
                                    text
                                }
                            }
                        }
                    }
                }
            }
        }
        primaryImage {
            id
            url
            width
            height
            caption {
                plainText
            }
        }
    }
`,i=(0,r.Ay)`
    fragment UIWorkflowCompanySearchResult on Company {
        id
        companyText {
            text
        }
        companyTypes(limit: 1) {
            text
        }
        primaryImage {
            id
            url
            width
            height
            caption {
                plainText
            }
        }
    }
`,n=(0,r.Ay)`
    fragment UIWorkflowSearchResultNode on UIWorkflowSearchOption {
        __typename
        ... on UIWorkflowLocalizedStringInputOption {
            text {
                value
            }
            value
        }
        ... on Title {
            ...UIWorkflowTitleSearchResult
        }
        ... on Name {
            ...UIWorkflowNameSearchResult
        }
        ... on Company {
            ...UIWorkflowCompanySearchResult
        }
    }
    ${o}
    ${l}
    ${i}
`,s=(0,r.Ay)`
    fragment UIWorkflowSearchConfiguration on UIWorkflowSearchConfiguration {
        __typename
        ... on UIWorkflowTitleSearchConfiguration {
            types
            useFuzzySearch
            creditedNameConstraint {
                allNameIds
                anyNameIds
                excludeNameIds
            }
        }
        ... on UIWorkflowNameSearchConfiguration {
            useFuzzySearch
        }
        ... on UIWorkflowCompanySearchConfiguration {
            types
            useFuzzySearch
        }
        ... on UIWorkflowCustomDataSourceSearchConfiguration {
            dataSourceId
        }
    }
`,d=(0,r.Ay)`
    fragment UIWorkflowHelpLink on HelpLink {
        label {
            value
        }
        url
    }
`,c=(0,r.Ay)`
    fragment UIWorkflowLocalizedMarkdown on LocalizedMarkdown {
        value {
            plainText
            plaidHtml
        }
    }
`,u=(0,r.Ay)`
    fragment UIWorkflowDisplaySingleControl on UIWorkflowDisplaySingleControl {
        targetElementId
        negate
        condition {
            __typename
            ... on UIWorkflowDisplayConditionStringToString {
                stringToStringOperator: operator
                stringValue: value
            }
            ... on UIWorkflowDisplayConditionStringToStringSet {
                stringToStringSetOperator: operator
                stringSetValue: value
            }
            ... on UIWorkflowDisplayConditionStringArrayToStringSet {
                stringArrayToStringSetOperator: operator
                stringArrayValue: value
            }
        }
    }
`,m=(0,r.Ay)`
    fragment UIWorkflowDisplayAggregateControl on UIWorkflowDisplayAggregateControl {
        aggregateOperation
        controls {
            __typename
            ... on UIWorkflowDisplaySingleControl {
                ...UIWorkflowDisplaySingleControl
            }
        }
    }
`,f=(0,r.Ay)`
    fragment UIWorkflowDisplayControl on UIWorkflowDisplayControlConfig {
        controlConfig {
            __typename
            ... on UIWorkflowDisplaySingleControl {
                ...UIWorkflowDisplaySingleControl
            }
            ... on UIWorkflowDisplayAggregateControl {
                ...UIWorkflowDisplayAggregateControl
            }
        }
        state
    }
    ${u}
    ${m}
`,p=(0,r.Ay)`
    fragment UIWorkflowFeedbackDisplayElement on UIWorkflowFeedbackDisplayElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        feedbackData: feedback {
            status
            showIcon
            feedbackItems {
                title {
                    ...UIWorkflowLocalizedMarkdown
                }
                message {
                    ...UIWorkflowLocalizedMarkdown
                }
            }
        }
    }
    ${c}
    ${f}
`,h=(0,r.Ay)`
    fragment UIWorkflowFeedbackCheckboxFormElement on UIWorkflowFeedbackCheckboxFormElement {
        id
        checkboxValue
        label {
            value {
                plainText
            }
        }
        feedbackData: feedback {
            status
            showIcon
            feedbackItems {
                title {
                    ...UIWorkflowLocalizedMarkdown
                }
                message {
                    ...UIWorkflowLocalizedMarkdown
                }
            }
        }
    }
    ${c}
`,g=(0,r.Ay)`
    fragment UIWorkflowFeedbackElements on UIWorkflowFeedbackElement {
        __typename
        ...UIWorkflowFeedbackDisplayElement
        ...UIWorkflowFeedbackCheckboxFormElement
    }
    ${p}
    ${h}
`,x=(0,r.Ay)`
    fragment UIWorkflowTextFormElement on UIWorkflowTextFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        textValue
        textConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            minimumCharacterLength {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            maximumCharacterLength {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
    ${c}
`,w=(0,r.Ay)`
    fragment UIWorkflowTextAreaFormElement on UIWorkflowTextAreaFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        textAreaValue
        textAreaConstraints {
            minimumCharacterLength {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            maximumCharacterLength {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
`,b=(0,r.Ay)`
    fragment UIWorkflowFileUploadFormElement on UIWorkflowFileUploadFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        fileUploadConfigs {
            method
            url
            fields {
                name
                value
            }
            fileFieldName
            expiresAt
        }
        fileUploadValue {
            fileReference
            fileName
        }
        fileUploadConstraints {
            isRequired {
                value
            }
            maxFileSizeInBytes {
                value
            }
            maxFiles {
                value
            }
            allowedMimeTypes {
                values
                feedback {
                    title {
                        value {
                            plainText
                        }
                    }
                }
            }
            aspectRatio {
                width
                height
                feedback {
                    title {
                        value {
                            plainText
                        }
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
`,y=(0,r.Ay)`
    fragment UIWorkflowNumberInputFormElement on UIWorkflowNumberInputFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        numberValue
        numberConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            minimumValue {
                value
            }
            maximumValue {
                value
            }
            integerOnly {
                value
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
`,k=(0,r.Ay)`
    fragment UIWorkflowCheckboxFormElement on UIWorkflowCheckboxFormElement {
        displayControls {
            ...UIWorkflowDisplayControl
        }
        checkboxValue
        checkboxConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        id
        label {
            value {
                plainText
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
`,v=(0,r.Ay)`
    fragment UIWorkflowHappyOrNotElement on Experimental_UIWorkflowHappyOrNotElement {
        id
        prompt
        happy {
            actionKey
            operation
        }
        neutral {
            actionKey
            operation
        }
        unhappy {
            actionKey
            operation
        }
    }
`,I=(0,r.Ay)`
    fragment UIWorkflowTitleRatingElement on UIWorkflowTitleRatingElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        title {
            id
        }
    }
    ${f}
`,_=(0,r.Ay)`
    fragment UIWorkflowLocalizedStringInputOption on UIWorkflowLocalizedStringInputOption {
        text {
            value
        }
        value
        helpText {
            value
        }
    }
`,S=(0,r.Ay)`
    fragment UIWorkflowRadioGroupFormElement on UIWorkflowRadioGroupFormElement {
        radioGroupValue
        displayVariant
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        radioGroupOptions {
            ...UIWorkflowLocalizedStringInputOption
        }
        radioGroupConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${_}
`,C=(0,r.Ay)`
    fragment UIWorkflowSelectFormElement on UIWorkflowSelectFormElement {
        selectValue
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        selectOptions {
            ...UIWorkflowLocalizedStringInputOption
        }
        selectConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
    ${_}
`,U=(0,r.Ay)`
    fragment UIWorkflowSearchFormElement on UIWorkflowSearchFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        searchValue
        suggestedOptions {
            ...UIWorkflowSearchResultNode
        }
        searchConfiguration {
            __typename
            ... on UIWorkflowTitleSearchConfiguration {
                types
                useFuzzySearch
                creditedNameConstraint {
                    allNameIds
                    anyNameIds
                    excludeNameIds
                }
            }
            ... on UIWorkflowNameSearchConfiguration {
                useFuzzySearch
            }
            ... on UIWorkflowCompanySearchConfiguration {
                types
                useFuzzySearch
            }
            ... on UIWorkflowCustomDataSourceSearchConfiguration {
                dataSourceId
                entityKind
            }
        }
        allowCustomEntry
        searchConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
    }
    ${f}
    ${g}
    ${d}
    ${n}
`,E=(0,r.Ay)`
    fragment UIWorkflowMultiSelectFormElement on UIWorkflowMultiSelectFormElement {
        multiSelectValue
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        multiSelectOptions {
            ...UIWorkflowLocalizedStringInputOption
        }
        allowCustomOptions
        multiSelectConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            minimumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            maximumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
    ${_}
`,W=(0,r.Ay)`
    fragment UIWorkflowMultiSelectCheckboxGroupFormElement on UIWorkflowMultiSelectCheckboxGroupFormElement {
        multiSelectCheckboxGroupValue
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        multiSelectCheckboxGroupOptions {
            ...UIWorkflowLocalizedStringInputOption
        }
        multiSelectCheckboxGroupConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            minimumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            maximumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
    ${_}
`,T=(0,r.Ay)`
    fragment UIWorkflowMarkdownDisplayElement on UIWorkflowMarkdownDisplayElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        markdown {
            value {
                plaidHtml
            }
        }
    }
    ${f}
`,N=(0,r.Ay)`
    fragment UIWorkflowAttributesSelectorFormElement on UIWorkflowAttributesSelectorFormElement {
        id
        label {
            value {
                plainText
            }
        }
        attributesSelectorValue {
            creditedAs
            detail
            detailTags
            segments
        }
        attributesConfig {
            fieldName
            name
            label
            infoText
            serialisedFormat
            displayControls {
                ...UIWorkflowDisplayControl
            }
            searchConfiguration {
                ...UIWorkflowSearchConfiguration
            }
            allowCustomEntries
        }
        attributesSelectorConstraints {
            isRequired {
                value
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
    }
    ${f}
    ${g}
    ${d}
    ${s}
`,j=(0,r.Ay)`
    fragment UIWorkflowSearchMultiSelectFormElement on UIWorkflowSearchMultiSelectFormElement {
        id
        displayControls {
            ...UIWorkflowDisplayControl
        }
        label {
            value {
                plainText
            }
        }
        searchMultiSelectValue
        searchMultiSelectLockedValues
        suggestedOptions {
            ...UIWorkflowSearchResultNode
        }
        searchConfiguration {
            ...UIWorkflowSearchConfiguration
        }
        allowCustomEntries
        allowReorder
        allowReplace
        allowEpisodeSearch
        searchMultiSelectConstraints {
            isRequired {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            minimumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
            maximumSelections {
                value
                feedback {
                    title {
                        ...UIWorkflowLocalizedMarkdown
                    }
                    message {
                        ...UIWorkflowLocalizedMarkdown
                    }
                }
            }
        }
        feedback {
            ...UIWorkflowFeedbackElements
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
    }
    ${f}
    ${g}
    ${d}
    ${c}
    ${s}
    ${n}
`,M=(0,r.Ay)`
    fragment UIWorkflowElements on UIWorkflowElement {
        __typename
        ...UIWorkflowHappyOrNotElement
        ...UIWorkflowCheckboxFormElement
        ...UIWorkflowTitleRatingElement
        ...UIWorkflowTextFormElement
        ...UIWorkflowTextAreaFormElement
        ...UIWorkflowFileUploadFormElement
        ...UIWorkflowNumberInputFormElement
        ...UIWorkflowRadioGroupFormElement
        ...UIWorkflowSelectFormElement
        ...UIWorkflowSearchFormElement
        ...UIWorkflowSearchMultiSelectFormElement
        ...UIWorkflowMultiSelectFormElement
        ...UIWorkflowMultiSelectCheckboxGroupFormElement
        ...UIWorkflowMarkdownDisplayElement
        ...UIWorkflowFeedbackDisplayElement
        ...UIWorkflowFeedbackCheckboxFormElement
        ...UIWorkflowAttributesSelectorFormElement
    }
    ${v}
    ${k}
    ${I}
    ${x}
    ${w}
    ${b}
    ${y}
    ${S}
    ${C}
    ${U}
    ${j}
    ${E}
    ${W}
    ${T}
    ${p}
    ${h}
    ${N}
`,F=(0,r.Ay)`
    fragment UIWorkflowElementGroup on UIWorkflowElementGroup {
        __typename
        id
        heading {
            value {
                plainText
                plaidHtml
            }
        }
        elements {
            __typename
            ...UIWorkflowElements
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
    }
    ${M}
    ${d}
`,L=(0,r.Ay)`
    fragment UIWorkflowContextHeader on UIWorkflowContextHeader {
        heading {
            value {
                plainText
            }
        }
        subject {
            __typename
            ... on UserProfile {
                userId
                username {
                    text
                }
                primaryImage {
                    image {
                        id
                        url
                        height
                        width
                    }
                }
            }
            ... on Title {
                id
                titleType {
                    id
                }
                titleText {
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
                }
                runtime {
                    displayableProperty {
                        value {
                            plainText
                        }
                    }
                }
                certificate {
                    rating
                }
            }
            ... on Name {
                id
                nameText {
                    text
                }
                primaryProfessions {
                    category {
                        text
                        id
                    }
                }
                currentProfessions(limit: 3) {
                    id
                    profession {
                        text
                    }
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
            }
            ... on Company {
                id
                companyText {
                    text
                }
                companyTypes {
                    text
                }
                country {
                    id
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
            }
        }
    }
`,R=(0,r.Ay)`
    fragment UIWorkflowContentHeader on UIWorkflowContentHeader {
        heading {
            value {
                plainText
            }
        }
        helpLink {
            ...UIWorkflowHelpLink
        }
    }
`,A=(0,r.Ay)`
    fragment UIWorkflowElementOrGroup on UIWorkflowElementOrGroup {
        __typename
        ...UIWorkflowElements
        ...UIWorkflowElementGroup
    }
    ${M}
    ${F}
`,O=(0,r.Ay)`
    fragment UIWorkflowBody on UIWorkflowBody {
        elements {
            ...UIWorkflowElementOrGroup
        }
    }
    ${A}
`,D=(0,r.Ay)`
    fragment UIWorkflowActionTray on UIWorkflowActionTray {
        actions {
            id
            type
            label {
                value
            }
            requiresFormData
            navigationDirection
        }
    }
`,$=(0,r.Ay)`
    fragment UIWorkflowState on UIWorkflowExecutionState {
        status
        workflowId
        executionId
        interactionId
    }
`,z=(0,r.Ay)`
    fragment UIWorkflow on UIWorkflow {
        workflowType
        workflowState {
            ...UIWorkflowState
        }
        contextHeader {
            ...UIWorkflowContextHeader
        }
        contentHeader {
            ...UIWorkflowContentHeader
        }
        body {
            ...UIWorkflowBody
        }
        actionTray {
            ...UIWorkflowActionTray
        }
    }
    ${$}
    ${L}
    ${R}
    ${O}
    ${D}
`,V=(0,r.Ay)`
    fragment StartUIWorkflowOutput on StartUIWorkflowOutput {
        success
        message {
            value
        }
        workflow {
            ...UIWorkflow
        }
    }
    ${z}
`,P=(0,r.Ay)`
    mutation StartUIWorkflow($actionContext: ID!) {
        startUIWorkflow(input: { callToActionInputToken: $actionContext }) {
            ...StartUIWorkflowOutput
        }
    }

    ${V}
`,B=(0,r.Ay)`
    fragment UpdateUIWorkflowOutput on UpdateUIWorkflowOutput {
        success
        message {
            value
        }
        workflow {
            ...UIWorkflow
        }
    }
    ${z}
`,H=(0,r.Ay)`
    mutation UpdateUIWorkflow(
        $actionContext: ID!
        $data: [UIWorkflowFormElementValues!]
    ) {
        updateUIWorkflow(input: { actionId: $actionContext, data: $data }) {
            ...UpdateUIWorkflowOutput
        }
    }

    ${B}
`,q=(0,r.Ay)`
    fragment GetLatestUIWorkflowOutput on GetLatestUIWorkflowOutput {
        workflow {
            ...UIWorkflow
        }
    }
    ${z}
`,G=(0,r.Ay)`
    query GetLatestUIWorkflow($executionId: ID!) {
        getLatestUIWorkflow(input: { executionId: $executionId }) {
            ...GetLatestUIWorkflowOutput
        }
    }

    ${q}
`},442137:(e,t,a)=>{"use strict";a.d(t,{s:()=>o,z:()=>r});let r={category:"IMDb",type:"GraphQL",item:"ContributionSDUI"},o={ADD_FAQ:{actionId:"start",target:{workflowId:"contribute__title__faq__add_faq"},ctaContext:{titleId:"tt2418644"}},ADD_USER_REVIEW:{actionId:"start",target:{workflowId:"contribute__title__user_review__add_user_review"},ctaContext:{titleId:"tt2418644"}},EDIT_FAQ:{actionId:"start",target:{workflowId:"contribute__title__faq__edit_faq"},ctaContext:{titleId:"tt2418644",faqId:"fq0089388"}},REPORT_FAQ:{actionId:"report",target:{workflowId:"contribute__title__faq__report_faq"},ctaContext:{titleId:"tt2418644",faqId:"fq0089388"}}}},467531:(e,t,a)=>{"use strict";a.d(t,{X:()=>c});var r=a(406029),o=a(643611),l=a(316643),i=a(246139),n=a(455729),s=a(67813),d=a(433358);let c=({isOpen:e,children:t,background:a="transparent"})=>{let{palette:{name:i}}=(0,n.useContext)(o.Theme);return e?(0,r.jsx)(s.Ay,{disabled:!e,returnFocus:!0,children:(0,r.jsx)(u,{"aria-modal":"true",role:"dialog","data-testid":"ui-workflow-prompt",background:a,$isDark:"dark"===i,children:(0,r.jsx)(l.ListCard,{borderType:"shadow",children:t})})}):null},u=d.default.div.withConfig({componentId:"sc-f61ba8ea-0"})(["align-items:center;background:",";display:flex;inset:0;justify-content:center;position:absolute;z-index:1000;"],({background:e,$isDark:t})=>"solid"===e?t?(0,i.getColorVarValue)("ipt-baseAlt-shade2-bg"):(0,i.getColorVarValue)("ipt-base-shade2-bg"):`rgba(${(0,i.getColorVarValue)("ipt-baseAlt-rgb")}, 0.5)`)},485575:e=>{e.exports={seasonFilter:"SeasonFilter_seasonFilter__mjwoQ",label:"SeasonFilter_label__7NznS",chips:"SeasonFilter_chips__cBCzG"}},518495:(e,t,a)=>{"use strict";a.d(t,{O:()=>s});var r=a(406029),o=a(756702),l=a(75828),i=a.n(l);a(455729);var n=a(228066);let s=({error:e})=>{let t=(0,n.AX)();return e&&(0,o.isDevNodeEnv)()?(0,r.jsxs)("div",{"data-testid":"debug-error-stack",className:i()("overflow-wrap-anywhere overflow-y-auto max-h-[50vh] flex flex-col gap-xs",t.color("accent3")),children:[(0,r.jsx)("span",{children:e.toString()}),(0,r.jsx)("span",{children:e?.stack})]}):null}},566436:(e,t,a)=>{"use strict";a.d(t,{U:()=>l});var r=a(118490);let o=RegExp(`^${r.AG}$`),l=e=>o.test(e)},584027:e=>{e.exports={list:"EpisodeList_list__0VLqV",row:"EpisodeList_row__xTkCg",loader:"EpisodeList_loader__gK6PQ",noResults:"EpisodeList_noResults__4zgih"}},610264:e=>{e.exports={container:"AttributeTextList_container__BKLID"}},632361:e=>{e.exports={container:"EpisodePanel_container__I0wmM",body:"EpisodePanel_body__jixUC",search:"EpisodePanel_search__eEQdL"}},656078:(e,t,a)=>{"use strict";a.d(t,{E9:()=>l,R5:()=>o,l2:()=>i});var r=a(63754);let o=()=>({creditedAs:[],detail:[],detailTags:[],segments:[]}),l=(e,t)=>e?t.reduce((t,a)=>{let o=e[a.fieldName];switch(a.fieldName){case r.ZV:o.forEach(e=>{t[e]=e});break;case r.zF:case r.Bx:case r.MG:t[a.name]=o??[];break;default:throw Error(`convertAttributeValueToFormValues: Unknown field name: ${a.fieldName}`)}return t},{}):{},i=(e,t)=>{let a=t.reduce((e,t)=>(e[t.name]=t.fieldName,e),{}),l=o();return Object.entries(e).forEach(([e,t])=>{let o=a[e],i=Array.isArray(t)?t.map(e=>e.trim()).filter(Boolean):t;switch(o){case r.ZV:null!=i&&""!==i&&l.detailTags.push(e);break;case r.zF:Array.isArray(i)&&(l.creditedAs=i.length>0||0===l.creditedAs.length?i:l.creditedAs);break;case r.Bx:Array.isArray(i)&&(l.detail=i.length>0||0===l.detail.length?i:l.detail);break;case r.MG:Array.isArray(i)&&(l.segments=i.length>0||0===l.segments.length?i:l.segments);break;default:throw Error(`convertFormValuesToAttributesValue: Unknown field name: ${o}`)}}),l}},666710:(e,t,a)=>{"use strict";a.d(t,{GN:()=>f,KH:()=>k,P8:()=>_,QF:()=>I,UG:()=>w,bc:()=>h,hC:()=>m,oQ:()=>b,oR:()=>g,vM:()=>x,xd:()=>v});var r=a(712361),o=a.n(r),l=a(202790),i=a(672679),n=a(130615),s=a(572210),d=a(63754),c=a(656078);let u=[d.zF,d.Bx,d.ZV,d.MG],m=e=>({subjectName:(e=>{if(!e)return"";switch(e.__typename){case"Title":return e.titleText?.text??"";case"Name":return e.nameText?.text??"";case"UserProfile":return e.username?.text??e.userId;case"Company":{let t=e.companyText?.text??"";return t&&e.country?.id?`${t} [${e.country.id}]`:t}default:return""}})(e.subject),subjectMetadataList:(e=>{let t=[];if(!e)return t;switch(e.__typename){case"Title":e.certificate?.rating&&t.push(e.certificate.rating),e.releaseYear?.year&&t.push(e.releaseYear.year.toString()),e.runtime?.displayableProperty.value.plainText&&t.push(e.runtime.displayableProperty.value.plainText);break;case"Name":e.primaryProfessions?.forEach(e=>{e.category?.text&&t.push(e.category.text)});break;case"Company":e.companyTypes?.forEach(e=>{e.text&&t.push(e.text)})}return t})(e.subject),heading:e.heading?.value.plainText??"",subjectImage:(e=>{if(!e)return{imageType:"none"};switch(e.__typename){case"Title":return{imageType:e.titleType?.id,imageModel:(0,s.yb)(e.primaryImage,"")};case"Name":return{imageType:"name",imageModel:(0,s.yb)(e.primaryImage,"")};case"UserProfile":return{imageType:"name",imageModel:e.primaryImage?.image?{url:e.primaryImage.image.url??"",maxHeight:e.primaryImage.image.height??0,maxWidth:e.primaryImage.image.width??0,caption:""}:void 0};case"Company":return{imageType:"company",imageModel:(0,s.yb)(e.primaryImage,"")};case"LabsPrototype":return{imageType:"none"};default:return{imageType:"unknown"}}})(e.subject)}),f=e=>{let t,a=(e=>{switch(e?.__typename){case"Title":case"Name":case"Company":return e.id;case"UserProfile":return e.userId;default:return}})(e.contextHeader.subject);return{workflowState:e.workflowState,contextHeader:m(e.contextHeader),contentHeader:(t=e.contentHeader,{heading:t.heading?.value.plainText??"",helpLink:t.helpLink?{label:t.helpLink.label.value,url:t.helpLink.url}:void 0}),body:p(e.body),actionTray:e.actionTray,...a&&{subjectId:a}}},p=e=>h(e.elements),h=e=>{let t,a,r=[],o={},l=(e,a)=>{!t&&w(a)&&(t=e)},i=e=>{void 0===a&&(a=e)},n=(e,t=!1)=>{switch(e.__typename){case"UIWorkflowCheckboxFormElement":o[e.id]=e.checkboxValue,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowMultiSelectCheckboxGroupFormElement":o[e.id]=e.multiSelectCheckboxGroupValue??[],l(e.id,e.feedback),i(e.id);break;case"UIWorkflowRadioGroupFormElement":o[e.id]=e.radioGroupValue??void 0,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowSelectFormElement":o[e.id]=e.selectValue??void 0,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowMultiSelectFormElement":o[e.id]=e.multiSelectValue??[],l(e.id,e.feedback),i(e.id);break;case"UIWorkflowTextFormElement":o[e.id]=e.textValue??"",l(e.id,e.feedback),i(e.id);break;case"UIWorkflowTextAreaFormElement":o[e.id]=e.textAreaValue??"",l(e.id,e.feedback),i(e.id);break;case"UIWorkflowFileUploadFormElement":o[e.id]=e.fileUploadValue??[],l(e.id,e.feedback),i(e.id);break;case"UIWorkflowNumberInputFormElement":o[e.id]=e.numberValue??void 0,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowSearchFormElement":o[e.id]=e.searchValue??void 0,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowSearchMultiSelectFormElement":let a;o[e.id]=[...a=e.searchMultiSelectValue??[],...(e.searchMultiSelectLockedValues??[]).filter(e=>!a.includes(e))],l(e.id,e.feedback),i(e.id);break;case"UIWorkflowAttributesSelectorFormElement":o[e.id]=e.attributesSelectorValue??void 0,l(e.id,e.feedback),i(e.id);break;case"UIWorkflowMarkdownDisplayElement":case"UIWorkflowFeedbackDisplayElement":case"UIWorkflowFeedbackCheckboxFormElement":case"UIWorkflowTitleRatingElement":case"Experimental_UIWorkflowHappyOrNotElement":break;case"UIWorkflowElementGroup":e.elements.forEach(e=>{n(e,!0)});break;default:throw Error(`Invalid element type: ${e.__typename}`)}t||r.push(e)};return e.forEach(e=>{n(e)}),{elements:r,formState:{initialFormElementValues:o,firstFormElementWithValidationErrorId:t,firstFormElementId:a}}},g=e=>{switch(e.__typename){case"UIWorkflowCheckboxFormElement":return{[e.id]:!1};case"UIWorkflowTextFormElement":case"UIWorkflowTextAreaFormElement":return{[e.id]:""};case"UIWorkflowMultiSelectCheckboxGroupFormElement":case"UIWorkflowMultiSelectFormElement":case"UIWorkflowFileUploadFormElement":case"UIWorkflowSearchMultiSelectFormElement":return{[e.id]:[]};case"UIWorkflowRadioGroupFormElement":case"UIWorkflowSelectFormElement":case"UIWorkflowNumberInputFormElement":case"UIWorkflowSearchFormElement":return{[e.id]:void 0};case"UIWorkflowAttributesSelectorFormElement":return{[e.id]:(0,c.R5)()};case"UIWorkflowElementGroup":return Object.assign({},...e.elements.map(g));default:return{}}},x=(e,t)=>{let a={...e},r={},o=e=>{if("id"in e&&"UIWorkflowElementGroup"!==e.__typename&&(r[e.id]=e.__typename),"UIWorkflowAttributesSelectorFormElement"===e.__typename){let t=a[e.id];if(null!=t){let o=e.id.match(/_\d+$/)?.[0]??"";delete a[e.id],u.forEach(e=>{if(e in t){let l=`${e}${o}`;a[l]=t[e],r[l]=l}})}}"elements"in e&&e.elements.forEach(o)};return t.forEach(o),Object.entries(a).filter(([e])=>!!r[e]).map(([e,t])=>{let a=r[e];return{id:e,values:(Array.isArray(t)?t:[t]).filter(e=>null!=e).map(e=>"UIWorkflowFileUploadFormElement"===a?function(e){if(null===e||"object"!=typeof e||!("fileReference"in e)||"string"!=typeof e.fileReference||!("fileName"in e)||"string"!=typeof e.fileName)throw Error("Invalid file upload result");return JSON.stringify({fileReference:e.fileReference,fileName:e.fileName})}(e):String(e))}})},w=e=>{let t=!1;return e?.forEach(e=>{let a=e.__typename;switch(a){case"UIWorkflowFeedbackDisplayElement":case"UIWorkflowFeedbackCheckboxFormElement":e.feedbackData.status===i.FFd.Error&&(t=!0);break;default:throw Error(`Unknown UiWorkflowFeedbackElement ${a}`)}}),t},b=e=>{"_blank"!==e.target&&(e.target="_blank",e.rel="noopener noreferrer")},y=/^https:\/\/(www\.imdb\.com\/interest\/in\d+\/discussion\/.*)$/,k=e=>{let t=y.exec(e.href);t&&(e.href=`imdb://${t[1]}`)};function v(e,t){return async(...a)=>{let r=t.getStartTime?.(...a)??Date.now(),o=await e(...a),i=Date.now();return(0,n.PS)({metricName:t.metricName,unit:l.Unit.MILLISECONDS,value:i-r,pageType:t.requestContext.pageType,subPageType:t.requestContext.subPageType,time:Date.now()}),o}}let I=e=>`ui-workflow-${e}-feedback`,_=(e,t)=>{let a=new(o()),r=a.countGraphemes(e);return!t||r<=t?e:a.splitGraphemes(e).slice(0,t).join("")}},716292:e=>{e.exports={episodesRow:"UIWorkflowTitleSearchFormElement_episodesRow__fmbvz",highlighted:"UIWorkflowTitleSearchFormElement_highlighted__JBMBH",episodesRowText:"UIWorkflowTitleSearchFormElement_episodesRowText__YXqDc"}},798323:(e,t,a)=>{"use strict";a.d(t,{LN:()=>C,V2:()=>_,oJ:()=>I});var r=a(455729),o=a(250197),l=a(202790),i=a(815783),n=a(130615),s=a(262638),d=a(960311),c=a(28743),u=a(704612),m=a(50950),f=a(475239),p=a(883682),h=a(904189),g=a(367002),x=a(307709),w=a(337354),b=a(537878),y=a(429319),k=a(928603),v=a(666710);function I(){let{context:e}=(0,i._8)(),{treatment:t,triggerForReviewForm:a}=(()=>{let{context:e}=(0,i._8)(),{treatment:t,trigger:a}=(0,b.yB)({weblabID:c.Fs.IMDB_GREENDALE_REVIEW_DISCUSSION_CTA_1501326,treatments:{T1:!0,T2:!0}},e.clientSideWeblabs,e.requestId);return{treatment:t,triggerForReviewForm:(0,r.useCallback)(e=>{let t,r,o,l="string"==typeof(o=(r=(t=(0,g.hh)(e))&&"object"==typeof t&&"target"in t?t.target:void 0)&&"object"==typeof r&&"workflowId"in r?r.workflowId:void 0)?o:void 0;l&&x.Y3.includes(l)&&a()},[a])}})(),o=U(e,26e3,(0,r.useMemo)(()=>"T1"===t||"T2"===t?{[c.Fs.IMDB_GREENDALE_REVIEW_DISCUSSION_CTA_1501326]:t}:void 0,[t])),l=(0,d.A)(y.LK,{fetchOptions:o});return{contributionCellFetchOptions:o,triggerForReviewForm:a,startMutation:l}}let _=({actionContext:e,initialStart:t})=>{let{setStartWorkflow:a,setGetWorkflowByExecutionId:o,setCurrentParsedViewModel:s}=(0,h.qW)(),{context:b}=(0,i._8)(),_=(0,k.S)(),[C,U]=(0,r.useState)(void 0),[E,W]=(0,r.useState)(void 0),[T,N]=(0,r.useState)(void 0),[j,M]=(0,r.useState)(!1),[F,L]=(0,r.useState)(!1),R=(0,u.kM)({weblabID:c.Fs.IMDB_PRO_PACE_READ_ONLY_1085999,treatments:{T1:!0}})??!1,{contributionCellFetchOptions:A,triggerForReviewForm:O,startMutation:D}=I(),[$,z]=D,[V,P]=(0,r.useState)(t?{fetching:!0,stale:!1}:void 0),B=V??$,[H,q]=(0,d.A)(y.a_,{fetchOptions:A}),{result:G,getLatestUIWorkflowQuery:Y}=S(),K=e=>{U(void 0),N(e),(0,m.Y)(e,{requestContext:b,loggerName:x.sP,metricName:l.NextClientMetrics.UI_WORKFLOW_ERROR})},Q=e=>{if(e){let t=(e=>{if(!R||e.contextHeader.subject?.__typename!=="Name")return e;let t=e.contextHeader.subject;if(t.currentProfessions){let a=t.currentProfessions.map(e=>({__typename:"PrimaryProfession",category:{__typename:"CreditCategory",text:e.profession?.text??"",id:e.id}}));return{...e,contextHeader:{...e.contextHeader,subject:{...t,primaryProfessions:a}}}}return e})(e);U((0,v.GN)(t))}else throw Error("Workflow was undefined")},X=e=>{let t=e.graphQLErrors.length>0;if(t&&e.graphQLErrors.every(e=>e.extensions?.code==="RESOURCE_NOT_FOUND")){M(!0),(0,n.PS)({metricName:l.NextClientMetrics.UI_WORKFLOW_ERROR_404,unit:l.Unit.COUNT,value:1,pageType:b.pageType,subPageType:b.subPageType,time:new Date().getTime()});return}if(t&&e.graphQLErrors.every(e=>e.extensions?.code==="FORBIDDEN")){L(!0),(0,n.PS)({metricName:l.NextClientMetrics.UI_WORKFLOW_ERROR_403,unit:l.Unit.COUNT,value:1,pageType:b.pageType,subPageType:b.subPageType,time:new Date().getTime()});return}(0,m.Y)(e,{requestContext:b,loggerName:x.sP,metricName:(0,w.s2)(e)})},J=(0,r.useRef)(!1);(0,r.useEffect)(()=>{J.current||(J.current=!0,t||O(e),et(e,t),a?.(et),o?.(ea))},[]),(({currentOperationType:e,startUIWorkflowMutationResult:t,updateUIWorkflowMutationResult:a,getLatestUIWorkflowQueryResult:o})=>{let{setCurrentGraphData:l}=(0,h.qW)();(0,r.useEffect)(()=>{let r=e?(e=>{switch(e){case p.P.START:return t;case p.P.UPDATE:return a;case p.P.GET_LATEST:return{...o,stale:!1}}})(e):void 0;r?l?.({variables:(0,g.As)(r.operation?.variables),query:r.operation?.query?(0,f.y)(r.operation.query):void 0,response:(0,g.As)(r.data),error:r.error?(0,g.As)(r.error):void 0}):l?.(void 0)},[e,t,a,o])})({currentOperationType:E?.type,startUIWorkflowMutationResult:B,updateUIWorkflowMutationResult:H,getLatestUIWorkflowQueryResult:G}),(0,r.useEffect)(()=>{s?.({viewModel:C?(0,g.As)(C):void 0})},[C]);let Z=e=>{try{_?.(e)}catch{}},ee=e=>{let t=e?.workflow?.workflowState;if(Z({executionId:t?.executionId,stepId:t?.interactionId,isError:!e?.success||!e.workflow}),!e)throw Error("No data returned from mutation");if(!e.success)throw Error(e.message.value);if(!e.workflow)throw Error("No workflow returned from mutation");Q(e.workflow)},et=(0,v.xd)(async(e,t)=>{W({type:p.P.START,actionId:e}),N(void 0),t||P(void 0);try{let a=await (t?.response??z({actionContext:e}));if(t&&P({...a,fetching:!1,stale:a.stale??!1}),a.error){Z({isError:!0}),X(a.error);return}ee(a.data?.startUIWorkflow)}catch(e){P(void 0),K(e instanceof Error?e:Error(String(e)))}},{metricName:l.NextClientMetrics.UI_WORKFLOW_START_OPERATION_TIME,requestContext:b,getStartTime:(e,t)=>t?.startedAt}),ea=(0,v.xd)(e=>(W({type:p.P.GET_LATEST,actionId:""}),N(void 0),Y(e).then(e=>{try{if(e.error)return void X(e.error);let t=e.data?.getLatestUIWorkflow;Q(t?.workflow??null)}catch(e){K(e)}})),{metricName:l.NextClientMetrics.UI_WORKFLOW_GET_OPERATION_TIME,requestContext:b}),er=(0,v.xd)((e,t)=>(W({type:p.P.UPDATE,actionId:e}),N(void 0),q({actionContext:e,data:t}).then(e=>{try{if(e.error){Z({isError:!0}),X(e.error);return}let t=e.data?.updateUIWorkflow;ee(t)}catch(e){K(e)}})),{metricName:l.NextClientMetrics.UI_WORKFLOW_UPDATE_OPERATION_TIME,requestContext:b});return{result:{operationDetails:E,data:C,isFetching:B.fetching||H.fetching||G.fetching,error:B.error||H.error||G.error||T,notFoundError:j,forbiddenError:F},updateUIWorkflow:er,getLatestUIWorkflow:ea}},S=()=>{let e=C(),{context:t}=(0,i._8)(),a=U(t),[o,l]=(0,r.useState)({fetching:!1});return{result:o,getLatestUIWorkflowQuery:t=>(l({fetching:!0}),e.queryWithContext(y.jz,{executionId:t},{personalized:!0,serverSideCacheable:!1,fetchOptions:a}).toPromise().then(e=>(l({...e,fetching:!1}),e)))}},C=()=>(0,o.tH)();function U(e,t,a){let o=(0,u.kM)({weblabID:c.Fs.IMDB_1442170,treatments:{T1:!0}})??!1;return(0,r.useMemo)(()=>{if(o||void 0!==t||a)return(0,s.Q)({requestContext:e,...o&&{extraHeaders:{"x-imdb-client-name":x.B8}},...void 0!==t&&{timeout:t},...a&&{weblabTreatmentOverrides:a}})},[o,e,t,a])}},806741:e=>{e.exports={container:"AttributesForm_container__wKM_q",headerAndBodyContainer:"AttributesForm_headerAndBodyContainer__2SK1s",bodyContainer:"AttributesForm_bodyContainer__m2tAY",body:"AttributesForm_body__d3mVK",heading:"AttributesForm_heading__k6d3k",footer:"AttributesForm_footer__f7kPd"}},821782:e=>{e.exports={chipList:"UIWorkflowSearchMultiSelectFormElement_chipList__xdeXE",chipLoader:"UIWorkflowSearchMultiSelectFormElement_chipLoader___wvdH",fieldRow:"UIWorkflowSearchMultiSelectFormElement_fieldRow__Jk_s_",fieldContent:"UIWorkflowSearchMultiSelectFormElement_fieldContent__VVq8G",maxSelectionsLabel:"UIWorkflowSearchMultiSelectFormElement_maxSelectionsLabel__wT7z4",replacingRow:"UIWorkflowSearchMultiSelectFormElement_replacingRow__TelcJ",replacingOrdinal:"UIWorkflowSearchMultiSelectFormElement_replacingOrdinal__itpkB",replacingControlSlot:"UIWorkflowSearchMultiSelectFormElement_replacingControlSlot__iCDzQ",replacingWrapper:"UIWorkflowSearchMultiSelectFormElement_replacingWrapper__HwrHl",replacingHeader:"UIWorkflowSearchMultiSelectFormElement_replacingHeader__vIl23"}},822964:e=>{e.exports={container:"AttributeSearchTextList_container__cqJwu",search:"AttributeSearchTextList_search__omO0z",chipList:"AttributeSearchTextList_chipList__kbpCN"}},825172:e=>{e.exports={selectedItem:"SelectedSearchItem_selectedItem__BH7r4",disabled:"SelectedSearchItem_disabled__w6Bxc",imageWrapper:"SelectedSearchItem_imageWrapper__l_DJC",contentWrapper:"SelectedSearchItem_contentWrapper__4mvFI",displayText:"SelectedSearchItem_displayText__p4aaF",metaText:"SelectedSearchItem_metaText__y5Q8x",removeButton:"SelectedSearchItem_removeButton__FYuY7",ordinal:"SelectedSearchItem_ordinal__PJHdf",controlSlot:"SelectedSearchItem_controlSlot__SKjUj",lockedLabel:"SelectedSearchItem_lockedLabel__k0CY8",customEntryMetaText:"SelectedSearchItem_customEntryMetaText__q7vjB"}},846792:(e,t,a)=>{"use strict";a.d(t,{i:()=>rQ});var r,o=a(406029),l=a(455729),i=a(801909),n=a(372559),s=a(666710);let d=(e,t)=>{let{setValue:a}=(0,i.xW)(),r=(0,l.useContext)(n.n)(),o=(0,l.useRef)(void 0);(0,l.useEffect)(()=>{if(!r){o.current=void 0;return}let l=o.current;o.current={element:e,isHidden:t},t&&l?.element===e&&!l.isHidden&&Object.entries((0,s.oR)(e)).forEach(([e,t])=>a(e,t,{shouldDirty:!0}))},[e,t,r])};var c=a(815783),u=a(473555),m=a.n(u),f=a(202790),p=a(672679),h=a(50950),g=a(307709);function x(e,t,a){if(!e||0===e.length)return{isHidden:!1,isDisabled:!1};let r=e.map(e=>{let{controlConfig:r,state:o}=e;if(!function e(t,a,r){let o=t.__typename;switch(o){case"UIWorkflowDisplaySingleControl":return function(e,t,a){let{targetElementId:r,negate:o,condition:l}=e,i=function(e,t,a){let r=e.__typename;switch(r){case"UIWorkflowDisplayConditionStringToString":return function(e,t,a,r){let o=String(a??"");switch(e){case p.wrx.Equals:return o===t;case p.wrx.Contains:return o.includes(t);case p.wrx.StartsWith:return o.startsWith(t);case p.wrx.EndsWith:return o.endsWith(t);case p.wrx.Matches:try{if(!m()(t))throw Error(`Unsafe regex pattern detected: ${t}`);return new RegExp(t).test(o)}catch(e){return(0,h.Y)(e,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}default:{let t=Error(`Unexpected string-to-string operator: ${e}`);return(0,h.Y)(t,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}}(e.stringToStringOperator,e.stringValue,t,a);case"UIWorkflowDisplayConditionStringToStringSet":return function(e,t,a,r){let o=String(a??""),l=new Set(t);if(e===p.ikN.In)return l.has(o);{let t=Error(`Unexpected string-to-string-set operator: ${e}`);return(0,h.Y)(t,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}(e.stringToStringSetOperator,e.stringSetValue,t,a);case"UIWorkflowDisplayConditionStringArrayToStringSet":return function(e,t,a,r){let o=Array.isArray(a)?a:[a],l=new Set(t);switch(e){case p.raB.Intersects:return o.some(e=>l.has(String(e)));case p.raB.Subset:return o.every(e=>l.has(String(e)));default:{let t=Error(`Unexpected string-array-to-string-set operator: ${e}`);return(0,h.Y)(t,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}}(e.stringArrayToStringSetOperator,e.stringArrayValue,t,a);default:{let e=Error(`Unexpected condition typename: ${r}`);return(0,h.Y)(e,{requestContext:a,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}}(l,t[r],a);return o?!i:i}(t,a,r);case"UIWorkflowDisplayAggregateControl":return function(t,a,r){let{aggregateOperation:o}=t,l=t.controls;if(void 0===l)return(0,h.Y)(Error("Nested aggregate display control was not fetched"),{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1;let i=l.map(t=>e(t,a,r));switch(o){case p.tCF.And:return i.every(Boolean);case p.tCF.Or:return i.some(Boolean);default:{let e=Error(`Unexpected aggregateOperation: ${o}`);return(0,h.Y)(e,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}}(t,a,r);default:{let e=Error(`Unexpected control typename: ${o}`);return(0,h.Y)(e,{requestContext:r,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),!1}}}(r,t,a))return{isHidden:!1,isDisabled:!1};switch(o){case p.wUV.Hide:return{isHidden:!0,isDisabled:!1};case p.wUV.Disable:return{isHidden:!1,isDisabled:!0};default:{let e=Error(`Unexpected display control state: ${o}`);return(0,h.Y)(e,{requestContext:a,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR}),{isHidden:!1,isDisabled:!1}}}});return{isHidden:r.some(e=>e.isHidden),isDisabled:r.some(e=>e.isDisabled)}}function w(e,t){if(!e||0===e.length)return[];let a=new Set;return e.forEach(e=>{!function e(r){let o=r.__typename;switch(o){case"UIWorkflowDisplaySingleControl":a.add(r.targetElementId);break;case"UIWorkflowDisplayAggregateControl":r.controls?.forEach(t=>{e(t)});break;default:{let e=Error(`Unexpected control typename: ${o}`);(0,h.Y)(e,{requestContext:t,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR})}}}(e.controlConfig)}),Array.from(a)}function b(e){return"displayControls"in e?e.displayControls:void 0}let y=(e,t)=>{let{context:a}=(0,c._8)(),r=(0,l.useMemo)(()=>w(e,a),[e,a]),o=(0,i.FH)({name:r}),n=(0,l.useMemo)(()=>{if(!t)return{};let e=new Set(r);return Object.keys(t).reduce((a,r)=>(e.has(r)&&(a[r]=t[r]),a),{})},[r,t]),s=(0,l.useMemo)(()=>({...r.reduce((e,t,a)=>(e[t]=o[a],e),{}),...n}),[r,...o,...Object.values(n)]);return(0,l.useMemo)(()=>x(e,s,a),[e,s,a])};var k=a(246139),v=a(433358),I=a(320164),_=a(39863),S=a(316643),C=a(682066);let U=({id:e,feedbackType:t,messages:a,showIcon:r=!0})=>{let i,n=(0,l.useRef)(null);(0,_.a)(n,[a]);let s=1===a.length?(0,o.jsx)(R,{children:(0,o.jsx)(S.HTMLContent,{html:a[0]})}):(0,o.jsx)(A,{children:a.map(t=>(0,o.jsx)(O,{children:(0,o.jsx)(S.HTMLContent,{html:t,display:"inline"})},`${e}-${(0,C.t)(t)}`))});switch(t){case p.FFd.Error:i=(0,o.jsx)("div",{role:"alert",children:(0,o.jsxs)(E,{bgColor:"accent3",children:[!!r&&(0,o.jsx)("div",{children:(0,o.jsx)(W,{name:"info"})}),s]})});break;case p.FFd.Warning:i=(0,o.jsxs)(E,{bgColor:"accent1",children:[!!r&&(0,o.jsx)("div",{children:(0,o.jsx)(N,{name:"info"})}),s]});break;case p.FFd.Success:i=(0,o.jsxs)(F,{children:[!!r&&(0,o.jsx)("div",{children:(0,o.jsx)(j,{name:"info"})}),s]});break;case p.FFd.Neutral:i=(0,o.jsxs)(L,{children:[!!r&&(0,o.jsx)("div",{children:(0,o.jsx)(M,{name:"info"})}),s]});break;case p.FFd.Information:default:i=(0,o.jsxs)(E,{bgColor:"accent2",children:[!!r&&(0,o.jsx)("div",{children:(0,o.jsx)(T,{name:"info"})}),s]})}return(0,o.jsx)("div",{ref:n,"data-testid":"ui-workflow-feedback-display-element",children:i})},E=(0,v.default)(S.BlockQuote).withConfig({componentId:"sc-34c4617d-0"})(["display:flex;gap:",";margin:",";"],k.spacing.xs,k.spacing.xs),W=(0,v.default)(S.Icon).withConfig({componentId:"sc-34c4617d-1"})(["color:",";"],(0,k.setPropertyToColorVar)("color","ipt-accent3-color")),T=(0,v.default)(S.Icon).withConfig({componentId:"sc-34c4617d-2"})(["color:",";"],(0,k.setPropertyToColorVar)("color","ipt-accent2-color")),N=(0,v.default)(S.Icon).withConfig({componentId:"sc-34c4617d-3"})(["color:",";"],(0,k.setPropertyToColorVar)("color","ipt-accent1-color")),j=(0,v.default)(S.Icon).withConfig({componentId:"sc-34c4617d-4"})(["color:",";"],(0,k.setPropertyToColorVar)("color","ipt-accent4-color")),M=(0,v.default)(S.Icon).withConfig({componentId:"sc-34c4617d-5"})(["",";"],(0,k.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color")),F=(0,v.default)(E).attrs({bgColor:"accent4"}).withConfig({componentId:"sc-34c4617d-6"})(["&&{background:rgba(",",0.1);}"],(0,k.getColorVarValue)("ipt-on-base-accent4-rgb")),L=(0,v.default)(E).attrs({bgColor:"accent2"}).withConfig({componentId:"sc-34c4617d-7"})(["&&{",";",";}"],(0,k.setPropertyToColorVar)("background","ipt-base-shade2-bg"),(0,k.setPropertyToColorVar)("border-color","ipt-on-base-textDisabled-color")),R=v.default.div.withConfig({componentId:"sc-34c4617d-8"})(["display:flex;flex-direction:column;justify-content:center;"]),A=v.default.ul.withConfig({componentId:"sc-34c4617d-9"})(["list-style-type:disc;"]),O=v.default.li.withConfig({componentId:"sc-34c4617d-10"})(["margin-left:",";"],k.spacing.xs),D="client-error",$=({id:e,feedbackElements:t,clientError:a})=>{let r=(0,l.useRef)(null),i=[];return(0,_.a)(r,[t,a]),a&&i.push((0,o.jsx)(U,{id:`${e}-${D}`,feedbackType:p.FFd.Error,messages:[a]},D)),t?.forEach(e=>{let t=e.__typename;switch(e.__typename){case"UIWorkflowFeedbackDisplayElement":i.push((0,o.jsx)(U,{id:e.id,feedbackType:e.feedbackData.status,showIcon:e.feedbackData.showIcon??!0,messages:e.feedbackData.feedbackItems.map(e=>e.title.value.plaidHtml??"")},e.id));break;case"UIWorkflowFeedbackCheckboxFormElement":i.push((0,o.jsx)(U,{id:e.id,feedbackType:e.feedbackData.status,showIcon:e.feedbackData.showIcon??!0,messages:e.feedbackData.feedbackItems.map(e=>e.title.value.plaidHtml??"")},e.id));break;default:throw Error(`Unknown UIWorkflowFormElementFeedback with typename: ${t}`)}}),(0,o.jsx)("div",{id:e,ref:r,"data-testid":"ui-workflow-form-element-feedback-container",children:i})};var z=a(643611),V=a(992158),P=a(286567),B=a(153819),H=a.n(B);let q=({isOpen:e,onClose:t,onClosed:a,label:r,testId:i,children:n})=>{let{palette:{name:s}}=(0,l.useContext)(z.Theme),[d,c]=(0,l.useState)(!1),{shouldRender:u,animationClass:m}=(0,P.f)({isVisible:e,fadeInClass:H().slideIn,fadeOutClass:H().slideOut,fadeInDuration:320,fadeOutDuration:260,onFadeInAnimationComplete:()=>c(!0),onFadeOutAnimationComplete:()=>{c(!1),a?.()}});return u?(0,o.jsx)("div",{className:H().container,style:{backgroundColor:(0,k.getColorVarValue)(`ipt-${"light"===s?"base":"baseAlt"}-bg`)},"data-testid":i,role:"dialog","aria-modal":"true","aria-label":r,children:(0,o.jsx)(V.m,{enabled:d,className:H().content,focusLock:!0,returnFocus:!0,preventScrollOnFocus:!0,onEscapeKey:t,onClickOutside:t,children:n(m)})}):null};var G=a(75828),Y=a.n(G),K=a(559871),Q=a(45329),X=a(2691),J=a(656078),Z=a(806741),ee=a.n(Z),et=a(63754);let ea=({name:e,label:t,infoText:a,disabled:r,hidden:n})=>{let{setValue:s}=(0,i.xW)(),{field:d}=(0,i.as)({name:e,defaultValue:""});return((0,l.useEffect)(()=>{(r||n)&&s(e,"")},[r,n]),n)?null:(0,o.jsx)(S.CheckBox,{...d,onChange:e=>{d.onChange(e?d.name:"")},checked:!!d.value,id:e,name:e,label:t,disabled:r,helpText:a,"data-testid":"attribute-checkbox"})};var er=a(68698),eo=a.n(er),el=((r={}).TITLE="title",r.NAME="name",r.COMPANY="company",r.TEXT="text",r.CUSTOM_ENTRY="custom_entry",r);let ei=l.memo(({imageModel:e,entityType:t,className:a,imageType:r})=>{let l=t===el.NAME||"name"===r;return(0,o.jsx)("div",{className:a,children:l?(0,o.jsx)(S.AvatarImage,{loading:"lazy",imageModel:e,size:40}):(0,o.jsx)(S.PosterImage,{loading:"lazy",imageModel:e,size:40,imageType:r})})});ei.displayName="SearchItemImage";var en=a(396543),es=a.n(en);let ed=({suggestion:{displayText:e,metaText:t,imageModel:a,entityType:r,imageType:l},isHighlighted:i,className:n})=>{if(r===el.CUSTOM_ENTRY)return(0,o.jsx)("div",{"aria-label":e,className:Y()(es().customEntrySuggestion,{[es().highlighted]:i},n),children:e});let s=t?`${e}, ${t}`:e;return(0,o.jsxs)("div",{"aria-label":s,className:Y()(es().suggestionItem,{[es().highlighted]:i},n),children:[r!==el.TEXT&&(0,o.jsx)(ei,{imageModel:a,entityType:r,className:es().imageWrapper,imageType:l}),(0,o.jsxs)("div",{className:es().contentWrapper,children:[(0,o.jsx)("div",{className:es().displayText,children:e}),!!t&&(0,o.jsx)("div",{className:es().metaText,children:t})]})]})},ec=({id:e,field:t,label:a,helpText:r,inputProps:l,isMenuOpen:i,isFetching:n,suggestions:s,onSuggestionSelected:d,inputRef:c,textInputProps:u,renderSuggestionRow:m})=>(0,o.jsx)("div",{className:eo().autoCompleteContainer,children:(0,o.jsx)(S.Autocomplete,{id:e,highlightFirstSuggestion:!0,theme:{suggestionsList:eo().suggestionsList},alwaysRenderSuggestions:i,inputProps:l,renderInputComponent:e=>(0,o.jsxs)("div",{className:eo().inputContainer,children:[(0,o.jsx)(S.TextInput,{...e,name:t.name,ref:a=>{t.ref(a),e?.ref(a),c&&(c.current=a)},postIcon:n?void 0:"search","aria-busy":n,autoComplete:"off",autoCapitalize:"off",autoCorrect:"off",label:a,helpText:r,...u}),!!n&&(0,o.jsx)(S.Loader,{className:eo().inputLoader,type:"circle"})]}),renderSuggestionsContainer:({containerProps:e,children:t})=>(0,o.jsx)("div",{...e,className:Y()(e.className,eo().suggestionsContainer),children:t}),renderSuggestion:(e,t)=>m?.(e,t.isHighlighted)??(0,o.jsx)(ed,{suggestion:e,isHighlighted:t.isHighlighted}),onSuggestionSelected:(e,{suggestion:t})=>d(t),getSuggestionValue:()=>l.value,suggestions:s})}),eu=e=>e.entityType===el.CUSTOM_ENTRY?e.value:e.displayText;var em=a(825172),ef=a.n(em);let ep={id:"feature_UIWorkflowSelectedSearchItem_locked",defaultMessage:"Locked",description:"Status label on a selected tag in a contribution form, such as the title an image is being added to. The contributor cannot remove a locked tag."},eh={id:"feature_UIWorkflowSelectedSearchItem_lockedHint",defaultMessage:"This tag cannot be removed.",description:'Screen reader text read after the "Locked" label on a selected tag in a contribution form, such as the title an image is being added to. Explains that the contributor cannot remove the tag.'},eg={id:"feature_UIWorkflowSelectedSearchItem_moveUp",defaultMessage:"Move {item} up",description:"Button label for moving one chosen entry one place earlier in an ordered list the contributor is arranging, such as the people a company page features. {item} is the entry name, for example a person or title name. The order is shown to the public, so earlier means more prominent."},ex={id:"feature_UIWorkflowSelectedSearchItem_moveDown",defaultMessage:"Move {item} down",description:"Button label for moving one chosen entry one place later in an ordered list the contributor is arranging, such as the people a company page features. {item} is the entry name, for example a person or title name."},ew={id:"feature_UIWorkflowSelectedSearchItem_replace",defaultMessage:"Replace {item}",description:"Button label for swapping one chosen entry for a different one while keeping its place in an ordered list, rather than removing it and adding the new one at the end. {item} is the entry name, for example a person or title name."},eb={id:"feature_UIWorkflowSelectedSearchItem_remove",defaultMessage:"Remove {item}",description:"Button label for taking one chosen entry out of a contribution form's selection, such as a person a company page features or the title an image is being added to. {item} is the entry name, for example a person or title name. The entry is only dropped from the form; nothing is deleted from IMDb."},ey={id:"feature_UIWorkflowSelectedSearchItem_position",defaultMessage:"{position} of {total}",description:'Screen reader text giving one entry\'s place in an ordered list the contributor is arranging, for example "2 of 4". The visible form is just the number.'},ek=({selectedSuggestion:{displayText:e,metaText:t,imageModel:a,entityType:r,imageType:i,value:n},disabled:s,onRemove:d,className:c,href:u,isLocked:m=!1,position:f,total:p,isArrangeable:h=!1,onMoveUp:g,onMoveDown:x,onReplace:w,focusControl:b,focusNonce:y})=>{let k=(0,K.tz)(),v=r===el.CUSTOM_ENTRY,I=eu({displayText:e,entityType:r,value:n}),_=void 0!==f&&void 0!==p,C=l.useRef(null),U=l.useRef(null),E=l.useRef(null),W=l.useRef(null);return l.useEffect(()=>{if(void 0===b)return;let e={moveUp:C,moveDown:U,replace:E,remove:W}[b].current,t={moveUp:U,moveDown:C}[b]?.current,a=e instanceof HTMLButtonElement?e:t;a instanceof HTMLButtonElement&&!a.disabled&&a.focus()},[b,y]),(0,o.jsxs)("div",{"aria-label":I,className:Y()(ef().selectedItem,{[ef().disabled]:s},c),children:[!!(h||_)&&(0,o.jsx)("div",{className:ef().controlSlot,children:!!h&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(S.IconButton,{buttonRef:C,disabled:s||!g,name:"expand-less",label:k.formatMessage(eg,{item:I}),onClick:g,size:"compact"}),(0,o.jsx)(S.IconButton,{buttonRef:U,disabled:s||!x,name:"expand-more",label:k.formatMessage(ex,{item:I}),onClick:x,size:"compact"})]})}),!!_&&(0,o.jsxs)("div",{className:ef().ordinal,children:[(0,o.jsx)("span",{"aria-hidden":!0,children:f}),(0,o.jsx)("span",{className:"sr-only",children:k.formatMessage(ey,{position:f,total:p})})]}),r!==el.TEXT&&(0,o.jsx)(ei,{imageModel:a,entityType:r,className:ef().imageWrapper,imageType:i}),(0,o.jsxs)("div",{className:ef().contentWrapper,children:[(0,o.jsx)("div",{className:ef().displayText,children:u?(0,o.jsx)(S.TextLink,{href:u,text:I,type:"launch",inheritColor:!0}):I}),!!t&&(0,o.jsx)("div",{className:v?ef().customEntryMetaText:ef().metaText,children:t})]}),m?(0,o.jsxs)("div",{className:ef().lockedLabel,title:k.formatMessage(eh),children:[(0,o.jsx)(S.Icon,{name:"lock",type:"inline"}),(0,o.jsxs)("span",{className:"sr-only",children:[k.formatMessage(ep)," ",k.formatMessage(eh)]})]}):(0,o.jsxs)(o.Fragment,{children:[!!w&&(0,o.jsx)(S.IconButton,{buttonRef:E,disabled:s,name:"edit",label:k.formatMessage(ew,{item:I}),onClick:w,size:h?"small":void 0,className:ef().removeButton}),(0,o.jsx)(S.IconButton,{buttonRef:W,disabled:s,name:h?"delete":"theme-negative",label:k.formatMessage(eb,{item:I}),onClick:d,size:h?"small":void 0,className:ef().removeButton})]})]})};var ev=a(221113);let eI={id:"feature_search_custom_entry_add_name",defaultMessage:"Add {searchInput} as a new name",description:"Option at the end of a name search's suggestions in a contribution form, offered when the contributor types a name that is not on IMDb. Choosing it adds the typed text as a new name. {searchInput} is the text the contributor typed."},e_={id:"feature_search_custom_entry_add_title",defaultMessage:"Add {searchInput} as a new title",description:"Option at the end of a title search's suggestions in a contribution form, offered when the contributor types a title that is not on IMDb. Choosing it adds the typed text as a new title. {searchInput} is the text the contributor typed."},eS={id:"feature_search_custom_entry_add_company",defaultMessage:"Add {searchInput} as a new company",description:"Option at the end of a company search's suggestions in a contribution form, offered when the contributor types a company that is not on IMDb. Choosing it adds the typed text as a new company. {searchInput} is the text the contributor typed."},eC={id:"feature_search_custom_entry_add_generic",defaultMessage:"Add {searchInput}",description:"Option at the end of a search's suggestions in a contribution form, offered when the contributor types a value that is not among the suggestions, such as a note on a credit. Choosing it adds the typed text as it is. {searchInput} is the text the contributor typed."},eU={id:"feature_search_custom_entry_meta_name",defaultMessage:"Add this as a new name on IMDb",description:"Second line of the option that adds a typed name as a new name in a contribution form. It tells the contributor the name will be created on IMDb."},eE={id:"feature_search_custom_entry_meta_title",defaultMessage:"Add this as a new title on IMDb",description:"Second line of the option that adds a typed title as a new title in a contribution form. It tells the contributor the title will be created on IMDb."},eW={id:"feature_search_custom_entry_meta_company",defaultMessage:"Add this as a new company on IMDb",description:"Second line of the option that adds a typed company as a new company in a contribution form. It tells the contributor the company will be created on IMDb."},eT={id:"feature_search_custom_entry_meta_generic",defaultMessage:"Add this to IMDb",description:"Second line of the option that adds a typed value as it is in a contribution form. It tells the contributor the value will be added to IMDb."},eN=({searchInputValue:e,displayTextDescriptor:t,metaTextDescriptor:a,imageType:r,intl:o})=>({id:"custom-entry",displayText:o.formatMessage(t,{searchInput:e.trim()}),metaText:o.formatMessage(a),entityType:el.CUSTOM_ENTRY,value:e.trim(),imageType:r}),ej=({searchInputValue:e,searchConfiguration:t,allowCustomEntry:a,isFetching:r,intl:o})=>{let l,i=(e=>{switch(e?.__typename){case"UIWorkflowNameSearchConfiguration":return p.TS1.Name;case"UIWorkflowTitleSearchConfiguration":return p.TS1.Title;case"UIWorkflowCompanySearchConfiguration":return p.TS1.Company;case"UIWorkflowCustomDataSourceSearchConfiguration":return e.entityKind??void 0;default:return}})(t);if(!a||!e.trim()||t?.__typename==="UIWorkflowCustomDataSourceSearchConfiguration"&&void 0===i||i===p.TS1.Name&&(0,ev.V)(e.trim())||r)return;let n=eC,s=eT;switch(i){case p.TS1.Name:n=eI,s=eU,l="name";break;case p.TS1.Title:n=e_,s=eE,l="movie";break;case p.TS1.Company:n=eS,s=eW,l="company"}return eN({searchInputValue:e,displayTextDescriptor:n,metaTextDescriptor:s,imageType:l,intl:o})};var eM=a(812364),eF=a.n(eM),eL=a(337354),eR=a(798323),eA=a(598328),eO=a(132212),eD=a(572210),e$=a(566436),ez=a(987180),eV=a(726626),eP=a(429319);let eB=(0,eV.Ay)`
    query UIWorkflowAdvancedTitleSearch(
        $constraints: AdvancedTitleSearchConstraints
        $first: Int!
    ) {
        advancedTitleSearch(
            constraints: $constraints
            first: $first
            sort: { sortBy: POPULARITY, sortOrder: ASC }
        ) {
            edges {
                node {
                    title {
                        ...UIWorkflowTitleSearchResult
                    }
                }
            }
        }
    }
    ${eP.nL}
`,eH=(0,eV.Ay)`
    query UIWorkflowAdvancedNameSearch(
        $constraints: AdvancedNameSearchConstraints
        $first: Int!
    ) {
        advancedNameSearch(
            constraints: $constraints
            first: $first
            sort: { sortBy: POPULARITY, sortOrder: ASC }
        ) {
            edges {
                node {
                    name {
                        ...UIWorkflowNameSearchResult
                    }
                }
            }
        }
    }
    ${eP.oL}
`,eq=(0,eV.Ay)`
    query UIWorkflowCompanySearch($searchTerm: String!, $first: Int!) {
        mainSearch(
            options: { searchTerm: $searchTerm, type: [COMPANY] }
            first: $first
        ) {
            edges {
                node {
                    entity {
                        __typename
                        ... on Company {
                            ...UIWorkflowCompanySearchResult
                        }
                    }
                }
            }
        }
    }
    ${eP.Ef}
`,eG=(0,eV.Ay)`
    query UIWorkflowCustomDataSourceSearch(
        $input: Experimental_UiWorkflowOptionsSearchInput!
    ) {
        experimental_uiWorkflowOptionsSearch(input: $input) {
            edges {
                node {
                    ...UIWorkflowSearchResultNode
                }
            }
            pageInfo {
                hasNextPage
                endCursor
            }
        }
    }
    ${eP.VN}
`,eY=(0,eV.Ay)`
    query UIWorkflowTitleById($id: ID!) {
        title(id: $id) {
            ...UIWorkflowTitleSearchResult
        }
    }
    ${eP.nL}
`,eK=(0,eV.Ay)`
    query UIWorkflowNameById($id: ID!) {
        name(id: $id) {
            ...UIWorkflowNameSearchResult
        }
    }
    ${eP.oL}
`,eQ=(0,eV.Ay)`
    query UIWorkflowCompanyById($id: ID!) {
        company(id: $id) {
            ...UIWorkflowCompanySearchResult
        }
    }
    ${eP.Ef}
`,eX=e=>{let t=e;for(;(0,eO.e)(t);)t=t.networkError;return t instanceof eA.A},eJ=/^amzn1\.imdb\.content\.item\.company_branch\.[^.\s]+$/,eZ=(e,t)=>{switch(t?.__typename){case"UIWorkflowTitleSearchConfiguration":return"title";case"UIWorkflowNameSearchConfiguration":return"name";case"UIWorkflowCompanySearchConfiguration":return"company";case"UIWorkflowCustomDataSourceSearchConfiguration":if((0,ev.V)(e))return"name";if((0,e$.U)(e))return"company";if((0,ez._)(e))return"title";return;default:return}},e0=(e,t)=>{switch(t?.__typename){case"UIWorkflowNameSearchConfiguration":return(0,ev.V)(e);case"UIWorkflowTitleSearchConfiguration":return(0,ez._)(e);case"UIWorkflowCompanySearchConfiguration":return(0,e$.U)(e);case"UIWorkflowCustomDataSourceSearchConfiguration":return void 0!==eZ(e,t)||eJ.test(e);default:return!1}},e1=async(e,t)=>{let a=await e.queryWithContext(eK,{id:t},{personalized:!1,serverSideCacheable:!0}).toPromise();if(a.error)throw a.error;return a.data?.name??null},e2=e=>{let t=e.titleText?.text||"",a=e.releaseYear?.year,r=e.certificate?.rating,o=[a,e.runtime?.displayableProperty.value.plainText,r].filter(Boolean).join(" • "),l=e.series?.displayableEpisodeNumber,i=l?.displayableSeason.text,n=l?.episodeNumber.text;return{id:e.id,displayText:t,metaText:o,value:e.id,entityType:el.TITLE,imageModel:(0,eD.yb)(e.primaryImage,t),imageType:e.titleType?.text,...i&&n&&{episodeNumber:{season:i,episode:n}}}},e4=e=>{let t=e.nameText?.text||"",a=e.knownFor?.edges?.[0]?.node.title,r=a?.titleText?.text?void 0:e.creditsV2?.edges?.[0]?.node,o=r?.title??a,l=e.primaryProfessions?.[0]?.category?.text||r?.creditedRoles?.edges?.[0]?.node.category.text||"",i=o?.titleText?.text,n=o?.releaseYear?.year,s=[l,[i,n?`(${n})`:""].filter(Boolean).join(" ")].filter(Boolean).join(", ");return{id:e.id,displayText:t,metaText:s,value:e.id,entityType:el.NAME,imageModel:(0,eD.yb)(e.primaryImage,t),imageType:"name"}},e6=e=>{let t=e.companyText?.text||"",a=e.companyTypes?.[0]?.text||"";return{id:e.id,displayText:t,metaText:a,entityType:el.COMPANY,value:e.id,imageModel:(0,eD.yb)(e.primaryImage,t),imageType:"company"}},e5=e=>{switch(e.__typename){case"UIWorkflowLocalizedStringInputOption":return{id:e.value,displayText:e.text?.value||"",metaText:"",value:e.value,entityType:el.TEXT};case"Title":return e2(e);case"Name":return e4(e);case"Company":return e6(e);default:throw Error(`flattenUIWorkflowSearchResultNode: unknown type ${e.__typename}`)}},e3=async(e,t,a)=>{let{creditedNameConstraint:r}=a,o=r?{...r.allNameIds&&{allCredits:r.allNameIds.map(e=>({nameId:e}))},...r.anyNameIds&&{anyCredits:r.anyNameIds.map(e=>({nameId:e}))},...r.excludeNameIds&&{excludeCredits:r.excludeNameIds.map(e=>({nameId:e}))}}:void 0,l=await e.queryWithContext(eB,{constraints:{titleTextConstraint:{searchTerm:t,...a.useFuzzySearch&&{useFuzzySearch:a.useFuzzySearch}},...a.types&&{titleTypeConstraint:{anyTitleTypeIds:a.types}},...o&&Object.keys(o).length>0&&{titleCreditsConstraint:o}},first:50},{personalized:!1,serverSideCacheable:!0}).toPromise();if(l.error)throw l.error;return l?.data?.advancedTitleSearch?.edges.filter(e=>e.node.title.titleText?.text).map(e=>e2(e.node.title))||[]},e8=async(e,t,a)=>{let r=t.trim();if((0,ev.V)(r)){let t=await e1(e,r);return t?.nameText?.text?[e4(t)]:[]}let o=await e.queryWithContext(eH,{constraints:{nameTextConstraint:{searchTerm:t,...a.useFuzzySearch&&{useFuzzySearch:a.useFuzzySearch}}},first:50},{personalized:!1,serverSideCacheable:!0}).toPromise();if(o.error)throw o.error;return o?.data?.advancedNameSearch?.edges?.filter(e=>e.node.name.nameText?.text).map(e=>e4(e.node.name))||[]},e9=async(e,t,a)=>{let r=await e.queryWithContext(eq,{searchTerm:t,first:50,...a.types&&{types:a.types},...a.useFuzzySearch&&{useFuzzySearch:a.useFuzzySearch}},{personalized:!1,serverSideCacheable:!0}).toPromise();if(r.error)throw r.error;return r?.data?.mainSearch?.edges?.map(e=>{if("Company"===e.node.entity.__typename)return e6(e.node.entity);throw Error(`fetchCompanySuggestions: Expected Company type ${e.node.entity.__typename}`)})||[]},e7=async(e,t,a,r)=>{let o=await e.queryWithContext(eG,{input:{dataSourceId:a.dataSourceId,first:50,constraints:{searchTerm:t},formValues:r}},{personalized:!0,serverSideCacheable:!1}).toPromise();if(o.error)throw o.error;return o?.data?.experimental_uiWorkflowOptionsSearch?.edges?.map(e=>e5(e.node))||[]},te=async(e,t)=>{let a=await e.queryWithContext(eY,{id:t},{personalized:!1,serverSideCacheable:!0}).toPromise();if(a.error)throw a.error;if(!a?.data?.title)throw Error(`fetchTitleById: Title not found for id ${t}`);return e2(a.data.title)},tt=async(e,t)=>{let a=await e1(e,t);if(!a?.nameText?.text)throw Error(`fetchNameById: Name not found for id ${t}`);return e4(a)},ta=async(e,t)=>{let a=await e.queryWithContext(eQ,{id:t},{personalized:!1,serverSideCacheable:!0}).toPromise();if(a.error)throw a.error;if(!a?.data?.company)throw Error(`fetchCompanyById: Company not found for id ${t}`);return e6(a.data.company)},tr=e=>({id:e,displayText:e,metaText:"",value:e,entityType:el.TEXT}),to=async(e,t,a,r)=>{let{requestContext:o,suggestedByValue:l,fallbackToText:i=!1,resolveCustomDataSourceOption:n}=r;if(!t)return null;let s=l?.get(t);if(s)return s;let d=i?tr(t):null,c=eZ(t,a),u=a?.__typename==="UIWorkflowCustomDataSourceSearchConfiguration"&&eJ.test(t)&&void 0!==n;if(!c&&!u)return d;try{return(c?await ((e,t,a)=>{switch(a){case"title":return te(e,t);case"name":return tt(e,t);case"company":return ta(e,t)}})(e,t,c):await n?.(t))??d}catch(e){return(0,h.Y)(e,{requestContext:o,loggerName:g.sP,metricName:(0,eL.s2)(e),otherDetailsToLog:{componentName:"resolveSuggestion"}}),d}},tl=({searchConfiguration:e,debounceTime:t,initialSuggestions:a,waitForTyping:r,allowCustomEntry:o,searchInputValue:n,intl:d})=>{let u=(0,eR.LN)(),[m,p]=(0,l.useState)({}),[x,w]=(0,l.useState)({}),[b,y]=(0,l.useState)({}),[k,v]=(0,l.useState)(""),[I,_]=(0,l.useState)(),S=(0,c._8)(),{getValues:C}=(0,i.xW)(),{result:U}=(0,X.cH)(),E=(0,l.useRef)(!1),W=e?.__typename==="UIWorkflowCustomDataSourceSearchConfiguration",T=!!e,N=(0,l.useCallback)(async t=>{if(!e)return[];switch(e.__typename){case"UIWorkflowTitleSearchConfiguration":return e3(u,t,e);case"UIWorkflowNameSearchConfiguration":return e8(u,t,e);case"UIWorkflowCompanySearchConfiguration":return e9(u,t,e);case"UIWorkflowCustomDataSourceSearchConfiguration":return e7(u,t,e,(0,s.vM)(C(),U.data?.body.elements??[]));default:throw Error(`useFetchSuggestions invalid searchConfiguration: ${e}`)}},[u,e,C,U.data?.body.elements]),j=(0,l.useMemo)(()=>eF()(e=>{let t=`${e}::${((e,t="[unserializable]")=>{try{return JSON.stringify(e)??t}catch{return t}})(C())}`;if(v(t),_(e),""===e&&a&&(a.length>0||!W||r)){p(e=>({...e,[t]:a})),y(e=>({...e,[t]:!1}));return}E.current||p(a=>(t in a||(w(e=>({...e,[t]:!0})),N(e).then(a=>{p(e=>({...e,[t]:a}));let r=T&&0===a.length&&(""!==e.trim()||W);y(e=>({...e,[t]:r}))}).catch(e=>{(0,eL.Ec)(e)&&(E.current=!0),(0,h.Y)(e,{requestContext:S.context,loggerName:g.sP,metricName:eX(e)?f.NextClientMetrics.UI_WORKFLOW_SEARCH_TIMEOUT:(0,eL.s2)(e),otherDetailsToLog:{componentName:"useFetchSuggestions"}})}).finally(()=>{w(e=>({...e,[t]:!1}))})),a))},t),[N,t,C,a,r,W,T]);(0,l.useEffect)(()=>()=>{j.cancel()},[j]);let M=x[k]??!1;return{suggestions:(0,l.useMemo)(()=>{let t=m[k]??[],a=ej({searchInputValue:n,searchConfiguration:e,allowCustomEntry:o,isFetching:M,intl:d});return a?[...t,a]:t},[m,k,M,n,e,o,d]),isFetching:M,hasNoResults:!M&&I===n&&k in m&&!0===b[k],fetchSuggestions:e=>{j(e)},clearSuggestions:()=>{p(e=>{let{[k]:t,...a}=e;return a})}}},ti=({searchConfiguration:e,initialValues:t,suggestedOptions:a})=>{let r=(0,eR.LN)(),{context:o}=(0,c._8)(),[i,n]=(0,l.useState)([]),[s,d]=(0,l.useState)(!1),u=(0,l.useRef)(!1),m=(0,l.useRef)(new Set);return(0,l.useEffect)(()=>{m.current=new Set(i.map(e=>e.value))},[i]),(0,l.useEffect)(()=>{if(u.current)return;let l=t.filter(e=>!m.current.has(e));if(0===l.length)return;u.current=!0;let i=new Map((a??[]).map(e=>{let t=e5(e);return[t.value,t]}));d(!0),Promise.all(l.map(t=>to(r,t,e,{requestContext:o,suggestedByValue:i,fallbackToText:!0}).then(e=>null===e?null:{...e,value:t}))).then(e=>{let t=e.filter(e=>null!==e);n(e=>{let a=new Set(e.map(e=>e.value));return[...e,...t.filter(e=>!a.has(e.value))]})}).catch(e=>{(0,h.Y)(e,{requestContext:o,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR,otherDetailsToLog:{componentName:"useSelectedSuggestions"}})}).finally(()=>{d(!1)})},[t,a,e,r,o]),{selectedSuggestions:i,setSelectedSuggestions:n,isFetching:s}};var tn=a(822964),ts=a.n(tn);let td=({name:e,label:t,infoText:a,searchConfiguration:r,allowCustomEntries:n,disabled:s,hidden:d})=>{let c=(0,K.tz)(),{setValue:u}=(0,i.xW)(),{field:m}=(0,i.as)({name:e,defaultValue:[]}),[f,p]=(0,l.useState)(""),[h,g]=(0,l.useState)(!1),x=Array.isArray(m.value)&&m.value.length>0,w=(0,l.useMemo)(()=>Array.isArray(m.value)?m.value.filter(e=>"string"==typeof e&&""!==e.trim()):[],[m.value]),{selectedSuggestions:b,setSelectedSuggestions:y,isFetching:k}=ti({searchConfiguration:r,initialValues:w,suggestedOptions:void 0}),{suggestions:v,isFetching:I,fetchSuggestions:_,clearSuggestions:C}=tl({searchConfiguration:r,debounceTime:200,searchInputValue:f,intl:c});if((0,l.useEffect)(()=>{(s||d)&&u(e,[])},[s,d,e,u]),d)return null;let U=f.trim(),E=!!n&&""!==U&&!I&&!w.includes(U)&&!v.some(e=>e.value===U),W=[...v.filter(e=>!w.includes(e.value)),...E?[eN({searchInputValue:U,displayTextDescriptor:eC,metaTextDescriptor:eT,intl:c})]:[]],T=()=>{g(!0),_(f)},N=w.map(e=>b.find(t=>t.value===e)).filter(e=>void 0!==e),j=`${e}-checkbox`,M=c.formatMessage({id:"uiworkflow_attributesselector_search_label",defaultMessage:"Search {label}",description:"Label of the search box shown under an attribute checkbox in a contribution form once the checkbox is ticked, such as the names a person is credited as. {label} is the name of the attribute."},{label:t}),F=k&&0===b.length;return(0,o.jsxs)("div",{className:ts().container,children:[(0,o.jsx)(S.CheckBox,{id:j,name:j,checked:x,onChange:e=>{m.onChange(e?[""]:[]),e||(p(""),C(),g(!1),y([]))},label:t,disabled:s,helpText:a}),!!x&&(0,o.jsxs)("div",{className:ts().search,children:[(0,o.jsx)(ec,{id:e,field:m,label:M,isMenuOpen:h,isFetching:I||F,suggestions:h?W:[],onSuggestionSelected:e=>{if(w.includes(e.value))return;m.onChange([...w,e.value]);let t=e.entityType===el.CUSTOM_ENTRY?tr(e.value):e;y(e=>[...e,t]),p(""),C(),g(!1)},inputProps:{type:"search",value:f,disabled:s,onChange:(e,{newValue:t,method:a})=>{"escape"!==a&&(C(),_(t),p(t),g(!0))},onFocus:T,onClick:()=>{h||T()},onKeyDown:e=>{"Escape"===e.key&&h&&g(!1),h||"ArrowDown"!==e.key&&"ArrowUp"!==e.key||T()},onBlur:()=>{g(!1),m.onBlur()}}}),N.length>0&&(0,o.jsx)("div",{className:ts().chipList,role:"list",children:N.map(e=>(0,o.jsx)("div",{role:"listitem",children:(0,o.jsx)(ek,{disabled:s,selectedSuggestion:e,onRemove:()=>{var t;let a;return t=e.value,a=w.filter(e=>e!==t),void(m.onChange(a.length>0?a:[""]),y(e=>e.filter(e=>e.value!==t)))}})},e.value))})]})]})},tc=({name:e,label:t,infoText:a,disabled:r,hidden:n})=>{let{setValue:s}=(0,i.xW)(),{field:d}=(0,i.as)({name:e,defaultValue:""});return((0,l.useEffect)(()=>{(r||n)&&s(e,"")},[r,n]),n)?null:(0,o.jsx)(S.TextInput,{...d,id:e,name:e,helpText:a,label:t,value:d.value,disabled:r,"data-testid":"attribute-text-input"})};var tu=a(610264),tm=a.n(tu),tf=a(48152),tp=a.n(tf);let th=({name:e,itemLabel:t,values:a,onChange:r,disabled:i})=>{let n=(0,K.tz)(),s=l.useRef(null),[d,c]=(0,l.useState)(!0),u=()=>{r([...a,""]),c(!0)};return l.useEffect(()=>{d&&s.current&&""===a[a.length-1]&&(s.current.focus(),c(!1))},[a.length,d]),(0,o.jsx)("div",{className:tp().list,children:a.map((l,d)=>{let m=t.replace("{itemIndex}",(d+1).toString()),f=`${e}-${d}`;return(0,o.jsxs)("div",{className:tp().listItem,children:[(0,o.jsx)(S.TextInput,{id:f,name:f,label:m,value:l,onChange:e=>{let t=[...a];t[d]=e.target.value,r(t)},disabled:i,ref:e=>{d===a.length-1&&(s.current=e)}}),0===d&&(0,o.jsx)("div",{className:tp().iconContainer,children:(0,o.jsx)(S.IconButton,{id:`${e}-add`,name:"add",label:n.formatMessage({id:"uiworkflow_attributesselector_add_item",defaultMessage:"Add {itemName}"},{itemName:t.replace("{itemIndex}",(a.length+1).toString())}),onClick:u,disabled:i})}),d>0&&(0,o.jsx)("div",{className:tp().iconContainer,children:(0,o.jsx)(S.IconButton,{id:`${e}-${d}-remove`,name:"highlight-off",label:n.formatMessage({id:"uiworkflow_attributesselector_remove_item",defaultMessage:"Remove {itemName}"},{itemName:m}),onClick:()=>{let e=[...a];e.splice(d,1),r(e),c(!0)},disabled:i})})]},f)})})},tg=({name:e,label:t,infoText:a,itemLabel:r,disabled:n,hidden:s})=>{let{setValue:d}=(0,i.xW)(),{field:c}=(0,i.as)({name:e,defaultValue:[]});if((0,l.useEffect)(()=>{(n||s)&&d(e,[])},[n,s]),s)return null;let u=Array.isArray(c.value)?c.value:[],m=Array.isArray(c.value)&&c.value.length>0,f=`${e}-checkbox`;return(0,o.jsxs)("div",{className:tm().container,children:[(0,o.jsx)(S.CheckBox,{id:f,name:f,checked:m,onChange:e=>{c.onChange(e?[""]:[])},label:t,disabled:n,helpText:a}),!!m&&(0,o.jsx)(th,{name:e,itemLabel:r??t,values:u,onChange:c.onChange,disabled:n})]})},tx=({field:e,otherFormValues:t})=>{let a=(0,K.tz)(),{isDisabled:r,isHidden:l}=y(e.displayControls??void 0,t),i=t=>e.searchConfiguration?(0,o.jsx)(td,{name:e.name,label:e.label,infoText:e.infoText,searchConfiguration:e.searchConfiguration,allowCustomEntries:e.allowCustomEntries,disabled:r,hidden:l}):(0,o.jsx)(tg,{name:e.name,label:e.label,infoText:e.infoText,itemLabel:t,disabled:r,hidden:l});switch(e.fieldName){case et.ZV:return(0,o.jsx)(ea,{name:e.name,label:e.label,infoText:e.infoText,disabled:r,hidden:l});case et.zF:return i(a.formatMessage({id:"uiworkflow_attributesselector_credited_as_item_label",defaultMessage:"Name #{itemIndex}"}));case et.MG:return i(a.formatMessage({id:"uiworkflow_attributesselector_segments_item_label",defaultMessage:"Segment #{itemIndex}"}));case et.Bx:return i(a.formatMessage({id:"uiworkflow_attributesselector_detail_item_label",defaultMessage:"Attribute #{itemIndex}"}));default:return(0,o.jsx)(tc,{name:e.name,label:e.label,infoText:e.infoText,disabled:r,hidden:l})}},tw=({attributesConfig:e,otherFormValues:t,label:a,onClose:r,onSave:n,initialValues:s,animationClass:d})=>{let c=(0,K.tz)(),u=(0,i.mN)({defaultValues:(0,J.E9)(s,e)}),{palette:{name:m}}=(0,l.useContext)(z.Theme),{result:{data:f}}=(0,X.cH)(),p=c.formatMessage({id:"common_buttons_cancel",defaultMessage:"Cancel"}),h=c.formatMessage({id:"common_buttons_save",defaultMessage:"Save"}),g="light"===m?"base":"baseAlt";return(0,o.jsx)(i.Op,{...u,children:(0,o.jsxs)("div",{className:ee().container,children:[(0,o.jsxs)("div",{className:ee().headerAndBodyContainer,children:[!!f?.contextHeader&&(0,o.jsx)(Q.wJ,{...f.contextHeader}),(0,o.jsx)("div",{className:Y()(ee().bodyContainer,d),style:{background:(0,k.getColorVarValue)(`ipt-${g}-shade2-bg`)},children:(0,o.jsxs)("div",{className:ee().body,style:{backgroundColor:(0,k.getColorVarValue)(`ipt-${g}-bg`),borderBottom:`0.1rem solid ${(0,k.getColorVarValue)(`ipt-${g}-border-color`)}`},children:[(0,o.jsx)("h2",{className:ee().heading,children:a}),(0,o.jsx)("div",{children:e.map(e=>(0,o.jsx)(tx,{field:e,otherFormValues:t},e.name))})]})})]}),(0,o.jsxs)("div",{className:Y()(ee().footer,d),style:{backgroundColor:(0,k.getColorVarValue)(`ipt-${g}-bg`)},children:[(0,o.jsx)(S.Button,{"data-testid":"attributes-form-save-button",width:"full-width",baseColor:"accent2",onClick:()=>{let t=u.getValues();n((0,J.l2)(t,e))},children:h}),(0,o.jsx)(S.OutlineButton,{"data-testid":"attributes-form-cancel-button",width:"full-width",onColor:"accent2",onClick:r,children:p})]})]})})},tb=({attributesConfig:e,isOpen:t,onClose:a,initialValues:r,onSave:l,label:n})=>{let{getValues:s}=(0,i.xW)();return(0,o.jsx)(q,{isOpen:t,onClose:a,label:n,testId:"attributes-modal-container",children:t=>(0,o.jsx)(tw,{label:n,attributesConfig:e,otherFormValues:s(),onClose:a,onSave:l,initialValues:r,animationClass:t})})};var ty=a(228066),tk=a(12165),tv=a.n(tk);let tI=(e,t)=>t.replace("{value}",e).replace(/^\(|\)$/g,""),t_=({attributesConfig:e,value:t,onEdit:a,label:r,disabled:l,hasError:i})=>{let n=(0,K.tz)(),s=(0,ty.AX)(),{context:d}=(0,c._8)(),u=tS(t,e,d),m=n.formatMessage({id:"uiworkflow_attributesselector_add_attribute",defaultMessage:"Add attribute"});return(0,o.jsx)(o.Fragment,{children:t&&t&&(t.creditedAs.length>0||t.detail.length>0||t.detailTags.length>0||t?.segments.length>0)?(0,o.jsxs)("div",{className:Y()(tv().summaryWrapper,{[tv().hasError]:i}),"data-testid":"attributes-summary-wrapper",children:[(0,o.jsxs)("div",{className:tv().summaryBox,children:[(0,o.jsx)("div",{className:Y()(s.color("textPrimary"),tv().label),"data-testid":"attributes-summary-label",children:r}),(0,o.jsx)("ul",{className:tv().summaryList,"data-testid":"attributes-summary-list",children:u.map(e=>(0,o.jsx)("li",{className:tv().summaryItem,children:e},e))})]}),(0,o.jsx)("div",{className:tv().editButtonContainer,children:(0,o.jsx)(z.IconButton,{disabled:l,name:"edit",onClick:a,label:"Edit attributes","data-testid":"attributes-edit-button"})})]}):(0,o.jsx)(z.TextButton,{preIcon:"add",onClick:a,disabled:l,onColor:"accent2","data-testid":"attributes-add-button",children:m})})},tS=(e,t,a)=>{if(!e)return[];let r=[],o={};return t?.forEach(e=>{o[e.fieldName]??=[],o[e.fieldName].push(e)}),Object.entries(o).forEach(([t,o])=>{let l=e[t];if(Array.isArray(l)&&0!==l.length)switch(t){case et.ZV:o.forEach(e=>{l.includes(e.name)&&r.push(tI(e.name,e.serialisedFormat))});break;case et.zF:case et.Bx:case et.MG:l.filter(e=>e.trim()).forEach(e=>{r.push(tI(e,o[0].serialisedFormat))});break;default:(0,h.Y)(Error(`getSummaryItems: Unknown field name: ${t}`),{requestContext:a,loggerName:g.sP,metricName:f.NextClientMetrics.UI_WORKFLOW_ERROR,otherDetailsToLog:{componentName:"AttributesSummary",fieldName:t}})}}),r};var tC=a(383817),tU=a.n(tC);let tE=({name:e,label:t,disabled:a,attributesConfig:r,feedbackElements:n})=>{let[d,u]=(0,l.useState)(!1),{field:m}=(0,i.as)({name:e}),f=function(e){let{getValues:t}=(0,i.xW)(),{context:a}=(0,c._8)(),r=(0,l.useMemo)(()=>{let t=new Set;return e.forEach(e=>{e.displayControls&&w(e.displayControls,a).forEach(e=>{t.add(e)})}),Array.from(t)},[e,a]),o=(0,i.FH)({name:r});return(0,l.useMemo)(()=>{if(0===e.length)return!1;let r=t();return e.every(e=>{if(!e.displayControls||0===e.displayControls.length)return!1;let{isHidden:t}=x(e.displayControls,r,a);return t})},[e,t,a,o])}(r);return!function(e,t){let{getValues:a,setValue:r}=(0,i.xW)(),{context:o}=(0,c._8)(),n=(0,l.useMemo)(()=>{let e=new Set;return t.forEach(t=>{t.displayControls&&w(t.displayControls,o).forEach(t=>{e.add(t)})}),Array.from(e)},[t,o]),s=(0,i.FH)({name:n});(0,l.useEffect)(()=>{let l=a(e),i=function(e,t,a,r){let o=(0,J.E9)(t[e],a),l=a.map(e=>{if(!e.displayControls||0===e.displayControls.length)return{fieldName:e.fieldName,attributeName:e.name,isHiddenOrDisabled:!1};let{isDisabled:a,isHidden:l}=x(e.displayControls,{...t,...o},r);return{fieldName:e.fieldName,attributeName:e.name,isHiddenOrDisabled:a||l}}),i=new Map;for(let e of l){let t=i.get(e.fieldName)??[];t.push(e),i.set(e.fieldName,t)}let n={...o};for(let[e,t]of i)if(e===et.ZV)for(let e of t)e.isHiddenOrDisabled&&(n[e.attributeName]="");else if(t.every(e=>e.isHiddenOrDisabled))for(let e of t)n[e.attributeName]=[];return(0,J.l2)(n,a)}(e,a(),t,o);tU()(l,i)||r(e,i)},[e,a,r,t,o,s])}(e,r),(0,o.jsxs)("div",{children:[(0,o.jsx)("div",{"aria-describedby":(0,s.QF)(e),children:(0,o.jsx)(t_,{attributesConfig:r,value:m.value,onEdit:()=>{u(!0)},label:t,disabled:a||f,hasError:(0,s.UG)(n)})}),(0,o.jsx)(tb,{attributesConfig:r,isOpen:d,onClose:()=>u(!1),initialValues:m.value,onSave:e=>{m.onChange(e),u(!1)},label:t}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:n})]})};var tW=a(712361),tT=a.n(tW);let tN=new(tT()),tj={id:"feature_UIWorkflowConstraintRules_validation_required",defaultMessage:"This field is required",description:"Error shown below a required form field when the user submits without filling it in."},tM={id:"feature_UIWorkflowConstraintRules_validation_minLength",defaultMessage:"Enter at least {min} characters",description:"Error shown below a text field when the entered text is shorter than the minimum allowed. {min} is the minimum number of characters."},tF={id:"feature_UIWorkflowConstraintRules_validation_maxLength",defaultMessage:"Enter no more than {max} characters",description:"Error shown below a text field when the entered text is longer than the maximum allowed. {max} is the maximum number of characters."},tL=e=>e?.feedback?.title?.value?.plainText||void 0,tR=(e,t)=>{let a=(0,K.tz)(),r=!!e?.isRequired?.value,o=tL(e?.isRequired),i=e?.minimumCharacterLength?.value??void 0,n=tL(e?.minimumCharacterLength),s=e?.maximumCharacterLength?.value??void 0,d=tL(e?.maximumCharacterLength);return(0,l.useMemo)(()=>({validate:e=>{if(t)return!0;if(null==e||!1===e||("string"==typeof e?0===e.trim().length:!!Array.isArray(e)&&0===e.length))return!r||(o??a.formatMessage(tj));if("string"!=typeof e)return!0;let l=tN.countGraphemes(e);return void 0!==i&&l<i?n??a.formatMessage(tM,{min:i}):void 0===s||!(l>s)||(d??a.formatMessage(tF,{max:s}))}}),[t,a,r,s,d,i,n,o])},tA=({disabled:e,name:t,label:a,feedbackElements:r,checkboxConstraints:l})=>{let n=tR(l,e),{field:d,fieldState:c}=(0,i.as)({name:t,rules:n}),u=c.error?.message;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(S.CheckBox,{...d,"aria-describedby":(0,s.QF)(t),id:t,disabled:e,"aria-label":a,checked:d.value,"data-testid":"ui-workflow-checkbox-form-element",label:a,onChange:e=>d.onChange({target:{name:d.name,value:e}})}),(0,o.jsx)($,{id:(0,s.QF)(t),feedbackElements:r,clientError:u})]})};var tO=a(942192),tD=a.n(tO);let t$="Upload destination expired",tz={id:"sdui.fileUpload.selectFiles",defaultMessage:"Choose file",description:"Button label that opens a file picker in an SDUI workflow."},tV={id:"sdui.fileUpload.ariaLabelSelectFiles",defaultMessage:"{label}: Choose file",description:"Accessible label for the SDUI file picker button. {label} is the server-provided label for the upload field."},tP={id:"sdui.fileUpload.ariaLabelUploadField",defaultMessage:"{label}: File upload",description:"Accessible label for the SDUI file upload field group. {label} is the server-provided label for the upload field."},tB={id:"sdui.fileUpload.uploading",defaultMessage:"Uploading…",description:'Screen-reader-only aria-label for the loading indicator inside the file upload field while a file transfer is in progress. Sighted users see an animated dot loader instead of this text; it is announced through a role="status" live region.'},tH={id:"sdui.fileUpload.imagePreviewAlt",defaultMessage:"Preview of {fileName}",description:"Alternative text for a local image preview in an SDUI file upload field. {fileName} is the customer-selected file name."},tq={id:"sdui.fileUpload.removeFile",defaultMessage:"Remove {fileName}",description:"Accessible label for removing an uploaded file. {fileName} is the customer-selected file name."},tG={id:"sdui.fileUpload.sizeUnavailable",defaultMessage:"Size unavailable",description:"File size text shown when an existing upload result does not contain local file size metadata."},tY={id:"sdui.fileUpload.uploadFailed",defaultMessage:"The file could not be uploaded. Please try again.",description:"Inline error shown below the file picker when a file upload request fails at the network level (for example a non-2xx response or a dropped connection). This is the generic fallback shown when no more specific reason applies; the count, size, type, and expiry messages take precedence when they match."},tK={id:"sdui.fileUpload.tooManyFiles",defaultMessage:"You selected more files than the remaining upload limit.",description:"Inline validation error shown below the file picker when the customer selects a batch of files in one picker action whose count exceeds the slots still available. “Remaining” refers to the field limit minus files already uploaded in this session, so the allowed number shrinks as earlier uploads succeed."},tQ={id:"sdui.fileUpload.fileTooLarge",defaultMessage:"One or more selected files are too large.",description:"Inline validation error shown below the file picker when the customer selects one or more files whose byte size exceeds the field’s configured maximum. Validation runs client-side on the whole batch at selection time, before any upload starts; the message is not per-file, so it can refer to several offending files at once."},tX={id:"sdui.fileUpload.unsupportedFileType",defaultMessage:"One or more selected files have an unsupported file type.",description:"Error shown when at least one selected SDUI workflow file has a MIME type outside the configured allowlist."},tJ={id:"feature_UIWorkflowFileUploadFormElement_aspectRatioMismatch",defaultMessage:"One or more selected images do not have the required shape.",description:"Fallback inline error shown below the image upload field in a contribution form when a selected image’s width-to-height ratio does not match the field’s required ratio (for example, a logo that must be square). Shown only when the server provides no message of its own."},tZ={id:"sdui.fileUpload.destinationUnavailable",defaultMessage:"An upload destination is unavailable. Please refresh and try again.",description:"Error shown when the server did not provide enough usable destinations for the selected SDUI workflow files."},t0={id:"sdui.fileUpload.duplicateDestination",defaultMessage:"The selected files resolve to the same upload destination.",description:"Error shown when selected SDUI workflow files would overwrite the same configured upload destination."},t1={id:"sdui.fileUpload.uploadPending",defaultMessage:"Please wait for the upload to finish.",description:"Validation error shown if an SDUI workflow form is submitted while a selected file is still uploading."},t2={id:"sdui.fileUpload.requiredFile",defaultMessage:"Please choose a file.",description:"Validation error shown when a required SDUI file upload field is submitted without a selected file."},t4={id:"sdui.fileUpload.destinationExpired",defaultMessage:"The upload destination expired. Please refresh and try again.",description:"Inline error shown below the file picker when the temporary server-generated upload URL has passed its expiry time. “Refresh” means reloading the page to obtain a new upload URL."},t6=[{unit:"byte",divisor:1},{unit:"kilobyte",divisor:1024},{unit:"megabyte",divisor:1048576},{unit:"gigabyte",divisor:0x40000000}],t5=(e,t)=>{if("string"==typeof e.url){if(e.method===p.Qrt.Put)return e.url;if(e.method===p.Qrt.Post){let a=e.fields.find(({name:e,value:t})=>"key"===e.toLowerCase()&&t.length>0)?.value;return void 0===t?a:a?.replaceAll("${filename}",()=>t)}}},t3=async e=>{if("function"==typeof createImageBitmap)try{let t=await createImageBitmap(e,{imageOrientation:"from-image"}),a={width:t.width,height:t.height};return t.close(),a}catch{return}},t8=async(e,{width:t,height:a})=>(await Promise.all(e.filter(e=>e.type.startsWith("image/")).map(t3))).some(e=>void 0!==e&&e.height>0&&100*Math.abs(e.width*a-e.height*t)>e.height*t),t9=e=>null!==e&&"object"==typeof e,t7=async(e,t)=>{let a,r=new DOMParser().parseFromString(await e.text(),"text/html"),o=r.querySelector('input[name="uploadResponse"]')?.getAttribute("value");if(null==o)return;try{a=JSON.parse(o)}catch{return}if(!t9(a)||"REQUEST_SUCCEEDED"!==a.type)return;let l=a.content;if(!t9(l)||!t9(l.documentUploadResponseList))return;let i=l.documentUploadResponseList[t];if(!t9(i)||"SUCCESSFUL"!==i.status)return;let n=i.content;if(t9(n)&&"string"==typeof n.documentId&&0!==n.documentId.length)return n.documentId};async function ae(e,t,a=Date.now(),r){let o;if("string"!=typeof e.url)throw Error("Invalid upload destination");let l=Date.parse(e.expiresAt);if(!Number.isFinite(l)||l<=a)throw Error(t$);let i=t5(e,t.name),n=void 0===r?{}:{signal:r};switch(e.method){case p.Qrt.Post:{if(0===e.fileFieldName.length)throw Error("Invalid multipart upload configuration");let a=new FormData;e.fields.forEach(({name:e,value:t})=>a.append(e,t)),a.append(e.fileFieldName,t),o=await fetch(e.url,{method:"POST",body:a,...n});break}case p.Qrt.Put:o=await fetch(e.url,{method:"PUT",body:t,...n});break;default:throw Error("Unsupported upload method")}if(!o.ok)throw Error("Upload request failed");if(void 0===i&&e.method===p.Qrt.Post&&(i=await t7(o,e.fileFieldName)),void 0===i)throw Error("Upload response missing file reference");return{fileReference:i,fileName:t.name}}let at=({name:e,label:t,configs:a,value:r,constraints:n,feedbackElements:d,disabled:c})=>{let u,m,f,h,g,x=(0,K.tz)(),{clearErrors:w}=(0,i.xW)(),[b,y]=(0,l.useState)(!1),[k,v]=(0,l.useState)(),[I,_]=(0,l.useState)(0),[C,U]=(0,l.useState)(()=>(r??[]).map(({fileReference:e,fileName:t})=>({fileReference:e,fileName:t}))),E=(0,l.useRef)(null),W=(0,l.useRef)(null),T=(0,l.useRef)(null),N=(0,l.useRef)([]),j=(0,l.useRef)(void 0),M=(0,l.useRef)(!1),F=(0,l.useRef)(void 0),L=(0,l.useRef)(!0),{field:R,fieldState:A}=(0,i.as)({name:e,defaultValue:r??[],rules:{validate:e=>c||((M.current?x.formatMessage(t1):void 0)??(void 0!==j.current&&(n?.isRequired?.value||Array.isArray(e)&&e.length>0)?j.current:void 0)??(!n?.isRequired?.value||Array.isArray(e)&&e.length>0||x.formatMessage(t2)))}});(0,l.useEffect)(()=>(L.current=!0,_(Date.now()),()=>{L.current=!1,M.current=!1,F.current?.abort(),N.current.forEach(e=>URL.revokeObjectURL(e)),N.current=[]}),[]),(0,l.useEffect)(()=>{F.current?.abort(),F.current=void 0,M.current=!1,y(!1);let e=(Array.isArray(R.value)?R.value:[]).map(({fileReference:e,fileName:t})=>({fileReference:e,fileName:t}));U(t=>{let a=new Set(e.map(({fileReference:e})=>e));return t.forEach(e=>{void 0===e.previewUrl||a.has(e.fileReference)||(URL.revokeObjectURL(e.previewUrl),N.current=N.current.filter(t=>t!==e.previewUrl))}),e.map(e=>{let a=t.find(t=>t.fileReference===e.fileReference);return{...e,sizeInBytes:a?.sizeInBytes,previewUrl:a?.previewUrl,uploadConfigIndex:a?.uploadConfigIndex}})})},[a,R.value]);let O=(0,s.QF)(e),D=Math.min(n?.maxFiles?.value??a.length,a.length),z=Array.isArray(R.value)?R.value:[],V=(0,l.useRef)(z);V.current=z;let P=Math.max(D-C.length,0),B=(f=(m=(u=a.map((e,t)=>({config:e,configIndex:t})).filter(({config:e})=>"string"==typeof e.url&&(e.method===p.Qrt.Put||e.method===p.Qrt.Post&&e.fileFieldName.length>0))).filter(({config:e})=>{let t=Date.parse(e.expiresAt);return 0===I||Number.isFinite(t)&&t>I})).length>0?m:u,h=new Set,g=C.filter(e=>{if(void 0===e.uploadConfigIndex)return!0;let t=f.find(({configIndex:t})=>t===e.uploadConfigIndex);return void 0===t||void 0!==t5(t.config)&&t5(t.config,e.fileName)!==e.fileReference||(h.add(e.uploadConfigIndex),!1)}),f.forEach(({config:e,configIndex:t})=>{if(h.has(t)||void 0===t5(e))return;let a=g.findIndex(t=>t5(e,t.fileName)===t.fileReference);a>=0&&(h.add(t),g.splice(a,1))}),f.forEach(({config:e,configIndex:t})=>{if(h.has(t)||void 0!==t5(e)||0===g.length)return;let a=g.findIndex(e=>e.uploadConfigIndex===t);a>=0&&(h.add(t),g.splice(a,1))}),f.filter(({configIndex:e})=>!h.has(e))).slice(0,P),H=P>0&&B.length>0,q=n?.allowedMimeTypes?.values,G=n?.aspectRatio,Y=!!n?.isRequired?.value,Q=async t=>{let a,r=Array.from(t.target.files??[]);if(0===r.length)return;if(r.length>P?a=x.formatMessage(tK):r.length>B.length?a=x.formatMessage(tZ):r.some(e=>n?.maxFileSizeInBytes?.value!==void 0&&e.size>n.maxFileSizeInBytes.value)?a=x.formatMessage(tQ):r.some(e=>void 0!==q&&!q.includes(e.type))&&(a=n?.allowedMimeTypes?.feedback?.title?.value?.plainText||x.formatMessage(tX)),void 0!==a){j.current=a,v(a),t.target.value="";return}let o=B.flatMap(({config:e,configIndex:t},a)=>{let o=r[a];return void 0===o?[]:[{config:e,configIndex:t,file:o}]}),l=new Set(V.current.map(({fileReference:e})=>e)),i=o.flatMap(({config:e,file:t})=>{let a=t5(e,t.name);return void 0===a?[]:[a]});if(i.some((e,t)=>l.has(e)||i.indexOf(e)!==t)){let e=x.formatMessage(t0);j.current=e,v(e),t.target.value="";return}F.current?.abort();let s=new AbortController;F.current=s,M.current=!0,y(!0),j.current=void 0,w(e),v(void 0);try{if(G){let e=await t8(r,G);if(!L.current||s.signal.aborted)return;if(e){let e=G.feedback.title.value.plainText||x.formatMessage(tJ);j.current=e,v(e);return}}let t=await Promise.allSettled(o.map(({config:e,file:t})=>ae(e,t,Date.now(),s.signal)));if(!L.current||s.signal.aborted)return;let a=t.flatMap((e,t)=>{if("fulfilled"!==e.status)return[];let a=o[t].file,r=a.type.startsWith("image/")?URL.createObjectURL(a):void 0;return void 0!==r&&N.current.push(r),[{...e.value,sizeInBytes:a.size,previewUrl:r,uploadConfigIndex:o[t].configIndex}]}),l=a.map(({fileReference:e,fileName:t})=>({fileReference:e,fileName:t})),i=[...V.current,...l];if(U(e=>[...e,...a]),l.length!==t.length){let e=t.some(e=>"rejected"===e.status&&e.reason instanceof Error&&e.reason.message===t$)?x.formatMessage(t4):x.formatMessage(tY);j.current=e,v(e)}else j.current=void 0,w(e),v(void 0);F.current===s&&(F.current=void 0,M.current=!1),R.onChange(i)}finally{F.current===s&&(F.current=void 0,M.current=!1),L.current&&(y(!1),t.target.value="")}},X=c||b,J=k??A.error?.message;return(0,l.useEffect)(()=>{let e=W.current,t=e??T.current;if(null===t)return void R.ref(null);if(R.ref(t),null===e){let e=T.current;return e?.setAttribute("aria-required",String(Y)),e?.setAttribute("aria-invalid",String(!!J)),()=>{e?.removeAttribute("aria-required"),e?.removeAttribute("aria-invalid"),R.ref(null)}}return e.setAttribute("aria-required",String(Y)),e.setAttribute("aria-invalid",String(!!J)),e.setAttribute("aria-describedby",O),()=>R.ref(null)},[H,J,O,R.ref,Y]),(0,o.jsxs)("div",{ref:T,role:"group","aria-label":x.formatMessage(tP,{label:t}),"aria-describedby":O,tabIndex:-1,children:[C.length>0?(0,o.jsx)("div",{className:tD().fileList,children:C.map(t=>{var a,r;let l;return(0,o.jsxs)("div",{className:tD().fileCard,children:[(0,o.jsx)("div",{className:tD().removeButton,children:(0,o.jsx)(S.IconButton,{name:"delete",size:"small",label:x.formatMessage(tq,{fileName:t.fileName}),onSelect:()=>{var a;let r;return a=t.fileReference,r=C.find(e=>e.fileReference===a),void(r?.previewUrl!==void 0&&(URL.revokeObjectURL(r.previewUrl),N.current=N.current.filter(e=>e!==r.previewUrl)),U(C.filter(e=>e.fileReference!==a)),R.onChange(z.filter(e=>e.fileReference!==a)),j.current=void 0,w(e),v(void 0))},disabled:c||b})}),void 0!==t.previewUrl?(0,o.jsx)("div",{className:tD().previewWrapper,children:(0,o.jsx)("img",{className:tD().previewImage,src:t.previewUrl,alt:x.formatMessage(tH,{fileName:t.fileName})})}):null,(0,o.jsxs)("div",{className:tD().fileMetadata,children:[(0,o.jsx)("div",{className:tD().fileName,children:t.fileName}),(0,o.jsx)("div",{className:tD().fileSize,children:void 0===t.sizeInBytes?x.formatMessage(tG):(a=t.sizeInBytes,r=x.locale,l=[...t6].reverse().find(({divisor:e})=>a>=e)??t6[0],new Intl.NumberFormat(r,{style:"unit",unit:l.unit,unitDisplay:"short",maximumFractionDigits:+(1!==l.divisor)}).format(a/l.divisor))})]})]},t.fileReference)})}):null,H?(0,o.jsxs)("div",{className:tD().pickerControl,children:[(0,o.jsx)(S.SecondaryButton,{ariaLabel:x.formatMessage(tV,{label:t}),disabled:X,buttonType:"button",buttonRef:W,onSelect:()=>E.current?.click(),children:x.formatMessage(tz)}),(0,o.jsx)("label",{className:tD().label,htmlFor:`${e}-file-input`,children:t}),(0,o.jsx)("input",{ref:E,id:`${e}-file-input`,name:e,type:"file",accept:q?.join(","),multiple:P>1,"aria-required":Y,disabled:X,tabIndex:-1,"aria-invalid":!!J,"aria-describedby":O,onChange:Q,className:tD().hiddenInput})]}):null,b?(0,o.jsx)("div",{role:"status","aria-label":x.formatMessage(tB),children:(0,o.jsx)(S.Loader,{type:"dot"})}):null,(0,o.jsx)($,{id:O,feedbackElements:d,clientError:J})]})};var aa=a(898250),ar=a(159828),ao=a.n(ar);let al=({prompt:e,happy:t,neutral:a,unhappy:r,onFaceAction:i})=>{let n=(0,ty.AX)(),[s,d]=(0,l.useState)(!1),c=(0,K.tz)(),u={happy:c.formatMessage({id:"feature_hon_face_label_happy",defaultMessage:"Happy"}),neutral:c.formatMessage({id:"feature_hon_face_label_neutral",defaultMessage:"Neutral"}),unhappy:c.formatMessage({id:"feature_hon_face_label_unhappy",defaultMessage:"Unhappy"})},m=(0,l.useCallback)(e=>{s||(d(!0),i(e))},[s,i]),f=[{testId:"hon-face-happy",label:u.happy,action:t,Icon:aa.sentimentVerySatisfied,faceClassName:ao().happyFace},{testId:"hon-face-neutral",label:u.neutral,action:a,Icon:aa.sentimentNeutral,faceClassName:ao().neutralFace},{testId:"hon-face-unhappy",label:u.unhappy,action:r,Icon:aa.sentimentDissatisfied,faceClassName:ao().unhappyFace}];return(0,o.jsxs)("div",{"data-testid":"hon-element",className:Y()("flex flex-col items-center",ao().container),children:[!!e&&(0,o.jsx)("p",{"data-testid":"hon-prompt",tabIndex:0,className:Y()("text-center",ao().prompt,n.type("bodySmall")),children:e}),(0,o.jsx)("div",{className:"flex gap-l justify-center",children:f.map(({testId:e,label:t,action:a,Icon:r,faceClassName:l})=>(0,o.jsx)("button",{type:"button","data-testid":e,className:ao().faceButton,"aria-label":t,title:t,onClick:()=>m(a),"aria-disabled":s,children:(0,o.jsx)("span",{className:Y()(ao().iconWrapper,l),children:(0,o.jsx)(r,{className:ao().faceIcon})})},e))})]})};var ai=a(977918),an=a(553900);let as=({html:e})=>{let{palette:{name:t}}=(0,l.useContext)(z.Theme),a=(0,l.useRef)(null);if((0,_.a)(a,[e]),(0,l.useEffect)(()=>{(0,ai.p)((0,an.$)())&&a.current?.querySelectorAll("a").forEach(s.KH)},[e]),0===e.length)return null;let r="dark"===t?ac:ad;return(0,o.jsx)("div",{ref:a,children:(0,o.jsx)(r,{html:e})})},ad=(0,v.default)(S.HTMLContent).withConfig({componentId:"sc-bdc2dd03-0"})([""," "," padding:0 "," ",";"],(0,k.setPropertyToColorVar)("color","ipt-on-base-textSecondary-color"),(0,k.setTypographyType)("bodySmall"),k.spacing.xs,k.spacing.xs),ac=(0,v.default)(S.HTMLContent).withConfig({componentId:"sc-bdc2dd03-1"})([""," "," padding:0 "," ",";"],(0,k.setPropertyToColorVar)("color","ipt-on-baseAlt-textSecondary-color"),(0,k.setTypographyType)("bodySmall"),k.spacing.xs,k.spacing.xs);var au=a(49465);let am=({disabled:e,name:t,label:a,multiSelectCheckboxOptions:r,constraints:n,feedbackElements:d,helpLink:c})=>{let u,m=tR({isRequired:n?.isRequired},!!e),{field:f,fieldState:p}=(0,i.as)({name:t,rules:m}),h=(0,ty.AX)(),g=n?.maximumSelections?.value,x=n?.isRequired?.value,w=(u=Array.isArray(f.value)?f.value:f.value?[f.value]:[]).length,b=null!=g&&w>=g,y=r.find(t=>!e&&(!b||u.includes(t.value)))?.value;(0,l.useEffect)(()=>{f.ref(void 0===y?null:{focus:()=>document.getElementById(`${t}-${y}`)?.focus()})},[f.ref,y,t]);let k=(0,s.QF)(t),v=p.error?.message;return(0,o.jsxs)("fieldset",{className:"flex flex-col border-0 p-0 m-0","data-testid":"ui-workflow-multiselect-checkbox-form-element","aria-describedby":k,children:[(0,o.jsxs)("div",{className:"flex justify-between items-start mb-xs",children:[(0,o.jsx)("div",{className:"flex-1",children:(0,o.jsx)("legend",{className:`block ${h.type("headline6")} ${h.color("textPrimary")}`,children:(0,au.lF)(a)})}),c?(0,o.jsx)("div",{className:"ml-s",children:(0,o.jsx)(S.IconButton,{name:"help-outline",linkType:"launch",label:c.label,href:c.url})}):null]}),(0,o.jsx)("div",{className:"flex flex-col",children:r.map(a=>{let r=u.includes(a.value),l=`${t}-${a.value}`;return(0,o.jsx)(S.CheckBox,{id:l,checked:r,disabled:e||b&&!r,label:a.text,"aria-required":!!x,onChange:e=>{var t;let r;return t=a.value,void(r=e?u.includes(t)?u:[...u,t]:u.filter(e=>e!==t),f.onChange(r))}},a.value)})}),null!=g&&(0,o.jsxs)("div",{className:`mt-xs ${h.type("bodySmall")} ${h.color("textSecondary")}`,children:["You can select up to ",g," options."]}),(0,o.jsx)($,{id:k,feedbackElements:d,clientError:v})]})};var af=a(420836),ap=a(473334);let ah={id:"sdui_multiselect_remove_item_aria_label",defaultMessage:"Remove {selectedOption}"},ag={id:"sdui_multiselect_add_custom_option_label",defaultMessage:"Add {customOption}"},ax={id:"sdui_multiselect_max_selections_label",defaultMessage:"You can select up to {maxSelections} options."},aw=e=>{let t=(0,ty.AX)();return(0,o.jsx)("div",{...e.innerProps,className:"px-s",children:(0,o.jsx)(S.Icon,{name:"magnify",className:Y()(t.color("textSecondary"))})})},ab=({disabled:e,name:t,label:a,multiSelectOptions:r,constraints:n,feedbackElements:d,allowCustomOptions:c=!1,helpLink:u})=>{var m;let f,p,h,g,x=tR(n,e),{field:w,fieldState:b}=(0,i.as)({name:t,rules:x}),y=b.error?.message,[v,I]=l.useState(!1),[_,C]=(0,l.useState)(""),U=(0,K.tz)(),E=(0,ty.AX)(),{palette:{name:W}}=(0,l.useContext)(z.Theme),T=l.useMemo(()=>{let e;return(e=({data:e,removeProps:t})=>{var a;let r,i=(0,au.D4)(e.label),n=(a=t?.onClick,r=(0,l.useRef)(!1),{onTouchStart:()=>{r.current=!1},onTouchMove:()=>{r.current=!0},onTouchEnd:e=>{if(!r.current&&a&&e.changedTouches.length>0){e.preventDefault();let t=e.changedTouches[0];a({...e,...t,type:"click",nativeEvent:{},screenX:t.screenX??t.clientX,screenY:t.screenY??t.clientY,pageX:t.pageX??t.clientX,pageY:t.pageY??t.clientY,button:0,buttons:1,detail:1,altKey:!1,ctrlKey:!1,metaKey:!1,shiftKey:!1,getModifierState:()=>!1,relatedTarget:null,movementX:0,movementY:0})}}});return(0,o.jsx)("div",{className:"m-(--spacing-xxs)",...n,children:(0,o.jsx)(ay,{label:i,onSelect:t.onClick,onColor:"accent2",postIconProps:{name:"clear",className:"custom-clear-icon"},ariaLabel:U.formatMessage(ah,{selectedOption:i})})})}).displayName="CustomMultiValueChip",e},[U]),N=l.useMemo(()=>r.map(e=>({value:e.value,label:e.text})),[r]),j=(0,l.useMemo)(()=>((e,t)=>{if(!t.trim())return e;let a=t.trim().toLowerCase();return[...e].sort((e,t)=>{let r=e.label.toLowerCase(),o=t.label.toLowerCase(),l=r===a,i=o===a;if(l!==i)return i?1:-1;let n=0===r.indexOf(a),s=0===o.indexOf(a);return n!==s?s?1:-1:r.localeCompare(o)})})(N,_),[N,_]),M=l.useMemo(()=>null!==w.value&&void 0!==w.value&&Array.isArray(w.value)?w.value.map(e=>({value:e,label:N.find(t=>t.value===e)?.label||String(e)})):[],[w.value,N]),F=M.length>0,L=(Array.isArray(w.value)?w.value:[]).length,R=n?.maximumSelections?.value,A=n?.isRequired?.value,O=!!R&&L>=R,D=`multiselect-${w.name}`,V={isMulti:!0,isClearable:!1,name:w.name,options:j,value:M,onChange:e=>{let t=e?e.map(e=>e.value):[];w.onChange(t)},onInputChange:e=>{C(e)},isSearchable:!O,menuIsOpen:!O&&void 0,closeMenuOnSelect:!1,isDisabled:e,inputId:D,placeholder:"",onFocus:()=>I(!0),onBlur:()=>I(!1),isOptionDisabled:e=>{if(!R)return!1;let t=M.some(t=>t.value===e.value);return O&&!t},components:{MultiValue:T,DropdownIndicator:aw,IndicatorSeparator:()=>null},"aria-describedby":(0,s.QF)(t),"aria-required":!!A,styles:(m=!!y||(0,s.UG)(d),f="light"===W?"on-base":"on-baseAlt",p=m?(0,k.getColorVarValue)("ipt-accent1-color"):`rgba(var(--ipt-${f}-rgb), 0.38)`,h=m?(0,k.getColorVarValue)("ipt-accent1-color"):(0,k.getColorVarValue)("ipt-accent2-color"),g=m?"0 0 0 1px var(--ipt-accent1-color)":"0 0 0 1px var(--ipt-accent2-color)",{control:(e,t)=>({...e,borderRadius:"var(--ipt-cornerRadius)",backgroundColor:`var(--ipt-${"light"===W?"base":"baseAlt"}-color)`,borderColor:p,boxShadow:t.isFocused?g:e.boxShadow,"&:hover":{borderColor:h}}),valueContainer:e=>({...e,paddingTop:"var(--spacing-l)",paddingBottom:"var(--spacing-xs)"}),menu:e=>({...e,backgroundColor:`var(--ipt-${"light"===W?"base":"baseAlt"}-color)`,zIndex:100}),option:(e,t)=>{let a="transparent";t.isSelected?a=(0,k.getColorVarValue)("ipt-accent2-color"):t.isFocused&&(a=`rgba(var(--ipt-${f}-rgb), 0.08)`);let r=t.isSelected?(0,k.getColorVarValue)("ipt-on-accent2-color"):`var(--ipt-${f}-textPrimary-color)`;return{...e,backgroundColor:a,color:r}},input:e=>({...e,margin:0,paddingTop:0,paddingBottom:0,color:`var(--ipt-${f}-textPrimary-color)`})})};return(0,o.jsxs)("div",{className:"flex flex-col","data-testid":"ui-workflow-multiselect-form-element",children:[(0,o.jsxs)("div",{className:"relative mb-xs flex justify-between items-start",children:[(0,o.jsxs)("div",{className:"flex-1",children:[(0,o.jsx)("label",{htmlFor:D,className:`absolute z-10 transition-all duration-150 ease-in-out ${F||v?`top-xxs left-m type-bodySmall ${Y()(E.color(v?"accent2":"textSecondary"),E.type("headline6"))}`:`top-m left-m ${Y()(E.color("textSecondary"))}`}`,children:(0,au.D4)(a)}),(0,o.jsx)("div",{children:c?(0,o.jsx)(ap.A,{ref:w.ref,...V,formatCreateLabel:e=>{let t=(0,au.D4)(e);return U.formatMessage(ag,{customOption:t})}},`multiselect-creatable-${w.name}`):(0,o.jsx)(af.Ay,{ref:w.ref,...V},`multiselect-${w.name}`)})]}),u?(0,o.jsx)("div",{className:"ml-s",children:(0,o.jsx)(S.IconButton,{name:"help-outline",linkType:"launch",label:u.label,href:u.url})}):null]}),null!==R&&(0,o.jsx)("div",{className:`mt-xxs ${Y()(E.type("bodySmall"),E.color("textSecondary"))}`,children:!!R&&U.formatMessage(ax,{maxSelections:R})}),(0,o.jsx)($,{id:(0,s.QF)(t),feedbackElements:d,clientError:y})]})},ay=(0,v.default)(S.Chip).withConfig({componentId:"sc-7b2c26f9-0"})(["text-align:left;display:flex;.custom-clear-icon{flex-shrink:0;}"]);var ak=a(403241),av=a(224389),aI=a(370745),a_=a(393074),aS=a.n(a_);let aC=({name:e,label:t,constraints:a,feedbackElements:r,disabled:l,helpLink:n})=>{let{setValue:d}=(0,i.xW)(),{field:c}=(0,i.as)({name:e});return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{className:aS().fieldRow,children:[(0,o.jsx)("div",{className:aS().fieldContent,children:(0,o.jsx)(z.TextInput,{...c,value:c.value??"",onBlur:()=>{let e=(0,aI.Lv)(c.value);a?.maximumValue?.value!==void 0&&void 0!==e&&e>a?.maximumValue?.value?d(c.name,a.maximumValue.value):a?.minimumValue?.value!==void 0&&void 0!==e&&e<a?.minimumValue?.value&&d(c.name,a.minimumValue.value),c.onBlur()},"aria-describedby":(0,s.QF)(e),"aria-required":!!a?.isRequired?.value,autoComplete:"off",disabled:l,type:"number",label:t,min:a?.minimumValue?.value,max:a?.maximumValue?.value,step:a?.integerOnly?.value?1:void 0,stateType:(0,s.UG)(r)?ak.StateType.error:ak.StateType.default})}),n?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:n.label,href:n.url})}):null]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:r})]})};var aU=a(304287);let aE="hasHelpLink",aW="noHelpLink",aT=({name:e,label:t,radioGroupConstraints:a,radioOptions:r,feedbackElements:l,disabled:n,helpLink:d,displayVariant:c})=>{let u=tR(a,n),{field:m,fieldState:f}=(0,i.as)({name:e,rules:u}),h=f.error?.message,g=d?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:d.label,href:d.url})}):void 0,x=d?aE:aW,{ref:w,...b}=m,y=c===p.h1C.Plain?aM:aj;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(y,{className:x,children:[(0,o.jsx)(aN,{children:(0,o.jsx)(aU.zW,{...b,disabled:n,options:r.map((t,r)=>({"aria-describedby":(0,s.QF)(e),"aria-required":!!a?.isRequired?.value,label:t.text,ref:0===r?w:void 0,value:t.value,helpText:t.helpText})),value:m.value,label:t})}),g]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:l,clientError:h})]})},aN=v.default.div.withConfig({componentId:"sc-65d7df13-0"})(["padding-top:",";"],k.spacing.s),aj=v.default.div.withConfig({componentId:"sc-65d7df13-1"})(["display:flex;flex-direction:row;justify-content:space-between;padding-top:0;padding-bottom:",";padding-left:",";border:1px solid rgba(",",0.38);border-radius:4px;.","{padding-right:0;}.","{padding-right:",";}"],k.spacing.xxs,k.spacing.s,(0,k.getColorVarValue)("ipt-on-base-rgb"),aE,aW,k.spacing.s),aM=v.default.div.withConfig({componentId:"sc-65d7df13-2"})(["display:flex;flex-direction:row;justify-content:space-between;padding-left:",";padding-right:",";"],k.spacing.s,k.spacing.s);var aF=a(349619),aL=a(26732),aR=a(28766),aA=a(98764),aO=a.n(aA);let aD={id:"feature_UIWorkflowSearchFormElement_validation_selection_required",defaultMessage:"Select an option from the suggestions",description:"Error shown below a search field when text is typed but no suggestion has been selected."},a$={id:"feature_UIWorkflowSearchFormElement_noResults",defaultMessage:"No results found",description:"Shown in place of the suggestions list when a search in a contribution form finds nothing to choose from, for example a company with no branches on IMDb."},az=({name:e,label:t,constraints:a,searchConfiguration:r,suggestedOptions:n,allowCustomEntry:d,feedbackElements:u,disabled:m,helpLink:f})=>{let p=(0,K.tz)(),h=(0,ty.AX)(),{nameMainLinkBuilder:g}=(0,aF.ySo)(),{clearErrors:x,getValues:w,formState:{submitCount:b}}=(0,i.xW)(),y=(0,l.useContext)(aR.C),k=(0,l.useRef)(""),v=l.useRef(!1),[I,_]=(0,l.useState)(!1),{validate:C}=tR(a,m),{field:U,fieldState:E}=(0,i.as)({name:e,rules:{validate:e=>{let t=C(e);return!0===t||(v.current=!0,_(!0),k.current.trim()?p.formatMessage(aD):t)}}}),W=E.error?.message,{result:T}=(0,X.cH)(),N=l.useRef(null),[j,M]=(0,l.useState)(!1),[F,L]=(0,l.useState)(U.value??"");(0,l.useEffect)(()=>{k.current=F},[F]);let R=(0,l.useRef)(!1),{selectedSuggestion:A,setSelectedSuggestion:O,isFetching:D,fetchAndSelectSuggestion:z}=(({searchConfiguration:e,setSearchInputValue:t})=>{let a=(0,eR.LN)(),{context:r}=(0,c._8)(),{result:o}=(0,X.cH)(),i=o.data?.body,[n,d]=(0,l.useState)(void 0),[u,m]=(0,l.useState)(!1),f=(0,l.useCallback)(async(t,r)=>e?.__typename!=="UIWorkflowCustomDataSourceSearchConfiguration"?null:(await e7(a,"",e,(0,s.vM)(r??i?.formState?.initialFormElementValues??{},i?.elements??[]))).find(e=>e.value===t)??null,[a,e,i]),p=(0,l.useCallback)((o,l)=>{!o||!e||("UIWorkflowCustomDataSourceSearchConfiguration"!==e.__typename||e0(o,e))&&(m(!0),to(a,o,e,{requestContext:r,resolveCustomDataSourceOption:e=>f(e,l)}).then(e=>{e?(d(e),t(e.displayText)):d(void 0)}).finally(()=>{m(!1)}))},[e,a,r,t,f]);return{selectedSuggestion:n,setSelectedSuggestion:d,isFetching:u,fetchAndSelectSuggestion:p}})({searchConfiguration:r,setSearchInputValue:L});(0,l.useEffect)(()=>{if(!T.data)return;let e=y?.current===T.data?w():T.data.body.formState.initialFormElementValues,t=e[U.name]?.toString()??"";if(R.current){if(!t)return;L(t),O(e=>e&&{...e,value:t});return}if(L(t),t&&!e0(t,r)){let e=ej({searchInputValue:t,searchConfiguration:r,allowCustomEntry:d,isFetching:!1,intl:p});if(e){R.current=!0,O(e);return}}z(t,e)},[T.data,z]),(0,l.useEffect)(()=>{let t=T.data?.body?.formState?.firstFormElementWithValidationErrorId===e;v.current=t,_(t)},[T.data,e]),(0,l.useEffect)(()=>{W&&(v.current=!0,_(!0))},[W,b]),(0,l.useEffect)(()=>{let e=N.current;j&&e&&document.activeElement!==e&&e.focus()},[j]);let{suggestions:V,isFetching:P,hasNoResults:B,fetchSuggestions:H,clearSuggestions:q}=tl({searchConfiguration:r,debounceTime:200,initialSuggestions:(0,l.useMemo)(()=>n?.map(e=>e5(e)),[n]),allowCustomEntry:d,searchInputValue:F,intl:p}),G=B&&0===V.length&&!m&&j&&!I&&!W&&!(0,s.UG)(u),Q=()=>{I&&(v.current=!1,_(!1),H(F))},J=(0,o.jsxs)("div",{className:aO().autoCompleteContainer,children:[(0,o.jsx)(S.Autocomplete,{highlightFirstSuggestion:!0,theme:{suggestionsList:aO().suggestionsList},alwaysRenderSuggestions:!!j&&!I,inputProps:{type:"search",value:F,disabled:m,onChange:(t,{newValue:a})=>{v.current=!1,_(!1),H(a),L(a),W&&x(e),d&&r?.__typename==="UIWorkflowCustomDataSourceSearchConfiguration"&&(void 0===r.entityKind||null===r.entityKind)&&U.onChange(a)},onFocus:()=>{M(!0),v.current||H(F)},onClick:Q,onKeyDown:e=>{("ArrowDown"===e.key||"ArrowUp"===e.key)&&Q()},onBlur:()=>{M(!1),v.current=!1,_(!1),U.onBlur()}},renderInputComponent:r=>(0,o.jsxs)("div",{className:Y()(aO().inputContainer,P&&aO().inputContainerFetching),children:[(0,o.jsx)(S.TextInput,{...r,name:U.name,ref:e=>{U.ref(e),N.current=e,r?.ref(e)},postIcon:"search","aria-busy":P,"aria-describedby":(0,s.QF)(e),"aria-required":!!a?.isRequired?.value,autoComplete:"off",autoCapitalize:"off",autoCorrect:"off",label:t,stateType:W||(0,s.UG)(u)?ak.StateType.error:ak.StateType.default}),!!P&&(0,o.jsx)(S.Loader,{className:aO().inputLoader,type:"circle"})]}),renderSuggestionsContainer:({containerProps:e,children:t})=>(0,o.jsx)("div",{...e,className:Y()(e.className,aO().suggestionsContainer),children:t}),renderSuggestion:(e,t)=>(0,o.jsx)(ed,{suggestion:e,isHighlighted:t.isHighlighted}),onSuggestionSelected:(e,{suggestion:t})=>{t.entityType===el.TEXT&&L(t.displayText),R.current=t.entityType===el.CUSTOM_ENTRY,q(),O(t),U.onChange(t.value)},getSuggestionValue:()=>F,suggestions:I?[]:V}),(0,o.jsx)("div",{role:"status",children:!!G&&(0,o.jsx)("div",{className:Y()(aO().suggestionsContainer,aO().noResults,h.type("body"),h.color("textSecondary")),children:p.formatMessage(a$)})})]});return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{className:aO().fieldRow,children:[(0,o.jsx)("div",{className:aO().fieldContent,children:(()=>{if(A&&A.entityType!==el.TEXT){let e=A.entityType===el.NAME?g({nconst:A.id,refSuffix:aL.xf.EMPTY}):void 0;return(0,o.jsx)(ek,{disabled:m,selectedSuggestion:A,href:e,onRemove:()=>{R.current=!1,O(void 0),U?.onChange(""),M(!0)}})}return D?(0,o.jsx)(aV,{}):J})()}),f?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:f.label,href:f.url})}):null]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:u,clientError:W})]})},aV=()=>(0,o.jsx)("div",{className:aO().loaderContainer,children:(0,o.jsx)(S.Loader,{})});var aP=a(821782),aB=a.n(aP);let aH={id:"feature_UIWorkflowSearchMultiSelectFormElement_validation_required",defaultMessage:"This field is required"},aq={id:"feature_UIWorkflowSearchMultiSelectFormElement_validation_min",defaultMessage:"Select at least {min} options"},aG={id:"feature_UIWorkflowSearchMultiSelectFormElement_validation_max",defaultMessage:"Select no more than {max} options"},aY={id:"feature_UIWorkflowSearchMultiSelect_replacing",defaultMessage:"Replacing {item} — position {position}",description:"Heading above the search that appears in place of one chosen entry while the contributor swaps it for another. {item} is the entry being replaced, for example a person or title name, and {position} is its place in the list, which the replacement keeps."},aK={id:"feature_UIWorkflowSearchMultiSelect_cancelReplace",defaultMessage:"Stop replacing {item}",description:"Button label for backing out of swapping one chosen entry for another in an ordered list, leaving the original entry in place. {item} is the entry name, for example a person or title name."},aQ={id:"feature_UIWorkflowSearchMultiSelectFormElement_max_helper",defaultMessage:"You can select up to {max} options."},aX={id:"feature_UIWorkflowSearchMultiSelect_moved",defaultMessage:"{item} moved to position {position} of {total}",description:"Spoken confirmation for a screen reader after the contributor moves one entry of an ordered list up or down. {item} is the entry name, for example a person or title name, {position} is its new place in the list, and {total} is how many entries the list holds."},aJ=({name:e,label:t,constraints:a,searchConfiguration:r,suggestedOptions:n,allowCustomEntry:d,lockedValues:c,allowReorder:u=!1,allowReplace:m=!1,feedbackElements:f,disabled:p,helpLink:h,renderSuggestionRow:g,onSuggestionPicked:x,renderPanel:w})=>{let b=(0,K.tz)(),y=a?.isRequired?.value??!1,k=a?.minimumSelections?.value,v=a?.maximumSelections?.value,{field:I}=(0,i.as)({name:e,rules:{validate:e=>{let t=Array.isArray(e)?e.length:0;return y&&t<1?b.formatMessage(aH):"number"==typeof k&&t<k?b.formatMessage(aq,{min:k}):"number"!=typeof v||!(t>v)||b.formatMessage(aG,{max:v})}}}),_=Array.isArray(I.value)?I.value:[],C=e=>c?.includes(e)??!1,[U,E]=(0,l.useState)(""),[W,T]=(0,l.useState)(!1),[N,j]=(0,l.useState)(),{selectedSuggestions:M,setSelectedSuggestions:F,isFetching:L}=ti({searchConfiguration:r,initialValues:_,suggestedOptions:n}),R="number"==typeof v&&_.length>=v,{suggestions:A,isFetching:O,fetchSuggestions:D,clearSuggestions:z}=tl({searchConfiguration:r,debounceTime:200,initialSuggestions:(0,l.useMemo)(()=>n?.map(e=>e5(e)),[n]),waitForTyping:!0,allowCustomEntry:d,searchInputValue:U,intl:b}),V=A.filter(e=>!_.includes(e.value)),P=()=>{E(""),z(),T(!1)},B=e=>{if(!_.includes(e.value))if(void 0!==N){let t=_.indexOf(N);if(-1!==t){let a=[..._];a[t]=e.value,I.onChange(a),F(t=>[...t.filter(e=>e.value!==N),e]),Z(e.value,"replace")}j(void 0)}else{if(R)return;I.onChange([..._,e.value]),F(t=>[...t,e])}},H=()=>{T(!0),D(U)},q=_.map(e=>M.find(t=>t.value===e)).filter(e=>void 0!==e),G=e=>e>=0&&e<_.length&&!C(_[e]),Y=`ui-workflow-${e}-replacing`,Q=(0,l.useRef)(null),[X,J]=(0,l.useState)(void 0),Z=(e,t)=>J(a=>({value:e,control:t,nonce:(a?.nonce??0)+1})),[ee,et]=(0,l.useState)(0);(0,l.useEffect)(()=>{ee>0&&Q.current?.focus()},[ee]);let[ea,er]=(0,l.useState)({text:"",count:0});(0,l.useEffect)(()=>{void 0!==N&&Q.current?.focus()},[N]);let eo=()=>{void 0!==N&&Z(N,"replace"),j(void 0),P()},el=(e,t)=>{let a=_.indexOf(e),r=a+t;if(-1===a||!G(r))return;let o=[..._];[o[a],o[r]]=[o[r],o[a]],I.onChange(o),Z(e,-1===t?"moveUp":"moveDown");let l=M.find(t=>t.value===e);er(t=>({text:b.formatMessage(aX,{item:l?eu(l):e,position:r+1,total:o.length}),count:t.count+1}))},ei=p||R&&void 0===N,en=L&&0===M.length,es=(0,o.jsx)(ec,{id:e,field:I,label:t,isMenuOpen:W,isFetching:O,suggestions:W?V:[],onSuggestionSelected:e=>{x?.(e)||B(e),P()},inputRef:Q,renderSuggestionRow:g,textInputProps:{"aria-describedby":(0,s.QF)(e),"aria-required":!!y,stateType:(0,s.UG)(f)?ak.StateType.error:ak.StateType.default},inputProps:{type:"search",value:U,disabled:ei,onChange:(e,{newValue:t,method:a})=>{E(t),"escape"!==a&&(D(t),T(!0))},onClick:()=>{W||H()},onKeyDown:e=>{"Escape"===e.key?void 0!==N?eo():P():W||"ArrowDown"!==e.key&&"ArrowUp"!==e.key||H()},onBlur:()=>{T(!1),I.onBlur()}}});return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{className:aB().fieldRow,children:[(0,o.jsx)("div",{className:aB().fieldContent,children:void 0===N?es:null}),h?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:h.label,href:h.url})}):null]}),"number"==typeof v&&(0,o.jsx)("div",{className:aB().maxSelectionsLabel,children:b.formatMessage(aQ,{max:v})}),en?(0,o.jsx)("div",{className:aB().chipLoader,"data-testid":"ui-workflow-search-multi-select-loader",children:(0,o.jsx)(S.Loader,{type:"dot"})}):null,q.length>0&&(0,o.jsx)("div",{className:aB().chipList,role:"list",children:q.map(e=>{let t=_.indexOf(e.value),a=C(e.value),r=u&&!a;return N===e.value?(0,o.jsx)("div",{role:"listitem",children:(0,o.jsxs)("div",{className:aB().replacingWrapper,role:"group","aria-labelledby":Y,children:[(0,o.jsx)("div",{id:Y,className:aB().replacingHeader,children:b.formatMessage(aY,{item:eu(e),position:t+1})}),(0,o.jsxs)("div",{className:aB().replacingRow,children:[!!u&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("div",{className:aB().replacingControlSlot}),(0,o.jsx)("div",{className:aB().replacingOrdinal,children:t+1})]}),es,(0,o.jsx)(av.IconButton,{name:"cancel",label:b.formatMessage(aK,{item:eu(e)}),onClick:eo})]})]})},e.value):(0,o.jsx)("div",{role:"listitem",children:(0,o.jsx)(ek,{disabled:p,selectedSuggestion:e,isLocked:a,position:u?t+1:void 0,total:u?_.length:void 0,isArrangeable:r,onMoveUp:r&&G(t-1)?()=>el(e.value,-1):void 0,onMoveDown:r&&G(t+1)?()=>el(e.value,1):void 0,onReplace:m&&!a?()=>{j(e.value),H()}:void 0,onRemove:()=>{var t;let a,r,o,l,i,n;return t=e.value,a=_.indexOf(t),r=_.filter(e=>e!==t),I.onChange(r),F(e=>e.filter(e=>e.value!==t)),o=e=>!C(e)&&e!==N&&M.some(t=>t.value===e),l=r.slice(a),i=r.slice(0,a).reverse(),void(void 0===(n=l.find(o)??i.find(o))?(J(void 0),et(e=>e+1)):Z(n,"remove"))},focusControl:X?.value===e.value?X.control:void 0,focusNonce:X?.nonce})},e.value)})}),(0,o.jsx)("div",{"aria-live":"polite","aria-atomic":!0,className:"sr-only",children:(0,o.jsx)("span",{children:ea.text},ea.count)}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:f}),w?.({selectedValues:_,select:B})]})};var aZ=a(197183),a0=a(422580),a1=a.n(a0);let a2=({name:e,label:t,constraints:a,selectOptions:r,feedbackElements:l,disabled:n,helpLink:d})=>{let c=tR(a,n),{field:u,fieldState:m}=(0,i.as)({name:e,rules:c}),f=m.error?.message,p=a?.isRequired?.value??!1,h=p?r.some(e=>""===e.value)?r.map(e=>""===e.value?{...e,disabled:!0}:e):[{text:"",value:"",disabled:!0},...r]:r;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{className:a1().fieldRow,children:[(0,o.jsx)("div",{className:a1().fieldContent,children:(0,o.jsx)(aZ.Select,{...u,"aria-describedby":(0,s.QF)(e),"aria-required":p,disabled:n,options:h,value:u.value??"",label:t,includeEmptyOption:!p,onChange:e=>{u.onChange(e&&""!==e?e:void 0)}})}),d?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:d.label,href:d.url})}):null]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:l,clientError:f})]})};var a4=a(872594);let a6=new(tT()),a5=4,a3=12,a8=({name:e,label:t,constraints:a,feedbackElements:r,disabled:n})=>{let d=(0,ty.AX)(),c=tR(a,n),{field:u,fieldState:m}=(0,i.as)({name:e,rules:c}),f=m.error?.message,p=!!a?.minimumCharacterLength,h=(0,l.useMemo)(()=>{let e=u.value,t=a?.minimumCharacterLength?.value??0;return e?Math.max(0,t-a6.countGraphemes(e)):t},[u.value,a?.minimumCharacterLength?.value]);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(S.TextArea,{...u,onChange:e=>{u.onChange((0,s.P8)(e,a?.maximumCharacterLength?.value))},"aria-describedby":(0,s.QF)(e),"aria-required":!!a?.isRequired?.value,disabled:n,value:u.value,label:t,stateType:f||(0,s.UG)(r)?a4.StateType.error:a4.StateType.default,...{rows:a&&a.minimumCharacterLength&&a.minimumCharacterLength.value>49?a3:a5}}),!!p&&(0,o.jsxs)("div",{"data-testid":"ui-workflow-text-area-minimum-required-char-text",className:Y()("ml-xs",d.color("textSecondary"),d.type("bodySmall")),children:["Minimum required char."," ",h>0?(0,o.jsx)(a9,{"data-testid":"ui-workflow-text-area-required-additional-characters-text",children:h}):(0,o.jsx)("span",{"data-testid":"ui-workflow-text-area-met-required-additional-characters-text",children:"met"})]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:r,clientError:f})]})},a9=v.default.span.withConfig({componentId:"sc-ebf069de-0"})(["font-weight:bold;"]);var a7=a(299654),re=a.n(a7);let rt=({name:e,label:t,constraints:a,feedbackElements:r,disabled:l,helpLink:n})=>{let d=tR(a,l),{field:c,fieldState:u}=(0,i.as)({name:e,rules:d}),m=u.error?.message;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{className:re().fieldRow,children:[(0,o.jsx)("div",{className:re().fieldContent,children:(0,o.jsx)(S.TextInput,{...c,"aria-describedby":(0,s.QF)(e),"aria-required":!!a?.isRequired?.value,autoComplete:"off",disabled:l,value:c.value,label:t,minLength:a?.minimumCharacterLength?.value,maxLength:a?.maximumCharacterLength?.value,stateType:m||(0,s.UG)(r)?ak.StateType.error:ak.StateType.default})}),n?(0,o.jsx)("div",{children:(0,o.jsx)(av.IconButton,{name:"help-outline",linkType:"launch",label:n.label,href:n.url})}):null]}),(0,o.jsx)($,{id:(0,s.QF)(e),feedbackElements:r,clientError:m})]})};var ra=a(976722),rr=a(67316),ro=a(949632);let rl={id:"title_sdui_titleRating_ratingComplete",defaultMessage:"Rating updated successfully: {rating}/10"},ri={id:"title_sdui_titleRating_ratingStarSelected",defaultMessage:"Selected, Rate {rating}"},rn={id:"title_sdui_titleRating_ratingStarUnselected",defaultMessage:"Rate {rating}, Unselected"},rs={id:"title_sdui_titleRating_ratingLoading",defaultMessage:"Loading rating"},rd={id:"title_sdui_titleRating_yourRating",defaultMessage:"Your rating"},rc={id:"title_sdui_titleRating_yourRatingIs",defaultMessage:"Your rating is {rating}/10"},ru="ctbt_tt_rt",rm=({isLoading:e,rating:t})=>{let a=t??"?",r=(0,K.tz)(),l=(0,ty.AX)(),i=r.formatMessage(rd),n=e?r.formatMessage(rs):r.formatMessage(rc,{rating:a});return(0,o.jsx)("div",{"arial-live":"polite",children:(0,o.jsxs)("div",{"data-testid":"rating-header","aria-label":n,className:Y()("flex justify-between w-full",l.color("textSecondary")),children:[(0,o.jsx)("span",{"aria-hidden":"true",className:Y()("font-semibold",l.color("textPrimary")),children:i}),(0,o.jsxs)("span",{"aria-hidden":"true",children:[(0,o.jsx)("span",{className:Y()("font-semibold",l.color("textPrimary")),children:a}),"/10"]})]})})},rf=({titleId:e,loading:t})=>{let[a,r]=l.useState(),i=(0,K.tz)(),n=(0,ty.AX)(),s=(0,ro.N)([{id:e}]),{rating:d,updateRating:c}=(0,ra.useRatingsContext)(e),[u,m]=l.useState(d);(0,l.useEffect)(()=>{s.fetching||!s.data||u||m(s.data?.titles?.find(t=>t?.id===e)?.userRating?.value)},[s.fetching]);let{updateTitleRating:f}=(0,rr.cF)({titleId:e,refTag:ru,currentRating:u}),p=async t=>{r(!1),0!==t&&(c(t,ru,()=>f(t,e)),r(!0))},h=t||s.fetching;return(0,o.jsxs)("div",{"data-testid":"rating-container",className:"inline-flex flex-col items-stretch w-full",children:[(0,o.jsx)(rm,{rating:d,isLoading:h}),(0,o.jsx)(ra.RatingStarBar,{initialRating:d??0,loading:h,onClick:p,starButtonAriaLabelFn:(e,t)=>e===t?i.formatMessage(ri,{rating:e}):i.formatMessage(rn,{rating:e})}),(0,o.jsx)("div",{"aria-live":"polite",children:!!a&&(0,o.jsxs)("div",{"data-testid":"rating-confirmation",className:Y()("flex py-s px-m rounded-corner bg-accent4/5",n.color("textPrimary"),n.type("bodySmall")),children:[i.formatMessage(rl,{rating:d}),(0,o.jsx)(rp,{})]})})]})},rp=()=>{let e=(0,ty.AX)();return(0,o.jsxs)("svg",{width:"24",height:"24",xmlns:"http://www.w3.org/2000/svg",className:Y()("ml-auto",e.color("accent4")),viewBox:"0 0 24 24",fill:"currentColor",role:"presentation",children:[(0,o.jsx)("path",{d:"M0 0h24v24H0z",fill:"none"}),(0,o.jsx)("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"})]})},rh="season:",rg=({value:e})=>e.startsWith(rh);var rx=a(584027),rw=a.n(rx);let rb={id:"feature_UIWorkflowTitleSearch_episodeNumber",defaultMessage:"S{season}.E{episode}",description:"Short season and episode number of a TV episode in a list of episodes, such as S4.E12. {season} and {episode} are numbers."},ry=({episodes:e,isLoading:t,onPick:a})=>{let r=(0,K.tz)();return t?(0,o.jsx)("div",{className:rw().loader,"data-testid":"episode-list-loader",children:(0,o.jsx)(S.Loader,{type:"dot"})}):0===e.length?(0,o.jsx)("p",{className:rw().noResults,children:r.formatMessage(a$)}):(0,o.jsx)("ul",{className:rw().list,children:e.map(e=>{let t=e.episodeNumber?r.formatMessage(rb,{season:e.episodeNumber.season,episode:e.episodeNumber.episode}):void 0;return(0,o.jsx)("li",{children:(0,o.jsx)("button",{type:"button",className:rw().row,onClick:()=>a(e),children:(0,o.jsx)(ed,{suggestion:{...e,metaText:[t,e.metaText].filter(Boolean).join(" • ")},isHighlighted:!1})})},e.value)})})};var rk=a(632361),rv=a.n(rk),rI=a(955366),r_=a.n(rI);let rS={id:"feature_UIWorkflowTitleSearch_back",defaultMessage:"Back",description:"Accessible name of the button that closes the list of TV episodes and returns to the image form without tagging an episode."},rC={id:"feature_UIWorkflowTitleSearch_episodesOf",defaultMessage:"Episodes of {series}",description:"Heading of a panel listing the episodes of a TV series. {series} is the series title, such as The Simpsons."},rU=({seriesId:e,onBack:t})=>{let a=(0,K.tz)(),r=(0,eR.LN)(),{context:i}=(0,c._8)(),[n,s]=(0,l.useState)();return(0,l.useEffect)(()=>{let t=!0;return(async()=>{try{let a=await te(r,e);t&&s(a)}catch(e){(0,h.Y)(e,{requestContext:i,loggerName:g.sP,metricName:(0,eL.s2)(e),otherDetailsToLog:{componentName:"EpisodePanelHeader"}})}})(),()=>{t=!1}},[r,e,i]),(0,o.jsxs)("div",{className:r_().header,children:[(0,o.jsx)(S.IconButton,{name:"arrow-left",label:a.formatMessage(rS),onSelect:t,size:"small"}),(0,o.jsx)(ei,{imageModel:n?.imageModel,entityType:el.TITLE,imageType:n?.imageType}),(0,o.jsx)("div",{className:r_().text,children:!!n&&(0,o.jsx)(S.Title,{tag:"h2",padding:"none",margin:"none",description:n.metaText,children:a.formatMessage(rC,{series:n.displayText})})})]})};var rE=a(485575),rW=a.n(rE);let rT={id:"feature_UIWorkflowTitleSearch_season",defaultMessage:"Season",description:"Label before a row of season numbers. Picking one narrows a list of TV episodes to that season."},rN={id:"feature_UIWorkflowTitleSearch_seasonNumber",defaultMessage:"Season {season}",description:"Screen reader label of a button that narrows a list of TV episodes to one season. {season} is the season number, such as 4."},rj={id:"feature_UIWorkflowTitleSearch_seasonNumberSelected",defaultMessage:"Season {season}, selected",description:"Screen reader label of the season button that a list of TV episodes is currently narrowed to. {season} is the season number, such as 4. Pressing it shows every season again."},rM=({seasons:e,selected:t,onSelect:a})=>{let r=(0,K.tz)();return 0===e.length?null:(0,o.jsxs)("div",{className:rW().seasonFilter,role:"group","aria-label":r.formatMessage(rT),children:[(0,o.jsx)("span",{className:rW().label,"aria-hidden":!0,children:r.formatMessage(rT)}),(0,o.jsx)(S.ChipList,{wrap:!1,className:rW().chips,children:e.map(({value:e,label:l})=>{let i=e===t;return(0,o.jsx)(S.Chip,{label:l,ariaLabel:r.formatMessage(i?rj:rN,{season:l}),filled:i,onColor:i?"accent2":"",onSelect:()=>a(i?void 0:e)},e)})})]})},rF={id:"feature_UIWorkflowTitleSearch_panelLabel",defaultMessage:"Episodes",description:"Accessible name of a panel that lists the episodes of one TV series so the contributor can tag an image with them."},rL={id:"feature_UIWorkflowTitleSearch_episodeLabel",defaultMessage:"Episode: S4E4 or a title",description:"Label of a search box that finds episodes of one TV series. It lists what can be typed: a season and episode number such as S4E4 (season 4, episode 4), or an episode title."},rR=({seriesId:e,searchConfiguration:t,controls:a,onClosed:r})=>{let i=(0,K.tz)(),[n,s]=(0,l.useState)(!0),[d,u]=(0,l.useState)(""),[m,p]=(0,l.useState)(),{seasons:x,episodes:w,isFetching:b}=(({searchConfiguration:e,seriesId:t,season:a,searchTerm:r})=>{let o=(0,eR.LN)(),{context:i}=(0,c._8)(),[n,s]=(0,l.useState)([]),[d,u]=(0,l.useState)([]),[m,p]=(0,l.useState)(!0),x=r.trim(),[w,b]=(0,l.useState)(x),y=(0,l.useMemo)(()=>eF()(b,500),[]),k=""===x?"":w;return(0,l.useEffect)(()=>{""===x?(y.cancel(),b("")):y(x)},[x,y]),(0,l.useEffect)(()=>()=>y.cancel(),[y]),(0,l.useEffect)(()=>{let r=!0;return(async()=>{p(!0);let l=[];try{l=await e7(o,k,e,[{id:"__episodeScope",values:[t]},...a?[{id:"__episodeSeason",values:[a]}]:[]])}catch(e){(0,h.Y)(e,{requestContext:i,loggerName:g.sP,metricName:eX(e)?f.NextClientMetrics.UI_WORKFLOW_SEARCH_TIMEOUT:(0,eL.s2)(e),otherDetailsToLog:{componentName:"useEpisodeSearch"}})}if(!r)return;let n=l.filter(rg).map(e=>({value:e.value.slice(rh.length),label:e.displayText}));n.length>0&&s(n),u(l.filter(e=>!rg(e))),p(!1)})(),()=>{r=!1}},[o,e,t,i,k,a]),{seasons:n,episodes:d,isFetching:m}})({searchConfiguration:t,seriesId:e,season:m,searchTerm:d}),y=()=>s(!1),k=e=>{p(e),u("")},v=e=>{a.select(e),y()},I=w.filter(e=>!a.selectedValues.includes(e.value));return(0,o.jsx)(q,{isOpen:n,onClose:y,onClosed:r,label:i.formatMessage(rF),testId:"episode-panel-container",children:t=>(0,o.jsxs)("div",{className:Y()(rv().container,t),children:[(0,o.jsx)(rU,{seriesId:e,onBack:y}),(0,o.jsx)("div",{className:rv().search,children:(0,o.jsx)(S.TextInput,{id:"episode-panel-search",name:"episode-panel-search",type:"search",label:i.formatMessage(rL),value:d,onChange:e=>u(e.target.value),autoComplete:"off"})}),(0,o.jsx)(rM,{seasons:x,selected:m,onSelect:k}),(0,o.jsx)("div",{className:rv().body,children:(0,o.jsx)(ry,{episodes:I,isLoading:b,onPick:v})})]})})};var rA=a(716292),rO=a.n(rA);let rD="episodes-of:",r$=(e,t)=>(({value:e})=>e.startsWith(rD))(e)?(0,o.jsxs)("div",{className:Y()(rO().episodesRow,{[rO().highlighted]:t}),children:[(0,o.jsx)("span",{className:rO().episodesRowText,children:e.displayText}),(0,o.jsx)(S.Icon,{name:"chevron-right",type:"inline"})]}):void 0,rz=e=>{let{searchConfiguration:t}=e,[a,r]=(0,l.useState)();return t?.__typename!=="UIWorkflowCustomDataSourceSearchConfiguration"?(0,o.jsx)(aJ,{...e}):(0,o.jsx)(aJ,{...e,renderSuggestionRow:r$,onSuggestionPicked:e=>!!(({value:e})=>e.startsWith(rD))(e)&&(r(e.value.slice(rD.length)),!0),renderPanel:e=>void 0!==a&&(0,o.jsx)(rR,{seriesId:a,searchConfiguration:t,controls:e,onClosed:()=>r(void 0)},a)})},rV=({element:e,elementWrapperClassName:t,isFormElementDisabled:a=!1})=>{let{onElementAction:r}=(0,I._W)();switch(e.__typename){case"UIWorkflowCheckboxFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(tA,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,checkboxConstraints:e.checkboxConstraints,disabled:a})});case"UIWorkflowRadioGroupFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(aT,{name:e.id,label:e.label.value.plainText??"",displayVariant:e.displayVariant,radioOptions:e.radioGroupOptions?.map(e=>({text:e.text.value,value:e.value,helpText:e.helpText?.value}))??[],feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,radioGroupConstraints:e.radioGroupConstraints})});case"UIWorkflowSelectFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(a2,{name:e.id,label:e.label.value.plainText??"",selectOptions:e.selectOptions?.map(e=>({text:e.text.value,value:e.value}))??[],feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,constraints:e.selectConstraints})});case"UIWorkflowSearchFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(az,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,suggestedOptions:e.suggestedOptions,searchConfiguration:e.searchConfiguration,allowCustomEntry:e.allowCustomEntry??!1,constraints:e.searchConstraints})});case"UIWorkflowSearchMultiSelectFormElement":{let r=e.allowEpisodeSearch?rz:aJ;return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(r,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,suggestedOptions:e.suggestedOptions,searchConfiguration:e.searchConfiguration,allowCustomEntry:e.allowCustomEntries??!1,allowReorder:e.allowReorder??!1,allowReplace:e.allowReplace??!1,constraints:e.searchMultiSelectConstraints,lockedValues:e.searchMultiSelectLockedValues})})}case"UIWorkflowMultiSelectFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(ab,{name:e.id,label:e.label.value.plainText??"",multiSelectOptions:e.multiSelectOptions?.map(e=>({text:e.text.value,value:e.value}))??[],constraints:e.multiSelectConstraints,feedbackElements:e.feedback,allowCustomOptions:e.allowCustomOptions??!1,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a})});case"UIWorkflowMultiSelectCheckboxGroupFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(am,{name:e.id,label:e.label.value.plainText??"",multiSelectCheckboxOptions:e.multiSelectCheckboxGroupOptions?.map(e=>({text:e.text?.value??"",value:e.value}))??[],constraints:e.multiSelectCheckboxGroupConstraints?{isRequired:e.multiSelectCheckboxGroupConstraints.isRequired??void 0,minimumSelections:e.multiSelectCheckboxGroupConstraints.minimumSelections?{value:e.multiSelectCheckboxGroupConstraints.minimumSelections.value}:void 0,maximumSelections:e.multiSelectCheckboxGroupConstraints.maximumSelections?{value:e.multiSelectCheckboxGroupConstraints.maximumSelections.value}:void 0}:void 0,feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a})});case"UIWorkflowTextFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(rt,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,constraints:e.textConstraints})});case"UIWorkflowTextAreaFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(a8,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,disabled:a,constraints:e.textAreaConstraints})});case"UIWorkflowFileUploadFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(at,{name:e.id,label:e.label.value.plainText??"",configs:e.fileUploadConfigs,value:e.fileUploadValue,constraints:e.fileUploadConstraints,feedbackElements:e.feedback,disabled:a})});case"UIWorkflowNumberInputFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(aC,{name:e.id,label:e.label.value.plainText??"",feedbackElements:e.feedback,helpLink:e.helpLink?{url:e.helpLink.url,label:e.helpLink.label.value}:void 0,disabled:a,constraints:e.numberConstraints})});case"UIWorkflowAttributesSelectorFormElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(tE,{name:e.id,label:e.label.value.plainText??"",attributesConfig:e.attributesConfig,feedbackElements:e.feedback,disabled:a})});case"UIWorkflowMarkdownDisplayElement":return(0,o.jsx)(as,{html:e.markdown.value.plaidHtml??""});case"UIWorkflowFeedbackCheckboxFormElement":case"UIWorkflowFeedbackDisplayElement":return(0,o.jsx)(U,{id:e.id,feedbackType:e.feedbackData.status,showIcon:e.feedbackData.showIcon??!0,messages:e.feedbackData.feedbackItems.map(e=>e.title.value.plaidHtml??"").filter(e=>!!e)});case"UIWorkflowTitleRatingElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(rf,{titleId:e.title.id,loading:a})});case"Experimental_UIWorkflowHappyOrNotElement":return(0,o.jsx)(rP,{className:t,children:(0,o.jsx)(al,{prompt:e.prompt,happy:e.happy,neutral:e.neutral,unhappy:e.unhappy,onFaceAction:e=>r?.({actionKey:e.actionKey,operation:e.operation})})});default:throw Error(`Unknown UIWorkflowElement with typename: ${e.__typename}`)}},rP=v.default.div.withConfig({componentId:"sc-ef3b2cf7-0"})(["margin:0 "," ",";"],k.spacing.xs,k.spacing.s),rB=({element:e,elementWrapperClassName:t,isFormElementDisabled:a})=>{let{isDisabled:r,isHidden:l}=y(b(e));return(d(e,l),"UIWorkflowElementGroup"===e.__typename||l)?null:(0,o.jsx)(rV,{elementWrapperClassName:t,element:e,isFormElementDisabled:a||r})},rH=({element:e,elementWrapperClassName:t,isFormElementDisabled:a})=>{let r=e.heading?.value?.plainText;return(0,o.jsxs)(rq,{children:[!!r&&(0,o.jsx)(rG,{children:r}),!!e.helpLink?.label?.value&&(0,o.jsx)(rY,{children:(0,o.jsx)("a",{href:e.helpLink.url,target:"_blank",rel:"noopener noreferrer",children:e.helpLink.label.value})}),(0,o.jsx)(rK,{children:e.elements.map((e,r)=>{let i="id"in e?e.id:`element-${r}`;return(0,o.jsx)(l.Fragment,{children:(0,o.jsx)(rB,{elementWrapperClassName:t,element:e,isFormElementDisabled:a})},i)})})]})},rq=v.default.div.withConfig({componentId:"sc-c2629555-0"})(["border:1px solid;"," border-radius:4px;padding:",";margin:"," "," "," ",";min-width:0;background-color:var(--plaid-color-background-default,#fff);",",","{padding-left:0;padding-right:0;}"],(0,k.setPropertyToColorVar)("border-color","ipt-on-base-textHint-color"),k.spacing.xs,k.spacing.xs,k.spacing.s,k.spacing.s,k.spacing.s,ad,ac),rG=v.default.div.withConfig({componentId:"sc-c2629555-1"})(["font-weight:bold;margin-bottom:",";color:var(--plaid-color-text-primary,#111827);font-size:14px;line-height:1.4;"],k.spacing.xs),rY=v.default.div.withConfig({componentId:"sc-c2629555-2"})(["margin-bottom:",";a{color:var(--plaid-color-text-link,#0073bb);text-decoration:none;font-size:14px;&:hover{text-decoration:underline;}}"],k.spacing.xs),rK=v.default.div.withConfig({componentId:"sc-c2629555-3"})(["display:flex;flex-direction:column;gap:",";> *{margin:0;}"],k.spacing.xs),rQ=({element:e,elementWrapperClassName:t,isFormElementDisabled:a})=>{let{isDisabled:r,isHidden:l}=y(b(e));return(d(e,l),l)?null:"UIWorkflowElementGroup"===e.__typename?(0,o.jsx)(rH,{element:e,elementWrapperClassName:t,isFormElementDisabled:a||r}):(0,o.jsx)(rV,{element:e,elementWrapperClassName:t,isFormElementDisabled:a||r})}},883682:(e,t,a)=>{"use strict";a.d(t,{P:()=>o});var r,o=((r={}).START="start-ui-workflow",r.UPDATE="update-ui-workflow",r.GET_LATEST="get-latest-ui-workflow",r)},904189:(e,t,a)=>{"use strict";a.d(t,{QG:()=>d,qW:()=>c});var r=a(406029),o=a(455729),l=a(885144),i=a(673115),n=a(442137);let s=o.createContext({}),d=({children:e})=>{let t=(0,i._e)(),[a,d]=(0,o.useState)({});return(0,r.jsx)(l.R0,{value:{cti:n.z},children:(0,r.jsx)(s.Provider,{value:t?{debugData:a,setStartWorkflow:e=>{d(t=>({...t,startWorkflow:e}))},setGetWorkflowByExecutionId:e=>{d(t=>({...t,getWorkflowByExecutionId:e}))},setCurrentGraphData:e=>{d(t=>({...t,currentGraphData:e}))},setCurrentParsedViewModel:e=>{d(t=>({...t,currentParsedViewModel:e}))}}:{},children:e})})},c=()=>o.useContext(s)},928603:(e,t,a)=>{"use strict";a.d(t,{S:()=>l,m:()=>o});var r=a(455729);let o=(0,r.createContext)(void 0),l=()=>(0,r.useContext)(o)},942192:e=>{e.exports={fileList:"UIWorkflowFileUploadFormElement_fileList__pQlZQ",fileCard:"UIWorkflowFileUploadFormElement_fileCard__HsxK1",removeButton:"UIWorkflowFileUploadFormElement_removeButton__CfSX_",previewWrapper:"UIWorkflowFileUploadFormElement_previewWrapper__o8ipK",previewImage:"UIWorkflowFileUploadFormElement_previewImage__nG_jX",fileMetadata:"UIWorkflowFileUploadFormElement_fileMetadata__O2vMz",fileName:"UIWorkflowFileUploadFormElement_fileName__gw6Bk",fileSize:"UIWorkflowFileUploadFormElement_fileSize__ozM8N",pickerControl:"UIWorkflowFileUploadFormElement_pickerControl__SwRxD",label:"UIWorkflowFileUploadFormElement_label__689Cz",hiddenInput:"UIWorkflowFileUploadFormElement_hiddenInput__L_IGI"}},955366:e=>{e.exports={header:"EpisodePanelHeader_header__im02X",text:"EpisodePanelHeader_text__I2_n8"}},970485:(e,t,a)=>{"use strict";a.d(t,{x:()=>i});var r=a(406029),o=a(316643);a(455729);var l=a(433358);let i=()=>(0,r.jsx)(n,{"data-testid":"ui-workflow-loading-screen",children:(0,r.jsx)(o.Loader,{})}),n=l.default.div.withConfig({componentId:"sc-544c7cfa-0"})(["display:flex;justify-content:center;align-items:center;height:100%;width:100%;"])}}]);