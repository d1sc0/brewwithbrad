export function remarkImageAlign() {
  return function transformer(tree) {
    function visit(node) {
      if (!node || typeof node !== 'object') return;

      if (node.type === 'image' && typeof node.url === 'string') {
        const urlStr = node.url;
        let align = null;
        let cleanUrl = urlStr;

        const alignMatch = urlStr.match(/[?&]align=(left|right|full)/i);
        const shorthandQueryMatch = urlStr.match(/[?&](left|right|full)(?:[&#]|$)/i);
        const hashMatch = urlStr.match(/#(left|right|full)$/i);

        if (alignMatch) {
          align = alignMatch[1].toLowerCase();
          cleanUrl = urlStr.replace(/[?&]align=(left|right|full)/i, '');
        } else if (shorthandQueryMatch) {
          align = shorthandQueryMatch[1].toLowerCase();
          cleanUrl = urlStr.replace(/[?&](left|right|full)(?:[&#]|$)/i, '');
        } else if (hashMatch) {
          align = hashMatch[1].toLowerCase();
          cleanUrl = urlStr.replace(/#(left|right|full)$/i, '');
        }

        cleanUrl = cleanUrl.replace(/[?&]$/, '');

        if (align) {
          node.url = cleanUrl;
          node.data = node.data || {};
          node.data.hProperties = node.data.hProperties || {};

          const className = `align-${align}`;
          const currentClass =
            node.data.hProperties.className || node.data.hProperties.class || [];

          if (Array.isArray(currentClass)) {
            if (!currentClass.includes(className)) {
              node.data.hProperties.className = [...currentClass, className];
            }
          } else if (typeof currentClass === 'string') {
            const classes = currentClass.split(/\s+/).filter(Boolean);
            if (!classes.includes(className)) {
              classes.push(className);
              node.data.hProperties.className = classes.join(' ');
            }
          } else {
            node.data.hProperties.className = [className];
          }

          node.data.hProperties['data-align'] = align;
        }
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    }

    visit(tree);
  };
}
