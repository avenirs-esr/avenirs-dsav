import{A as O}from"./AvFilePill-COEWIOkq.js";import{r as p,c as L}from"./iframe-C1lpONwt.js";import"./AvInput-BY_ug7_P.js";import"./AvMessage-cK-ZHb0P.js";import"./AvIconText-x5WK2b0o.js";import"./AvIcon-DPSS-zS5.js";import"./icon-path-u9rVYwcY.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./AvTooltip-DkcMJJLb.js";import"./use-text-truncation-Dx1Czw3F.js";import"./icons-jtJH_2Zt.js";import"./format-Dv6JKX9m.js";import"./utils-BIlgUrNJ.js";import"./AvButton-BvWpmS3A.js";import"./string--WCOsvs9.js";import"./preload-helper-ILsKNznc.js";const $={title:"Components/Interaction/Files/AvFilePill",component:O,tags:["autodocs"],argTypes:{size:{control:"number"},type:{control:"text"},id:{control:"text"},downloadable:{control:"boolean"},deletable:{control:"boolean"},showDetails:{control:"boolean"}},args:{size:5123456,type:"pdf",id:"document-pdf",downloadable:!1,deletable:!0,showDetails:!1},parameters:{docs:{description:{component:`<h1 class="n1">File pill - <code>AvFilePill</code></h1>

<h2 class="n2">✨ Introduction</h2>

<p>
  <span class="b2-regular">
    The <code>AvFilePill</code> component displays a selected or attached file as a compact pill with its name,
    optional details, and optional download or delete actions.
  </span>
</p>`}}}},e=l=>({components:{AvFilePill:O},setup(){const T=p(l.nameModel??"Document.pdf"),d=p(l.pendingNameModel??""),z=L(()=>({errorMessage:d.value.trim()===""?"File name cannot be empty":void 0}));return{args:l,model:T,pendingNameModel:d,renameInputProps:z}},template:`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  `}),o=e.bind({});o.args={};const a=e.bind({});a.args={showDetails:!0};const r=e.bind({});r.args={downloadable:!0,deletable:!1,showDetails:!0};const t=e.bind({});t.args={downloadable:!0,showDetails:!0};const s=e.bind({});s.args={nameModel:"very-long-file-name-that-should-be-truncated-in-the-file-pill-component.pdf",showDetails:!0};const m=e.bind({});m.args={renamable:!0,showDetails:!0};const n=e.bind({});var i;n.args={renamable:!0,showDetails:!0,renameInputProps:{errorMessage:((i=n.args)==null?void 0:i.nameModel)===""?"File name cannot be empty":void 0}};const ee=["Default","WithDetails","Downloadable","DownloadableAndDeletable","LongFileName","Renamable","RenamableWithErrorOnEmpty"];var c,g,u;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(u=(g=o.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var M,v,b;a.parameters={...a.parameters,docs:{...(M=a.parameters)==null?void 0:M.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(b=(v=a.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var f,P,N;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(N=(P=r.parameters)==null?void 0:P.docs)==null?void 0:N.source}}};var F,D,I;t.parameters={...t.parameters,docs:{...(F=t.parameters)==null?void 0:F.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(I=(D=t.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var h,A,w;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(w=(A=s.parameters)==null?void 0:A.docs)==null?void 0:w.source}}};var y,S,E;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(E=(S=m.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var x,R,W;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`args => ({
  components: {
    AvFilePill
  },
  setup() {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf');
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '');
    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === '' ? 'File name cannot be empty' : undefined
    }));
    return {
      args,
      model,
      pendingNameModel,
      renameInputProps
    };
  },
  template: \`
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  \`
})`,...(W=(R=n.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};export{o as Default,r as Downloadable,t as DownloadableAndDeletable,s as LongFileName,m as Renamable,n as RenamableWithErrorOnEmpty,a as WithDetails,ee as __namedExportsOrder,$ as default};
