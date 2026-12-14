import type { Meta, StoryFn } from '@storybook/vue3'
import type { AvFilePillProps } from '@/components/interaction/files/AvFilePill/AvFilePill.vue'
import AvFilePill from '@/components/interaction/files/AvFilePill/AvFilePill.vue'

/**
 * <h1 class="n1">File pill - <code>AvFilePill</code></h1>
 *
 * <h2 class="n2">✨ Introduction</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The <code>AvFilePill</code> component displays a selected or attached file as a compact pill with its name,
 *     optional details, and optional download or delete actions.
 *   </span>
 * </p>
 */
const meta: Meta<AvFilePillProps> = {
  title: 'Components/Interaction/Files/AvFilePill',
  component: AvFilePill,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'number' },
    type: { control: 'text' },
    id: { control: 'text' },
    downloadable: { control: 'boolean' },
    deletable: { control: 'boolean' },
    showDetails: { control: 'boolean' },
  },
  args: {
    size: 5123456,
    type: 'pdf',
    id: 'document-pdf',
    downloadable: false,
    deletable: true,
    showDetails: false,
  },
}

export default meta

const Template: StoryFn<AvFilePillProps & { nameModel: string, pendingNameModel: string }> = args => ({
  components: { AvFilePill },
  setup () {
    const model = ref<(string)>(args.nameModel ?? 'Document.pdf')
    const pendingNameModel = ref<(string)>(args.pendingNameModel ?? '')

    const renameInputProps = computed(() => ({
      errorMessage: pendingNameModel.value.trim() === ''
        ? 'File name cannot be empty'
        : undefined
    }))

    return { args, model, pendingNameModel, renameInputProps }
  },
  template: `
    <AvFilePill
      v-bind="args"
      v-model:name="model"
      v-model:pending-name="pendingNameModel"
      :rename-input-props="renameInputProps"
    />
  `,
})

export const Default = Template.bind({})
Default.args = {}

export const WithDetails = Template.bind({})
WithDetails.args = {
  showDetails: true,
}

export const Downloadable = Template.bind({})
Downloadable.args = {
  downloadable: true,
  deletable: false,
  showDetails: true,
}

export const DownloadableAndDeletable = Template.bind({})
DownloadableAndDeletable.args = {
  downloadable: true,
  showDetails: true,
}

export const LongFileName = Template.bind({})
LongFileName.args = {
  nameModel: 'very-long-file-name-that-should-be-truncated-in-the-file-pill-component.pdf',
  showDetails: true,
}

export const Renamable = Template.bind({})
Renamable.args = {
  renamable: true,
  showDetails: true,
}

export const RenamableWithErrorOnEmpty = Template.bind({})
RenamableWithErrorOnEmpty.args = {
  renamable: true,
  showDetails: true,
  renameInputProps: {
    errorMessage: RenamableWithErrorOnEmpty.args?.nameModel === '' ? 'File name cannot be empty' : undefined
  }
}
