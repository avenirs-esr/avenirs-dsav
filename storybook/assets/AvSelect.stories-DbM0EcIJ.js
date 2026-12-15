import{_ as Hn}from"./AvMessage-JU12ioWz.js";import{A as vn}from"./AvButton-Cf8qTHHv.js";import{d as ge,q as c,k as I,p as me,Q as yn,w as Cn,b as bn,j as V,T as qn,Z as On,l as t,t as O,X as _,S as U,m as q,G as kn,s as xn,a5 as Rn,R as fe,r as M,F as te,z as ye,c as v,Y as Vn,n as En,v as be}from"./iframe-1U8TLv8r.js";import{A as In}from"./AvList-BJtEOUjL.js";import{_ as Un}from"./AvCheckboxListItem-kTDmdDgR.js";import{_ as Tn}from"./AvRadioButtonListItem-KNILxMgE.js";import{_ as he}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{A as wn}from"./AvCheckbox-DPpanWcF.js";import{A as Ln}from"./AvInput-DjSZEsJ3.js";import{b as ke}from"./index-RFHA9mow.js";import{M as u,I as $n}from"./icons-jtJH_2Zt.js";import"./AvIconText-CtU-ODp-.js";import"./AvIcon-C1xyLM64.js";import"./icon-path-u9rVYwcY.js";import"./AvTooltip-Db8sd0Qz.js";import"./use-text-truncation-lGjmAfpp.js";import"./string--WCOsvs9.js";import"./preload-helper-ILsKNznc.js";import"./AvListItem-DlQieZoh.js";import"./AvNumberIndicator-D8cg7fZ5.js";import"./utils-BIlgUrNJ.js";import"./AvRadioButton-BBC2Hn5U.js";import"./AvFieldsetElement-DfkzsH2l.js";import"./format-Dv6JKX9m.js";function ee(e){return"children"in e&&Array.isArray(e.children)}function Ve(e,s){const n=e.find(d=>ee(d)&&d.children.some(o=>String(o.value)===String(s)));return n&&ee(n)?{parentId:String(n.id)}:{}}function Pn(e,s){return e.flatMap(d=>ee(d)?d.children:[d]).find(d=>String(d.value)===String(s))}function Bn(e,s){for(const n of e)if(ee(n)){const d=n.children.find(o=>String(o.value)===String(s));if(d)return{...d,parentId:String(n.id)}}else if(String(n.value)===String(s))return n}const le=ge({__name:"SelectCollapseOption",props:{option:{},modelValue:{},multiple:{type:Boolean},listId:{},groupId:{}},emits:["update:modelValue","select"],setup(e,{emit:s}){const n=s;function d(o){return{id:o.value.toString(),"aria-label":o.label,label:o.label,icon:o.icon,disabled:o.disabled??!1,"disabled-tooltip":o.disabledTooltip}}return(o,r)=>e.multiple?(c(),I(Un,me({key:0},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":e.modelValue,"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[0]||(r[0]=y=>n("update:modelValue",y))}),null,16,["class","model-value","list-id","data-testid","data-group-id"])):(c(),I(Tn,me({key:1},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":String(e.modelValue[0]),"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[1]||(r[1]=y=>n("update:modelValue",[y])),onSelect:r[2]||(r[2]=y=>n("select"))}),null,16,["class","model-value","list-id","data-testid","data-group-id"]))}}),Gn=he(le,[["__scopeId","data-v-705b210e"]]);le.__docgenInfo=Object.assign({displayName:le.name??le.__name},{exportName:"default",displayName:"SelectCollapseOption",type:1,props:[{name:"option",global:!1,description:"",tags:[],required:!0,type:"AvSelectOption",schema:{kind:"object",type:"AvSelectOption"},declarations:[]},{name:"modelValue",global:!1,description:"",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"multiple",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"listId",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"groupId",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[values: (string | number)[]]",signature:'(event: "update:modelValue", values: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]},{name:"select",description:"",tags:[],type:"[]",signature:'(event: "select"): void',schema:[],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.vue"});function Dn(e,s){const n=e.children.filter(o=>!o.disabled),d=new Set(s.map(o=>o.value));return n.length>0&&n.every(o=>d.has(o.value))}function Wn(e,s){const n=e.children.filter(r=>!r.disabled),d=new Set(s.map(r=>r.value)),o=n.filter(r=>d.has(r.value));return o.length>0&&o.length<n.length}function Fn(e){return e.children.every(s=>s.disabled)}function Jn(e,s,n){return`${s}-${e.value}-${n?"multiple":"single"}`}function pe(e){return"children"in e&&Array.isArray(e.children)}const jn=["id"],Kn=["id"],zn={key:0,class:"av-btns-group"},Yn={key:1},Qn={class:"av-row av-justify-between av-align-center av-px-xs av-pt-xs av-pb-xxs"},Xn=["data-group-id"],Zn={key:2},oe=ge({__name:"SelectCollapse",props:fe({isVisible:{type:Boolean},selected:{},options:{},hint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},id:{},selectAll:{type:Boolean,default:!1},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},noResultLabel:{default:"Pas de résultat"},maxHeight:{},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},teleport:{type:Boolean,default:!1},anchor:{default:null}},{modelValue:{required:!0},modelModifiers:{}}),emits:fe(["close"],["update:modelValue"]),setup(e,{emit:s}){Vn(a=>({v27083835:a.maxHeight}));const n=e,d=s,o=v(()=>Array.isArray(n.selected)?n.selected:n.selected?[n.selected]:[]),r=M(null),y=M(null);let N=!1;const S=yn(e,"modelValue"),T=M(0),ne=M({});function x(){if(!n.teleport||!n.anchor)return;const{bottom:a,left:l,width:h}=n.anchor.getBoundingClientRect();ne.value={position:"fixed",zIndex:"9999",top:`${a}px`,left:`${l}px`,width:`${h}px`}}ke(window,"scroll",x,{capture:!0,passive:!0}),ke(window,"resize",x,{passive:!0});const k=M("");function w(a){var f;if(N){N=!1;return}const l=a.target,h=r.value&&r.value.$el?r.value.$el:null;h!=null&&h.contains(l)||(f=y.value)!=null&&f.contains(l)||d("close")}function ae(){document.removeEventListener("click",w)}Cn(()=>n.isVisible,a=>{a?(x(),En(()=>{N=!0,document.addEventListener("click",w)})):ae()});function R(a,l){if(!l.disabled){if(n.multiple){S.value=a;return}n.required&&a.length===0||(S.value=a.includes(l.value)?[l.value]:[])}}function re(){n.multiple||d("close")}const E=v(()=>{const a=k.value.toLowerCase(),l=[],h=f=>f.label.toLowerCase().includes(a);for(const f of n.options){if(pe(f)){const b=f.children.filter(h);b.length>0&&l.push({...f,children:b});continue}h(f)&&l.push(f)}return l}),H=v(()=>E.value.flatMap(a=>pe(a)?a.children.filter(l=>!l.disabled):a.disabled?[]:[a]));function ue(a,l){if(!n.multiple)return;const h=new Set(S.value),f=a.children.filter(b=>!b.disabled).map(b=>b.value);l.includes(!0)?f.forEach(b=>h.add(b)):f.forEach(b=>h.delete(b)),S.value=Array.from(h)}const i=v(()=>{const a=new Set(o.value.map(l=>l.value));return H.value.length>0&&H.value.every(l=>a.has(l.value))});function m(){if(!n.multiple)return;const a=new Set(S.value);i.value?H.value.forEach(l=>{a.delete(l.value)}):H.value.forEach(l=>{a.add(l.value)}),S.value=Array.from(a)}function A(){n.multiple||d("close")}return bn(ae),(a,l)=>{const h=vn,f=Ln,b=wn,ve=Gn,An=In;return c(),I(Rn,{to:"body",disabled:!e.teleport},[e.isVisible?(c(),V("div",{key:0,id:`${e.id}-collapse`,ref_key:"collapse",ref:y,style:On([{"--width-host":`${t(T)}px`},t(ne)]),class:"av-select__collapse","data-testid":"av-select-collapse",onKeydown:qn(re,["enter"])},[O("p",{id:`${e.id}-text-hint`,class:"av-sr-only"},_(e.hint),9,Kn),e.multiple&&e.selectAll?(c(),V("ul",zn,[O("li",null,[U(h,{name:"select-all",disabled:t(H).length===0,label:e.selectAllLabel[t(i)?1:0],icon:t(i)?t(u).CLOSE_CIRCLE_OUTLINE:t(u).CHECK_CIRCLE_OUTLINE,"data-testid":t(i)?"deselect-all-button":"select-all-button",onClick:m},null,8,["disabled","label","icon","data-testid"])])])):q("",!0),e.search?(c(),V("div",Yn,[U(f,{modelValue:t(k),"onUpdate:modelValue":l[0]||(l[0]=g=>kn(k)?k.value=g:null),"aria-describedby":`${e.id}-text-hint`,"aria-controls":`${e.id}-checkboxes`,"prefix-icon":t(u).MAGNIFY,"aria-live":"polite",placeholder:e.searchPlaceholder,type:"search","data-testid":"av-select-search-input"},null,8,["modelValue","aria-describedby","aria-controls","prefix-icon","placeholder"])])):q("",!0),U(An,{"background-color":"var(--dialog)",bordered:"","border-color":"var(--stroke)","border-radius":"var(--radius-lg)",size:"xsmall",class:"select-collapse-options-list","data-testid":"av-select-options-list"},{default:xn(()=>[(c(!0),V(te,null,ye(t(E),(g,ce)=>(c(),V(te,{key:`${e.id}-option-${ce}`},[t(pe)(g)?(c(),V(te,{key:0},[O("div",Qn,[O("span",{class:"av-text-title b2-bold","data-testid":"av-select-group-label","data-group-id":g.id},_(g.label),9,Xn),e.multiple?(c(),I(b,{key:0,id:`${e.id}-group-${ce}`,"model-value":t(Dn)(g,t(o))?[!0]:[],name:`${e.id}-group-${ce}`,value:!0,small:"",disabled:t(Fn)(g),"aria-checked":t(Wn)(g,t(o))?"mixed":void 0,"aria-label":`Sélectionner tout le groupe ${g.label}`,"data-testid":"av-select-group-option","data-group-id":g.id,"onUpdate:modelValue":C=>ue(g,C)},null,8,["id","model-value","name","disabled","aria-checked","aria-label","data-group-id","onUpdate:modelValue"])):q("",!0)]),(c(!0),V(te,null,ye(g.children,C=>(c(),I(ve,{key:t(Jn)(C,e.id,e.multiple),option:C,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","group-id":g.id,"onUpdate:modelValue":Mn=>R(Mn,C),onSelect:A},null,8,["option","model-value","multiple","group-id","onUpdate:modelValue"]))),128))],64)):(c(),I(ve,{key:1,option:g,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","onUpdate:modelValue":C=>R(C,g),onSelect:A},null,8,["option","model-value","multiple","onUpdate:modelValue"]))],64))),128))]),_:1}),t(E).length===0?(c(),V("div",Zn,_(e.noResultLabel),1)):q("",!0)],44,jn)):q("",!0)],8,["disabled"])}}}),_n=he(oe,[["__scopeId","data-v-4b27d881"]]);oe.__docgenInfo=Object.assign({displayName:oe.name??oe.__name},{exportName:"default",displayName:"SelectCollapse",type:1,props:[{name:"isVisible",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"selected",global:!1,description:"",tags:[],required:!0,type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:{kind:"enum",type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"options",global:!1,description:"",tags:[],required:!0,type:"AvSelectItem[]",schema:{kind:"array",type:"AvSelectItem[]"},declarations:[]},{name:"hint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"selectAll",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"search",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"noResultLabel",global:!1,default:'"Pas de résultat"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"maxHeight",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"anchor",global:!1,default:"null",description:"",tags:[],required:!1,type:"HTMLElement | null | undefined",schema:{kind:"enum",type:"HTMLElement | null | undefined",schema:["undefined","null",{kind:"object",type:"HTMLElement"}]},declarations:[]},{name:"modelValue",global:!1,description:"Internal model is always an array, including single-select mode.",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',schema:[],declarations:[]},{name:"update:modelValue",description:"",tags:[],type:"[value: (string | number)[]]",signature:'(event: "update:modelValue", value: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.vue"});const ea={class:"av-col av-gap-xxs av-select"},na=["for"],aa={class:"b2-light"},ta={key:0,class:"required"},la={key:1,class:"av-hint-text"},se=ge({inheritAttrs:!1,__name:"AvSelect",props:fe({id:{},hint:{default:""},collapseHint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},label:{},labelVisible:{type:Boolean,default:!0},labelClass:{default:""},options:{default:()=>[]},successMessage:{default:""},errorMessage:{default:""},placeholder:{},dense:{type:Boolean},selectedText:{},selectAll:{type:Boolean,default:!1},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},width:{},height:{},collapseMaxHeight:{},teleport:{type:Boolean,default:!1},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},prefixIcon:{},disabled:{type:Boolean},disabledTooltip:{},isLoading:{type:Boolean}},{modelValue:{default:null},modelModifiers:{}}),emits:["update:modelValue"],setup(e){Vn(i=>({v6eecb2aa:i.width,v54daa8c3:i.height}));const s=yn(e,"modelValue"),n=v(()=>e.id??`select-${crypto.randomUUID()}`),d=M(null),o=M(null),r=v(()=>e.errorMessage||e.successMessage),y=v(()=>e.errorMessage?"error":"success"),N=v(()=>(Array.isArray(s.value)?s.value:s.value?[s.value]:[]).map(m=>({...m,...Ve(e.options,m.value)}))),S=v(()=>N.value.flatMap(({value:i})=>{const m=Pn(e.options,i);return m?[{...m,...Ve(e.options,m.value)}]:[]})),T=v({get:()=>N.value.map(i=>i.value),set:i=>{const m=i.flatMap(A=>{const a=Bn(e.options,A);return a?[a]:[]});if(e.multiple){s.value=m;return}s.value=m[0]??null}}),ne=v(()=>{var A;if(N.value.length===0)return e.placeholder;if(e.multiple)return e.selectedText??N.value.map(a=>a.label).join(", ");const i=N.value[0];return((A=e.options.flatMap(a=>ee(a)?a.children:[a]).find(a=>String(a.value)===String(i.value)))==null?void 0:A.label)??e.placeholder}),x=v(()=>N.value.length>0),k=M(!1);function w(i){i.key==="Escape"&&R()}function ae(){e.disabled||(k.value=!0,document.addEventListener("keydown",w))}function R(){k.value=!1,E()}function re(){k.value?R():ae()}function E(){document.removeEventListener("keydown",w)}bn(E);const H=v(()=>["av-label",{invisible:!e.labelVisible},e.labelClass]),ue=v(()=>({"--icon-path":`url(${$n.MDI_KEYBOARD_ARROW_DOWN})`}));return(i,m)=>{const A=vn,a=Hn;return c(),V("div",ea,[O("div",{ref_key:"group",ref:o,class:be(["av-select-group",{[`av-select-group--${t(y)}`]:t(r)}])},[O("label",{class:be(t(H)),for:t(n)},[O("span",aa,_(e.label),1),e.required?(c(),V("span",ta)):q("",!0),e.hint?(c(),V("span",la,_(e.hint),1)):q("",!0)],10,na),U(A,me({id:t(n),ref_key:"host",ref:d,type:"button",variant:"OUTLINED","data-testid":"av-select"},i.$attrs,{label:t(ne),icon:e.prefixIcon,class:["av-select av-justify-between",{"av-select--is-open":t(k),"av-select--dense":e.dense,"av-select--unselected":!t(x),"av-select--selected":t(x)}],disabled:e.disabled,"disabled-tooltip":e.disabledTooltip,"aria-expanded":t(k),"aria-controls":`${t(n)}-collapse`,"no-sentence-case":"",size:e.dense?"MD":"LG",style:t(ue),onClick:re}),null,16,["id","label","icon","disabled","disabled-tooltip","aria-expanded","aria-controls","class","size","style"]),U(_n,{id:t(n),modelValue:t(T),"onUpdate:modelValue":m[0]||(m[0]=l=>kn(T)?T.value=l:null),hint:e.collapseHint,"is-visible":t(k),"select-all":e.multiple&&e.selectAll,"select-all-label":e.selectAllLabel,search:e.search,"search-placeholder":e.searchPlaceholder,options:e.options,selected:t(S),"max-height":e.collapseMaxHeight,teleport:e.teleport,anchor:t(o),multiple:e.multiple,required:e.required,onClose:R},null,8,["id","modelValue","hint","is-visible","select-all","select-all-label","search","search-placeholder","options","selected","max-height","teleport","anchor","multiple","required"])],2),U(a,{"message-id":`select-${t(y)}-desc-${t(y)}`,type:t(y),message:t(r)},null,8,["message-id","type","message"])])}}}),Nn=he(se,[["__scopeId","data-v-51e14fe1"]]);se.__docgenInfo=Object.assign({displayName:se.name??se.__name},{exportName:"default",displayName:"AvSelect",type:1,props:[{name:"id",global:!1,description:"Unique id for the select. Used for accessibility.",tags:[{name:"default",text:"select-${crypto.randomUUID()}"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"hint",global:!1,default:'""',description:"Hint for guidance.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseHint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"Screen reader only hint for collapse.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"label",global:!1,description:"Select text label.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"labelVisible",global:!1,default:"true",description:"Whether the label is visible or not.",tags:[{name:"default",text:"true"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"labelClass",global:!1,default:'""',description:"CSS class for the label.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"options",global:!1,default:"[]",description:"Selectable options.",tags:[{name:"default",text:"[]"}],required:!1,type:"AvSelectItem[] | undefined",schema:{kind:"enum",type:"AvSelectItem[] | undefined",schema:["undefined",{kind:"array",type:"AvSelectItem[]"}]},declarations:[]},{name:"successMessage",global:!1,default:'""',description:"If set, display a success message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"errorMessage",global:!1,default:'""',description:"If set, display an error message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"placeholder",global:!1,description:"Placeholder text.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"dense",global:!1,description:"Dense mode.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectedText",global:!1,description:`Displayed text when options are selected in multiple mode.
Fallback to labels from model value joined by a comma.`,tags:[{name:"default",text:"'undefined'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAll",global:!1,default:"false",description:"Displays the select all items button.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"Labels for the select all items button.",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"search",global:!1,default:"false",description:"Displays the search bar.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"Placeholder for the search input.",tags:[{name:"default",text:"'Rechercher...'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"width",global:!1,description:"Fixes the width of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"height",global:!1,description:"Fixes the height of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseMaxHeight",global:!1,description:"Max height of the collapse list of options.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:`Renders the options list in the document body so it is never clipped by a
scrollable or overflow-hidden ancestor.`,tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"Whether multiple options can be selected.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"Whether the select is required.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"prefixIcon",global:!1,description:"Prefix icon for the select.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"disabled",global:!1,description:"Indicates if the element is disabled.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"disabledTooltip",global:!1,description:"Tooltip text to display when the element is disabled.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"isLoading",global:!1,description:"Indicates element loading status.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"modelValue",global:!1,default:"null",description:"",tags:[],required:!1,type:"AvSelectModelValue | undefined",schema:{kind:"enum",type:"AvSelectModelValue | undefined",schema:["undefined","null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: AvSelectModelValue]",signature:'(event: "update:modelValue", value: AvSelectModelValue): void',schema:[{kind:"enum",type:"AvSelectModelValue",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]}],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/AvSelect.vue"});const Oa={title:"Components/Interaction/Selects/AvSelect",component:Nn,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},dense:{control:"boolean"},multiple:{control:"boolean"},name:{control:"text"},hint:{control:"text"},modelValue:{type:{name:"AvSelectOption[] | AvSelectOption | null",required:!1},control:!1},label:{control:"text"},options:{type:{name:"AvSelectItem[]",required:!0},control:!1},successMessage:{control:"text"},errorMessage:{control:"text"},placeholder:{control:"text",required:!0},selectAll:{control:"boolean"},search:{control:"boolean"},searchPlaceholder:{control:"text"},width:{control:"text"},height:{control:"text"},selectedText:{control:"text"}},args:{options:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2 with a long text"},{value:"3",label:"Choice 3"},{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5"}],placeholder:"Placeholder",required:!1,disabled:!1,multiple:!1,name:"av-select",hint:"",modelValue:null,label:"",successMessage:"",errorMessage:"",dense:!1,selectAll:!1,search:!1,searchPlaceholder:"Rechercher..."},parameters:{docs:{story:{height:"20rem"},description:{component:`<h1 class="n1">Enhanced drop-down list - <code>AvSelect</code></h1>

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
</p>`}}}},p=e=>({components:{AvSelect:Nn},setup(){return{args:e}},template:`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  `}),Sn=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE}],de=[{id:"group-1",label:"Group 1",children:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}]},{value:"3",label:"Ungrouped choice"},{id:"group-2",label:"Group 2",children:[{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5",disabled:!0,disabledTooltip:"This option is disabled"}]}],ie=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE},{value:"6",label:"Choice 6",icon:u.ATTACH_FILE},{value:"7",label:"Choice 7",icon:u.CHAT_ALERT},{value:"8",label:"Choice 8",icon:u.CONTENT_SAVE_OUTLINE},{value:"9",label:"Choice 9",icon:u.ELECTRON_FRAMEWORK},{value:"10",label:"Choice 10",icon:u.IMAGE_OUTLINE}],L=p.bind({});L.args={label:"Select",multiple:!1,modelValue:null};const $=p.bind({});$.args={label:"Multiple select",multiple:!0,modelValue:[]};const P=p.bind({});P.args={label:"Error select",multiple:!1,modelValue:null,errorMessage:"This field is required"};const B=p.bind({});B.args={label:"Success select",multiple:!1,modelValue:null,successMessage:"This field is valid"};const G=p.bind({});G.args={dense:!0,label:"Dense Select",multiple:!1,modelValue:null};const D=p.bind({});D.args={dense:!0,label:"Dense Multiple Select",multiple:!0,modelValue:[]};const W=p.bind({});W.args={options:Sn,label:"Options with icon",multiple:!1,modelValue:null};const F=p.bind({});F.args={options:Sn,label:"Options with icon - multiple",multiple:!0,modelValue:[]};const J=p.bind({});J.args={options:de,label:"Grouped options",multiple:!1,modelValue:null};const j=p.bind({});j.args={options:de,label:"Grouped options - multiple",multiple:!0,modelValue:[]};const K=p.bind({});K.args={options:de,modelValue:{value:"1",label:"Choice 1"},label:"Grouped options with selected value",multiple:!1};const z=p.bind({});z.args={options:de,modelValue:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}],label:"Grouped options with selected values - multiple",multiple:!0};const Y=p.bind({});Y.args={options:ie,label:"Collapse max height",collapseMaxHeight:"150px",multiple:!1,modelValue:null};const Q=p.bind({});Q.args={options:ie,label:"Collapse max height - multiple",collapseMaxHeight:"150px",multiple:!0,modelValue:[]};const X=p.bind({});X.args={options:ie,label:"Constrained width",width:"200px",multiple:!1,modelValue:null};const Z=p.bind({});Z.args={options:ie,label:"Constrained width - multiple",width:"200px",multiple:!0,modelValue:[]};const xa=["Default","Multiple","Error","Success","Dense","DenseMultiple","OptionsWithIcon","OptionsWithIconMultiple","GroupedOptions","GroupedOptionsMultiple","GroupedOptionsWithSelectedValues","GroupedOptionsWithSelectedValuesMultiple","CollapseMaxHeight","CollapseMaxHeightMultiple","ConstrainedWidth","ConstrainedWidthMultiple"];var Ne,Se,Ae;L.parameters={...L.parameters,docs:{...(Ne=L.parameters)==null?void 0:Ne.docs,source:{originalSource:`args => ({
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
})`,...(Ae=(Se=L.parameters)==null?void 0:Se.docs)==null?void 0:Ae.source}}};var Me,He,Ce;$.parameters={...$.parameters,docs:{...(Me=$.parameters)==null?void 0:Me.docs,source:{originalSource:`args => ({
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
})`,...(Ce=(He=$.parameters)==null?void 0:He.docs)==null?void 0:Ce.source}}};var qe,Oe,xe;P.parameters={...P.parameters,docs:{...(qe=P.parameters)==null?void 0:qe.docs,source:{originalSource:`args => ({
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
})`,...(xe=(Oe=P.parameters)==null?void 0:Oe.docs)==null?void 0:xe.source}}};var Re,Ee,Ie;B.parameters={...B.parameters,docs:{...(Re=B.parameters)==null?void 0:Re.docs,source:{originalSource:`args => ({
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
})`,...(Ie=(Ee=B.parameters)==null?void 0:Ee.docs)==null?void 0:Ie.source}}};var Ue,Te,we;G.parameters={...G.parameters,docs:{...(Ue=G.parameters)==null?void 0:Ue.docs,source:{originalSource:`args => ({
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
})`,...(we=(Te=G.parameters)==null?void 0:Te.docs)==null?void 0:we.source}}};var Le,$e,Pe;D.parameters={...D.parameters,docs:{...(Le=D.parameters)==null?void 0:Le.docs,source:{originalSource:`args => ({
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
})`,...(Pe=($e=D.parameters)==null?void 0:$e.docs)==null?void 0:Pe.source}}};var Be,Ge,De;W.parameters={...W.parameters,docs:{...(Be=W.parameters)==null?void 0:Be.docs,source:{originalSource:`args => ({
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
})`,...(De=(Ge=W.parameters)==null?void 0:Ge.docs)==null?void 0:De.source}}};var We,Fe,Je;F.parameters={...F.parameters,docs:{...(We=F.parameters)==null?void 0:We.docs,source:{originalSource:`args => ({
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
})`,...(Je=(Fe=F.parameters)==null?void 0:Fe.docs)==null?void 0:Je.source}}};var je,Ke,ze;J.parameters={...J.parameters,docs:{...(je=J.parameters)==null?void 0:je.docs,source:{originalSource:`args => ({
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
})`,...(ze=(Ke=J.parameters)==null?void 0:Ke.docs)==null?void 0:ze.source}}};var Ye,Qe,Xe;j.parameters={...j.parameters,docs:{...(Ye=j.parameters)==null?void 0:Ye.docs,source:{originalSource:`args => ({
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
})`,...(Xe=(Qe=j.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};var Ze,_e,en;K.parameters={...K.parameters,docs:{...(Ze=K.parameters)==null?void 0:Ze.docs,source:{originalSource:`args => ({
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
})`,...(en=(_e=K.parameters)==null?void 0:_e.docs)==null?void 0:en.source}}};var nn,an,tn;z.parameters={...z.parameters,docs:{...(nn=z.parameters)==null?void 0:nn.docs,source:{originalSource:`args => ({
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
})`,...(tn=(an=z.parameters)==null?void 0:an.docs)==null?void 0:tn.source}}};var ln,on,sn;Y.parameters={...Y.parameters,docs:{...(ln=Y.parameters)==null?void 0:ln.docs,source:{originalSource:`args => ({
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
})`,...(sn=(on=Y.parameters)==null?void 0:on.docs)==null?void 0:sn.source}}};var dn,rn,un;Q.parameters={...Q.parameters,docs:{...(dn=Q.parameters)==null?void 0:dn.docs,source:{originalSource:`args => ({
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
})`,...(un=(rn=Q.parameters)==null?void 0:rn.docs)==null?void 0:un.source}}};var cn,pn,mn;X.parameters={...X.parameters,docs:{...(cn=X.parameters)==null?void 0:cn.docs,source:{originalSource:`args => ({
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
})`,...(mn=(pn=X.parameters)==null?void 0:pn.docs)==null?void 0:mn.source}}};var fn,gn,hn;Z.parameters={...Z.parameters,docs:{...(fn=Z.parameters)==null?void 0:fn.docs,source:{originalSource:`args => ({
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
})`,...(hn=(gn=Z.parameters)==null?void 0:gn.docs)==null?void 0:hn.source}}};export{Y as CollapseMaxHeight,Q as CollapseMaxHeightMultiple,X as ConstrainedWidth,Z as ConstrainedWidthMultiple,L as Default,G as Dense,D as DenseMultiple,P as Error,J as GroupedOptions,j as GroupedOptionsMultiple,K as GroupedOptionsWithSelectedValues,z as GroupedOptionsWithSelectedValuesMultiple,$ as Multiple,W as OptionsWithIcon,F as OptionsWithIconMultiple,B as Success,xa as __namedExportsOrder,Oa as default};
