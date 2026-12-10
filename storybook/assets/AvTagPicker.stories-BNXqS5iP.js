import{_ as g}from"./AvTagPicker-CjTp-UHJ.js";import"./iframe-Cvhle3Yw.js";import"./preload-helper-ILsKNznc.js";import"./AvTag-CmQNcbwS.js";import"./AvIcon-Ckzvv1ni.js";import"./icon-path-u9rVYwcY.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./AvTooltip-GXyoONkC.js";import"./utils-BIlgUrNJ.js";import"./icons-qgWGmH8l.js";const C={title:"Components/Interaction/Pickers/AvTagPicker",component:g,tags:["autodocs"],argTypes:{options:{type:{name:"AvTagPickerOption[]",required:!0},control:!1},label:{type:{name:"string"},control:"text"},labelTypographyClass:{type:{name:"string"},control:"text"},multiple:{type:{name:"boolean"},control:"boolean"},flexFill:{type:{name:"boolean"},control:"boolean"},selected:{type:{name:"AvTagPickerOption | AvTagPickerOption[]"},control:!1},handleSelectChange:{type:{name:"function",required:!0},control:!1,action:"select-change"}},args:{label:"Pick:"},parameters:{docs:{description:{component:`<h1 class="n1">Tag picker - <code>AvTagPicker</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvTagPicker</code> is a Vue component enabling a user to select an element from a given set.
    Selectable elements consist of tag components.
  </span>
</p>

<p>
  <span class="b2-regular">
    The tag list provides a list of options from which the user can choose.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<p><span class="b2-regular">Buttons consist of :</span></p>

<ul>
  <li>
    <span class="b2-regular">
      A label - mandatory, using the <code>label</code> prop, enables label display when <code>iconOnly</code> is <code>false</code>,
      also enables connection to <code>title</code> and <code>aria-label</code>;
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An icon, which can be modified (see available icons) - optional.
    </span>
  </li>
</ul>`}}}},l=b=>({components:{AvTagPicker:g},setup(){return{args:b}},template:'<AvTagPicker v-bind="args" />'}),e=l.bind({});e.args={label:"Pick one:",labelTypographyClass:"b2-regular",multiple:!1,options:[{label:"Option A",value:"a"},{label:"Option B",value:"b"},{label:"Option C",value:"c"}],selected:"b"};const n=l.bind({});n.args={label:"Pick one:",labelTypographyClass:"b2-regular",multiple:!1,flexFill:!0,options:[{label:"Option A",value:"a"},{label:"Option B",value:"b"},{label:"Option C",value:"c"}],selected:"b"};const a=l.bind({});a.args={label:"Pick many:",labelTypographyClass:"b2-regular",multiple:!0,options:[{label:"Option A",value:"a"},{label:"Option B",value:"b"},{label:"Option C",value:"c"}],selected:["a","c"]};const F=["Default","FlexFill","Multiple"];var o,t,s;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`args => ({
  components: {
    AvTagPicker
  },
  setup() {
    return {
      args
    };
  },
  template: \`<AvTagPicker v-bind="args" />\`
})`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};var r,c,i;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:`args => ({
  components: {
    AvTagPicker
  },
  setup() {
    return {
      args
    };
  },
  template: \`<AvTagPicker v-bind="args" />\`
})`,...(i=(c=n.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var p,u,m;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`args => ({
  components: {
    AvTagPicker
  },
  setup() {
    return {
      args
    };
  },
  template: \`<AvTagPicker v-bind="args" />\`
})`,...(m=(u=a.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};export{e as Default,n as FlexFill,a as Multiple,F as __namedExportsOrder,C as default};
