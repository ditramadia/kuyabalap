// Buffer Attribute module
// Class definition for buffer attribute

import { BufferAttribute } from "./BufferAttribute";

/**
 * Buffer attribute class
 * @class
 */
export class BufferGeometry {
  /**
   * Buffer geometry attributes
   * @type {Map<string, BufferAttribute>}
   * @member @private
   * @default {}
   */
  _attributes = {};

  /**
   * Buffer geometry indices
   * @type {BufferAttribute}
   * @member @private
   * @default undefined
   */
  _indices = undefined;

  constructor() {
    this._attributes = {};
    this._indices = undefined;
  }

  /**
   * Getter methods
   * @method @public
   */
  get attributes() {
    return this._attributes;
  }
  get indices() {
    return this._indices;
  }

  /**
   * Set indices
   * @method @public
   * @param {BufferAttribute} indices - Buffer attribute for indices to set
   * @returns {BufferGeometry} - Updated buffer geometry object
   */
  setIndices(indices) {
    this._indices = indices;
    return this;
  }

  /**
   * Remove indices
   * @method @public
   * @returns {BufferGeometry} - Updated buffer geometry object
   */
  removeIndices() {
    this._indices = undefined;
    return this;
  }

  /**
   * Set attribute
   * @member @public
   * @param {string} name - Name of the attribute
   * @param {BufferAttribute} attribute - Buffer attribute to set
   * @returns {BufferGeometry} - Updated buffer geometry object
   */
  setAttribute(name, attribute) {
    this._attributes[name] = attribute;
    return this;
  }

  /**
   * Get attribute
   * @member @public
   * @param {string} name - Name of the attribute
   * @returns {BufferAttribute} - Buffer attribute object
   */
  getAttribute(name) {
    return this._attributes[name];
  }

  /**
   * Remove attribute
   * @member @public
   * @param {string} name - Name of the attribute
   * @returns  {BufferGeometry} - Updated buffer geometry object
   */
  removeAttribute(name) {
    delete this._attributes[name];
    return this;
  }

  /**
   * Calculate normals
   * @member @public
   * @param {boolean} forceNewAttribute - Force new attribute to calculate normals flag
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
    for (let i = 0; i < position.length; i += 9) {
      pA.fromBufferAttribute(position, i);
      pB.fromBufferAttribute(position, i + 1);
      pC.fromBufferAttribute(position, i + 2);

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
}
