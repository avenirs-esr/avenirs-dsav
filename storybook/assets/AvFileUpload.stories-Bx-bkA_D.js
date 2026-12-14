import{A as G}from"./AvIcon-CF57FO99.js";import{A as Ze}from"./AvTooltip-sw3CRjjQ.js";import{O as mn,d as X,Y as fn,l as e,q as r,j as M,t as g,A as Y,X as R,p as en,k as V,m as _,x as D,s as A,v as gn,G as yn,c as U,r as te,E as nn,F as se,n as bn,y as vn,a4 as hn,U as kn,z as re,H as Q,V as Nn}from"./iframe-CpFvrOWb.js";import{_ as an}from"./AvMessage-Dj-zi9hF.js";import{M as B}from"./icons-DTkrN5Nl.js";import{_ as J}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{A as Vn}from"./AvButton-D1nbpy2H.js";import{u as Mn}from"./use-text-truncation-4TUBvECc.js";import{A as Fn}from"./AvModal-DdHgFxsd.js";import{A as An,g as Un}from"./AvFilePill-_fcT5iFr.js";import{i as pe,g as Hn}from"./utils-BIlgUrNJ.js";import"./icon-path-u9rVYwcY.js";import"./preload-helper-ILsKNznc.js";import"./AvIconText-BRfoI3uj.js";import"./string--WCOsvs9.js";import"./focus-trap-vue.esm-browser-DK21sWYS.js";import"./focus-trap.esm-BO0Icfjz.js";import"./AvCancelConfirmButtons-BFLVrqc6.js";import"./AvCheckbox-C-q1j0cc.js";import"./AvFieldsetElement-qfXUwC3E.js";import"./AvCheckboxesGroup-BoL56wMP.js";import"./AvFieldset-CFN2ft04.js";import"./AvCheckboxListItem-Co7c20cA.js";import"./AvList-C-aoVCiT.js";import"./AvNumberIndicator-DEkiENr6.js";import"./AvSortableList-CwfuXQWp.js";import"./AvCard-Dddc8yK2.js";import"./AvRadioButton-CLXDJ1_g.js";import"./AvRadioButtonSet-BHQ9vX0K.js";const on=Symbol("AvFileUploadContext");function de(){const a=mn(on);if(!a)throw new Error("useFileUploadContext must be used within AvFileUpload component");return a}const xn={class:"av-compact-upload"},_n={class:"b2-regular"},Dn=["id","aria-describedby","disabled","aria-disabled","accept","multiple"],wn={class:"caption-light"},Z=X({__name:"AvFileUploadCompact",setup(a){fn(p=>({v4071cdae:e(n).maxWidth}));const{props:n,realId:o,acceptTypes:t,uploadLabelAttrs:l,onChange:s}=de();return(p,m)=>{const d=an;return r(),M("div",xn,[g("label",en(e(l),{class:"av-compact-add-pill av-row av-align-center av-gap-xs av-p-xs av-radius-md av-border-width-sm av-border-style-dashed av-border-stroke"}),[Y(G,{size:1.5,name:e(B).ATTACHMENT_PLUS,color:"var(--dark-background-primary1)"},null,8,["name"]),g("span",_n,R(e(n).title),1),g("input",{id:e(o),class:"av-upload",type:"file","aria-describedby":e(n).error||e(n).validMessage?`${e(o)}-desc`:"",disabled:e(n).disabled,"aria-disabled":e(n).disabled,accept:e(t),multiple:e(n).enableMultiple,onChange:m[0]||(m[0]=i=>e(s)(i))},null,40,Dn)],16),e(n).validMessage?(r(),V(d,{key:0,type:"success",message:e(n).validMessage},null,8,["message"])):_("",!0),e(n).error?(r(),V(d,{key:1,type:"error",message:e(n).error},null,8,["message"])):_("",!0),g("span",wn,[D(p.$slots,"hint",{},void 0,!0)])])}}}),Rn=J(Z,[["__scopeId","data-v-70602992"]]);Z.__docgenInfo=Object.assign({displayName:Z.name??Z.__name},{exportName:"default",displayName:"AvFileUploadCompact",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[{name:"hint",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadCompact.vue"});const Bn={class:"av-default-upload"},En={class:"av-row av-align-center av-gap-xs"},qn={class:"left-content-container av-row av-align-center av-justify-center av-radius-md"},Cn={class:"content-container av-col"},In={class:"av-col av-ellipsis-container"},Ln={key:1,class:"av-col av-gap-xxs"},Tn={class:"b2-regular"},Pn={class:"caption-light"},Sn={key:0,class:"b2-bold"},$n={key:0,class:"av-px-xs"},zn=["id","aria-describedby","disabled","aria-disabled","accept","multiple"],On={class:"caption-light"},ee=X({__name:"AvFileUploadDefault",setup(a){const{props:n,modelValue:o,realId:t,acceptTypes:l,uploadLabelAttrs:s,onChange:p,onClear:m}=de(),d=U(()=>!!n.fileName||o.value&&o.value.length>0||n.enableMultiple&&o.value&&o.value.length>=(n.maxFiles??1/0)),i=U(()=>n.countLabel?`${(o.value??[]).length} ${n.countLabel}`:""),u=U(()=>n.enableMultiple?n.countLabel?i.value:(o.value??[]).map(h=>h.name).join(", "):n.fileName??(o.value??[]).map(h=>h.name).join(", ")),F=te(),{isTruncated:H}=Mn(F);return(h,c)=>{const N=an;return r(),M("div",Bn,[(r(),V(yn(e(d)?"div":"label"),en(e(d)?{}:e(s),{class:e(d)?"file-preview-container av-radius-lg av-p-xs":""}),{default:A(()=>[g("div",{class:gn(e(d)?"":"file-upload-container av-radius-lg av-p-xs")},[g("div",En,[g("div",qn,[D(h.$slots,"left",{},()=>[Y(G,{size:2.5,name:e(B).ATTACHMENT_PLUS,color:"var(--icon)"},null,8,["name"])],!0)]),g("div",Cn,[e(d)?(r(),V(Ze,{key:0,content:e(u),disabled:!e(H),"force-focusable":e(H),"full-width":""},{default:A(()=>[g("div",In,[g("span",{ref_key:"previewLabelRef",ref:F,class:"b2-bold av-ellipsis"},R(e(u)),513)])]),_:1},8,["content","disabled","force-focusable"])):(r(),M("div",Ln,[g("span",Tn,R(e(n).title),1),g("span",Pn,R(e(n).description),1),(e(o)??[]).length>0&&e(n).countLabel?(r(),M("span",Sn,R(e(i)),1)):_("",!0)])),e(n).validMessage?(r(),V(N,{key:2,id:`${e(t)}-desc`,type:"success",message:e(n).validMessage},null,8,["id","message"])):_("",!0),e(n).error?(r(),V(N,{key:3,id:`${e(t)}-desc`,type:"error",message:e(n).error},null,8,["id","message"])):_("",!0)]),e(n).disabled?_("",!0):(r(),M("div",$n,[e(d)?(r(),V(Vn,{key:0,icon:e(n).enableMultiple?e(B).DELETE_SWEEP_OUTLINE:e(B).TRASH_CAN_OUTLINE,label:e(n).deleteButtonLabel??"Remove","icon-only":"",size:"LG","icon-scale":e(n).enableMultiple?1.9:void 0,onClick:c[0]||(c[0]=()=>e(m)())},null,8,["icon","label","icon-scale"])):(r(),V(G,{key:1,size:1.5,name:e(B).TRAY_UPLOAD,color:"var(--color-primary-text)"},null,8,["name"]))])),e(d)?_("",!0):(r(),M("input",{key:1,id:e(t),class:"av-upload",type:"file","aria-describedby":e(n).error||e(n).validMessage?`${e(t)}-desc`:"",disabled:e(n).disabled,"aria-disabled":e(n).disabled,accept:e(l),multiple:e(n).enableMultiple,onChange:c[1]||(c[1]=f=>e(p)(f))},null,40,zn))])],2)]),_:3},16,["class"])),g("span",On,[D(h.$slots,"hint",{},void 0,!0)])])}}}),Wn=J(ee,[["__scopeId","data-v-ecbc7aca"]]);ee.__docgenInfo=Object.assign({displayName:ee.name??ee.__name},{exportName:"default",displayName:"AvFileUploadDefault",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[{name:"left",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"hint",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadDefault.vue"});const jn={class:"n5"},Kn={class:"av-col b2-regular confirm-delete-modal"},ne=X({__name:"AvFileUploadDeleteModal",props:{opened:{type:Boolean},pendingDeleteFiles:{}},emits:["close","confirm"],setup(a){const{props:n}=de();return(o,t)=>{const l=Fn;return r(),V(l,{opened:a.opened,"close-button-label":e(n).confirmDeleteModalCancelLabel,"confirm-button-label":e(n).confirmDeleteModalConfirmLabel,"confirm-button-icon":e(B).TRASH_CAN_OUTLINE,onClose:t[0]||(t[0]=s=>o.$emit("close")),onConfirm:t[1]||(t[1]=s=>o.$emit("confirm"))},{header:A(()=>[g("span",jn,R(e(n).confirmDeleteModalTitle),1)]),default:A(()=>[D(o.$slots,"default",{files:a.pendingDeleteFiles},()=>[g("div",Kn,[g("ul",null,[(r(!0),M(se,null,nn(a.pendingDeleteFiles,(s,p)=>(r(),M("li",{key:`${s.name}-${p}`},R(s.name),1))),128))])])],!0)]),_:3},8,["opened","close-button-label","confirm-button-label","confirm-button-icon"])}}}),Yn=J(ne,[["__scopeId","data-v-9efa2ae4"]]);ne.__docgenInfo=Object.assign({displayName:ne.name??ne.__name},{exportName:"default",displayName:"AvFileUploadDeleteModal",type:1,props:[{name:"opened",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"pendingDeleteFiles",global:!1,description:"",tags:[],required:!0,type:"(File | { name: string; })[]",schema:{kind:"array",type:"(File | { name: string; })[]"},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"confirm",description:"",tags:[],type:"[]",signature:'(event: "confirm"): void',schema:[],declarations:[]},{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',schema:[],declarations:[]}],slots:[{name:"default",type:"[{ files: (File | { name: string; })[]; }]",description:"",tags:[],schema:{kind:"array",type:"[{ files: (File | { name: string; })[]; }]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadDeleteModal.vue"});const Gn={key:0,class:"av-compact-files-list av-col av-gap-xxs av-mb-xs"},ae=X({__name:"AvFileUploadFilePills",setup(a){const{props:n,modelValue:o,onClear:t}=de(),l=U(()=>{var s;return(s=o.value)!=null&&s.length?o.value.map(p=>({name:p.name,size:p.size,type:Un(p.name)})):n.fileName?[{name:n.fileName,size:void 0,type:void 0}]:[]});return(s,p)=>{const m=An;return e(l).length>0&&e(n).enableMultiple?(r(),M("div",Gn,[(r(!0),M(se,null,nn(e(l),(d,i)=>(r(),V(m,{key:`${d.name}-${i}`,name:d.name,size:d.size,type:d.type,deletable:!e(n).disabled,"download-prefix-label":e(n).filePillDownloadPrefixLabel,"delete-prefix-label":e(n).filePillDeletePrefixLabel,onDelete:()=>{var u;return e(t)((u=e(o))!=null&&u.length?e(o)[i]:i)}},null,8,["name","size","type","deletable","download-prefix-label","delete-prefix-label","onDelete"]))),128))])):_("",!0)}}}),Xn=J(ae,[["__scopeId","data-v-5cdc01a3"]]);ae.__docgenInfo=Object.assign({displayName:ae.name??ae.__name},{exportName:"default",displayName:"AvFileUploadFilePills",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadFilePills.vue"});function Jn({modelValue:a,confirmDelete:n,fileName:o,emitDeleteFile:t,emitValidMessageUpdate:l,emitErrorUpdate:s,emitChange:p}){function m(c){if(c!==void 0){const N=typeof c=="number"?(a.value??[]).filter((f,b)=>b!==c):(a.value??[]).filter(f=>f!==c);a.value=N.length>0?N:null}else a.value=null;t(c),l(null),s(null),p([])}const d=te(!1),i=te(),u=U(()=>{const c=a.value??[];if(i.value===void 0)return c.length?c:o.value?[{name:o.value}]:[];const N=typeof i.value=="number"?c[i.value]:i.value;return N?[N]:[]});function F(c){if(n.value){i.value=c,d.value=!0;return}m(c)}function H(){d.value=!1,i.value=void 0}function h(){d.value=!1,m(i.value),i.value=void 0}return{isDeleteConfirmationOpen:d,pendingDeleteFiles:u,onClear:F,cancelDelete:H,confirmDelete:h}}function Qn({file:a,acceptTypes:n}){return n?n.split(",").map(t=>t.trim().toLowerCase()).some(t=>t.startsWith(".")?a.name.toLowerCase().endsWith(t):t.includes("/")?a.type===t||a.type.startsWith(`${t.split("/")[0]}/`):!1):!0}function Zn({file:a,maxFileSizeMb:n}){const o=typeof n=="function"?n(a):n;return o===void 0||o<=0?!0:a.size<=o*1024*1024}function ea({enableMultiple:a,maxFiles:n,currentFilesCount:o}){return a?n===void 0||n<=0?1/0:Math.max(n-o,0):1}function na({files:a,acceptTypes:n,maxFileSizeMb:o,enableMultiple:t,maxFiles:l,currentFilesCount:s}){const p=[],m=a.filter(u=>Qn({file:u,acceptTypes:n}));m.length<a.length&&p.push("acceptTypeError");const d=m.filter(u=>Zn({file:u,maxFileSizeMb:o}));d.length<m.length&&p.push("fileSizeError");const i=d.slice(0,ea({enableMultiple:t,maxFiles:l,currentFilesCount:s}));return i.length<d.length&&p.push("maxFilesError"),{toAdd:i,errors:p}}function aa({acceptTypes:a,maxFileSizeMb:n,enableMultiple:o,maxFiles:t,disabled:l,modelValue:s,emitChange:p,emitAcceptTypeError:m,emitFileSizeError:d,emitMaxFilesError:i}){const u=te(!1);function F(f){var w;const{toAdd:b,errors:x}=na({files:f,acceptTypes:a.value,maxFileSizeMb:n.value,enableMultiple:o.value,maxFiles:t.value,currentFilesCount:((w=s.value)==null?void 0:w.length)??0});b.length&&(o.value?s.value=[...s.value??[],...b]:s.value=[b[0]],p(b)),x.includes("acceptTypeError")&&m(),x.includes("fileSizeError")&&d(),x.includes("maxFilesError")&&i()}async function H(f){var x,w;if(f.preventDefault(),u.value=!1,l.value||!((w=(x=f.dataTransfer)==null?void 0:x.files)!=null&&w.length))return;const b=Array.from(f.dataTransfer.files);await bn(),F(b)}function h(f){f.preventDefault(),l.value||(u.value=!0)}function c(){u.value=!1}function N(f){const b=f.target.files;!b||!b.length||F(Array.from(b))}return{isDragging:u,onChange:N,onDragOver:h,onDragLeave:c,onDrop:H}}const oe=X({inheritAttrs:!1,__name:"AvFileUpload",props:re({id:{default:void 0},ariaLabel:{default:""},accept:{default:void 0},maxFileSizeMb:{type:[Number,Function],default:void 0},maxFiles:{default:void 0},error:{default:""},validMessage:{default:""},modelValue:{},maxWidth:{default:"none"},title:{},description:{},deleteButtonLabel:{default:"Remove"},fileName:{default:void 0},countLabel:{},compact:{type:Boolean,default:!1},enableMultiple:{type:Boolean,default:!1},filePillDownloadPrefixLabel:{default:"Download"},filePillDeletePrefixLabel:{default:"Delete"},confirmDelete:{type:Boolean,default:!1},confirmDeleteModalTitle:{default:"Are you sure you want to delete this(these) file(s)?"},confirmDeleteModalConfirmLabel:{default:"Delete"},confirmDeleteModalCancelLabel:{default:"Cancel"},disabled:{type:Boolean,default:!1},disabledTooltip:{},isLoading:{type:Boolean}},{modelValue:{},modelModifiers:{}}),emits:re(["update:modelValue","update:validMessage","update:error","change","deleteFile","acceptTypeError","fileSizeError","maxFilesError"],["update:modelValue"]),setup(a,{expose:n,emit:o}){const t=a,l=o,s=vn(a,"modelValue"),{id:p,accept:m,maxFileSizeMb:d,ariaLabel:i,disabled:u,validMessage:F,error:H}=hn(t),h=U(()=>p.value??`file-upload-${crypto.randomUUID()}`),c=U(()=>Array.isArray(m.value)?m.value.join(","):m.value),{isDragging:N,onChange:f,onDragOver:b,onDragLeave:x,onDrop:w}=aa({acceptTypes:c,maxFileSizeMb:d,enableMultiple:Q(t,"enableMultiple"),maxFiles:Q(t,"maxFiles"),disabled:u,modelValue:s,emitChange:y=>l("change",y),emitAcceptTypeError:()=>l("acceptTypeError"),emitFileSizeError:()=>l("fileSizeError"),emitMaxFilesError:()=>l("maxFilesError")}),tn=U(()=>({for:h.value,class:["av-upload-group",{"av-upload-group--error":H.value,"av-upload-group--valid":F.value,"av-upload-group--disabled":u.value,"drag-over":N.value}],"aria-label":i.value,onDragover:b,onDragleave:x,onDrop:w})),{isDeleteConfirmationOpen:dn,pendingDeleteFiles:ie,onClear:sn,cancelDelete:ln,confirmDelete:rn}=Jn({modelValue:s,confirmDelete:Q(t,"confirmDelete"),fileName:Q(t,"fileName"),emitDeleteFile:y=>l("deleteFile",y),emitValidMessageUpdate:y=>l("update:validMessage",y),emitErrorUpdate:y=>l("update:error",y),emitChange:y=>l("change",y)}),pn={props:t,modelValue:s,realId:h.value,acceptTypes:c,uploadLabelAttrs:tn,onChange:f,onClear:sn};return Nn(on,pn),n({pendingDeleteFilesCount:U(()=>ie.value.length)}),(y,da)=>{const un=Ze;return r(),M(se,null,[Y(un,{content:e(Hn)({disabled:e(u),disabledTooltip:a.disabledTooltip}),disabled:!e(pe)({disabled:e(u),disabledTooltip:a.disabledTooltip}),"force-focusable":e(pe)({disabled:e(u),disabledTooltip:a.disabledTooltip})},{default:A(()=>[Y(Xn),a.compact?(r(),V(Rn,{key:0},{hint:A(()=>[D(y.$slots,"hint",{},void 0,!0)]),_:3})):(r(),V(Wn,{key:1},{left:A(()=>[D(y.$slots,"left",{},void 0,!0)]),hint:A(()=>[D(y.$slots,"hint",{},void 0,!0)]),_:3}))]),_:3},8,["content","disabled","force-focusable"]),Y(Yn,{opened:e(dn),"pending-delete-files":e(ie),onClose:e(ln),onConfirm:e(rn)},kn({_:2},[y.$slots.confirmDeleteModalBody?{name:"default",fn:A(({files:cn})=>[D(y.$slots,"confirmDeleteModalBody",{files:cn},void 0,!0)]),key:"0"}:void 0]),1032,["opened","pending-delete-files","onClose","onConfirm"])],64)}}}),le=J(oe,[["__scopeId","data-v-9810e042"]]);oe.__docgenInfo=Object.assign({displayName:oe.name??oe.__name},{exportName:"default",displayName:"AvFileUpload",type:1,props:[{name:"id",global:!1,default:"undefined",description:`Unique identifier for the file upload component.
If not specified, a random ID is generated.`,tags:[{name:"default",text:"`file-upload-${crypto.randomUUID()}`"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"ariaLabel",global:!1,default:'""',description:"ARIA label for file upload button.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"accept",global:!1,default:"undefined",description:"Accepted file types, specified as a string (like HTML `accept` attribute)\nor an array of strings (which will be transformed into a string).",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | string[] | undefined",schema:{kind:"enum",type:"string | string[] | undefined",schema:["undefined","string",{kind:"array",type:"string[]"}]},declarations:[]},{name:"maxFileSizeMb",global:!1,default:"undefined",description:"Maximum allowed file size in megabytes, or a function returning the limit for a given file.",tags:[{name:"default",text:"undefined"}],required:!1,type:"number | ((file: File) => number | undefined) | undefined",schema:{kind:"enum",type:"number | ((file: File) => number | undefined) | undefined",schema:["undefined","number",{kind:"event",type:"(file: File): number | undefined"}]},declarations:[]},{name:"maxFiles",global:!1,default:"undefined",description:"Maximum number of files allowed (only applies when `enableMultiple` is true).",tags:[{name:"default",text:"undefined"}],required:!1,type:"number | undefined",schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},declarations:[]},{name:"error",global:!1,default:'""',description:"Error message to be displayed in case of upload problem.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"validMessage",global:!1,default:'""',description:"Message indicating that the uploaded file is valid.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"modelValue",global:!1,description:"Array of selected files.",tags:[{name:"default",text:"null"}],required:!1,type:"File[] | null | undefined",schema:{kind:"enum",type:"File[] | null | undefined",schema:["undefined","null",{kind:"array",type:"File[]"}]},declarations:[]},{name:"maxWidth",global:!1,default:'"none"',description:"Max width of the component.",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"title",global:!1,description:"Title of the file upload section.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"description",global:!1,description:"Description of the file upload section.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"deleteButtonLabel",global:!1,default:'"Remove"',description:"Delete button label.",tags:[{name:"default",text:"'Remove'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"fileName",global:!1,default:"undefined",description:"Name of the file to display as default (e.g., for server-persisted uploads).",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"countLabel",global:!1,description:`Label for the file count display. Displayed when multiple files are enabled.
You do not need to include the file count in this label; it will
be automatically prefixed with the number of selected files.`,tags:[{name:"example",text:"'files selected'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"compact",global:!1,default:"false",description:"Display in compact mode with file pills.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"enableMultiple",global:!1,default:"false",description:"Enable multiple file uploads.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"filePillDownloadPrefixLabel",global:!1,default:'"Download"',description:'Prefix for the download button label in AvFilePill. If not provided, the default label will be "Download {name}".',tags:[{name:"default",text:"'Download'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"filePillDeletePrefixLabel",global:!1,default:'"Delete"',description:'Prefix for the delete button label in AvFilePill. If not provided, the default label will be "Delete {name}".',tags:[{name:"default",text:"'Delete'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDelete",global:!1,default:"false",description:"Ask for confirmation before deleting selected files.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"confirmDeleteModalTitle",global:!1,default:'"Are you sure you want to delete this(these) file(s)?"',description:"Title for the confirmation modal when deleting files.",tags:[{name:"default",text:"'Are you sure you want to delete this(these) file(s)?'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDeleteModalConfirmLabel",global:!1,default:'"Delete"',description:"Label for the confirm button in the delete confirmation modal.",tags:[{name:"default",text:"'Delete'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDeleteModalCancelLabel",global:!1,default:'"Cancel"',description:"Label for the cancel button in the delete confirmation modal.",tags:[{name:"default",text:"'Cancel'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"disabled",global:!1,default:"false",description:"Indicates if the element is disabled.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"disabledTooltip",global:!1,description:"Tooltip text to display when the element is disabled.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"isLoading",global:!1,description:"Indicates element loading status.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"change",description:"Event emitted when the selected file(s) change.",tags:[],type:"[payload: File[] | FileList]",signature:'(event: "change", payload: File[] | FileList): void',schema:[{kind:"enum",type:"File[] | FileList",schema:[{kind:"array",type:"File[]"},{kind:"object",type:"FileList"}]}],declarations:[]},{name:"update:modelValue",description:"Event emitted when the model value is updated.",tags:[],type:"[payload: File[] | null]",signature:'(event: "update:modelValue", payload: File[] | null): void',schema:[{kind:"enum",type:"File[] | null",schema:["null",{kind:"array",type:"File[]"}]}],declarations:[]},{name:"update:validMessage",description:"Event emitted when the validMessage is updated.",tags:[],type:"[payload: string | null]",signature:'(event: "update:validMessage", payload: string | null): void',schema:[{kind:"enum",type:"string | null",schema:["null","string"]}],declarations:[]},{name:"update:error",description:"Event emitted when the error is updated.",tags:[],type:"[payload: string | null]",signature:'(event: "update:error", payload: string | null): void',schema:[{kind:"enum",type:"string | null",schema:["null","string"]}],declarations:[]},{name:"deleteFile",description:"Event emitted when a file is deleted.",tags:[],type:"[payload?: number | File | undefined]",signature:'(event: "deleteFile", payload?: number | File | undefined): void',schema:[{kind:"enum",type:"number | File | undefined",schema:["undefined","number",{kind:"object",type:"File"}]}],declarations:[]},{name:"acceptTypeError",description:"Event emitted when a file of wrong type is dropped or selected.",tags:[],type:"[]",signature:'(event: "acceptTypeError"): void',schema:[],declarations:[]},{name:"fileSizeError",description:"Event emitted when a dropped or selected file exceeds the configured size limit.",tags:[],type:"[]",signature:'(event: "fileSizeError"): void',schema:[],declarations:[]},{name:"maxFilesError",description:"Event emitted when the number of files exceeds the configured limit.",tags:[],type:"[]",signature:'(event: "maxFilesError"): void',schema:[],declarations:[]}],slots:[{name:"hint",type:"any[]",description:"Slot for the hint description.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"left",type:"any[]",description:"Slot for the left content.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"confirmDeleteModalBody",type:"[{ files: (File | { name: string; })[]; }]",description:"Slot for the confirm delete modal body.",tags:[],schema:{kind:"array",type:"[{ files: (File | { name: string; })[]; }]"},declarations:[]},{name:"default",type:"any[]",description:"Default slot for global content between the left and right icons.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[{name:"pendingDeleteFilesCount",type:"any",description:"",tags:[],schema:"any",declarations:[]}],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUpload.vue"});const oa="/avenirs-dsav/storybook/assets/profile_banner_placeholder-B4RPbS73.png",qa={title:"Components/Interaction/Files/AvFileUpload",component:le,tags:["autodocs"],argTypes:{ariaLabel:{control:"text"},accept:{control:"text"},maxFileSizeMb:{control:"number"},maxFiles:{control:"number"},error:{control:"text"},validMessage:{control:"text"},disabled:{control:"boolean"},modelValue:{control:"text"},maxWidth:{control:"text"},fileName:{control:"text"},title:{control:"text"},description:{control:"text"},deleteButtonLabel:{control:"text"},confirmDelete:{control:"boolean"},compact:{control:"boolean"},enableMultiple:{control:"boolean"}},args:{ariaLabel:"",accept:"",maxFileSizeMb:void 0,maxFiles:void 0,error:"",validMessage:"",disabled:!1,modelValue:null,maxWidth:"none",fileName:void 0,title:"Upload file",description:"or drag and drop here",deleteButtonLabel:"Delete",confirmDelete:!1,compact:!1,enableMultiple:!1},parameters:{docs:{description:{component:`<h1 class="n1">File uploader - <code>AvFileUpload</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvFileUpload</code> component allows users to upload files by clicking on the file upload area
    or by dragging and dropping files. It supports both single and multiple file uploads, with two display
    variants: default and compact.
  </span>
</p>

<p>
  <span class="b2-regular">
    The component handles file validation, including accepted file types, maximum file size, and maximum
    number of files. Invalid files are discarded, and appropriate error events are emitted.
  </span>
</p>`}}}},v=[new File([],"Document.pdf"),new File([],"text.txt"),new File([],"Image.png"),new File([],"Bitmap.bmp"),new File([],"Image.jpeg"),new File([],"Image.gif"),new File([],"Audio.mp3"),new File([],"Audio.wav"),new File([],"Video.mp4"),new File([],"Video.avi"),new File([],"Application.zip"),new File([],"Video.mov"),new File([],"Spreadsheet.xlsx"),new File([],"Presentation.pptx"),new File([],"Archive.rar"),new File([],"Script.js"),new File([],"Database.db"),new File([],"Vector.svg"),new File([],"Font.ttf"),new File([],"Archive.7z"),new File([],"Compressed.tar.gz"),new File([],"Executable.exe"),new File([],"Script.py"),new File([],"Vector.ai"),new File([],"Vector.eps"),new File([],"Vector.psd"),new File([],"Vector.indd"),new File([],"Vector.cdr"),new File([],"Vector.sketch"),new File([],"Vector.figma")],k=a=>({components:{AvFileUpload:le,AvIcon:G},setup(){return{args:a}},template:`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  `}),E=k.bind({});E.args={};const q=k.bind({});q.args={modelValue:v.slice(0,1)};const C=k.bind({});C.args={enableMultiple:!0,modelValue:v,deleteButtonLabel:"Delete all"};const I=k.bind({});I.args={enableMultiple:!0,countLabel:"files selected",modelValue:v,deleteButtonLabel:"Delete all"};const L=k.bind({});L.args={enableMultiple:!0,maxFiles:v.length,modelValue:v,deleteButtonLabel:"Delete all"};const T=k.bind({});T.args={enableMultiple:!0,maxFiles:v.length,countLabel:`/ ${v.length} files selected`,modelValue:v,deleteButtonLabel:"Delete all"};const P=k.bind({});P.args={enableMultiple:!0,maxFiles:v.length,countLabel:`/ ${v.length} files selected`,modelValue:v,deleteButtonLabel:"Delete all",confirmDelete:!0};const S=k.bind({});S.args={error:"This is an error message"};const $=k.bind({});$.args={modelValue:v.slice(0,1),validMessage:"File uploaded successfully"};const z=k.bind({});z.args={modelValue:v.slice(0,1),validMessage:"File uploaded successfully",error:"The file does not meet the expected format. The file size exceeds the allowed limit. The number of files exceeds the allowed limit."};const ta=a=>({components:{AvFileUpload:le,AvIcon:G},setup(){return{args:a}},template:`
    <AvFileUpload v-bind="args">
      <template #left>
        <img
          :src="args.leftImageSrc"
          alt="banner"
          style="height: 100%; width: 100%; object-fit: cover;"
        >
      </template>

      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  `}),O=ta.bind({});O.args={leftImageSrc:oa};const W=k.bind({});W.args={compact:!0,title:"Attach documents",description:""};const j=k.bind({});j.args={compact:!0,title:"Attach documents",description:"",fileName:"Document.pdf"};const K=k.bind({});K.args={compact:!0,enableMultiple:!0,title:"Attach documents",description:"",fileName:"Document1.pdf",modelValue:v};const Ca=["Default","WithFiles","Multiple","MultipleWithCountLabel","MultipleWithMaxFiles","MultipleWithMaxFilesAndCountLabel","MultipleWithMaxFilesAndCountLabelAndConfirmDelete","Error","Success","SuccessAndError","LeftSlot","Compact","CompactWithFile","CompactMultipleFiles"];var ue,ce,me;E.parameters={...E.parameters,docs:{...(ue=E.parameters)==null?void 0:ue.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(me=(ce=E.parameters)==null?void 0:ce.docs)==null?void 0:me.source}}};var fe,ge,ye;q.parameters={...q.parameters,docs:{...(fe=q.parameters)==null?void 0:fe.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(ye=(ge=q.parameters)==null?void 0:ge.docs)==null?void 0:ye.source}}};var be,ve,he;C.parameters={...C.parameters,docs:{...(be=C.parameters)==null?void 0:be.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(he=(ve=C.parameters)==null?void 0:ve.docs)==null?void 0:he.source}}};var ke,Ne,Ve;I.parameters={...I.parameters,docs:{...(ke=I.parameters)==null?void 0:ke.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Ve=(Ne=I.parameters)==null?void 0:Ne.docs)==null?void 0:Ve.source}}};var Me,Fe,Ae;L.parameters={...L.parameters,docs:{...(Me=L.parameters)==null?void 0:Me.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Ae=(Fe=L.parameters)==null?void 0:Fe.docs)==null?void 0:Ae.source}}};var Ue,He,xe;T.parameters={...T.parameters,docs:{...(Ue=T.parameters)==null?void 0:Ue.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(xe=(He=T.parameters)==null?void 0:He.docs)==null?void 0:xe.source}}};var _e,De,we;P.parameters={...P.parameters,docs:{...(_e=P.parameters)==null?void 0:_e.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(we=(De=P.parameters)==null?void 0:De.docs)==null?void 0:we.source}}};var Re,Be,Ee;S.parameters={...S.parameters,docs:{...(Re=S.parameters)==null?void 0:Re.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Ee=(Be=S.parameters)==null?void 0:Be.docs)==null?void 0:Ee.source}}};var qe,Ce,Ie;$.parameters={...$.parameters,docs:{...(qe=$.parameters)==null?void 0:qe.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Ie=(Ce=$.parameters)==null?void 0:Ce.docs)==null?void 0:Ie.source}}};var Le,Te,Pe;z.parameters={...z.parameters,docs:{...(Le=z.parameters)==null?void 0:Le.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Pe=(Te=z.parameters)==null?void 0:Te.docs)==null?void 0:Pe.source}}};var Se,$e,ze;O.parameters={...O.parameters,docs:{...(Se=O.parameters)==null?void 0:Se.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <template #left>
        <img
          :src="args.leftImageSrc"
          alt="banner"
          style="height: 100%; width: 100%; object-fit: cover;"
        >
      </template>

      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(ze=($e=O.parameters)==null?void 0:$e.docs)==null?void 0:ze.source}}};var Oe,We,je;W.parameters={...W.parameters,docs:{...(Oe=W.parameters)==null?void 0:Oe.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(je=(We=W.parameters)==null?void 0:We.docs)==null?void 0:je.source}}};var Ke,Ye,Ge;j.parameters={...j.parameters,docs:{...(Ke=j.parameters)==null?void 0:Ke.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Ge=(Ye=j.parameters)==null?void 0:Ye.docs)==null?void 0:Ge.source}}};var Xe,Je,Qe;K.parameters={...K.parameters,docs:{...(Xe=K.parameters)==null?void 0:Xe.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvFileUpload v-bind="args">
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>

      <template #hint>
        Text: <span class="caption-bold">5MB • </span>
        Images: <span class="caption-bold">5MB • </span>
        Audio: <span class="caption-bold">5MB • </span>
        Video: <span class="caption-bold">50MB • </span>
        Application: <span class="caption-bold">10MB</span>
      </template>
    </AvFileUpload>
  \`
})`,...(Qe=(Je=K.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};export{W as Compact,K as CompactMultipleFiles,j as CompactWithFile,E as Default,S as Error,O as LeftSlot,C as Multiple,I as MultipleWithCountLabel,L as MultipleWithMaxFiles,T as MultipleWithMaxFilesAndCountLabel,P as MultipleWithMaxFilesAndCountLabelAndConfirmDelete,$ as Success,z as SuccessAndError,q as WithFiles,Ca as __namedExportsOrder,qa as default};
