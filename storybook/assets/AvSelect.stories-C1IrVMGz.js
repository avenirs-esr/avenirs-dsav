import{_ as vn}from"./AvMessage-C2ReTsVd.js";import{A as rn}from"./AvButton-BRt-CVUR.js";import{d as me,q as c,k as I,p as ce,y as un,w as bn,b as cn,j as V,B as kn,Z as Vn,l as t,t as O,X as Q,A as U,m as q,K as pn,s as Nn,a5 as Sn,z as pe,r as M,F as L,E as he,c as h,Y as mn,n as An,v as ye}from"./iframe-CBAvO7kp.js";import{A as Mn}from"./AvList-BFJkMK44.js";import{_ as Hn}from"./AvCheckboxListItem-C3x7SDmP.js";import{_ as Cn}from"./AvRadioButtonListItem-Dzpql6vx.js";import{_ as fe}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{A as qn}from"./AvCheckbox-Bfq-Z5Ao.js";import{A as On}from"./AvInput-Devj_-Se.js";import{b as ve}from"./index-DdIGnWqy.js";import{M as u,I as xn}from"./icons-qgWGmH8l.js";import"./AvIconText-MHR6bW85.js";import"./AvIcon-BpApQMXI.js";import"./icon-path-u9rVYwcY.js";import"./AvTooltip-By0nz2u9.js";import"./use-text-truncation-Bn8Jy8SF.js";import"./string--WCOsvs9.js";import"./preload-helper-ILsKNznc.js";import"./AvNumberIndicator-BYsUml0S.js";import"./utils-BIlgUrNJ.js";import"./AvRadioButton-C3l7SfOx.js";import"./AvFieldsetElement-BAJjPi4T.js";import"./format-Dv6JKX9m.js";function _(e){return"children"in e&&Array.isArray(e.children)}function be(e,s){const n=e.find(d=>_(d)&&d.children.some(o=>String(o.value)===String(s)));return n&&_(n)?{parentId:String(n.id)}:{}}function Rn(e,s){return e.flatMap(d=>_(d)?d.children:[d]).find(d=>String(d.value)===String(s))}function En(e,s){for(const n of e)if(_(n)){const d=n.children.find(o=>String(o.value)===String(s));if(d)return{...d,parentId:String(n.id)}}else if(String(n.value)===String(s))return n}const ae=me({__name:"SelectCollapseOption",props:{option:{},modelValue:{},multiple:{type:Boolean},listId:{},groupId:{}},emits:["update:modelValue","select"],setup(e,{emit:s}){const n=s;function d(o){return{id:o.value.toString(),"aria-label":o.label,label:o.label,icon:o.icon,disabled:o.disabled??!1,"disabled-tooltip":o.disabledTooltip}}return(o,r)=>e.multiple?(c(),I(Hn,ce({key:0},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":e.modelValue,"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[0]||(r[0]=v=>n("update:modelValue",v))}),null,16,["class","model-value","list-id","data-testid","data-group-id"])):(c(),I(Cn,ce({key:1},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":String(e.modelValue[0]),"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[1]||(r[1]=v=>n("update:modelValue",[v])),onSelect:r[2]||(r[2]=v=>n("select"))}),null,16,["class","model-value","list-id","data-testid","data-group-id"]))}}),In=fe(ae,[["__scopeId","data-v-705b210e"]]);ae.__docgenInfo=Object.assign({displayName:ae.name??ae.__name},{exportName:"default",displayName:"SelectCollapseOption",type:1,props:[{name:"option",global:!1,description:"",tags:[],required:!0,type:"AvSelectOption",schema:{kind:"object",type:"AvSelectOption"},declarations:[]},{name:"modelValue",global:!1,description:"",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"multiple",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"listId",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"groupId",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"select",description:"",tags:[],type:"[]",signature:'(event: "select"): void',schema:[],declarations:[]},{name:"update:modelValue",description:"",tags:[],type:"[values: (string | number)[]]",signature:'(event: "update:modelValue", values: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.vue"});function Un(e,s){const n=e.children.filter(o=>!o.disabled),d=new Set(s.map(o=>o.value));return n.length>0&&n.every(o=>d.has(o.value))}function wn(e,s){const n=e.children.filter(r=>!r.disabled),d=new Set(s.map(r=>r.value)),o=n.filter(r=>d.has(r.value));return o.length>0&&o.length<n.length}function Tn(e){return e.children.every(s=>s.disabled)}function Ln(e,s,n){return`${s}-${e.value}-${n?"multiple":"single"}`}function ue(e){return"children"in e&&Array.isArray(e.children)}const $n=["id"],Bn=["id"],Pn={key:0,class:"av-btns-group"},Dn={key:1},Gn={class:"av-row av-justify-between av-align-center av-px-xs av-pt-xs av-pb-xxs"},Wn=["data-group-id"],Fn={key:2},te=me({__name:"SelectCollapse",props:pe({isVisible:{type:Boolean},selected:{},options:{},hint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},id:{},selectAll:{type:Boolean,default:!1},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},noResultLabel:{default:"Pas de résultat"},maxHeight:{},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},teleport:{type:Boolean,default:!1},anchor:{default:null}},{modelValue:{required:!0},modelModifiers:{}}),emits:pe(["close"],["update:modelValue"]),setup(e,{emit:s}){mn(a=>({v27083835:a.maxHeight}));const n=e,d=s,o=h(()=>Array.isArray(n.selected)?n.selected:n.selected?[n.selected]:[]),r=M(null),v=M(null);let N=!1;const S=un(e,"modelValue"),w=M(0),ee=M({});function x(){if(!n.teleport||!n.anchor)return;const{bottom:a,left:l,width:g}=n.anchor.getBoundingClientRect();ee.value={position:"fixed",zIndex:"9999",top:`${a}px`,left:`${l}px`,width:`${g}px`}}ve(window,"scroll",x,{capture:!0,passive:!0}),ve(window,"resize",x,{passive:!0});const k=M("");function T(a){var m;if(N){N=!1;return}const l=a.target,g=r.value&&r.value.$el?r.value.$el:null;g!=null&&g.contains(l)||(m=v.value)!=null&&m.contains(l)||d("close")}function ne(){document.removeEventListener("click",T)}bn(()=>n.isVisible,a=>{a?(x(),An(()=>{N=!0,document.addEventListener("click",T)})):ne()});function R(a,l){if(!l.disabled){if(n.multiple){S.value=a;return}n.required&&a.length===0||(S.value=a.includes(l.value)?[l.value]:[])}}function de(){n.multiple||d("close")}const E=h(()=>{const a=k.value.toLowerCase(),l=[],g=m=>m.label.toLowerCase().includes(a);for(const m of n.options){if(ue(m)){const b=m.children.filter(g);b.length>0&&l.push({...m,children:b});continue}g(m)&&l.push(m)}return l}),H=h(()=>E.value.flatMap(a=>ue(a)?a.children.filter(l=>!l.disabled):a.disabled?[]:[a]));function ie(a,l){if(!n.multiple)return;const g=new Set(S.value),m=a.children.filter(b=>!b.disabled).map(b=>b.value);l.includes(!0)?m.forEach(b=>g.add(b)):m.forEach(b=>g.delete(b)),S.value=Array.from(g)}const i=h(()=>{const a=new Set(o.value.map(l=>l.value));return H.value.length>0&&H.value.every(l=>a.has(l.value))});function p(){if(!n.multiple)return;const a=new Set(S.value);i.value?H.value.forEach(l=>{a.delete(l.value)}):H.value.forEach(l=>{a.add(l.value)}),S.value=Array.from(a)}function A(){n.multiple||d("close")}return cn(ne),(a,l)=>{const g=rn,m=On,b=qn,ge=In,hn=Mn;return c(),I(Sn,{to:"body",disabled:!e.teleport},[e.isVisible?(c(),V("div",{key:0,id:`${e.id}-collapse`,ref_key:"collapse",ref:v,style:Vn([{"--width-host":`${t(w)}px`},t(ee)]),class:"av-select__collapse","data-testid":"av-select-collapse",onKeydown:kn(de,["enter"])},[O("p",{id:`${e.id}-text-hint`,class:"av-sr-only"},Q(e.hint),9,Bn),e.multiple&&e.selectAll?(c(),V("ul",Pn,[O("li",null,[U(g,{name:"select-all",disabled:t(H).length===0,label:e.selectAllLabel[t(i)?1:0],icon:t(i)?t(u).CLOSE_CIRCLE_OUTLINE:t(u).CHECK_CIRCLE_OUTLINE,"data-testid":t(i)?"deselect-all-button":"select-all-button",onClick:p},null,8,["disabled","label","icon","data-testid"])])])):q("",!0),e.search?(c(),V("div",Dn,[U(m,{modelValue:t(k),"onUpdate:modelValue":l[0]||(l[0]=f=>pn(k)?k.value=f:null),"aria-describedby":`${e.id}-text-hint`,"aria-controls":`${e.id}-checkboxes`,"prefix-icon":t(u).MAGNIFY,"aria-live":"polite",placeholder:e.searchPlaceholder,type:"search","data-testid":"av-select-search-input"},null,8,["modelValue","aria-describedby","aria-controls","prefix-icon","placeholder"])])):q("",!0),U(hn,{"background-color":"var(--dialog)",bordered:"","border-color":"var(--stroke)","border-radius":"var(--radius-lg)",size:"xsmall",class:"select-collapse-options-list","data-testid":"av-select-options-list"},{default:Nn(()=>[(c(!0),V(L,null,he(t(E),(f,re)=>(c(),V(L,{key:`${e.id}-option-${re}`},[t(ue)(f)?(c(),V(L,{key:0},[O("div",Gn,[O("span",{class:"av-text-title b2-bold","data-testid":"av-select-group-label","data-group-id":f.id},Q(f.label),9,Wn),e.multiple?(c(),I(b,{key:0,id:`${e.id}-group-${re}`,"model-value":t(Un)(f,t(o))?[!0]:[],name:`${e.id}-group-${re}`,value:!0,small:"",disabled:t(Tn)(f),"aria-checked":t(wn)(f,t(o))?"mixed":void 0,"aria-label":`Sélectionner tout le groupe ${f.label}`,"data-testid":"av-select-group-option","data-group-id":f.id,"onUpdate:modelValue":C=>ie(f,C)},null,8,["id","model-value","name","disabled","aria-checked","aria-label","data-group-id","onUpdate:modelValue"])):q("",!0)]),(c(!0),V(L,null,he(f.children,C=>(c(),I(ge,{key:t(Ln)(C,e.id,e.multiple),option:C,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","group-id":f.id,"onUpdate:modelValue":yn=>R(yn,C),onSelect:A},null,8,["option","model-value","multiple","group-id","onUpdate:modelValue"]))),128))],64)):(c(),I(ge,{key:1,option:f,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","onUpdate:modelValue":C=>R(C,f),onSelect:A},null,8,["option","model-value","multiple","onUpdate:modelValue"]))],64))),128))]),_:1}),t(E).length===0?(c(),V("div",Fn,Q(e.noResultLabel),1)):q("",!0)],44,$n)):q("",!0)],8,["disabled"])}}}),Jn=fe(te,[["__scopeId","data-v-4b27d881"]]);te.__docgenInfo=Object.assign({displayName:te.name??te.__name},{exportName:"default",displayName:"SelectCollapse",type:1,props:[{name:"isVisible",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"selected",global:!1,description:"",tags:[],required:!0,type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:{kind:"enum",type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"options",global:!1,description:"",tags:[],required:!0,type:"AvSelectItem[]",schema:{kind:"array",type:"AvSelectItem[]"},declarations:[]},{name:"hint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"selectAll",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"search",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"noResultLabel",global:!1,default:'"Pas de résultat"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"maxHeight",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"anchor",global:!1,default:"null",description:"",tags:[],required:!1,type:"HTMLElement | null | undefined",schema:{kind:"enum",type:"HTMLElement | null | undefined",schema:["undefined","null",{kind:"object",type:"HTMLElement"}]},declarations:[]},{name:"modelValue",global:!1,description:"Internal model is always an array, including single-select mode.",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: (string | number)[]]",signature:'(event: "update:modelValue", value: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]},{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',schema:[],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.vue"});const Kn=["for"],jn={class:"b2-light"},zn={key:0,class:"required"},Yn={key:1,class:"av-hint-text"},le=me({__name:"AvSelect",props:pe({id:{},hint:{default:""},collapseHint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},label:{},labelVisible:{type:Boolean,default:!0},labelClass:{default:""},options:{default:()=>[]},successMessage:{default:""},errorMessage:{default:""},placeholder:{},dense:{type:Boolean},selectedText:{},selectAll:{type:Boolean,default:!1},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},width:{},height:{},collapseMaxHeight:{},teleport:{type:Boolean,default:!1},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},prefixIcon:{},disabled:{type:Boolean},disabledTooltip:{},isLoading:{type:Boolean}},{modelValue:{default:null},modelModifiers:{}}),emits:["update:modelValue"],setup(e){mn(i=>({a1be5450:i.width,v1b2aeb55:i.height}));const s=un(e,"modelValue"),n=h(()=>e.id??`select-${crypto.randomUUID()}`),d=M(null),o=M(null),r=h(()=>e.errorMessage||e.successMessage),v=h(()=>e.errorMessage?"error":"success"),N=h(()=>(Array.isArray(s.value)?s.value:s.value?[s.value]:[]).map(p=>({...p,...be(e.options,p.value)}))),S=h(()=>N.value.flatMap(({value:i})=>{const p=Rn(e.options,i);return p?[{...p,...be(e.options,p.value)}]:[]})),w=h({get:()=>N.value.map(i=>i.value),set:i=>{const p=i.flatMap(A=>{const a=En(e.options,A);return a?[a]:[]});if(e.multiple){s.value=p;return}s.value=p[0]??null}}),ee=h(()=>{var A;if(N.value.length===0)return e.placeholder;if(e.multiple)return e.selectedText??N.value.map(a=>a.label).join(", ");const i=N.value[0];return((A=e.options.flatMap(a=>_(a)?a.children:[a]).find(a=>String(a.value)===String(i.value)))==null?void 0:A.label)??e.placeholder}),x=h(()=>N.value.length>0),k=M(!1);function T(i){i.key==="Escape"&&R()}function ne(){e.disabled||(k.value=!0,document.addEventListener("keydown",T))}function R(){k.value=!1,E()}function de(){k.value?R():ne()}function E(){document.removeEventListener("keydown",T)}cn(E);const H=h(()=>["av-label",{invisible:!e.labelVisible},e.labelClass]),ie=h(()=>({"--icon-path":`url(${xn.MDI_KEYBOARD_ARROW_DOWN})`}));return(i,p)=>{const A=rn,a=vn;return c(),V(L,null,[O("div",{ref_key:"group",ref:o,class:ye(["av-select-group",{[`av-select-group--${t(v)}`]:t(r)}])},[O("label",{class:ye(t(H)),for:t(n)},[O("span",jn,Q(e.label),1),e.required?(c(),V("span",zn)):q("",!0),e.hint?(c(),V("span",Yn,Q(e.hint),1)):q("",!0)],10,Kn),U(A,ce({id:t(n),ref_key:"host",ref:d,type:"button",variant:"OUTLINED","data-testid":"av-select"},i.$attrs,{label:t(ee),icon:e.prefixIcon,class:["av-select av-justify-between",{"av-select--is-open":t(k),"av-select--dense":e.dense,"av-select--unselected":!t(x),"av-select--selected":t(x)}],disabled:e.disabled,"disabled-tooltip":e.disabledTooltip,"aria-expanded":t(k),"aria-controls":`${t(n)}-collapse`,"no-sentence-case":"",size:e.dense?"MD":"LG",style:t(ie),onClick:de}),null,16,["id","label","icon","disabled","disabled-tooltip","aria-expanded","aria-controls","class","size","style"]),U(Jn,{id:t(n),modelValue:t(w),"onUpdate:modelValue":p[0]||(p[0]=l=>pn(w)?w.value=l:null),hint:e.collapseHint,"is-visible":t(k),"select-all":e.multiple&&e.selectAll,"select-all-label":e.selectAllLabel,search:e.search,"search-placeholder":e.searchPlaceholder,options:e.options,selected:t(S),"max-height":e.collapseMaxHeight,teleport:e.teleport,anchor:t(o),multiple:e.multiple,required:e.required,onClose:R},null,8,["id","modelValue","hint","is-visible","select-all","select-all-label","search","search-placeholder","options","selected","max-height","teleport","anchor","multiple","required"])],2),U(a,{"message-id":`select-${t(v)}-desc-${t(v)}`,type:t(v),message:t(r)},null,8,["message-id","type","message"])],64)}}}),fn=fe(le,[["__scopeId","data-v-2c5a9ea0"]]);le.__docgenInfo=Object.assign({displayName:le.name??le.__name},{exportName:"default",displayName:"AvSelect",type:1,props:[{name:"id",global:!1,description:"Unique id for the select. Used for accessibility.",tags:[{name:"default",text:"select-${crypto.randomUUID()}"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"hint",global:!1,default:'""',description:"Hint for guidance.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseHint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"Screen reader only hint for collapse.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"label",global:!1,description:"Select text label.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"labelVisible",global:!1,default:"true",description:"Whether the label is visible or not.",tags:[{name:"default",text:"true"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"labelClass",global:!1,default:'""',description:"CSS class for the label.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"options",global:!1,default:"[]",description:"Selectable options.",tags:[{name:"default",text:"[]"}],required:!1,type:"AvSelectItem[] | undefined",schema:{kind:"enum",type:"AvSelectItem[] | undefined",schema:["undefined",{kind:"array",type:"AvSelectItem[]"}]},declarations:[]},{name:"successMessage",global:!1,default:'""',description:"If set, display a success message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"errorMessage",global:!1,default:'""',description:"If set, display an error message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"placeholder",global:!1,description:"Placeholder text.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"dense",global:!1,description:"Dense mode.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectedText",global:!1,description:`Displayed text when options are selected in multiple mode.
Fallback to labels from model value joined by a comma.`,tags:[{name:"default",text:"'undefined'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAll",global:!1,default:"false",description:"Displays the select all items button.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"Labels for the select all items button.",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"search",global:!1,default:"false",description:"Displays the search bar.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"Placeholder for the search input.",tags:[{name:"default",text:"'Rechercher...'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"width",global:!1,description:"Fixes the width of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"height",global:!1,description:"Fixes the height of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseMaxHeight",global:!1,description:"Max height of the collapse list of options.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:`Renders the options list in the document body so it is never clipped by a
scrollable or overflow-hidden ancestor.`,tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"Whether multiple options can be selected.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"Whether the select is required.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"prefixIcon",global:!1,description:"Prefix icon for the select.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"disabled",global:!1,description:"Indicates if the element is disabled.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"disabledTooltip",global:!1,description:"Tooltip text to display when the element is disabled.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"isLoading",global:!1,description:"Indicates element loading status.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"modelValue",global:!1,default:"null",description:"",tags:[],required:!1,type:"AvSelectModelValue | undefined",schema:{kind:"enum",type:"AvSelectModelValue | undefined",schema:["undefined","null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: AvSelectModelValue]",signature:'(event: "update:modelValue", value: AvSelectModelValue): void',schema:[{kind:"enum",type:"AvSelectModelValue",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]}],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/AvSelect.vue"});const ba={title:"Components/Interaction/Selects/AvSelect",component:fn,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},dense:{control:"boolean"},multiple:{control:"boolean"},name:{control:"text"},hint:{control:"text"},modelValue:{type:{name:"AvSelectOption[] | AvSelectOption | null",required:!1},control:!1},label:{control:"text"},options:{type:{name:"AvSelectItem[]",required:!0},control:!1},successMessage:{control:"text"},errorMessage:{control:"text"},placeholder:{control:"text",required:!0},selectAll:{control:"boolean"},search:{control:"boolean"},searchPlaceholder:{control:"text"},width:{control:"text"},height:{control:"text"},selectedText:{control:"text"}},args:{options:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2 with a long text"},{value:"3",label:"Choice 3"},{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5"}],placeholder:"Placeholder",required:!1,disabled:!1,multiple:!1,name:"av-select",hint:"",modelValue:null,label:"",successMessage:"",errorMessage:"",dense:!1,selectAll:!1,search:!1,searchPlaceholder:"Rechercher..."},parameters:{docs:{story:{height:"20rem"},description:{component:`<h1 class="n1">Enhanced drop-down list - <code>AvSelect</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvSelect</code> component enables users to select one or multiple options from a custom
    drop-down list, depending on the <code>multiple</code> prop.
  </span>
</p>

<p>
  <span class="b2-regular">
    The component supports flat options and one level of grouped options. Users can search the list.
    In multiple-selection mode, they can select or deselect all visible enabled options and select or
    deselect all enabled options within a group.
  </span>
</p>

<p>
  <span class="b2-regular">
    <strong>Single-selection mode</strong> is enabled when <code>multiple</code> is <code>false</code>.
    <strong>Multiple-selection mode</strong> is enabled when <code>multiple</code> is <code>true</code>.
  </span>
</p>

<p>
  <span class="b2-regular">
    The component supports disabled options, optional tooltips for disabled options, hints, validation
    messages, and configurable dimensions.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<p>
  <span class="b2-regular">
    The <code>AvSelect</code> component consists of:
  </span>
</p>

<ul>
  <li>
    <span class="b2-regular">
      A label, provided by the mandatory <code>label</code> prop.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An optional hint, provided by the <code>hint</code> prop.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      A button displaying the placeholder, the selected option label, or the configured selected text.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      A custom options panel containing:
    </span>
    <ul>
      <li>
        <span class="b2-regular">
          An optional search input.
        </span>
      </li>
      <li>
        <span class="b2-regular">
          An optional select-all button, available in multiple-selection mode.
        </span>
      </li>
      <li>
        <span class="b2-regular">
          Flat options or groups containing child options.
        </span>
      </li>
      <li>
        <span class="b2-regular">
          A group checkbox when grouped options are provided in multiple-selection mode.
        </span>
      </li>
      <li>
        <span class="b2-regular">
          A message when no options match the search.
        </span>
      </li>
    </ul>
  </li>
</ul>

<p>
  <span class="b2-regular">
    Groups support only one nesting level: a group can contain options, but cannot contain other groups.
    Group objects are not included in the selected model; selecting a group selects or deselects its
    enabled child options.
  </span>
</p>`}}}},y=e=>({components:{AvSelect:fn},setup(){return{args:e}},template:`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  `}),gn=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE}],oe=[{id:"group-1",label:"Group 1",children:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}]},{value:"3",label:"Ungrouped choice"},{id:"group-2",label:"Group 2",children:[{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5",disabled:!0,disabledTooltip:"This option is disabled"}]}],se=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE},{value:"6",label:"Choice 6",icon:u.ATTACH_FILE},{value:"7",label:"Choice 7",icon:u.CHAT_ALERT},{value:"8",label:"Choice 8",icon:u.CONTENT_SAVE_OUTLINE},{value:"9",label:"Choice 9",icon:u.ELECTRON_FRAMEWORK},{value:"10",label:"Choice 10",icon:u.IMAGE_OUTLINE}],$=y.bind({});$.args={label:"Select",multiple:!1,modelValue:null};const B=y.bind({});B.args={label:"Multiple select",multiple:!0,modelValue:[]};const P=y.bind({});P.args={dense:!0,label:"Dense Select",multiple:!1,modelValue:null};const D=y.bind({});D.args={dense:!0,label:"Dense Multiple Select",multiple:!0,modelValue:[]};const G=y.bind({});G.args={options:gn,label:"Options with icon",multiple:!1,modelValue:null};const W=y.bind({});W.args={options:gn,label:"Options with icon - multiple",multiple:!0,modelValue:[]};const F=y.bind({});F.args={options:oe,label:"Grouped options",multiple:!1,modelValue:null};const J=y.bind({});J.args={options:oe,label:"Grouped options - multiple",multiple:!0,modelValue:[]};const K=y.bind({});K.args={options:oe,modelValue:{value:"1",label:"Choice 1"},label:"Grouped options with selected value",multiple:!1};const j=y.bind({});j.args={options:oe,modelValue:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}],label:"Grouped options with selected values - multiple",multiple:!0};const z=y.bind({});z.args={options:se,label:"Collapse max height",collapseMaxHeight:"150px",multiple:!1,modelValue:null};const Y=y.bind({});Y.args={options:se,label:"Collapse max height - multiple",collapseMaxHeight:"150px",multiple:!0,modelValue:[]};const X=y.bind({});X.args={options:se,label:"Constrained width",width:"200px",multiple:!1,modelValue:null};const Z=y.bind({});Z.args={options:se,label:"Constrained width - multiple",width:"200px",multiple:!0,modelValue:[]};const ka=["Default","Multiple","Dense","DenseMultiple","OptionsWithIcon","OptionsWithIconMultiple","GroupedOptions","GroupedOptionsMultiple","GroupedOptionsWithSelectedValues","GroupedOptionsWithSelectedValuesMultiple","CollapseMaxHeight","CollapseMaxHeightMultiple","ConstrainedWidth","ConstrainedWidthMultiple"];var ke,Ve,Ne;$.parameters={...$.parameters,docs:{...(ke=$.parameters)==null?void 0:ke.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Ne=(Ve=$.parameters)==null?void 0:Ve.docs)==null?void 0:Ne.source}}};var Se,Ae,Me;B.parameters={...B.parameters,docs:{...(Se=B.parameters)==null?void 0:Se.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Me=(Ae=B.parameters)==null?void 0:Ae.docs)==null?void 0:Me.source}}};var He,Ce,qe;P.parameters={...P.parameters,docs:{...(He=P.parameters)==null?void 0:He.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(qe=(Ce=P.parameters)==null?void 0:Ce.docs)==null?void 0:qe.source}}};var Oe,xe,Re;D.parameters={...D.parameters,docs:{...(Oe=D.parameters)==null?void 0:Oe.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Re=(xe=D.parameters)==null?void 0:xe.docs)==null?void 0:Re.source}}};var Ee,Ie,Ue;G.parameters={...G.parameters,docs:{...(Ee=G.parameters)==null?void 0:Ee.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Ue=(Ie=G.parameters)==null?void 0:Ie.docs)==null?void 0:Ue.source}}};var we,Te,Le;W.parameters={...W.parameters,docs:{...(we=W.parameters)==null?void 0:we.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Le=(Te=W.parameters)==null?void 0:Te.docs)==null?void 0:Le.source}}};var $e,Be,Pe;F.parameters={...F.parameters,docs:{...($e=F.parameters)==null?void 0:$e.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Pe=(Be=F.parameters)==null?void 0:Be.docs)==null?void 0:Pe.source}}};var De,Ge,We;J.parameters={...J.parameters,docs:{...(De=J.parameters)==null?void 0:De.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(We=(Ge=J.parameters)==null?void 0:Ge.docs)==null?void 0:We.source}}};var Fe,Je,Ke;K.parameters={...K.parameters,docs:{...(Fe=K.parameters)==null?void 0:Fe.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Ke=(Je=K.parameters)==null?void 0:Je.docs)==null?void 0:Ke.source}}};var je,ze,Ye;j.parameters={...j.parameters,docs:{...(je=j.parameters)==null?void 0:je.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Ye=(ze=j.parameters)==null?void 0:ze.docs)==null?void 0:Ye.source}}};var Xe,Ze,Qe;z.parameters={...z.parameters,docs:{...(Xe=z.parameters)==null?void 0:Xe.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(Qe=(Ze=z.parameters)==null?void 0:Ze.docs)==null?void 0:Qe.source}}};var _e,en,nn;Y.parameters={...Y.parameters,docs:{...(_e=Y.parameters)==null?void 0:_e.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(nn=(en=Y.parameters)==null?void 0:en.docs)==null?void 0:nn.source}}};var an,tn,ln;X.parameters={...X.parameters,docs:{...(an=X.parameters)==null?void 0:an.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(ln=(tn=X.parameters)==null?void 0:tn.docs)==null?void 0:ln.source}}};var on,sn,dn;Z.parameters={...Z.parameters,docs:{...(on=Z.parameters)==null?void 0:on.docs,source:{originalSource:`args => ({
  components: {
    AvSelect
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  \`
})`,...(dn=(sn=Z.parameters)==null?void 0:sn.docs)==null?void 0:dn.source}}};export{z as CollapseMaxHeight,Y as CollapseMaxHeightMultiple,X as ConstrainedWidth,Z as ConstrainedWidthMultiple,$ as Default,P as Dense,D as DenseMultiple,F as GroupedOptions,J as GroupedOptionsMultiple,K as GroupedOptionsWithSelectedValues,j as GroupedOptionsWithSelectedValuesMultiple,B as Multiple,G as OptionsWithIcon,W as OptionsWithIconMultiple,ka as __namedExportsOrder,ba as default};
