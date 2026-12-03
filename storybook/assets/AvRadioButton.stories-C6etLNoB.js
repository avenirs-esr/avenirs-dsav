import{A as p}from"./AvRadioButton-Blih8sbf.js";import{r as j}from"./iframe-D9dRZlu5.js";import"./AvFieldsetElement-CTG-5CJ4.js";import"./AvTooltip-jCMnaQMZ.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./utils-BIlgUrNJ.js";import"./AvIcon-DRXu4dPf.js";import"./icon-path-u9rVYwcY.js";import"./icons-qgWGmH8l.js";import"./preload-helper-ILsKNznc.js";const Z={title:"Components/Interaction/Radios/AvRadioButton",component:p,tags:["autodocs"],argTypes:{value:{control:"text"},modelValue:{control:"text"},icon:{control:"text"},label:{control:"text"},description:{control:"text"},name:{control:"text"},disabled:{control:"boolean"},disabledTooltip:{control:"text"},small:{control:"boolean"}},args:{value:"option1",modelValue:"option1",label:"Choice 1",description:"This is choice 1",name:"radio-group",disabled:!1,disabledTooltip:void 0,small:!1},parameters:{docs:{description:{component:`<h1 class="n1">Radio buttons - <code>AvRadioButton</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvRadioButton</code> component represents an individual radio button, allowing users to
    select a single option from a group of choices.
  </span>
</p>

<p>
  <span class="b2-regular">
    It supports customizable labels, optional descriptions, custom icons, and disabled states.
  </span>
</p>

<p>
  <span class="b2-regular">
    The component uses <code>v-model</code> through the <code>modelValue</code> prop and emits
    <code>update:modelValue</code> when selected.
  </span>
</p>

<p>
  <span class="b2-regular">
    <code>AvRadioButton</code> can be used independently or as a child of <code>AvRadioButtonSet</code>,
    which provides shared properties to its radio buttons and manages their selection state.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<ul>
  <li>
    <span class="b2-regular">
      <strong>Radio input:</strong> Native radio input, visually hidden but accessible.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      <strong>Radio icon:</strong> Visual representation of the selected or unselected state.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      <strong>Custom icon:</strong> Optional icon displayed between the radio button and its label.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      <strong>Label:</strong> Displays the option text or custom content provided through the default slot.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      <strong>Description:</strong> Optional supporting text displayed below the label.
    </span>
  </li>
</ul>`}}}},e=c=>({components:{AvRadioButton:p},setup(){const u=j(c.modelValue);return{args:c,selected:u}},template:'<AvRadioButton v-bind="args" v-model="selected" />'}),k=c=>({components:{AvRadioButton:p},setup(){const u=j(c.modelValue);return{args:c,selected:u}},template:`
    <AvRadioButton v-bind="args" v-model="selected">
      <span>This is the first choice</span>
    </AvRadioButton>
  `}),o=e.bind({});o.args={};o.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          description="This is choice 1"
        />
      `}}};const n=k.bind({});n.args={};n.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
        >
          <span>This is the first choice</span>
        </AvRadioButton>
      `}}};const t=e.bind({});t.args={icon:"mdi:administrator"};t.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          icon="mdi:administrator"
        />
      `}}};const s=e.bind({});s.args={small:!0};s.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :small="true"
        />
      `}}};const a=e.bind({});a.args={disabled:!0,modelValue:"option2"};a.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
        />
      `}}};const r=e.bind({});r.args={disabled:!0,modelValue:"option2",disabledTooltip:"This option is currently unavailable."};r.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
          disabled-tooltip="This option is currently unavailable."
        />
      `}}};const d=e.bind({});d.args={modelValue:"option2"};d.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
        />
      `}}};const l=e.bind({});l.args={disabled:!0,modelValue:"option1"};l.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
        />
      `}}};const i=e.bind({});i.args={small:!0,disabled:!0,modelValue:"option2"};i.parameters={docs:{source:{code:`
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :small="true"
          :disabled="true"
        />
      `}}};const $=["Default","WithSlot","WithIcon","Small","Disabled","DisabledWithTooltip","Unselected","SelectedDisabled","SmallDisabled"];var m,g,v;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(v=(g=o.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var b,h,R;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`
    <AvRadioButton v-bind="args" v-model="selected">
      <span>This is the first choice</span>
    </AvRadioButton>
  \`
})`,...(R=(h=n.parameters)==null?void 0:h.docs)==null?void 0:R.source}}};var A,B,f;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(f=(B=t.parameters)==null?void 0:B.docs)==null?void 0:f.source}}};var V,S,T;s.parameters={...s.parameters,docs:{...(V=s.parameters)==null?void 0:V.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(T=(S=s.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var D,C,x;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var y,W,w;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(w=(W=r.parameters)==null?void 0:W.docs)==null?void 0:w.source}}};var I,F,O;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(O=(F=d.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var E,U,_;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(_=(U=l.parameters)==null?void 0:U.docs)==null?void 0:_.source}}};var z,L,N;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButton
  },
  setup() {
    const selected = ref(args.modelValue);
    return {
      args,
      selected
    };
  },
  template: \`<AvRadioButton v-bind="args" v-model="selected" />\`
})`,...(N=(L=i.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};export{o as Default,a as Disabled,r as DisabledWithTooltip,l as SelectedDisabled,s as Small,i as SmallDisabled,d as Unselected,t as WithIcon,n as WithSlot,$ as __namedExportsOrder,Z as default};
