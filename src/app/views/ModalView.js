/**
 * Definition of ModalView.
 *
 * @author Ditra Amadia
 */

import { MaterialController } from "../controllers/index.js";

/** Modal view class */
class ModalView {
  /**
   * Modal container DOM.
   *
   * @access private
   * @type {HTMLDivElement}
   */
  static _div_modalContainer;

  /**
   * Initialize modal view.
   *
   * @param {HTMLDivElement} dom - Modal contaienr DOM.
   */
  static init(dom) {
    this._div_modalContainer = dom;
  }

  /**
   * Render create material modal.
   */
  static renderCreateMaterial() {
    this._div_modalContainer.classList.add("scrim");

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
      <div class="property-container">

        <div class="property">
          <label class="property-label text-body">New material</label>

          <div class="attributes">
            <div class="attribute-keys">
              <label class="attribute-label text-body">Name</label>
              <label class="attribute-label text-body">Type</label>
            </div>
            <div class="attribute-values">
              <input type="text" value="Material" id="name-input" class="attribute-input">
              <div class="attribute-select">
                <select id="type-input">
                  <option value="Basic" selected>Basic</option>
                  <option value="Phong">Phong</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="property">
          <div class="attributes">
            <div class="attribute-keys">
              <label class="attribute-label text-body">Color</label>
            </div>
            <div class="attribute-values">
              <input type="color" value="#ffffff" id="color-input" class="attribute-input">
            </div>
          </div>
        </div>
      </div>

      <div class="button-container">
        <button id="create-material">Create</button>
        <button id="close-modal">Cancel</button>
      </div>
    `;

    modal.querySelector("#create-material").addEventListener("click", () => {
      const name = modal.querySelector("#name-input").value;
      const type = modal.querySelector("#type-input").value;
      const color = modal.querySelector("#color-input").value;
      MaterialController.create(name, type, color);
      ModalView.clear();
    });

    modal.querySelector("#close-modal").addEventListener("click", () => {
      ModalView.clear();
    });

    ModalView._div_modalContainer.appendChild(modal);
  }

  /**
   * Clear modal.
   */
  static clear() {
    ModalView._div_modalContainer.innerHTML = "";
    ModalView._div_modalContainer.classList.remove("scrim");
  }
}

export { ModalView };
