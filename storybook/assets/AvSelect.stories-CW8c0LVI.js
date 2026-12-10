import{_ as Mn}from"./AvMessage-DKcbNGVI.js";import{A as hn}from"./AvButton-8XeCrZsg.js";import{d as ge,q as c,k as I,p as de,y as vn,w as Hn,b as yn,j as V,B as Cn,Z as qn,l as t,t as O,X as _,A as U,m as q,K as bn,s as On,a5 as xn,z as fe,r as M,F as te,E as ye,c as v,Y as kn,n as Rn,v as En}from"./iframe-B5DzLWcy.js";import{A as In}from"./AvList-B7Wje49S.js";import{_ as Un}from"./AvCheckboxListItem-BtJ8_Ly9.js";import{_ as wn}from"./AvRadioButtonListItem-BFrW4cY7.js";import{_ as he}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{A as Tn}from"./AvCheckbox-D10zgGmv.js";import{A as Ln}from"./AvInput-B7majt81.js";import{b as be}from"./index-DCxuPrv2.js";import{M as u,I as $n}from"./icons-qgWGmH8l.js";import"./AvIconText-Dvxe1qdf.js";import"./AvIcon-BDvJwNib.js";import"./icon-path-u9rVYwcY.js";import"./AvTooltip-CVR727hf.js";import"./use-text-truncation-CbnbXWSZ.js";import"./string--WCOsvs9.js";import"./preload-helper-ILsKNznc.js";import"./AvNumberIndicator-Bt-xxcjs.js";import"./utils-BIlgUrNJ.js";import"./AvRadioButton-BJCBnAQH.js";import"./AvFieldsetElement-OUxwD9TJ.js";import"./format-Dv6JKX9m.js";function ee(e){return"children"in e&&Array.isArray(e.children)}function ke(e,s){const n=e.find(d=>ee(d)&&d.children.some(o=>String(o.value)===String(s)));return n&&ee(n)?{parentId:String(n.id)}:{}}function Bn(e,s){return e.flatMap(d=>ee(d)?d.children:[d]).find(d=>String(d.value)===String(s))}function Pn(e,s){for(const n of e)if(ee(n)){const d=n.children.find(o=>String(o.value)===String(s));if(d)return{...d,parentId:String(n.id)}}else if(String(n.value)===String(s))return n}const le=ge({__name:"SelectCollapseOption",props:{option:{},modelValue:{},multiple:{type:Boolean},listId:{},groupId:{}},emits:["update:modelValue","select"],setup(e,{emit:s}){const n=s;function d(o){return{id:o.value.toString(),"aria-label":o.label,label:o.label,icon:o.icon,disabled:o.disabled??!1,"disabled-tooltip":o.disabledTooltip}}return(o,r)=>e.multiple?(c(),I(Un,de({key:0},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":e.modelValue,"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[0]||(r[0]=y=>n("update:modelValue",y))}),null,16,["class","model-value","list-id","data-testid","data-group-id"])):(c(),I(wn,de({key:1},d(e.option),{class:{"ungroup-option":!e.groupId},"model-value":String(e.modelValue[0]),"list-id":e.listId,"data-testid":e.groupId?"av-select-option":"av-select-child-option","data-group-id":e.groupId,"onUpdate:modelValue":r[1]||(r[1]=y=>n("update:modelValue",[y])),onSelect:r[2]||(r[2]=y=>n("select"))}),null,16,["class","model-value","list-id","data-testid","data-group-id"]))}}),Dn=he(le,[["__scopeId","data-v-705b210e"]]);le.__docgenInfo=Object.assign({displayName:le.name??le.__name},{exportName:"default",displayName:"SelectCollapseOption",type:1,props:[{name:"option",global:!1,description:"",tags:[],required:!0,type:"AvSelectOption",schema:{kind:"object",type:"AvSelectOption"},declarations:[]},{name:"modelValue",global:!1,description:"",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"multiple",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"listId",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"groupId",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[values: (string | number)[]]",signature:'(event: "update:modelValue", values: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]},{name:"select",description:"",tags:[],type:"[]",signature:'(event: "select"): void',schema:[],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.vue"});function Gn(e,s){const n=e.children.filter(o=>!o.disabled),d=new Set(s.map(o=>o.value));return n.length>0&&n.every(o=>d.has(o.value))}function Wn(e,s){const n=e.children.filter(r=>!r.disabled),d=new Set(s.map(r=>r.value)),o=n.filter(r=>d.has(r.value));return o.length>0&&o.length<n.length}function Fn(e){return e.children.every(s=>s.disabled)}function Jn(e,s,n){return`${s}-${e.value}-${n?"multiple":"single"}`}function me(e){return"children"in e&&Array.isArray(e.children)}const Kn=["id"],jn=["id"],zn={key:0,class:"av-btns-group"},Yn={key:1},Xn={class:"av-row av-justify-between av-align-center av-px-xs av-pt-xs av-pb-xxs"},Zn=["data-group-id"],Qn={key:2},oe=ge({__name:"SelectCollapse",props:fe({isVisible:{type:Boolean},selected:{},options:{},hint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},id:{},selectAll:{type:Boolean,default:!1},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},noResultLabel:{default:"Pas de résultat"},maxHeight:{},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},teleport:{type:Boolean,default:!1},anchor:{default:null}},{modelValue:{required:!0},modelModifiers:{}}),emits:fe(["close"],["update:modelValue"]),setup(e,{emit:s}){kn(a=>({v27083835:a.maxHeight}));const n=e,d=s,o=v(()=>Array.isArray(n.selected)?n.selected:n.selected?[n.selected]:[]),r=M(null),y=M(null);let N=!1;const S=vn(e,"modelValue"),w=M(0),ne=M({});function x(){if(!n.teleport||!n.anchor)return;const{bottom:a,left:l,width:h}=n.anchor.getBoundingClientRect();ne.value={position:"fixed",zIndex:"9999",top:`${a}px`,left:`${l}px`,width:`${h}px`}}be(window,"scroll",x,{capture:!0,passive:!0}),be(window,"resize",x,{passive:!0});const k=M("");function T(a){var f;if(N){N=!1;return}const l=a.target,h=r.value&&r.value.$el?r.value.$el:null;h!=null&&h.contains(l)||(f=y.value)!=null&&f.contains(l)||d("close")}function ae(){document.removeEventListener("click",T)}Hn(()=>n.isVisible,a=>{a?(x(),Rn(()=>{N=!0,document.addEventListener("click",T)})):ae()});function R(a,l){if(!l.disabled){if(n.multiple){S.value=a;return}n.required&&a.length===0||(S.value=a.includes(l.value)?[l.value]:[])}}function ue(){n.multiple||d("close")}const E=v(()=>{const a=k.value.toLowerCase(),l=[],h=f=>f.label.toLowerCase().includes(a);for(const f of n.options){if(me(f)){const b=f.children.filter(h);b.length>0&&l.push({...f,children:b});continue}h(f)&&l.push(f)}return l}),H=v(()=>E.value.flatMap(a=>me(a)?a.children.filter(l=>!l.disabled):a.disabled?[]:[a]));function ce(a,l){if(!n.multiple)return;const h=new Set(S.value),f=a.children.filter(b=>!b.disabled).map(b=>b.value);l.includes(!0)?f.forEach(b=>h.add(b)):f.forEach(b=>h.delete(b)),S.value=Array.from(h)}const i=v(()=>{const a=new Set(o.value.map(l=>l.value));return H.value.length>0&&H.value.every(l=>a.has(l.value))});function m(){if(!n.multiple)return;const a=new Set(S.value);i.value?H.value.forEach(l=>{a.delete(l.value)}):H.value.forEach(l=>{a.add(l.value)}),S.value=Array.from(a)}function A(){n.multiple||d("close")}return yn(ae),(a,l)=>{const h=hn,f=Ln,b=Tn,ve=Dn,Sn=In;return c(),I(xn,{to:"body",disabled:!e.teleport},[e.isVisible?(c(),V("div",{key:0,id:`${e.id}-collapse`,ref_key:"collapse",ref:y,style:qn([{"--width-host":`${t(w)}px`},t(ne)]),class:"av-select__collapse","data-testid":"av-select-collapse",onKeydown:Cn(ue,["enter"])},[O("p",{id:`${e.id}-text-hint`,class:"av-sr-only"},_(e.hint),9,jn),e.multiple&&e.selectAll?(c(),V("ul",zn,[O("li",null,[U(h,{name:"select-all",disabled:t(H).length===0,label:e.selectAllLabel[t(i)?1:0],icon:t(i)?t(u).CLOSE_CIRCLE_OUTLINE:t(u).CHECK_CIRCLE_OUTLINE,"data-testid":t(i)?"deselect-all-button":"select-all-button",onClick:m},null,8,["disabled","label","icon","data-testid"])])])):q("",!0),e.search?(c(),V("div",Yn,[U(f,{modelValue:t(k),"onUpdate:modelValue":l[0]||(l[0]=g=>bn(k)?k.value=g:null),"aria-describedby":`${e.id}-text-hint`,"aria-controls":`${e.id}-checkboxes`,"prefix-icon":t(u).MAGNIFY,"aria-live":"polite",placeholder:e.searchPlaceholder,type:"search","data-testid":"av-select-search-input"},null,8,["modelValue","aria-describedby","aria-controls","prefix-icon","placeholder"])])):q("",!0),U(Sn,{"background-color":"var(--dialog)",bordered:"","border-color":"var(--stroke)","border-radius":"var(--radius-lg)",size:"xsmall",class:"select-collapse-options-list","data-testid":"av-select-options-list"},{default:On(()=>[(c(!0),V(te,null,ye(t(E),(g,pe)=>(c(),V(te,{key:`${e.id}-option-${pe}`},[t(me)(g)?(c(),V(te,{key:0},[O("div",Xn,[O("span",{class:"av-text-title b2-bold","data-testid":"av-select-group-label","data-group-id":g.id},_(g.label),9,Zn),e.multiple?(c(),I(b,{key:0,id:`${e.id}-group-${pe}`,"model-value":t(Gn)(g,t(o))?[!0]:[],name:`${e.id}-group-${pe}`,value:!0,small:"",disabled:t(Fn)(g),"aria-checked":t(Wn)(g,t(o))?"mixed":void 0,"aria-label":`Sélectionner tout le groupe ${g.label}`,"data-testid":"av-select-group-option","data-group-id":g.id,"onUpdate:modelValue":C=>ce(g,C)},null,8,["id","model-value","name","disabled","aria-checked","aria-label","data-group-id","onUpdate:modelValue"])):q("",!0)]),(c(!0),V(te,null,ye(g.children,C=>(c(),I(ve,{key:t(Jn)(C,e.id,e.multiple),option:C,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","group-id":g.id,"onUpdate:modelValue":An=>R(An,C),onSelect:A},null,8,["option","model-value","multiple","group-id","onUpdate:modelValue"]))),128))],64)):(c(),I(ve,{key:1,option:g,"model-value":S.value,multiple:e.multiple,"list-id":"select-collapse-options-list","onUpdate:modelValue":C=>R(C,g),onSelect:A},null,8,["option","model-value","multiple","onUpdate:modelValue"]))],64))),128))]),_:1}),t(E).length===0?(c(),V("div",Qn,_(e.noResultLabel),1)):q("",!0)],44,Kn)):q("",!0)],8,["disabled"])}}}),_n=he(oe,[["__scopeId","data-v-4b27d881"]]);oe.__docgenInfo=Object.assign({displayName:oe.name??oe.__name},{exportName:"default",displayName:"SelectCollapse",type:1,props:[{name:"isVisible",global:!1,description:"",tags:[],required:!0,type:"boolean",schema:{kind:"enum",type:"boolean",schema:["false","true"]},declarations:[]},{name:"selected",global:!1,description:"",tags:[],required:!0,type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:{kind:"enum",type:"AvSelectSelectedOption | AvSelectSelectedOption[] | null",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"options",global:!1,description:"",tags:[],required:!0,type:"AvSelectItem[]",schema:{kind:"array",type:"AvSelectItem[]"},declarations:[]},{name:"hint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"id",global:!1,description:"",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"selectAll",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"search",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"noResultLabel",global:!1,default:'"Pas de résultat"',description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"maxHeight",global:!1,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"anchor",global:!1,default:"null",description:"",tags:[],required:!1,type:"HTMLElement | null | undefined",schema:{kind:"enum",type:"HTMLElement | null | undefined",schema:["undefined","null",{kind:"object",type:"HTMLElement"}]},declarations:[]},{name:"modelValue",global:!1,description:"Internal model is always an array, including single-select mode.",tags:[],required:!0,type:"(string | number)[]",schema:{kind:"array",type:"(string | number)[]"},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: (string | number)[]]",signature:'(event: "update:modelValue", value: (string | number)[]): void',schema:[{kind:"array",type:"(string | number)[]"}],declarations:[]},{name:"close",description:"",tags:[],type:"[]",signature:'(event: "close"): void',schema:[],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.vue"});const ea={class:"av-col av-gap-xxs av-select"},na=["for"],aa={class:"b2-light"},ta={key:0,class:"required"},la={key:1,class:"av-hint-text"},se=ge({inheritAttrs:!1,__name:"AvSelect",props:fe({id:{},hint:{default:""},collapseHint:{default:"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"},label:{},labelVisible:{type:Boolean,default:!0},labelClass:{default:""},options:{default:()=>[]},successMessage:{default:""},errorMessage:{default:""},placeholder:{},dense:{type:Boolean},selectedText:{},selectAll:{type:Boolean,default:!1},selectAllLabel:{default:()=>["Tout sélectionner","Tout désélectionner"]},search:{type:Boolean,default:!1},searchPlaceholder:{default:"Rechercher..."},width:{},height:{},collapseMaxHeight:{},teleport:{type:Boolean,default:!1},multiple:{type:Boolean,default:!1},required:{type:Boolean,default:!1},prefixIcon:{},disabled:{type:Boolean},disabledTooltip:{},isLoading:{type:Boolean}},{modelValue:{default:null},modelModifiers:{}}),emits:["update:modelValue"],setup(e){kn(i=>({v9fd73976:i.width,v38a90b88:i.height}));const s=vn(e,"modelValue"),n=v(()=>e.id??`select-${crypto.randomUUID()}`),d=M(null),o=M(null),r=v(()=>e.errorMessage||e.successMessage),y=v(()=>e.errorMessage?"error":"success"),N=v(()=>(Array.isArray(s.value)?s.value:s.value?[s.value]:[]).map(m=>({...m,...ke(e.options,m.value)}))),S=v(()=>N.value.flatMap(({value:i})=>{const m=Bn(e.options,i);return m?[{...m,...ke(e.options,m.value)}]:[]})),w=v({get:()=>N.value.map(i=>i.value),set:i=>{const m=i.flatMap(A=>{const a=Pn(e.options,A);return a?[a]:[]});if(e.multiple){s.value=m;return}s.value=m[0]??null}}),ne=v(()=>{var A;if(N.value.length===0)return e.placeholder;if(e.multiple)return e.selectedText??N.value.map(a=>a.label).join(", ");const i=N.value[0];return((A=e.options.flatMap(a=>ee(a)?a.children:[a]).find(a=>String(a.value)===String(i.value)))==null?void 0:A.label)??e.placeholder}),x=v(()=>N.value.length>0),k=M(!1);function T(i){i.key==="Escape"&&R()}function ae(){e.disabled||(k.value=!0,document.addEventListener("keydown",T))}function R(){k.value=!1,E()}function ue(){k.value?R():ae()}function E(){document.removeEventListener("keydown",T)}yn(E);const H=v(()=>["av-label",{invisible:!e.labelVisible},e.labelClass]),ce=v(()=>({"--icon-path":`url(${$n.MDI_KEYBOARD_ARROW_DOWN})`}));return(i,m)=>{const A=hn,a=Mn;return c(),V("div",ea,[O("div",de({ref_key:"group",ref:o},i.$attrs,{class:["av-select-group",{[`av-select-group--${t(y)}`]:t(r)}]}),[O("label",{class:En(t(H)),for:t(n)},[O("span",aa,_(e.label),1),e.required?(c(),V("span",ta)):q("",!0),e.hint?(c(),V("span",la,_(e.hint),1)):q("",!0)],10,na),U(A,de({id:t(n),ref_key:"host",ref:d,type:"button",variant:"OUTLINED","data-testid":"av-select"},i.$attrs,{label:t(ne),icon:e.prefixIcon,class:["av-select av-justify-between",{"av-select--is-open":t(k),"av-select--dense":e.dense,"av-select--unselected":!t(x),"av-select--selected":t(x)}],disabled:e.disabled,"disabled-tooltip":e.disabledTooltip,"aria-expanded":t(k),"aria-controls":`${t(n)}-collapse`,"no-sentence-case":"",size:e.dense?"MD":"LG",style:t(ce),onClick:ue}),null,16,["id","label","icon","disabled","disabled-tooltip","aria-expanded","aria-controls","class","size","style"]),U(_n,{id:t(n),modelValue:t(w),"onUpdate:modelValue":m[0]||(m[0]=l=>bn(w)?w.value=l:null),hint:e.collapseHint,"is-visible":t(k),"select-all":e.multiple&&e.selectAll,"select-all-label":e.selectAllLabel,search:e.search,"search-placeholder":e.searchPlaceholder,options:e.options,selected:t(S),"max-height":e.collapseMaxHeight,teleport:e.teleport,anchor:t(o),multiple:e.multiple,required:e.required,onClose:R},null,8,["id","modelValue","hint","is-visible","select-all","select-all-label","search","search-placeholder","options","selected","max-height","teleport","anchor","multiple","required"])],16),U(a,{"message-id":`select-${t(y)}-desc-${t(y)}`,type:t(y),message:t(r)},null,8,["message-id","type","message"])])}}}),Vn=he(se,[["__scopeId","data-v-6c4b497b"]]);se.__docgenInfo=Object.assign({displayName:se.name??se.__name},{exportName:"default",displayName:"AvSelect",type:1,props:[{name:"id",global:!1,description:"Unique id for the select. Used for accessibility.",tags:[{name:"default",text:"select-${crypto.randomUUID()}"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"hint",global:!1,default:'""',description:"Hint for guidance.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseHint",global:!1,default:'"Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions"',description:"Screen reader only hint for collapse.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"label",global:!1,description:"Select text label.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"labelVisible",global:!1,default:"true",description:"Whether the label is visible or not.",tags:[{name:"default",text:"true"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"labelClass",global:!1,default:'""',description:"CSS class for the label.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"options",global:!1,default:"[]",description:"Selectable options.",tags:[{name:"default",text:"[]"}],required:!1,type:"AvSelectItem[] | undefined",schema:{kind:"enum",type:"AvSelectItem[] | undefined",schema:["undefined",{kind:"array",type:"AvSelectItem[]"}]},declarations:[]},{name:"successMessage",global:!1,default:'""',description:"If set, display a success message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"errorMessage",global:!1,default:'""',description:"If set, display an error message.",tags:[{name:"default",text:"''"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"placeholder",global:!1,description:"Placeholder text.",tags:[],required:!0,type:"string",schema:"string",declarations:[]},{name:"dense",global:!1,description:"Dense mode.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectedText",global:!1,description:`Displayed text when options are selected in multiple mode.
Fallback to labels from model value joined by a comma.`,tags:[{name:"default",text:"'undefined'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"selectAll",global:!1,default:"false",description:"Displays the select all items button.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"selectAllLabel",global:!1,default:'["Tout sélectionner", "Tout désélectionner"]',description:"Labels for the select all items button.",tags:[],required:!1,type:"[string, string] | undefined",schema:{kind:"enum",type:"[string, string] | undefined",schema:["undefined",{kind:"array",type:"[string, string]"}]},declarations:[]},{name:"search",global:!1,default:"false",description:"Displays the search bar.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"searchPlaceholder",global:!1,default:'"Rechercher..."',description:"Placeholder for the search input.",tags:[{name:"default",text:"'Rechercher...'"}],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"width",global:!1,description:"Fixes the width of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"height",global:!1,description:"Fixes the height of the multiselect.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"collapseMaxHeight",global:!1,description:"Max height of the collapse list of options.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"teleport",global:!1,default:"false",description:`Renders the options list in the document body so it is never clipped by a
scrollable or overflow-hidden ancestor.`,tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"multiple",global:!1,default:"false",description:"Whether multiple options can be selected.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"required",global:!1,default:"false",description:"Whether the select is required.",tags:[{name:"default",text:"false"}],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"prefixIcon",global:!1,description:"Prefix icon for the select.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"disabled",global:!1,description:"Indicates if the element is disabled.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"disabledTooltip",global:!1,description:"Tooltip text to display when the element is disabled.",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"isLoading",global:!1,description:"Indicates element loading status.",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"modelValue",global:!1,default:"null",description:"",tags:[],required:!1,type:"AvSelectModelValue | undefined",schema:{kind:"enum",type:"AvSelectModelValue | undefined",schema:["undefined","null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]},declarations:[]},{name:"key",global:!0,description:"",tags:[],required:!1,type:"PropertyKey | undefined",schema:{kind:"enum",type:"PropertyKey | undefined",schema:["undefined","string","number","symbol"]},declarations:[]},{name:"ref",global:!0,description:"",tags:[],required:!1,type:"VNodeRef | undefined",schema:{kind:"enum",type:"VNodeRef | undefined",schema:["undefined","string","Ref<any, any>",{kind:"event",type:"(ref: Element | ComponentPublicInstance<{}, {}, {}, {}, {}, {}, {}, {}, false, ComponentOptionsBase<any, any, any, any, any, any, any, any, any, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions>, ... 4 more ..., any> | null, refs: Record<...>): void"}]},declarations:[]},{name:"ref_for",global:!0,description:"",tags:[],required:!1,type:"boolean | undefined",schema:{kind:"enum",type:"boolean | undefined",schema:["undefined","false","true"]},declarations:[]},{name:"ref_key",global:!0,description:"",tags:[],required:!1,type:"string | undefined",schema:{kind:"enum",type:"string | undefined",schema:["undefined","string"]},declarations:[]},{name:"onVue:beforeMount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:mounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:beforeUpdate",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:updated",global:!0,description:"",tags:[],required:!1,type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:{kind:"enum",type:"VNodeUpdateHook | VNodeUpdateHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>, oldVNode: VNode<RendererNode, RendererElement, { ...; }>): void"},{kind:"array",type:"VNodeUpdateHook[]"}]},declarations:[]},{name:"onVue:beforeUnmount",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"onVue:unmounted",global:!0,description:"",tags:[],required:!1,type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:{kind:"enum",type:"VNodeMountHook | VNodeMountHook[] | undefined",schema:["undefined",{kind:"event",type:"(vnode: VNode<RendererNode, RendererElement, { [key: string]: any; }>): void"},{kind:"array",type:"VNodeMountHook[]"}]},declarations:[]},{name:"class",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]},{name:"style",global:!0,description:"",tags:[],required:!1,type:"unknown",schema:"unknown",declarations:[]}],events:[{name:"update:modelValue",description:"",tags:[],type:"[value: AvSelectModelValue]",signature:'(event: "update:modelValue", value: AvSelectModelValue): void',schema:[{kind:"enum",type:"AvSelectModelValue",schema:["null",{kind:"object",type:"AvSelectSelectedOption"},{kind:"array",type:"AvSelectSelectedOption[]"}]}],declarations:[]}],slots:[],exposed:[],sourceFiles:"/home/runner/work/avenirs-dsav/avenirs-dsav/src/components/interaction/selects/AvSelect/AvSelect.vue"});const qa={title:"Components/Interaction/Selects/AvSelect",component:Vn,tags:["autodocs"],argTypes:{disabled:{control:"boolean"},dense:{control:"boolean"},multiple:{control:"boolean"},name:{control:"text"},hint:{control:"text"},modelValue:{type:{name:"AvSelectOption[] | AvSelectOption | null",required:!1},control:!1},label:{control:"text"},options:{type:{name:"AvSelectItem[]",required:!0},control:!1},successMessage:{control:"text"},errorMessage:{control:"text"},placeholder:{control:"text",required:!0},selectAll:{control:"boolean"},search:{control:"boolean"},searchPlaceholder:{control:"text"},width:{control:"text"},height:{control:"text"},selectedText:{control:"text"}},args:{options:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2 with a long text"},{value:"3",label:"Choice 3"},{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5"}],placeholder:"Placeholder",required:!1,disabled:!1,multiple:!1,name:"av-select",hint:"",modelValue:null,label:"",successMessage:"",errorMessage:"",dense:!1,selectAll:!1,search:!1,searchPlaceholder:"Rechercher..."},parameters:{docs:{story:{height:"20rem"},description:{component:`<h1 class="n1">Enhanced drop-down list - <code>AvSelect</code></h1>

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
</p>`}}}},p=e=>({components:{AvSelect:Vn},setup(){return{args:e}},template:`
    <div class="av-col av-gap-sm">
      <AvSelect v-bind="args" v-model="args.modelValue" />
      <pre>modelValue: {{ JSON.stringify(args.modelValue, null, 2) }}</pre>
    </div>
  `}),Nn=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE}],ie=[{id:"group-1",label:"Group 1",children:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}]},{value:"3",label:"Ungrouped choice"},{id:"group-2",label:"Group 2",children:[{value:"4",label:"Choice 4"},{value:"5",label:"Choice 5",disabled:!0,disabledTooltip:"This option is disabled"}]}],re=[{value:"1",label:"Choice 1",icon:u.ATTACH_FILE},{value:"2",label:"Choice 2",icon:u.CHAT_ALERT},{value:"3",label:"Choice 3",icon:u.CONTENT_SAVE_OUTLINE},{value:"4",label:"Choice 4",icon:u.ELECTRON_FRAMEWORK},{value:"5",label:"Choice 5",icon:u.IMAGE_OUTLINE},{value:"6",label:"Choice 6",icon:u.ATTACH_FILE},{value:"7",label:"Choice 7",icon:u.CHAT_ALERT},{value:"8",label:"Choice 8",icon:u.CONTENT_SAVE_OUTLINE},{value:"9",label:"Choice 9",icon:u.ELECTRON_FRAMEWORK},{value:"10",label:"Choice 10",icon:u.IMAGE_OUTLINE}],L=p.bind({});L.args={label:"Select",multiple:!1,modelValue:null};const $=p.bind({});$.args={label:"Multiple select",multiple:!0,modelValue:[]};const B=p.bind({});B.args={label:"Error select",multiple:!1,modelValue:null,errorMessage:"This field is required"};const P=p.bind({});P.args={label:"Success select",multiple:!1,modelValue:null,successMessage:"This field is valid"};const D=p.bind({});D.args={dense:!0,label:"Dense Select",multiple:!1,modelValue:null};const G=p.bind({});G.args={dense:!0,label:"Dense Multiple Select",multiple:!0,modelValue:[]};const W=p.bind({});W.args={options:Nn,label:"Options with icon",multiple:!1,modelValue:null};const F=p.bind({});F.args={options:Nn,label:"Options with icon - multiple",multiple:!0,modelValue:[]};const J=p.bind({});J.args={options:ie,label:"Grouped options",multiple:!1,modelValue:null};const K=p.bind({});K.args={options:ie,label:"Grouped options - multiple",multiple:!0,modelValue:[]};const j=p.bind({});j.args={options:ie,modelValue:{value:"1",label:"Choice 1"},label:"Grouped options with selected value",multiple:!1};const z=p.bind({});z.args={options:ie,modelValue:[{value:"1",label:"Choice 1"},{value:"2",label:"Choice 2"}],label:"Grouped options with selected values - multiple",multiple:!0};const Y=p.bind({});Y.args={options:re,label:"Collapse max height",collapseMaxHeight:"150px",multiple:!1,modelValue:null};const X=p.bind({});X.args={options:re,label:"Collapse max height - multiple",collapseMaxHeight:"150px",multiple:!0,modelValue:[]};const Z=p.bind({});Z.args={options:re,label:"Constrained width",width:"200px",multiple:!1,modelValue:null};const Q=p.bind({});Q.args={options:re,label:"Constrained width - multiple",width:"200px",multiple:!0,modelValue:[]};const Oa=["Default","Multiple","Error","Success","Dense","DenseMultiple","OptionsWithIcon","OptionsWithIconMultiple","GroupedOptions","GroupedOptionsMultiple","GroupedOptionsWithSelectedValues","GroupedOptionsWithSelectedValuesMultiple","CollapseMaxHeight","CollapseMaxHeightMultiple","ConstrainedWidth","ConstrainedWidthMultiple"];var Ve,Ne,Se;L.parameters={...L.parameters,docs:{...(Ve=L.parameters)==null?void 0:Ve.docs,source:{originalSource:`args => ({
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
})`,...(Se=(Ne=L.parameters)==null?void 0:Ne.docs)==null?void 0:Se.source}}};var Ae,Me,He;$.parameters={...$.parameters,docs:{...(Ae=$.parameters)==null?void 0:Ae.docs,source:{originalSource:`args => ({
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
})`,...(He=(Me=$.parameters)==null?void 0:Me.docs)==null?void 0:He.source}}};var Ce,qe,Oe;B.parameters={...B.parameters,docs:{...(Ce=B.parameters)==null?void 0:Ce.docs,source:{originalSource:`args => ({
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
})`,...(Oe=(qe=B.parameters)==null?void 0:qe.docs)==null?void 0:Oe.source}}};var xe,Re,Ee;P.parameters={...P.parameters,docs:{...(xe=P.parameters)==null?void 0:xe.docs,source:{originalSource:`args => ({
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
})`,...(Ee=(Re=P.parameters)==null?void 0:Re.docs)==null?void 0:Ee.source}}};var Ie,Ue,we;D.parameters={...D.parameters,docs:{...(Ie=D.parameters)==null?void 0:Ie.docs,source:{originalSource:`args => ({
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
})`,...(we=(Ue=D.parameters)==null?void 0:Ue.docs)==null?void 0:we.source}}};var Te,Le,$e;G.parameters={...G.parameters,docs:{...(Te=G.parameters)==null?void 0:Te.docs,source:{originalSource:`args => ({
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
})`,...($e=(Le=G.parameters)==null?void 0:Le.docs)==null?void 0:$e.source}}};var Be,Pe,De;W.parameters={...W.parameters,docs:{...(Be=W.parameters)==null?void 0:Be.docs,source:{originalSource:`args => ({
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
})`,...(De=(Pe=W.parameters)==null?void 0:Pe.docs)==null?void 0:De.source}}};var Ge,We,Fe;F.parameters={...F.parameters,docs:{...(Ge=F.parameters)==null?void 0:Ge.docs,source:{originalSource:`args => ({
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
})`,...(Fe=(We=F.parameters)==null?void 0:We.docs)==null?void 0:Fe.source}}};var Je,Ke,je;J.parameters={...J.parameters,docs:{...(Je=J.parameters)==null?void 0:Je.docs,source:{originalSource:`args => ({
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
})`,...(je=(Ke=J.parameters)==null?void 0:Ke.docs)==null?void 0:je.source}}};var ze,Ye,Xe;K.parameters={...K.parameters,docs:{...(ze=K.parameters)==null?void 0:ze.docs,source:{originalSource:`args => ({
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
})`,...(Xe=(Ye=K.parameters)==null?void 0:Ye.docs)==null?void 0:Xe.source}}};var Ze,Qe,_e;j.parameters={...j.parameters,docs:{...(Ze=j.parameters)==null?void 0:Ze.docs,source:{originalSource:`args => ({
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
})`,...(_e=(Qe=j.parameters)==null?void 0:Qe.docs)==null?void 0:_e.source}}};var en,nn,an;z.parameters={...z.parameters,docs:{...(en=z.parameters)==null?void 0:en.docs,source:{originalSource:`args => ({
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
})`,...(an=(nn=z.parameters)==null?void 0:nn.docs)==null?void 0:an.source}}};var tn,ln,on;Y.parameters={...Y.parameters,docs:{...(tn=Y.parameters)==null?void 0:tn.docs,source:{originalSource:`args => ({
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
})`,...(on=(ln=Y.parameters)==null?void 0:ln.docs)==null?void 0:on.source}}};var sn,dn,rn;X.parameters={...X.parameters,docs:{...(sn=X.parameters)==null?void 0:sn.docs,source:{originalSource:`args => ({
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
})`,...(rn=(dn=X.parameters)==null?void 0:dn.docs)==null?void 0:rn.source}}};var un,cn,pn;Z.parameters={...Z.parameters,docs:{...(un=Z.parameters)==null?void 0:un.docs,source:{originalSource:`args => ({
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
})`,...(pn=(cn=Z.parameters)==null?void 0:cn.docs)==null?void 0:pn.source}}};var mn,fn,gn;Q.parameters={...Q.parameters,docs:{...(mn=Q.parameters)==null?void 0:mn.docs,source:{originalSource:`args => ({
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
})`,...(gn=(fn=Q.parameters)==null?void 0:fn.docs)==null?void 0:gn.source}}};export{Y as CollapseMaxHeight,X as CollapseMaxHeightMultiple,Z as ConstrainedWidth,Q as ConstrainedWidthMultiple,L as Default,D as Dense,G as DenseMultiple,B as Error,J as GroupedOptions,K as GroupedOptionsMultiple,j as GroupedOptionsWithSelectedValues,z as GroupedOptionsWithSelectedValuesMultiple,$ as Multiple,W as OptionsWithIcon,F as OptionsWithIconMultiple,P as Success,Oa as __namedExportsOrder,qa as default};
