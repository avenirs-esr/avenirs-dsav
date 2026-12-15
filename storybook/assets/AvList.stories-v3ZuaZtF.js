import{_ as X}from"./AvCheckboxListItem-kTDmdDgR.js";import{A as e}from"./AvList-BJtEOUjL.js";import{A as b}from"./AvListItem-DlQieZoh.js";import{_ as Y}from"./AvRadioButtonListItem-KNILxMgE.js";import{M as a}from"./icons-jtJH_2Zt.js";import{r as L}from"./iframe-1U8TLv8r.js";import"./AvCheckbox-DPpanWcF.js";import"./AvFieldsetElement-DfkzsH2l.js";import"./AvTooltip-Db8sd0Qz.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./utils-BIlgUrNJ.js";import"./AvMessage-JU12ioWz.js";import"./AvIconText-CtU-ODp-.js";import"./AvIcon-C1xyLM64.js";import"./icon-path-u9rVYwcY.js";import"./use-text-truncation-lGjmAfpp.js";import"./AvNumberIndicator-D8cg7fZ5.js";import"./AvRadioButton-BBC2Hn5U.js";import"./preload-helper-ILsKNznc.js";const St={title:"Components/Interaction/Lists/AvList",component:e,tags:["autodocs"],argTypes:{size:{control:"select",options:["xsmall","small","medium","large"]},role:{control:"select",options:["list","menu","listbox","group"]},backgroundColor:{control:"color"},borderColor:{control:"color"},borderRadius:{control:"text"},padding:{control:"text"},bordered:{control:"boolean"},divided:{control:"boolean"},ariaLabel:{control:"text"},ariaLabelledby:{control:"text"},ariaDescribedby:{control:"text"}},args:{size:"small",role:"list",backgroundColor:"transparent",borderColor:"var(--stroke)",borderRadius:"0",padding:"0",bordered:!1,divided:!1},parameters:{docs:{description:{component:`<h1 class="n1">Lists - <code>AvList</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The AvList component is a flexible and accessible container for displaying collections of items.
    It provides a structured way to present data in a vertical list format with extensive customization options for styling, sizing, and accessibility.
  </span>
</p>

<p>
  <span class="b2-regular">
    The <code>AvList</code> component is designed to work seamlessly with <code>AvListItem</code> components, offering consistent spacing, styling, and interaction patterns.
    It supports various visual configurations including borders, dividers, different sizes, and full accessibility compliance.
  </span>
</p>

<p>
  <span class="b2-regular">
    It features flexible sizing system for different use cases, optional visual enhancements, and full accessibility support with ARIA attributes
    while maintaining visual consistency with the design system's styling tokens.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<p><span class="b2-regular">The list component consists of the following elements:</span></p>

<ul>
  <li><span class="b2-regular">the <strong>Container:</strong> (mandatory) Main wrapper that contains all list items with proper semantic structure</span></li>
  <li><span class="b2-regular">the <strong>List Items:</strong> (mandatory) Individual items rendered within the list, typically <code>AvListItem</code> components</span></li>
</ul>

<p><span class="b2-regular">The list integrates:</span></p>

<ul>
  <li><span class="b2-regular">Flexible sizing system for different use cases</span></li>
  <li><span class="b2-regular">Optional visual enhancements (borders, dividers)</span></li>
  <li><span class="b2-regular">Full accessibility support with ARIA attributes</span></li>
  <li><span class="b2-regular">Customizable styling through CSS custom properties</span></li>
</ul>`}}}},i=t=>({components:{AvList:e,AvListItem:b},setup(){return{args:t,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  `}),m=i.bind({});m.args={};const n=i.bind({});n.args={size:"medium",bordered:!0,borderRadius:"var(--radius-md)",backgroundColor:"var(--surface-alt)"};n.render=t=>({components:{AvList:e,AvListItem:b},setup(){return{args:t}},template:`
    <AvList v-bind="args">
      <AvListItem title="Dashboard" clickable />
      <AvListItem title="Analytics" clickable />
      <AvListItem title="Reports" clickable />
    </AvList>
  `});const o=i.bind({});o.args={size:"large",divided:!0,padding:"var(--spacing-sm)"};o.render=t=>({components:{AvList:e,AvListItem:b},setup(){return{args:t}},template:`
    <AvList v-bind="args">
      <AvListItem title="Item 1" description="Description for item 1" />
      <AvListItem title="Item 2" description="Description for item 2" />
      <AvListItem title="Item 3" description="Description for item 3" />
      <AvListItem title="Item 4" description="Description for item 4" />
    </AvList>
  `});const r=i.bind({});r.args={backgroundColor:"#f0f9ff",borderColor:"#0ea5e9",borderRadius:"1rem",bordered:!0,divided:!0,size:"large",padding:"1rem",ariaLabel:"Custom styled list"};r.render=t=>({components:{AvList:e,AvListItem:b},setup(){return{args:t,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvListItem title="Custom Item 1" :icon="MDI_ICONS.STARS" />
      <AvListItem title="Custom Item 2" :icon="MDI_ICONS.STAR_CHECK_OUTLINE" />
      <AvListItem title="Custom Item 3" :icon="MDI_ICONS.STAR_SHOOTING_OUTLINE" />
    </AvList>
  `});const d=i.bind({});d.args={size:"small"};const l=i.bind({});l.args={size:"medium"};const c=i.bind({});c.args={size:"large"};const Z=t=>({components:{AvList:e,AvCheckboxListItem:X},setup(){const s=L([]);return{args:t,model:s,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="first-item" label="First Item" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="second-item" label="Second Item" :icon="MDI_ICONS.STAR" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="third-item" label="Third Item (disabled)" :disabled="true" />
    </AvList>
  `}),p=Z.bind({});p.args={size:"xsmall",bordered:!0,borderRadius:"var(--radius-md)",backgroundColor:"var(--surface-alt)"};const tt=t=>({components:{AvList:e,AvCheckboxListItem:X},setup(){const s=L([]);return{args:t,model:s,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="first-item">
        <span class="b2-bold">Custom item <span class="caption-light">with caption light description</span></span>
      </AvCheckboxListItem>
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="second-item" label="Basic item with icon" :icon="MDI_ICONS.STAR" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="third-item" :icon="MDI_ICONS.STAR">
        <div class="av-col"><span>Custom item on two lines</span><span>and with icon in props</span></div>
      </AvCheckboxListItem>
    </AvList>
  `}),u=tt.bind({});u.args={size:"xsmall",bordered:!0,borderRadius:"var(--radius-md)",backgroundColor:"var(--surface-alt)"};const et=t=>({components:{AvList:e,AvRadioButtonListItem:Y},setup(){const s=L("first-item");return{args:t,model:s,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="first-item" label="First Item" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="second-item" label="Second Item" :icon="MDI_ICONS.STAR" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="third-item" label="Third Item (disabled)" :disabled="true" />
    </AvList>
  `}),v=et.bind({});v.args={size:"xsmall",ariaLabel:"Choose an option",bordered:!0,borderRadius:"var(--radius-md)",backgroundColor:"var(--surface-alt)"};const st=t=>({components:{AvList:e,AvRadioButtonListItem:Y},setup(){const s=L("first-item");return{args:t,model:s,MDI_ICONS:a}},template:`
    <AvList v-bind="args">
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="first-item">
        <span class="b2-bold">Custom item <span class="caption-light">with caption light description</span></span>
      </AvRadioButtonListItem>
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="second-item" label="Basic item with icon" :icon="MDI_ICONS.STAR" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="third-item" :icon="MDI_ICONS.STAR">
        <div class="av-col">
          <span>Custom item on two lines</span>
          <span>and with icon in props</span>
        </div>
      </AvRadioButtonListItem>
    </AvList>
  `}),I=st.bind({});I.args={size:"xsmall",ariaLabel:"Choose a custom option",bordered:!0,borderRadius:"var(--radius-md)",backgroundColor:"var(--surface-alt)"};const ft=["Default","Bordered","DividedList","CustomStyling","SmallSize","MediumSize","LargeSize","CheckboxList","CheckboxListCustomItems","RadioButtonList","RadioButtonListCustomItems"];var A,g,h;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(h=(g=m.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var C,S,f;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(f=(S=n.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var x,k,R;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(R=(k=o.parameters)==null?void 0:k.docs)==null?void 0:R.source}}};var D,T,_;r.parameters={...r.parameters,docs:{...(D=r.parameters)==null?void 0:D.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(_=(T=r.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var O,B,M;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(M=(B=d.parameters)==null?void 0:B.docs)==null?void 0:M.source}}};var N,w,y;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(y=(w=l.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var z,F,E;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvListItem
  },
  setup() {
    return {
      args,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvListItem title="First Item" />
      <AvListItem title="Second Item" />
      <AvListItem title="Third Item" />
    </AvList>
  \`
})`,...(E=(F=c.parameters)==null?void 0:F.docs)==null?void 0:E.source}}};var H,U,G;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvCheckboxListItem
  },
  setup() {
    const model = ref<(string | number)[]>([]);
    return {
      args,
      model,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="first-item" label="First Item" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="second-item" label="Second Item" :icon="MDI_ICONS.STAR" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="third-item" label="Third Item (disabled)" :disabled="true" />
    </AvList>
  \`
})`,...(G=(U=p.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var K,$,j;u.parameters={...u.parameters,docs:{...(K=u.parameters)==null?void 0:K.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvCheckboxListItem
  },
  setup() {
    const model = ref<(string | number)[]>([]);
    return {
      args,
      model,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="first-item">
        <span class="b2-bold">Custom item <span class="caption-light">with caption light description</span></span>
      </AvCheckboxListItem>
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="second-item" label="Basic item with icon" :icon="MDI_ICONS.STAR" />
      <AvCheckboxListItem v-model="model" list-id="checkbox-list" id="third-item" :icon="MDI_ICONS.STAR">
        <div class="av-col"><span>Custom item on two lines</span><span>and with icon in props</span></div>
      </AvCheckboxListItem>
    </AvList>
  \`
})`,...(j=($=u.parameters)==null?void 0:$.docs)==null?void 0:j.source}}};var q,J,P;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const model = ref<string>('first-item');
    return {
      args,
      model,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="first-item" label="First Item" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="second-item" label="Second Item" :icon="MDI_ICONS.STAR" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list" id="third-item" label="Third Item (disabled)" :disabled="true" />
    </AvList>
  \`
})`,...(P=(J=v.parameters)==null?void 0:J.docs)==null?void 0:P.source}}};var Q,V,W;I.parameters={...I.parameters,docs:{...(Q=I.parameters)==null?void 0:Q.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const model = ref<string>('first-item');
    return {
      args,
      model,
      MDI_ICONS
    };
  },
  template: \`
    <AvList v-bind="args">
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="first-item">
        <span class="b2-bold">Custom item <span class="caption-light">with caption light description</span></span>
      </AvRadioButtonListItem>
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="second-item" label="Basic item with icon" :icon="MDI_ICONS.STAR" />
      <AvRadioButtonListItem v-model="model" list-id="radio-list-custom" id="third-item" :icon="MDI_ICONS.STAR">
        <div class="av-col">
          <span>Custom item on two lines</span>
          <span>and with icon in props</span>
        </div>
      </AvRadioButtonListItem>
    </AvList>
  \`
})`,...(W=(V=I.parameters)==null?void 0:V.docs)==null?void 0:W.source}}};export{n as Bordered,p as CheckboxList,u as CheckboxListCustomItems,r as CustomStyling,m as Default,o as DividedList,c as LargeSize,l as MediumSize,v as RadioButtonList,I as RadioButtonListCustomItems,d as SmallSize,ft as __namedExportsOrder,St as default};
