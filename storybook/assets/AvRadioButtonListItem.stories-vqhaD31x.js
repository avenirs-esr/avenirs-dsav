import{A as l}from"./AvList-BJtEOUjL.js";import{_ as a}from"./AvRadioButtonListItem-KNILxMgE.js";import{M as f}from"./icons-jtJH_2Zt.js";import{h as R,g as B}from"./storybook-D5VHr8Pp.js";import{r}from"./iframe-1U8TLv8r.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./AvListItem-DlQieZoh.js";import"./AvIcon-C1xyLM64.js";import"./icon-path-u9rVYwcY.js";import"./AvNumberIndicator-D8cg7fZ5.js";import"./AvTooltip-Db8sd0Qz.js";import"./utils-BIlgUrNJ.js";import"./use-text-truncation-lGjmAfpp.js";import"./AvRadioButton-BBC2Hn5U.js";import"./AvFieldsetElement-DfkzsH2l.js";import"./preload-helper-ILsKNznc.js";const j={title:"Components/Interaction/Lists/AvRadioButtonListItem",component:a,tags:["autodocs"],argTypes:{id:{control:"text"},listId:{control:"text"},label:{control:"text"},icon:{control:"select",options:["",...B],mapping:{"":"",...R}},disabled:{control:"boolean"},disabledTooltip:{control:"text"},ariaLabel:{control:"text"},ariaDescribedby:{control:"text"}},args:{id:"radio-button-list-item",listId:"radio-button-list"},parameters:{docs:{description:{component:`<h1 class="n1">Lists - <code>AvRadioButtonListItem</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvRadioButtonListItem</code> component represents an individual radio button item within a
    list container.
  </span>
</p>

<p>
  <span class="b2-regular">
    It provides a flexible and accessible way to display selectable options with optional icons, labels,
    descriptions, and custom content, while maintaining consistent styling and behavior patterns.
  </span>
</p>

<p>
  <span class="b2-regular">
    The component is designed to work seamlessly within <code>AvList</code> containers and allows users to
    select a single option from a group of related items.
  </span>
</p>

<p>
  <span class="b2-regular">
    Each item belonging to the same radio button list shares a common <code>name</code>, generated from the
    parent list ID. This ensures that only one option can be selected within the group.
  </span>
</p>

<p>
  <span class="b2-regular">
    It supports comprehensive interaction states (hover, focus, active, disabled, and selected), ARIA
    attributes, and custom label content through its default slot.
  </span>
</p>

<h2 class="n2">🏗️ Structure</h2>

<p>
  <span class="b2-regular">
    The radio button list item consists of the following elements:
  </span>
</p>

<ul>
  <li>
    <span class="b2-regular">
      An <code>AvListItem</code> wrapper.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An <code>AvRadioButton</code> component responsible for selection and interaction.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An optional icon displayed alongside the radio button.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      A label provided through the <code>label</code> prop.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      An optional default slot allowing full customization of the radio button label.
    </span>
  </li>
</ul>

<p>
  <span class="b2-regular">
    The component also integrates the following features:
  </span>
</p>

<ul>
  <li>
    <span class="b2-regular">
      Single selection through <code>v-model</code>.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      Automatic generation of unique radio button IDs.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      Automatic grouping of radio buttons using the parent list ID.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      Accessibility support through ARIA attributes.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      Disabled states and associated tooltips.
    </span>
  </li>
  <li>
    <span class="b2-regular">
      Customizable label content through slots.
    </span>
  </li>
</ul>`}}}},y=t=>({components:{AvList:l,AvRadioButtonListItem:a},setup(){const n=r("");return{args:t,selected:n}},template:`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>
    </div>
  `}),e=y.bind({});e.args={label:"Default List Item",id:"default-item",listId:"default-list"};const x=t=>({components:{AvList:l,AvRadioButtonListItem:a},setup(){const n=r("");return{args:t,selected:n}},template:`
    <AvList>
      <AvRadioButtonListItem v-model="selected" v-bind="args">
        <span class="b2-bold">
          Custom item
          <span class="caption-light">with caption light description</span>
        </span>
      </AvRadioButtonListItem>
    </AvList>
  `}),s=x.bind({});s.args={id:"custom-content-item",listId:"custom-content-list",label:"Custom Content",icon:f.DOTS_VERTICAL};const w=t=>({components:{AvList:l,AvRadioButtonListItem:a},setup(){const n=r("");return{args:t,selected:n}},template:`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>

      <p
        id="helper-text"
        style="margin-top: 0.5rem; font-size: 0.875rem; color: #6b7280;"
      >
        This text provides additional context for screen readers.
      </p>
    </div>
  `}),i=w.bind({});i.args={label:"Accessible Item",icon:f.INFORMATION_OUTLINE,ariaLabel:"Custom accessible label for screen readers",ariaDescribedby:"helper-text",id:"accessible-item",listId:"accessible-list"};const T=t=>({components:{AvList:l,AvRadioButtonListItem:a},setup(){const n=r("second-item");return{args:t,selected:n}},template:`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem
          v-for="item in [
            { id: 'first-item', label: 'First option' },
            { id: 'second-item', label: 'Second option' },
            { id: 'third-item', label: 'Third option' },
          ]"
          :key="item.id"
          :id="item.id"
          :list-id="args.listId"
          :label="item.label"
          v-model="selected"
        />
      </AvList>

      <p style="margin-top: 0.5rem;">
        Selected value: {{ selected }}
      </p>
    </div>
  `}),o=T.bind({});o.args={id:"radio-button-list-item",listId:"radio-button-group"};const H=["Default","WithCustomContent","WithAccessibility","RadioButtonGroup"];var d,c,p;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const selected = ref('');
    return {
      args,
      selected
    };
  },
  template: \`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>
    </div>
  \`
})`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,u,b;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const selected = ref('');
    return {
      args,
      selected
    };
  },
  template: \`
    <AvList>
      <AvRadioButtonListItem v-model="selected" v-bind="args">
        <span class="b2-bold">
          Custom item
          <span class="caption-light">with caption light description</span>
        </span>
      </AvRadioButtonListItem>
    </AvList>
  \`
})`,...(b=(u=s.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var v,g,h;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const selected = ref('');
    return {
      args,
      selected
    };
  },
  template: \`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>

      <p
        id="helper-text"
        style="margin-top: 0.5rem; font-size: 0.875rem; color: #6b7280;"
      >
        This text provides additional context for screen readers.
      </p>
    </div>
  \`
})`,...(h=(g=i.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var A,L,I;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`args => ({
  components: {
    AvList,
    AvRadioButtonListItem
  },
  setup() {
    const selected = ref('second-item');
    return {
      args,
      selected
    };
  },
  template: \`
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem
          v-for="item in [
            { id: 'first-item', label: 'First option' },
            { id: 'second-item', label: 'Second option' },
            { id: 'third-item', label: 'Third option' },
          ]"
          :key="item.id"
          :id="item.id"
          :list-id="args.listId"
          :label="item.label"
          v-model="selected"
        />
      </AvList>

      <p style="margin-top: 0.5rem;">
        Selected value: {{ selected }}
      </p>
    </div>
  \`
})`,...(I=(L=o.parameters)==null?void 0:L.docs)==null?void 0:I.source}}};export{e as Default,o as RadioButtonGroup,i as WithAccessibility,s as WithCustomContent,H as __namedExportsOrder,j as default};
