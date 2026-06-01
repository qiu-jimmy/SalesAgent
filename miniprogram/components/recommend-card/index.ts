Component({
  properties: {
    item: {
      type: Object,
      value: {}
    },
    selected: {
      type: Boolean,
      value: false
    }
  },
  methods: {
    handleTap() {
      const item = this.properties.item || {};
      this.triggerEvent('select', { id: item.id });
    }
  }
});
