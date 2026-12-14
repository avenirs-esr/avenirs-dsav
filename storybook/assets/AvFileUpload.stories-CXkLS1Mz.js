import{A as B}from"./AvIcon-BJwzSY4r.js";import{A as pn}from"./AvTooltip-CQXMpDCH.js";import{O as Vn,d as Z,Y as Fn,l as e,q as p,j as A,t as b,A as J,X as _,p as un,k as V,m as R,x as w,s as H,v as An,G as Un,c as U,r as Q,E as cn,F as ce,n as Hn,y as ge,a4 as xn,w as Rn,U as wn,z as ye,H as ae,V as Dn}from"./iframe-Dy9joZu_.js";import{_ as mn}from"./AvMessage-69pgHtMJ.js";import{M as P}from"./icons-jtJH_2Zt.js";import{_ as ee}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{A as _n}from"./AvButton-BESE0LCK.js";import{u as Pn}from"./use-text-truncation-B3VTdnSn.js";import{A as Bn}from"./AvModal-ilSX6vcf.js";import{A as Cn,g as En}from"./AvFilePill-CW32wON3.js";import{i as be,g as qn}from"./utils-BIlgUrNJ.js";import"./icon-path-u9rVYwcY.js";import"./preload-helper-ILsKNznc.js";import"./AvIconText-CiYCZuYX.js";import"./string--WCOsvs9.js";import"./focus-trap-vue.esm-browser-DvTOBKJS.js";import"./focus-trap.esm-BO0Icfjz.js";import"./AvCancelConfirmButtons-BbaQpz7N.js";import"./AvCheckbox-ZLO9WCyz.js";import"./AvFieldsetElement-IS-PVCJK.js";import"./AvCheckboxesGroup-CA5oHUbm.js";import"./AvFieldset-C5cV46M5.js";import"./AvCheckboxListItem-DXlLB0Kk.js";import"./AvList-DO0HtD8b.js";import"./AvNumberIndicator-fJGk1FxU.js";import"./AvSortableList-CenWSzo2.js";import"./AvCard-dA2qRVFB.js";import"./AvRadioButton-ynbUnaf4.js";import"./AvRadioButtonSet-b3-FxDqZ.js";import"./AvInput-DY6gaMf6.js";import"./format-Dv6JKX9m.js";const fn=Symbol("AvFileUploadContext");function ie(){const a=Vn(fn);if(!a)throw new Error("useFileUploadContext must be used within AvFileUpload component");return a}const Ln={class:"av-compact-upload"},In={class:"b2-regular"},Tn=["id","aria-describedby","disabled","aria-disabled","accept","multiple"],Sn={class:"caption-light"},te=Z({__name:"AvFileUploadCompact",setup(a){Fn(m=>({v4071cdae:e(n).maxWidth}));const{props:n,realId:t,acceptTypes:o,uploadLabelAttrs:i,onChange:s}=ie();return(m,g)=>{const l=mn;return p(),A("div",Ln,[b("label",un(e(i),{class:"av-compact-add-pill av-row av-align-center av-gap-xs av-p-xs av-radius-md av-border-width-sm av-border-style-dashed av-border-stroke"}),[J(B,{size:1.5,name:e(P).ATTACHMENT_PLUS,color:"var(--dark-background-primary1)"},null,8,["name"]),b("span",In,_(e(n).title),1),b("input",{id:e(t),class:"av-upload",type:"file","aria-describedby":e(n).error||e(n).validMessage?`${e(t)}-desc`:"",disabled:e(n).disabled,"aria-disabled":e(n).disabled,accept:e(o),multiple:e(n).enableMultiple,onChange:g[0]||(g[0]=u=>e(s)(u))},null,40,Tn)],16),e(n).validMessage?(p(),V(l,{key:0,type:"success",message:e(n).validMessage},null,8,["message"])):R("",!0),e(n).error?(p(),V(l,{key:1,type:"error",message:e(n).error},null,8,["message"])):R("",!0),b("span",Sn,[w(m.$slots,"hint",{},void 0,!0)])])}}}),$n=ee(te,[["__scopeId","data-v-70602992"]]);te.__docgenInfo=Object.assign({displayName:te.name??te.__name},{exportName:"default",displayName:"AvFileUploadCompact",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[{name:"hint",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadCompact.vue"});const zn={class:"av-default-upload"},On={class:"av-row av-align-center av-gap-xs"},Wn={class:"left-content-container av-row av-align-center av-justify-center av-radius-md"},jn={class:"content-container av-col"},Kn={class:"av-col av-ellipsis-container"},Yn={key:1,class:"av-col av-gap-xxs"},Gn={class:"b2-regular"},Xn={class:"caption-light"},Jn={key:0,class:"b2-bold"},Qn={key:0,class:"av-px-xs"},Zn=["id","aria-describedby","disabled","aria-disabled","accept","multiple"],ea={class:"caption-light"},oe=Z({__name:"AvFileUploadDefault",setup(a){const{props:n,modelValue:t,realId:o,acceptTypes:i,uploadLabelAttrs:s,onChange:m,onClear:g}=ie(),l=U(()=>!!n.fileName||t.value&&t.value.length>0||n.enableMultiple&&t.value&&t.value.length>=(n.maxFiles??1/0)),u=U(()=>n.countLabel?`${(t.value??[]).length} ${n.countLabel}`:""),f=U(()=>n.enableMultiple?n.countLabel?u.value:(t.value??[]).map(h=>h.name).join(", "):n.fileName??(t.value??[]).map(h=>h.name).join(", ")),c=Q(),{isTruncated:F}=Pn(c);return(h,d)=>{const N=mn;return p(),A("div",zn,[(p(),V(Un(e(l)?"div":"label"),un(e(l)?{}:e(s),{class:e(l)?"file-preview-container av-radius-lg av-p-xs":""}),{default:H(()=>[b("div",{class:An(e(l)?"":"file-upload-container av-radius-lg av-p-xs")},[b("div",On,[b("div",Wn,[w(h.$slots,"left",{},()=>[J(B,{size:2.5,name:e(P).ATTACHMENT_PLUS,color:"var(--icon)"},null,8,["name"])],!0)]),b("div",jn,[e(l)?(p(),V(pn,{key:0,content:e(f),disabled:!e(F),"force-focusable":e(F),"full-width":""},{default:H(()=>[b("div",Kn,[b("span",{ref_key:"previewLabelRef",ref:c,class:"b2-bold av-ellipsis"},_(e(f)),513)])]),_:1},8,["content","disabled","force-focusable"])):(p(),A("div",Yn,[b("span",Gn,_(e(n).title),1),b("span",Xn,_(e(n).description),1),(e(t)??[]).length>0&&e(n).countLabel?(p(),A("span",Jn,_(e(u)),1)):R("",!0)])),e(n).validMessage?(p(),V(N,{key:2,id:`${e(o)}-desc`,type:"success",message:e(n).validMessage},null,8,["id","message"])):R("",!0),e(n).error?(p(),V(N,{key:3,id:`${e(o)}-desc`,type:"error",message:e(n).error},null,8,["id","message"])):R("",!0)]),e(n).disabled?R("",!0):(p(),A("div",Qn,[e(l)?(p(),V(_n,{key:0,icon:e(n).enableMultiple?e(P).DELETE_SWEEP_OUTLINE:e(P).TRASH_CAN_OUTLINE,label:e(n).deleteButtonLabel??"Remove","icon-only":"",size:"LG","icon-scale":e(n).enableMultiple?1.9:void 0,onClick:d[0]||(d[0]=()=>e(g)())},null,8,["icon","label","icon-scale"])):(p(),V(B,{key:1,size:1.5,name:e(P).TRAY_UPLOAD,color:"var(--color-primary-text)"},null,8,["name"]))])),e(l)?R("",!0):(p(),A("input",{key:1,id:e(o),class:"av-upload",type:"file","aria-describedby":e(n).error||e(n).validMessage?`${e(o)}-desc`:"",disabled:e(n).disabled,"aria-disabled":e(n).disabled,accept:e(i),multiple:e(n).enableMultiple,onChange:d[1]||(d[1]=y=>e(m)(y))},null,40,Zn))])],2)]),_:3},16,["class"])),b("span",ea,[w(h.$slots,"hint",{},void 0,!0)])])}}}),na=ee(oe,[["__scopeId","data-v-ecbc7aca"]]);oe.__docgenInfo=Object.assign({displayName:oe.name??oe.__name},{exportName:"default",displayName:"AvFileUploadDefault",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[{name:"left",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"hint",type:"any[]",description:"",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadDefault.vue"});const aa={class:"n5"},ta={class:"av-col b2-regular confirm-delete-modal"},le=Z({__name:"AvFileUploadDeleteModal",props:{opened:{type:Boolean},pendingDeleteFiles:{}},emits:["close","confirm"],setup(a){const{props:n}=ie();return(t,o)=>{const i=Bn;return p(),V(i,{opened:a.opened,"close-button-label":e(n).confirmDeleteModalCancelLabel,"confirm-button-label":e(n).confirmDeleteModalConfirmLabel,"confirm-button-icon":e(P).TRASH_CAN_OUTLINE,onClose:o[0]||(o[0]=s=>t.$emit("close")),onConfirm:o[1]||(o[1]=s=>t.$emit("confirm"))},{header:H(()=>[b("span",aa,_(e(n).confirmDeleteModalTitle),1)]),default:H(()=>[w(t.$slots,"default",{files:a.pendingDeleteFiles},()=>[b("div",ta,[b("ul",null,[(p(!0),A(ce,null,cn(a.pendingDeleteFiles,(s,m)=>(p(),A("li",{key:`${s.name}-${m}`},_(s.name),1))),128))])])],!0)]),_:3},8,["opened","close-button-label","confirm-button-label","confirm-button-icon"])}}}),oa=ee(le,[["__scopeId","data-v-9efa2ae4"]]);le.__docgenInfo=Object.assign({displayName:le.name??le.__name},{exportName:"default",displayName:"AvFileUploadDeleteModal",type:1,props:[{name:"opened",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"pendingDeleteFiles",global:!1,description:"",tags:[],required:!0,type:"(File | { name: string; })[]",schema:{kind:"array",type:"(File | { name: string; })[]"},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"confirm",description:"",tags:[],type:"[]",signature:'(event: "confirm"): void',schema:[],declarations:[]},{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',schema:[],declarations:[]}],slots:[{name:"default",type:"[{ files: (File | { name: string; })[]; }]",description:"",tags:[],schema:{kind:"array",type:"[{ files: (File | { name: string; })[]; }]"},declarations:[]}],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadDeleteModal.vue"});const la={key:0,class:"av-compact-files-list av-col av-gap-xxs av-mb-xs"},de=Z({__name:"AvFileUploadFilePills",setup(a){const{props:n,modelValue:t,pendingFileNames:o,onClear:i,onRename:s}=ie(),m=U(()=>{var g;return(g=t.value)!=null&&g.length?t.value.map(l=>({name:l.name,size:l.size,type:En(l.name)})):n.fileName?[{name:n.fileName,size:void 0,type:void 0}]:[]});return(g,l)=>{const u=Cn;return e(m).length>0&&e(n).enableMultiple?(p(),A("div",la,[(p(!0),A(ce,null,cn(e(m),(f,c)=>{var F,h;return p(),V(u,{key:`${f.name}-${c}`,"pending-name":e(o)[c],"onUpdate:pendingName":d=>e(o)[c]=d,name:f.name,size:f.size,type:f.type,renamable:e(n).renamable&&!e(n).disabled&&!!((F=e(t))!=null&&F[c]),"rename-prefix-label":e(n).filePillRenamePrefixLabel,"confirm-rename-label":e(n).filePillConfirmRenameLabel,"cancel-rename-label":e(n).filePillCancelRenameLabel,"rename-input-props":(h=e(n).filePillRenameInputsProps)==null?void 0:h[c],deletable:!e(n).disabled,"download-prefix-label":e(n).filePillDownloadPrefixLabel,"delete-prefix-label":e(n).filePillDeletePrefixLabel,onDelete:()=>{var d;return e(i)((d=e(t))!=null&&d.length?e(t)[c]:c)},"onUpdate:name":d=>e(s)(c,d)},null,8,["pending-name","onUpdate:pendingName","name","size","type","renamable","rename-prefix-label","confirm-rename-label","cancel-rename-label","rename-input-props","deletable","download-prefix-label","delete-prefix-label","onDelete","onUpdate:name"])}),128))])):R("",!0)}}}),da=ee(de,[["__scopeId","data-v-f5606ca9"]]);de.__docgenInfo=Object.assign({displayName:de.name??de.__name},{exportName:"default",displayName:"AvFileUploadFilePills",type:1,props:[{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUploadFilePills.vue"});function sa({modelValue:a,confirmDelete:n,fileName:t,emitDeleteFile:o,emitValidMessageUpdate:i,emitErrorUpdate:s,emitChange:m}){function g(d){if(d!==void 0){const N=typeof d=="number"?(a.value??[]).filter((y,k)=>k!==d):(a.value??[]).filter(y=>y!==d);a.value=N.length>0?N:null}else a.value=null;o(d),i(null),s(null),m([])}const l=Q(!1),u=Q(),f=U(()=>{const d=a.value??[];if(u.value===void 0)return d.length?d:t.value?[{name:t.value}]:[];const N=typeof u.value=="number"?d[u.value]:u.value;return N?[N]:[]});function c(d){if(n.value){u.value=d,l.value=!0;return}g(d)}function F(){l.value=!1,u.value=void 0}function h(){l.value=!1,g(u.value),u.value=void 0}return{isDeleteConfirmationOpen:l,pendingDeleteFiles:f,onClear:c,cancelDelete:F,confirmDelete:h}}function ia({file:a,acceptTypes:n}){return n?n.split(",").map(o=>o.trim().toLowerCase()).some(o=>o.startsWith(".")?a.name.toLowerCase().endsWith(o):o.includes("/")?a.type===o||a.type.startsWith(`${o.split("/")[0]}/`):!1):!0}function ra({file:a,maxFileSizeMb:n}){const t=typeof n=="function"?n(a):n;return t===void 0||t<=0?!0:a.size<=t*1024*1024}function pa({enableMultiple:a,maxFiles:n,currentFilesCount:t}){return a?n===void 0||n<=0?1/0:Math.max(n-t,0):1}function ua({files:a,acceptTypes:n,maxFileSizeMb:t,enableMultiple:o,maxFiles:i,currentFilesCount:s}){const m=[],g=a.filter(f=>ia({file:f,acceptTypes:n}));g.length<a.length&&m.push("acceptTypeError");const l=g.filter(f=>ra({file:f,maxFileSizeMb:t}));l.length<g.length&&m.push("fileSizeError");const u=l.slice(0,pa({enableMultiple:o,maxFiles:i,currentFilesCount:s}));return u.length<l.length&&m.push("maxFilesError"),{toAdd:u,errors:m}}function ca({acceptTypes:a,maxFileSizeMb:n,enableMultiple:t,maxFiles:o,disabled:i,modelValue:s,emitChange:m,emitAcceptTypeError:g,emitFileSizeError:l,emitMaxFilesError:u}){const f=Q(!1);function c(y){var D;const{toAdd:k,errors:x}=ua({files:y,acceptTypes:a.value,maxFileSizeMb:n.value,enableMultiple:t.value,maxFiles:o.value,currentFilesCount:((D=s.value)==null?void 0:D.length)??0});k.length&&(t.value?s.value=[...s.value??[],...k]:s.value=[k[0]],m(k)),x.includes("acceptTypeError")&&g(),x.includes("fileSizeError")&&l(),x.includes("maxFilesError")&&u()}async function F(y){var x,D;if(y.preventDefault(),f.value=!1,i.value||!((D=(x=y.dataTransfer)==null?void 0:x.files)!=null&&D.length))return;const k=Array.from(y.dataTransfer.files);await Hn(),c(k)}function h(y){y.preventDefault(),i.value||(f.value=!0)}function d(){f.value=!1}function N(y){const k=y.target.files;!k||!k.length||c(Array.from(k))}return{isDragging:f,onChange:N,onDragOver:h,onDragLeave:d,onDrop:F}}const se=Z({inheritAttrs:!1,__name:"AvFileUpload",props:ye({id:{default:void 0},ariaLabel:{default:""},accept:{default:void 0},maxFileSizeMb:{type:[Number,Function],default:void 0},maxFiles:{default:void 0},error:{default:""},validMessage:{default:""},modelValue:{},maxWidth:{default:"none"},title:{},description:{},deleteButtonLabel:{default:"Remove"},fileName:{default:void 0},countLabel:{},compact:{type:Boolean,default:!1},enableMultiple:{type:Boolean,default:!1},renamable:{type:Boolean,default:!1},filePillDownloadPrefixLabel:{default:"Download"},filePillRenamePrefixLabel:{default:"Rename"},filePillConfirmRenameLabel:{default:"Confirm"},filePillCancelRenameLabel:{default:"Cancel"},filePillRenameInputsProps:{default:()=>[]},filePillDeletePrefixLabel:{default:"Delete"},confirmDelete:{type:Boolean,default:!1},confirmDeleteModalTitle:{default:"Are you sure you want to delete this(these) file(s)?"},confirmDeleteModalConfirmLabel:{default:"Delete"},confirmDeleteModalCancelLabel:{default:"Cancel"},disabled:{type:Boolean,default:!1},disabledTooltip:{},isLoading:{type:Boolean}},{modelValue:{},modelModifiers:{},pendingFileNames:{default:()=>[]},pendingFileNamesModifiers:{}}),emits:ye(["update:modelValue","update:validMessage","update:error","change","deleteFile","acceptTypeError","fileSizeError","maxFilesError"],["update:modelValue","update:pendingFileNames"]),setup(a,{expose:n,emit:t}){const o=a,i=t,s=ge(a,"modelValue"),m=ge(a,"pendingFileNames"),{id:g,accept:l,maxFileSizeMb:u,ariaLabel:f,disabled:c,validMessage:F,error:h}=xn(o),d=U(()=>g.value??`file-upload-${crypto.randomUUID()}`),N=U(()=>Array.isArray(l.value)?l.value.join(","):l.value),{isDragging:y,onChange:k,onDragOver:x,onDragLeave:D,onDrop:gn}=ca({acceptTypes:N,maxFileSizeMb:u,enableMultiple:ae(o,"enableMultiple"),maxFiles:ae(o,"maxFiles"),disabled:c,modelValue:s,emitChange:r=>i("change",r),emitAcceptTypeError:()=>i("acceptTypeError"),emitFileSizeError:()=>i("fileSizeError"),emitMaxFilesError:()=>i("maxFilesError")}),yn=U(()=>({for:d.value,class:["av-upload-group",{"av-upload-group--error":h.value,"av-upload-group--valid":F.value,"av-upload-group--disabled":c.value,"drag-over":y.value}],"aria-label":f.value,onDragover:x,onDragleave:D,onDrop:gn})),{isDeleteConfirmationOpen:bn,pendingDeleteFiles:me,onClear:vn,cancelDelete:hn,confirmDelete:kn}=sa({modelValue:s,confirmDelete:ae(o,"confirmDelete"),fileName:ae(o,"fileName"),emitDeleteFile:r=>i("deleteFile",r),emitValidMessageUpdate:r=>i("update:validMessage",r),emitErrorUpdate:r=>i("update:error",r),emitChange:r=>i("change",r)}),Nn={props:o,modelValue:s,pendingFileNames:m,realId:d.value,acceptTypes:N,uploadLabelAttrs:yn,onChange:k,onClear:vn,onRename:Mn};Dn(fn,Nn),n({pendingDeleteFilesCount:U(()=>me.value.length)});function Mn(r,ne){var fe;if(!((fe=s.value)!=null&&fe[r]))return;const C=s.value[r],pe=new File([C],ne,{type:C.type,lastModified:C.lastModified}),ue=[...s.value];ue[r]=pe,s.value=ue,i("change",ue)}return Rn(s,r=>{m.value=(r==null?void 0:r.map(ne=>ne.name))??[]},{immediate:!0}),(r,ne)=>{const C=pn;return p(),A(ce,null,[J(C,{content:e(qn)({disabled:e(c),disabledTooltip:a.disabledTooltip}),disabled:!e(be)({disabled:e(c),disabledTooltip:a.disabledTooltip}),"force-focusable":e(be)({disabled:e(c),disabledTooltip:a.disabledTooltip})},{default:H(()=>[J(da),a.compact?(p(),V($n,{key:0},{hint:H(()=>[w(r.$slots,"hint",{},void 0,!0)]),_:3})):(p(),V(na,{key:1},{left:H(()=>[w(r.$slots,"left",{},void 0,!0)]),hint:H(()=>[w(r.$slots,"hint",{},void 0,!0)]),_:3}))]),_:3},8,["content","disabled","force-focusable"]),J(oa,{opened:e(bn),"pending-delete-files":e(me),onClose:e(hn),onConfirm:e(kn)},wn({_:2},[r.$slots.confirmDeleteModalBody?{name:"default",fn:H(({files:pe})=>[w(r.$slots,"confirmDeleteModalBody",{files:pe},void 0,!0)]),key:"0"}:void 0]),1032,["opened","pending-delete-files","onClose","onConfirm"])],64)}}}),re=ee(se,[["__scopeId","data-v-e42d10fe"]]);se.__docgenInfo=Object.assign({displayName:se.name??se.__name},{exportName:"default",displayName:"AvFileUpload",type:1,props:[{name:"id",global:!1,default:"undefined",description:`Unique identifier for the file upload component.
If not specified, a random ID is generated.`,tags:[{name:"default",text:"`file-upload-${crypto.randomUUID()}`"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"ariaLabel",global:!1,default:'""',description:"ARIA label for file upload button.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"accept",global:!1,default:"undefined",description:"Accepted file types, specified as a string (like HTML `accept` attribute)\nor an array of strings (which will be transformed into a string).",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | string[] | undefined",schema:{kind:"enum",type:"string | string[] | undefined",schema:["undefined","string",{kind:"array",type:"string[]"}]},declarations:[]},{name:"maxFileSizeMb",global:!1,default:"undefined",description:"Maximum allowed file size in megabytes, or a function returning the limit for a given file.",tags:[{name:"default",text:"undefined"}],required:!1,type:"number | ((file: File) => number | undefined) | undefined",schema:{kind:"enum",type:"number | ((file: File) => number | undefined) | undefined",schema:["undefined","number",{kind:"event",type:"(file: File): number | undefined"}]},declarations:[]},{name:"maxFiles",global:!1,default:"undefined",description:"Maximum number of files allowed (only applies when `enableMultiple` is true).",tags:[{name:"default",text:"undefined"}],required:!1,type:"number | undefined",schema:{kind:"enum",type:"number | undefined",schema:["undefined","number"]},declarations:[]},{name:"error",global:!1,default:'""',description:"Error message to be displayed in case of upload problem.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"validMessage",global:!1,default:'""',description:"Message indicating that the uploaded file is valid.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"modelValue",global:!1,description:"Array of selected files.",tags:[{name:"default",text:"null"}],required:!1,type:"File[] | null | undefined",schema:{kind:"enum",type:"File[] | null | undefined",schema:["undefined","null",{kind:"array",type:"File[]"}]},declarations:[]},{name:"maxWidth",global:!1,default:'"none"',description:"Max width of the component.",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"title",global:!1,description:"Title of the file upload section.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"description",global:!1,description:"Description of the file upload section.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"deleteButtonLabel",global:!1,default:'"Remove"',description:"Delete button label.",tags:[{name:"default",text:"'Remove'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"fileName",global:!1,default:"undefined",description:"Name of the file to display as default (e.g., for server-persisted uploads).",tags:[{name:"default",text:"undefined"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"countLabel",global:!1,description:`Label for the file count display. Displayed when multiple files are enabled.
You do not need to include the file count in this label; it will
be automatically prefixed with the number of selected files.`,tags:[{name:"example",text:"'files selected'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"compact",global:!1,default:"false",description:"Display in compact mode with file pills.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"enableMultiple",global:!1,default:"false",description:"Enable multiple file uploads.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"renamable",global:!1,default:"false",description:"Whether the file pills should allow renaming.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"filePillDownloadPrefixLabel",global:!1,default:'"Download"',description:'Prefix for the download button label in AvFilePill. If not provided, the default label will be "Download {name}".',tags:[{name:"default",text:"'Download'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"filePillRenamePrefixLabel",global:!1,default:'"Rename"',description:"Prefix for the rename button label in AvFilePill.",tags:[{name:"default",text:"'Rename'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"filePillConfirmRenameLabel",global:!1,default:'"Confirm"',description:"Label for the rename confirmation button in AvFilePill.",tags:[{name:"default",text:"'Confirm'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"filePillCancelRenameLabel",global:!1,default:'"Cancel"',description:"Label for the rename cancellation button in AvFilePill.",tags:[{name:"default",text:"'Cancel'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"filePillRenameInputsProps",global:!1,default:"[]",description:"Props for the rename input field in each AvFilePill.",tags:[],required:!1,type:"AvInputProps[] | undefined",schema:{kind:"enum",type:"AvInputProps[] | undefined",schema:["undefined",{kind:"array",type:"AvInputProps[]"}]},declarations:[]},{name:"filePillDeletePrefixLabel",global:!1,default:'"Delete"',description:'Prefix for the delete button label in AvFilePill. If not provided, the default label will be "Delete {name}".',tags:[{name:"default",text:"'Delete'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDelete",global:!1,default:"false",description:"Ask for confirmation before deleting selected files.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"confirmDeleteModalTitle",global:!1,default:'"Are you sure you want to delete this(these) file(s)?"',description:"Title for the confirmation modal when deleting files.",tags:[{name:"default",text:"'Are you sure you want to delete this(these) file(s)?'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDeleteModalConfirmLabel",global:!1,default:'"Delete"',description:"Label for the confirm button in the delete confirmation modal.",tags:[{name:"default",text:"'Delete'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"confirmDeleteModalCancelLabel",global:!1,default:'"Cancel"',description:"Label for the cancel button in the delete confirmation modal.",tags:[{name:"default",text:"'Cancel'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"disabled",global:!1,default:"false",description:"Indicates if the element is disabled.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"disabledTooltip",global:!1,description:"Tooltip text to display when the element is disabled.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"isLoading",global:!1,description:"Indicates element loading status.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"pendingFileNames",global:!1,default:"[]",description:"",tags:[],required:!1,type:"string[] | undefined",schema:{kind:"enum",type:"string[] | undefined",schema:["undefined",{kind:"array",type:"string[]"}]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"Event emitted when the model value is updated.",tags:[],type:"[payload: File[] | null]",signature:'(event: "update:modelValue", payload: File[] | null): void',schema:[{kind:"enum",type:"File[] | null",schema:["null",{kind:"array",type:"File[]"}]}],declarations:[]},{name:"change",description:"Event emitted when the selected file(s) change.",tags:[],type:"[payload: File[] | FileList]",signature:'(event: "change", payload: File[] | FileList): void',schema:[{kind:"enum",type:"File[] | FileList",schema:[{kind:"array",type:"File[]"},{kind:"object",type:"FileList"}]}],declarations:[]},{name:"update:pendingFileNames",description:"",tags:[],type:"[value: string[]]",signature:'(event: "update:pendingFileNames", value: string[]): void',schema:[{kind:"array",type:"string[]"}],declarations:[]},{name:"update:validMessage",description:"Event emitted when the validMessage is updated.",tags:[],type:"[payload: string | null]",signature:'(event: "update:validMessage", payload: string | null): void',schema:[{kind:"enum",type:"string | null",schema:["null","string"]}],declarations:[]},{name:"update:error",description:"Event emitted when the error is updated.",tags:[],type:"[payload: string | null]",signature:'(event: "update:error", payload: string | null): void',schema:[{kind:"enum",type:"string | null",schema:["null","string"]}],declarations:[]},{name:"deleteFile",description:"Event emitted when a file is deleted.",tags:[],type:"[payload?: number | File | undefined]",signature:'(event: "deleteFile", payload?: number | File | undefined): void',schema:[{kind:"enum",type:"number | File | undefined",schema:["undefined","number",{kind:"object",type:"File"}]}],declarations:[]},{name:"acceptTypeError",description:"Event emitted when a file of wrong type is dropped or selected.",tags:[],type:"[]",signature:'(event: "acceptTypeError"): void',schema:[],declarations:[]},{name:"fileSizeError",description:"Event emitted when a dropped or selected file exceeds the configured size limit.",tags:[],type:"[]",signature:'(event: "fileSizeError"): void',schema:[],declarations:[]},{name:"maxFilesError",description:"Event emitted when the number of files exceeds the configured limit.",tags:[],type:"[]",signature:'(event: "maxFilesError"): void',schema:[],declarations:[]}],slots:[{name:"hint",type:"any[]",description:"Slot for the hint description.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"left",type:"any[]",description:"Slot for the left content.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]},{name:"confirmDeleteModalBody",type:"[{ files: (File | { name: string; })[]; }]",description:"Slot for the confirm delete modal body.",tags:[],schema:{kind:"array",type:"[{ files: (File | { name: string; })[]; }]"},declarations:[]},{name:"default",type:"any[]",description:"Default slot for global content between the left and right icons.",tags:[],schema:{kind:"array",type:"any[]"},declarations:[]}],exposed:[{name:"pendingDeleteFilesCount",type:"any",description:"",tags:[],schema:"any",declarations:[]}],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/files/AvFileUpload/AvFileUpload.vue"});const ma="/avenirs-dsav/storybook/assets/profile_banner_placeholder-B4RPbS73.png",Ka={title:"Components/Interaction/Files/AvFileUpload",component:re,tags:["autodocs"],argTypes:{ariaLabel:{control:"text"},accept:{control:"text"},maxFileSizeMb:{control:"number"},maxFiles:{control:"number"},error:{control:"text"},validMessage:{control:"text"},disabled:{control:"boolean"},modelValue:{control:"text"},maxWidth:{control:"text"},fileName:{control:"text"},title:{control:"text"},description:{control:"text"},deleteButtonLabel:{control:"text"},confirmDelete:{control:"boolean"},compact:{control:"boolean"},enableMultiple:{control:"boolean"},renamable:{control:"boolean"},filePillRenamePrefixLabel:{control:"text"},filePillConfirmRenameLabel:{control:"text"},filePillCancelRenameLabel:{control:"text"}},args:{ariaLabel:"",accept:"",maxFileSizeMb:void 0,maxFiles:void 0,error:"",validMessage:"",disabled:!1,modelValue:null,maxWidth:"none",fileName:void 0,title:"Upload file",description:"or drag and drop here",deleteButtonLabel:"Delete",confirmDelete:!1,compact:!1,enableMultiple:!1,renamable:!1,filePillRenamePrefixLabel:"Rename",filePillConfirmRenameLabel:"Confirm",filePillCancelRenameLabel:"Cancel"},parameters:{docs:{description:{component:`<h1 class="n1">File uploader - <code>AvFileUpload</code></h1>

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
</p>`}}}},v=[new File([],"Document.pdf"),new File([],"text.txt"),new File([],"Image.png"),new File([],"Bitmap.bmp"),new File([],"Image.jpeg"),new File([],"Image.gif"),new File([],"Audio.mp3"),new File([],"Audio.wav"),new File([],"Video.mp4"),new File([],"Video.avi"),new File([],"Application.zip"),new File([],"Video.mov"),new File([],"Spreadsheet.xlsx"),new File([],"Presentation.pptx"),new File([],"Archive.rar"),new File([],"Script.js"),new File([],"Database.db"),new File([],"Vector.svg"),new File([],"Font.ttf"),new File([],"Archive.7z"),new File([],"Compressed.tar.gz"),new File([],"Executable.exe"),new File([],"Script.py"),new File([],"Vector.ai"),new File([],"Vector.eps"),new File([],"Vector.psd"),new File([],"Vector.indd"),new File([],"Vector.cdr"),new File([],"Vector.sketch"),new File([],"Vector.figma")],M=a=>({components:{AvFileUpload:re,AvIcon:B},setup(){return{args:a}},template:`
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
  `}),E=M.bind({});E.args={};const q=M.bind({});q.args={modelValue:v.slice(0,1)};const L=M.bind({});L.args={enableMultiple:!0,modelValue:v,deleteButtonLabel:"Delete all"};const I=M.bind({});I.args={enableMultiple:!0,countLabel:"files selected",modelValue:v,deleteButtonLabel:"Delete all"};const T=M.bind({});T.args={enableMultiple:!0,maxFiles:v.length,modelValue:v,deleteButtonLabel:"Delete all"};const S=M.bind({});S.args={enableMultiple:!0,maxFiles:v.length,countLabel:`/ ${v.length} files selected`,modelValue:v,deleteButtonLabel:"Delete all"};const $=M.bind({});$.args={enableMultiple:!0,maxFiles:v.length,countLabel:`/ ${v.length} files selected`,modelValue:v,deleteButtonLabel:"Delete all",confirmDelete:!0};const fa=a=>({components:{AvFileUpload:re,AvIcon:B},setup(){const n=Q(a.pendingFileNames),t=U(()=>n.value.map(o=>({errorMessage:o.trim()?void 0:"File name is required."})));return{args:a,pendingFileNames:n,filePillRenameInputsProps:t}},template:`
    <AvFileUpload
      v-bind="args"
      v-model:pending-file-names="pendingFileNames"
      :file-pill-rename-inputs-props="filePillRenameInputsProps"
    >
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>
    </AvFileUpload>
  `}),z=fa.bind({});z.args={enableMultiple:!0,renamable:!0,modelValue:v,pendingFileNames:v.map(a=>a.name)};const O=M.bind({});O.args={error:"This is an error message"};const W=M.bind({});W.args={modelValue:v.slice(0,1),validMessage:"File uploaded successfully"};const j=M.bind({});j.args={modelValue:v.slice(0,1),validMessage:"File uploaded successfully",error:"The file does not meet the expected format. The file size exceeds the allowed limit. The number of files exceeds the allowed limit."};const ga=a=>({components:{AvFileUpload:re,AvIcon:B},setup(){return{args:a}},template:`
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
  `}),K=ga.bind({});K.args={leftImageSrc:ma};const Y=M.bind({});Y.args={compact:!0,title:"Attach documents",description:""};const G=M.bind({});G.args={compact:!0,title:"Attach documents",description:"",fileName:"Document.pdf"};const X=M.bind({});X.args={compact:!0,enableMultiple:!0,title:"Attach documents",description:"",fileName:"Document1.pdf",modelValue:v};const Ya=["Default","WithFiles","Multiple","MultipleWithCountLabel","MultipleWithMaxFiles","MultipleWithMaxFilesAndCountLabel","MultipleWithMaxFilesAndCountLabelAndConfirmDelete","MultipleRenamable","Error","Success","SuccessAndError","LeftSlot","Compact","CompactWithFile","CompactMultipleFiles"];var ve,he,ke;E.parameters={...E.parameters,docs:{...(ve=E.parameters)==null?void 0:ve.docs,source:{originalSource:`args => ({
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
})`,...(ke=(he=E.parameters)==null?void 0:he.docs)==null?void 0:ke.source}}};var Ne,Me,Ve;q.parameters={...q.parameters,docs:{...(Ne=q.parameters)==null?void 0:Ne.docs,source:{originalSource:`args => ({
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
})`,...(Ve=(Me=q.parameters)==null?void 0:Me.docs)==null?void 0:Ve.source}}};var Fe,Ae,Ue;L.parameters={...L.parameters,docs:{...(Fe=L.parameters)==null?void 0:Fe.docs,source:{originalSource:`args => ({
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
})`,...(Ue=(Ae=L.parameters)==null?void 0:Ae.docs)==null?void 0:Ue.source}}};var He,xe,Re;I.parameters={...I.parameters,docs:{...(He=I.parameters)==null?void 0:He.docs,source:{originalSource:`args => ({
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
})`,...(Re=(xe=I.parameters)==null?void 0:xe.docs)==null?void 0:Re.source}}};var we,De,_e;T.parameters={...T.parameters,docs:{...(we=T.parameters)==null?void 0:we.docs,source:{originalSource:`args => ({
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
})`,...(_e=(De=T.parameters)==null?void 0:De.docs)==null?void 0:_e.source}}};var Pe,Be,Ce;S.parameters={...S.parameters,docs:{...(Pe=S.parameters)==null?void 0:Pe.docs,source:{originalSource:`args => ({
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
})`,...(Ce=(Be=S.parameters)==null?void 0:Be.docs)==null?void 0:Ce.source}}};var Ee,qe,Le;$.parameters={...$.parameters,docs:{...(Ee=$.parameters)==null?void 0:Ee.docs,source:{originalSource:`args => ({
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
})`,...(Le=(qe=$.parameters)==null?void 0:qe.docs)==null?void 0:Le.source}}};var Ie,Te,Se;z.parameters={...z.parameters,docs:{...(Ie=z.parameters)==null?void 0:Ie.docs,source:{originalSource:`args => ({
  components: {
    AvFileUpload,
    AvIcon
  },
  setup() {
    const pendingFileNames = ref(args.pendingFileNames);
    const filePillRenameInputsProps = computed(() => pendingFileNames.value.map(name => ({
      errorMessage: name.trim() ? undefined : 'File name is required.'
    })));
    return {
      args,
      pendingFileNames,
      filePillRenameInputsProps
    };
  },
  template: \`
    <AvFileUpload
      v-bind="args"
      v-model:pending-file-names="pendingFileNames"
      :file-pill-rename-inputs-props="filePillRenameInputsProps"
    >
      <span class="b2-regular">Upload file</span>
      <span class="b2-bold">PDF format</span>
      <span class="caption-regular">or drag and drop here</span>
    </AvFileUpload>
  \`
})`,...(Se=(Te=z.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var $e,ze,Oe;O.parameters={...O.parameters,docs:{...($e=O.parameters)==null?void 0:$e.docs,source:{originalSource:`args => ({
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
})`,...(Oe=(ze=O.parameters)==null?void 0:ze.docs)==null?void 0:Oe.source}}};var We,je,Ke;W.parameters={...W.parameters,docs:{...(We=W.parameters)==null?void 0:We.docs,source:{originalSource:`args => ({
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
})`,...(Ke=(je=W.parameters)==null?void 0:je.docs)==null?void 0:Ke.source}}};var Ye,Ge,Xe;j.parameters={...j.parameters,docs:{...(Ye=j.parameters)==null?void 0:Ye.docs,source:{originalSource:`args => ({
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
})`,...(Xe=(Ge=j.parameters)==null?void 0:Ge.docs)==null?void 0:Xe.source}}};var Je,Qe,Ze;K.parameters={...K.parameters,docs:{...(Je=K.parameters)==null?void 0:Je.docs,source:{originalSource:`args => ({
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
})`,...(Ze=(Qe=K.parameters)==null?void 0:Qe.docs)==null?void 0:Ze.source}}};var en,nn,an;Y.parameters={...Y.parameters,docs:{...(en=Y.parameters)==null?void 0:en.docs,source:{originalSource:`args => ({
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
})`,...(an=(nn=Y.parameters)==null?void 0:nn.docs)==null?void 0:an.source}}};var tn,on,ln;G.parameters={...G.parameters,docs:{...(tn=G.parameters)==null?void 0:tn.docs,source:{originalSource:`args => ({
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
})`,...(ln=(on=G.parameters)==null?void 0:on.docs)==null?void 0:ln.source}}};var dn,sn,rn;X.parameters={...X.parameters,docs:{...(dn=X.parameters)==null?void 0:dn.docs,source:{originalSource:`args => ({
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
})`,...(rn=(sn=X.parameters)==null?void 0:sn.docs)==null?void 0:rn.source}}};export{Y as Compact,X as CompactMultipleFiles,G as CompactWithFile,E as Default,O as Error,K as LeftSlot,L as Multiple,z as MultipleRenamable,I as MultipleWithCountLabel,T as MultipleWithMaxFiles,S as MultipleWithMaxFilesAndCountLabel,$ as MultipleWithMaxFilesAndCountLabelAndConfirmDelete,W as Success,j as SuccessAndError,q as WithFiles,Ya as __namedExportsOrder,Ka as default};
