import React from 'react'
import { createRoot } from 'react-dom/client'
import Widget from './Widget'
import style from './index.css?inline'

class NeuralServeWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const mountPoint = document.createElement('div');
    const styleElement = document.createElement('style');
    styleElement.textContent = style;
    
    const botId = this.getAttribute('data-bot-id') || 'default';
    
    if (this.shadowRoot) {
      this.shadowRoot.appendChild(styleElement);
      this.shadowRoot.appendChild(mountPoint);
      
      const root = createRoot(mountPoint);
      root.render(
        <React.StrictMode>
          <Widget botId={botId} />
        </React.StrictMode>
      );
    }
  }
}

if (!customElements.get('neuralserve-widget')) {
  customElements.define('neuralserve-widget', NeuralServeWidget);
}

// Auto-inject if script tag has the right attributes
const scriptTags = document.getElementsByTagName('script');
const myScript = Array.from(scriptTags).find(s => s.src.includes('chatbot-widget.js'));
if (myScript && myScript.getAttribute('data-bot-id')) {
  const widget = document.createElement('neuralserve-widget');
  widget.setAttribute('data-bot-id', myScript.getAttribute('data-bot-id')!);
  document.body.appendChild(widget);
}
