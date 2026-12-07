import{A as j}from"./AvRadioButton-Ciz1DtHw.js";import{_ as p}from"./AvRadioButtonSet-IQMXbVO1.js";import"./AvFieldsetElement-DQdjBIAg.js";import"./AvTooltip-CO9DWQQQ.js";import"./iframe-Do4k6XBR.js";import"./preload-helper-ILsKNznc.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./utils-BIlgUrNJ.js";import"./AvIcon-Dyl6baMi.js";import"./icon-path-u9rVYwcY.js";import"./icons-qgWGmH8l.js";import"./AvFieldset-BL0g-FWN.js";import"./AvMessage-IqSEzKX8.js";import"./AvIconText-CNfXk9h7.js";import"./use-text-truncation-BNY0C5l9.js";const tn={title:"Components/Interaction/Radios/AvRadioButtonSet",component:p,tags:["autodocs"],argTypes:{id:{control:"text"},name:{type:{name:"string",required:!0},control:"text"},modelValue:{control:"text"},legend:{control:"text"},disabled:{control:"boolean"},disabledTooltip:{control:"text"},required:{control:"boolean"},small:{control:"boolean"},inline:{control:"boolean"},errorMessage:{control:"text"},validMessage:{control:"text"},hint:{control:"text"}},args:{name:"RadioButtonSet",modelValue:"1",legend:"",disabled:!1,disabledTooltip:"",required:!1,small:!1,inline:!1,errorMessage:"",validMessage:"",hint:""},parameters:{docs:{description:{component:`<h1 class="n1">Radio button set - <code>AvRadioButtonSet</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvRadioButtonSet</code> component groups multiple <code>AvRadioButton</code> components
    provided through its <code>default</code> slot.
  </span>
</p>

<p>
  <span class="b2-regular">
    Radio buttons allow users to select a single option from a list. The component manages the shared
    selection state and forwards common properties to each radio button.
  </span>
</p>

<p>
  <span class="b2-regular">
    The radio button set should contain at least two options. When a choice is mandatory, it is generally
    preferable not to select a default option, so that the user's choice is conscious.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<p>
  <span class="b2-regular">
    The <code>AvRadioButtonSet</code> component consists of the following elements:
  </span>
</p>

<ul>
  <li>
    <span class="b2-regular">
      An <code>AvFieldset</code> element containing the radio buttons and associated messages.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      A legend (<code>legend</code>) defined by the <code>legend</code> prop.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An optional hint (<code>hint</code>) defined by the <code>hint</code> prop.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      A group of individual <code>AvRadioButton</code> components provided through the
      <code>default</code> slot.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An optional error or success message displayed below the group.
    </span>
  </li>
</ul>`}}}},n=u=>({components:{AvRadioButtonSet:p,AvRadioButton:j},setup(){return{args:u}},template:`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  `}),o=n.bind({});o.args={name:"Default"};o.parameters={docs:{source:{code:`
        <AvRadioButtonSet v-model="selected" name="example" legend="Choose an option">
          <AvRadioButton value="1">
            <span>First option</span>
          </AvRadioButton>
          <AvRadioButton value="2">
            <span>Second option</span>
          </AvRadioButton>
        </AvRadioButtonSet>
      `}}};const t=u=>({components:{AvRadioButtonSet:p,AvRadioButton:j},setup(){return{args:u,options:[{value:"1",label:"First option"},{value:"2",label:"Second option"},{value:"3",label:"Third option"}]}},template:`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :label="option.label"
      />
    </AvRadioButtonSet>
  `});t.args={name:"WithVFor",modelValue:"2",legend:"Choose an option"};const e=n.bind({});e.args={name:"Inline",inline:!0};const a=n.bind({});a.args={name:"Disabled",disabled:!0};const s=n.bind({});s.args={name:"DisabledWithTooltip",disabled:!0,disabledTooltip:"This group is unavailable"};const r=n.bind({});r.args={name:"Small",small:!0};const i=n.bind({});i.args={name:"Required",required:!0,legend:"Choose an option"};const d=n.bind({});d.args={name:"Error",errorMessage:"This is an error message"};const l=n.bind({});l.args={name:"SuccessInline",inline:!0,validMessage:"This is a success message"};const en=["Default","WithVFor","Inline","Disabled","DisabledWithTooltip","Small","Required","Error","SuccessInline"];var c,v,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(m=(v=o.parameters)==null?void 0:v.docs)==null?void 0:m.source}}};var g,A,R;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    const options = [{
      value: '1',
      label: 'First option'
    }, {
      value: '2',
      label: 'Second option'
    }, {
      value: '3',
      label: 'Third option'
    }];
    return {
      args,
      options
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :label="option.label"
      />
    </AvRadioButtonSet>
  \`
})`,...(R=(A=t.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var B,S,b;e.parameters={...e.parameters,docs:{...(B=e.parameters)==null?void 0:B.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(b=(S=e.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var h,f,F;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(F=(f=a.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var T,V,D;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(D=(V=s.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var x,y,I;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(I=(y=r.parameters)==null?void 0:y.docs)==null?void 0:I.source}}};var q,W,M;i.parameters={...i.parameters,docs:{...(q=i.parameters)==null?void 0:q.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(M=(W=i.parameters)==null?void 0:W.docs)==null?void 0:M.source}}};var w,C,E;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(E=(C=d.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var _,k,O;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`args => ({
  components: {
    AvRadioButtonSet,
    AvRadioButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  \`
})`,...(O=(k=l.parameters)==null?void 0:k.docs)==null?void 0:O.source}}};export{o as Default,a as Disabled,s as DisabledWithTooltip,d as Error,e as Inline,i as Required,r as Small,l as SuccessInline,t as WithVFor,en as __namedExportsOrder,tn as default};
