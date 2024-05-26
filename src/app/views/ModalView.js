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
   * Render create basic attribute.
   *
   * @param {HTMLDivElement} property - Property DOM.
   */
  static _renderCreateBasicAttribute(property) {
    property.innerHTML = "";
    property.innerHTML = `
      <div class="attributes">
        <div class="attribute-keys">
          <label class="attribute-label text-body">Color</label>
        </div>
        <div class="attribute-values">
          <input type="color" value="#ffffff" id="color-input" class="attribute-input">
        </div>
      </div>
    `;
  }

  /**
   * Render create phong attribute.
   *
   * @param {HTMLDivElement} property - Property DOM.
   */
  static _renderCreatePhongAttribute(property) {
    property.innerHTML = "";
    property.innerHTML = `
      <div class="attributes">
        <div class="attribute-keys">
          <label class="attribute-label text-body">Ambient</label>
          <label class="attribute-label text-body">Diffuse</label>
          <label class="attribute-label text-body">Specular</label>
          <label class="attribute-label text-body">Shininess</label>
        </div>
        <div class="attribute-values">
          <input type="color" value="#ffffff" id="ambient-input" class="attribute-input">
          <input type="color" value="#ffffff" id="diffuse-input" class="attribute-input">
          <input type="color" value="#ffffff" id="specular-input" class="attribute-input">
          <input type="number" value="32" id="shininess-input" class="attribute-input">
        </div>
      </div>
    `;
  }

  /**
   * Render create material modal.
   */
  static renderCreateMaterial() {
    this._div_modalContainer.classList.add("scrim");

    const modal = document.createElement("div");
    modal.className = "modal";
    // TODO: Add modal form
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

        <div id="mat-attribute" class="property">
        </div>

      </div>

      <div class="button-container">
        <button id="create-material">Create</button>
        <button id="close-modal">Cancel</button>
      </div>
    `;

    const property = modal.querySelector("#mat-attribute");
    ModalView._renderCreateBasicAttribute(property);

    modal.querySelector("#close-modal").addEventListener("click", () => {
      ModalView.clear();
    });

    const div_materialType = modal.querySelector("#type-input");
    div_materialType.addEventListener("change", (e) => {
      if (e.target.value === "Basic") {
        ModalView._renderCreateBasicAttribute(property);
      } else if (e.target.value === "Phong") {
        ModalView._renderCreatePhongAttribute(property);
      }
    });

    modal.querySelector("#create-material").addEventListener("click", () => {
      const name = modal.querySelector("#name-input").value;
      const type = modal.querySelector("#type-input").value;
      if (type === "Basic") {
        const color = modal.querySelector("#color-input").value;
        MaterialController.create(name, type, { color: color });
      } else if (type === "Phong") {
        const ambient = modal.querySelector("#ambient-input").value;
        const diffuse = modal.querySelector("#diffuse-input").value;
        const specular = modal.querySelector("#specular-input").value;
        const shininess = modal.querySelector("#shininess-input").value;
        MaterialController.create(name, type, {
          ambient: ambient,
          diffuse: diffuse,
          specular: specular,
          shininess: shininess,
        });
      }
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
