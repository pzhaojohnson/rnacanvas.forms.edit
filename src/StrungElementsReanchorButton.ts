import type { App } from './App';

import { TextButton } from './TextButton';

export class StrungElementsReanchorButton {
  readonly #targetApp;

  readonly #button = new TextButton('Re-anchor', () => this.press());

  constructor(targetApp: App) {
    this.#targetApp = targetApp;

    this.domNode.style.marginTop = '16px';

    targetApp.selectedStrungElements.addEventListener('change', () => {
      document.body.contains(this.domNode) ? this.refresh() : {};
    });
  }

  get domNode() {
    return this.#button.domNode;
  }

  press(): void {
    let selectedStrungElements = this.#targetApp.selectedStrungElements.toArray();

    if (selectedStrungElements.length == 0) {
      return;
    }

    this.#targetApp.pushUndoStack();

    selectedStrungElements.forEach(strungElement => strungElement.reanchor());
  }

  refresh(): void {
    let selectedStrungElements = this.#targetApp.selectedStrungElements.toArray();

    if (selectedStrungElements.length == 0) {
      this.#button.disable();
      this.#button.tooltip.textContent = 'No strung elements are selected.';
    } else if (selectedStrungElements.length == 1) {
      this.#button.enable();
      this.#button.tooltip.textContent = 'Re-anchor the selected strung element.';
    } else {
      this.#button.enable();
      this.#button.tooltip.textContent = 'Re-anchor the selected strung elements.';
    }
  }
}
