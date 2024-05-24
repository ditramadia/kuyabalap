/**
 * Definition of Buffer Geometry Class
 *
 * @author Ditra Amadia
 */

import { Vector3 } from "../maths/Vector3.js";
import { BufferAttribute } from "./BufferAttribute.js";

/** Buffer attribute class */
class BufferGeometry {
  /**
   * Buffer geometry attributes.
   *
   * @access private
   * @type {Map<string, BufferAttribute>}
   * @default {}
   */
  _attributes = {};

  /**
   * Use vertex colors flag.
   *
   * @type {boolean}
   * @default false
   */
  useVertexColors = false;

  /**
   * Create a buffer geometry.
   */
  constructor() {
    this._attributes = {};
  }

  /**
   * Get attributes.
   *
   * @return {Map<string, BufferAttribute>} - Buffer geometry attributes.
   */
  get attributes() {
    return this._attributes;
  }

  /**
   * Get attribute
   *
   * @param {string} name - Name of the attribute.
   * @return {BufferAttribute} - Buffer attribute object.
   */
  getAttribute(name) {
    return this._attributes[name];
  }

  /**
   * Set attribute to buffer geometry.
   *
   * @param {string} name - Name of the attribute.
   * @param {BufferAttribute} attribute - Buffer attribute to set.
   * @return {BufferGeometry} - Updated buffer geometry object.
   */
  setAttribute(name, attribute) {
    this._attributes[name] = attribute;
    return this;
  }

  /**
   * Remove attribute.
   *
   * @param {string} name - Name of the attribute.
   * @return  {BufferGeometry} - Updated buffer geometry object.
   */
  removeAttribute(name) {
    delete this._attributes[name];
    return this;
  }

  /**
   * Calculate normals.
   *
   * @param {boolean} forceNewAttribute - Force new attribute to calculate normals flag.
   */
  calculateNormals(forceNewAttribute = false) {
    const position = this.getAttribute("position");
    if (!position) {
      alert("BufferGeometry: Missing position attribute");
      return;
    }

    let normal = this.getAttribute("normal");
    if (forceNewAttribute || !normal) {
      normal = new BufferAttribute(
        new Float32Array(position.length),
        position.size
      );
    }

    const pA = new Vector3();
    const pB = new Vector3();
    const pC = new Vector3();
    for (let i = 0; i < position.length; i += 3) {
      pA.setBufferAttribute(position, i);
      pB.setBufferAttribute(position, i + 1);
      pC.setBufferAttribute(position, i + 2);

      pC.sub(pB);
      pB.sub(pA);
      pB.cross(pC);

      const d = pB.normalize().toArray();
      normal.set(i, d);
      normal.set(i + 1, d);
      normal.set(i + 2, d);
    }
    this.setAttribute("normal", normal);
  }

  get type() {
    return "BufferGeometry";
  }

  /**
   * Save buffer geometry to JSON.
   */
  toJSON() {
    const data = {
      type : this.type,
      attributes : {}
    }
    for (const [key, value] of this._attributes) {
      data.attributes[key] = value.toJSON();
    }
    return data;
  }

  /**
   * Load buffer geometry from JSON.
   *
   * @param {Object} json - JSON object.
   * @return {BufferGeometry} - Buffer geometry object.
   */
  static fromJSON(json) {
    const geometry = new BufferGeometry();
    for (const [key, value] of json.attributes) {
      geometry.setAttribute(key, BufferAttribute.fromJSON(value));
    }
    return geometry;
  }


}

export { BufferGeometry };
