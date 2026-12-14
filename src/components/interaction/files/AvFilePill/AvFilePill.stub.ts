export const AvFilePillStub = defineComponent({
  name: 'AvFilePill',
  props: {
    name: {
      type: String,
      default: '',
    },
    pendingName: {
      type: String,
      default: '',
    },
    size: {
      type: Number,
      required: false,
    },
    type: {
      type: String,
      required: false,
    },
    id: {
      type: String,
      required: false,
    },
    downloadable: {
      type: Boolean,
      default: false,
    },
    deletable: {
      type: Boolean,
      default: true,
    },
    renamable: {
      type: Boolean,
      default: false,
    },
    showDetails: {
      type: Boolean,
      default: false,
    },
    downloadPrefixLabel: {
      type: String,
      default: 'Download',
    },
    renamePrefixLabel: {
      type: String,
      default: 'Rename',
    },
    deletePrefixLabel: {
      type: String,
      default: 'Delete',
    },
  },
  emits: [
    'update:name',
    'update:pendingName',
    'download',
    'delete',
  ],
  template: `
    <div class="av-file-pill-stub">
      <span class="file-name">{{ name }}</span>

      <button
        v-if="downloadable"
        data-testid="download-file-button"
        @click="$emit('download', id)"
      >
        {{ downloadPrefixLabel }} {{ name }}
      </button>

      <button
        v-if="renamable"
        data-testid="rename-file-button"
      >
        {{ renamePrefixLabel }} {{ name }}
      </button>

      <button
        v-if="deletable"
        data-testid="delete-file-button"
        @click="$emit('delete', id)"
      >
        {{ deletePrefixLabel }} {{ name }}
      </button>
    </div>
  `,
})
