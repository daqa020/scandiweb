import { Component, createElement } from 'react';

/**
 * Parse HTML string into React elements WITHOUT dangerouslySetInnerHTML.
 * Uses browser's DOMParser API to parse HTML, then recursively converts
 * DOM nodes to React elements.
 */
class HtmlParser extends Component {
  parseNode(node, index) {
    // Text node
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent;
    }

    // Element node
    if (node.nodeType === Node.ELEMENT_NODE) {
      const tagName = node.tagName.toLowerCase();

      // Allowed tags
      const allowedTags = [
        'div', 'span', 'p', 'br', 'hr',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'ul', 'ol', 'li',
        'strong', 'em', 'b', 'i', 'u',
        'a', 'img',
        'table', 'thead', 'tbody', 'tr', 'td', 'th',
        'blockquote', 'pre', 'code',
      ];

      if (!allowedTags.includes(tagName)) {
        // For unknown tags, render children as a span
        const children = Array.from(node.childNodes).map((child, i) =>
          this.parseNode(child, i)
        );
        return createElement('span', { key: index }, ...children);
      }

      // Self-closing tags
      if (tagName === 'br') {
        return createElement('br', { key: index });
      }
      if (tagName === 'hr') {
        return createElement('hr', { key: index });
      }

      // Build props
      const props = { key: index };

      // Handle links
      if (tagName === 'a' && node.getAttribute('href')) {
        props.href = node.getAttribute('href');
        props.target = '_blank';
        props.rel = 'noopener noreferrer';
      }

      // Handle images
      if (tagName === 'img') {
        if (node.getAttribute('src')) props.src = node.getAttribute('src');
        if (node.getAttribute('alt')) props.alt = node.getAttribute('alt');
        return createElement('img', props);
      }

      // Recursively parse children
      const children = Array.from(node.childNodes).map((child, i) =>
        this.parseNode(child, i)
      );

      return createElement(tagName, props, ...children);
    }

    return null;
  }

  render() {
    const { html } = this.props;

    if (!html) return null;

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const nodes = Array.from(doc.body.childNodes);

      const elements = nodes
        .map((node, index) => this.parseNode(node, index))
        .filter(Boolean);

      return createElement('div', null, ...elements);
    } catch (e) {
      // Fallback: render as plain text
      return createElement('div', null, html);
    }
  }
}

export default HtmlParser;
