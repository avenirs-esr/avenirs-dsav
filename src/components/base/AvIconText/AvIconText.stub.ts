export const AvIconTextStub = defineComponent({
  name: 'AvIconText',
  template: `<div class="av-icon-text" />`,
  props: {
    textColor: {
      type: String,
      default: 'var(--text1)'
    },
    iconColor: {
      type: String,
      default: 'var(--text1)'
    },
    icon: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    },
    typographyClass: {
      type: String,
      default: 'b2-regular'
    },
    gap: {
      type: String,
      default: '0.25rem'
    },
    inline: {
      type: Boolean,
      default: false
    },
    wrapAnywhere: {
      type: Boolean,
      default: false
    }
  }
})
