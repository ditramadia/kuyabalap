/**
 * Definition of Control View.
 *
 * @author Ditra Amadia
 */

import { ControlController, ModalController } from "../controllers/index.js";
import {
  PerspectiveCamera,
  OrthographicCamera,
  ObliqueCamera,
} from "../kuya-balap/KuyaBalap.js";

/** Control view class */
class ControlView {
  /**
   * Section control DOM.
   *
   * @access private
   * @type {HTMLSectionElement}
   */
  static _section_control;

  /**
   * Initialize control view.
   *
   * @param {HTMLSectionElement} dom - Section control DOM.
   */
  static init(dom) {
    ControlView._section_control = dom;
  }

  /**
   * Reset control view.
   */
  static reset() {
    ControlView._section_control.innerHTML = "";
  }

  /**
   * Render position control.
   *
   * @param {number[]} position - Position of the control.
   */
  static renderPosition(position) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("property");
    newDiv.innerHTML = `
        <label class="property-label text-body">Position</label>
        <div class="attributes">
          <div class="attribute-keys">
            <label class="attribute-label text-body">x</label>
            <label class="attribute-label text-body">y</label>
            <label class="attribute-label text-body">z</label>
          </div>
          <div class="attribute-values">
            <input id="pos-x-input" class="attribute-input" type="text" value="${position[0]}">
            <input id="pos-y-input" class="attribute-input" type="text" value="${position[1]}">
            <input id="pos-z-input" class="attribute-input" type="text" value="${position[2]}">
          </div>
        </div>
      `;

    newDiv.querySelector("#pos-x-input").addEventListener("change", (e) => {
      ControlController.transformPosition([
        parseInt(e.target.value),
        parseInt(position[1]),
        parseInt(position[2]),
      ]);
    });

    newDiv.querySelector("#pos-y-input").addEventListener("change", (e) => {
      ControlController.transformPosition([
        parseInt(position[0]),
        parseInt(e.target.value),
        parseInt(position[2]),
      ]);
    });

    newDiv.querySelector("#pos-z-input").addEventListener("change", (e) => {
      ControlController.transformPosition([
        parseInt(position[0]),
        parseInt(position[1]),
        parseInt(e.target.value),
      ]);
    });

    this._section_control.appendChild(newDiv);
  }

  /**
   * Render rotation control.
   *
   * @param {number[]} rotation - Rotation of the control.
   */
  static renderRotation(rotation) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("property");
    newDiv.innerHTML = `
        <label class="property-label text-body">Rotation</label>
        <div class="attributes">
          <div class="attribute-keys">
            <label class="attribute-label text-body">x</label>
            <label class="attribute-label text-body">y</label>
            <label class="attribute-label text-body">z</label>
          </div>
          <div class="attribute-values">
            <input id="rot-x-input" class="attribute-input" type="text" value="${rotation[0]}">
            <input id="rot-y-input" class="attribute-input" type="text" value="${rotation[1]}">
            <input id="rot-z-input" class="attribute-input" type="text" value="${rotation[2]}">
          </div>
        </div>
      `;

    newDiv.querySelector("#rot-x-input").addEventListener("change", (e) => {
      ControlController.transformRotation([
        parseInt(e.target.value),
        parseInt(rotation[1]),
        parseInt(rotation[2]),
      ]);
    });

    newDiv.querySelector("#rot-y-input").addEventListener("change", (e) => {
      ControlController.transformRotation([
        parseInt(rotation[0]),
        parseInt(e.target.value),
        parseInt(rotation[2]),
      ]);
    });

    newDiv.querySelector("#rot-z-input").addEventListener("change", (e) => {
      ControlController.transformRotation([
        parseInt(rotation[0]),
        parseInt(rotation[1]),
        parseInt(e.target.value),
      ]);
    });

    this._section_control.appendChild(newDiv);
  }

  /**
   * Render scale control.
   *
   * @param {number[]} scale - Scale of the control.
   */
  static renderScale(scale) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("property");
    newDiv.innerHTML = `
        <label class="property-label text-body">Scale</label>
        <div class="attributes">
          <div class="attribute-keys">
            <label class="attribute-label text-body">x</label>
            <label class="attribute-label text-body">y</label>
            <label class="attribute-label text-body">z</label>
          </div>
          <div class="attribute-values">
            <input id="sca-x-input" class="attribute-input" type="text" value="${scale[0]}">
            <input id="sca-y-input" class="attribute-input" type="text" value="${scale[1]}">
            <input id="sca-z-input" class="attribute-input" type="text" value="${scale[2]}">
          </div>
        </div>
      `;

    newDiv.querySelector("#sca-x-input").addEventListener("change", (e) => {
      ControlController.transformScale([
        parseInt(e.target.value),
        parseInt(scale[1]),
        parseInt(scale[2]),
      ]);
    });

    newDiv.querySelector("#sca-y-input").addEventListener("change", (e) => {
      ControlController.transformScale([
        parseInt(scale[0]),
        parseInt(e.target.value),
        parseInt(scale[2]),
      ]);
    });

    newDiv.querySelector("#sca-z-input").addEventListener("change", (e) => {
      ControlController.transformScale([
        parseInt(scale[0]),
        parseInt(scale[1]),
        parseInt(e.target.value),
      ]);
    });

    this._section_control.appendChild(newDiv);
  }

  /**
   * Render material control.
   *
   * @param {BasicMaterial} selectedMaterial - Selected material.
   * @param {BasicMaterial[]} materials - Materials.
   */
  static renderMaterial(selectedMaterial, materials) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("property");
    newDiv.innerHTML = `
      <label class="property-label text-body">Materials</label>
      <div class="attributes">
        <div class="attribute-values">
          <div class="attribute-select">
            <select id="type-input">
              ${materials.map((material) => {
                return `<option value="${material.id}" ${
                  material.id === selectedMaterial.id && "selected"
                }>${material.name}</option>`;
              })}
            </select>
          </div>
          <div class="attribute-values">
            <button id="add-material-btn" class="button text-body">+ New material</button>
          </div>
        </div>
      </div>
      `;

    newDiv.querySelector("#type-input").addEventListener("change", (e) => {
      ControlController.changeMaterial(e.target.value);
    });

    newDiv.querySelector("#add-material-btn").addEventListener("click", () => {
      ModalController.openCreateMaterial();
    });

    this._section_control.appendChild(newDiv);
  }

  /**
   * Render camera control.
   *
   * @param {Camera} camera - Camera.
   */
  static renderCamera(camera) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("property");
    newDiv.innerHTML = `
      <label class="property-label text-body">Camera</label>
      <div class="attributes">
        <div class="attribute-keys">
          <label class="attribute-label text-body">Type</label>
        </div>
        <div class="attribute-values">
          <div class="attribute-select">
            <select id="type-input">
              <option value="perspective" ${
                camera instanceof PerspectiveCamera && "selected"
              }>Perspective</option>
              <option value="orthographic" ${
                camera instanceof OrthographicCamera && "selected"
              }>Orthographic</option>
              <option value="oblique" ${
                camera instanceof ObliqueCamera && "selected"
              }>Oblique</option>
            </select>
          </div>
        </div>
      </div>
    `;

    newDiv.querySelector("#type-input").addEventListener("change", (e) => {
      ControlController.changeCamera(e.target.value);
    });

    this._section_control.appendChild(newDiv);
  }
}

export { ControlView };
