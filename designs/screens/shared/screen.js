// Runs the account screens in this folder's siblings without any framework.
// {{name}} in the markup is filled from renderVals(), <show-if when="name"> shows
// its content while name is true, and data-on-* attributes name an event handler.
class Screen {
  constructor(props) { this.props = props; }
  setState(change) { Object.assign(this.state, change); this.render(); }
  mount() {
    this.holes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeName === 'SCRIPT' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.nodeType === Node.TEXT_NODE) {
        const text = n.data;
        if (text.includes('{{')) this.holes.push((v) => { n.data = this.fill(text, v); });
        continue;
      }
      for (const { name, value } of [...n.attributes]) {
        if (name.startsWith('data-on-')) {
          n.addEventListener(name.slice(8), (e) => this.renderVals()[value](e));
        } else if (name === 'when') {
          this.holes.push((v) => { n.style.display = v[value] ? 'contents' : 'none'; });
        } else if (value.includes('{{')) {
          this.holes.push((v) => {
            const filled = this.fill(value, v);
            if (name === 'value') { if (n.value !== filled) n.value = filled; } else n.setAttribute(name, filled);
          });
          if (name === 'value') n.removeAttribute('value');
        }
      }
    }
    this.render();
  }
  fill(text, v) { return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => String(v[key])); }
  render() { const v = this.renderVals(); for (const hole of this.holes) hole(v); }
}
