/**
 * Definition of Buffer Geometry Class
 *
 * @author Ditra Amadia
 */

import BufferAttribute from "./BufferAttribute";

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
   * Buffer geometry indices.
   *
   * @access private
   * @type {BufferAttribute}
   * @default undefined
   */
  _indices = undefined;

  /**
   * Create a buffer geometry.
   */
  constructor() {
    this._attributes = {};
    this._indices = undefined;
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
   * Get indices attribute.
   *
   * @return {BufferAttribute} - Buffer geometry indices.
   */
  get indices() {
    return this._indices;
  }

  /**
   * Set indices to buffer geometry.
   *
   * @param {BufferAttribute} indices - Buffer attribute for indices to set.
   * @return {BufferGeometry} - Updated buffer geometry object.
   */
  setIndices(indices) {
    this._indices = indices;
    return this;
  }

  /**
   * Remove indices from buffer geometry.
   *
   * @return {BufferGeometry} - Updated buffer geometry object.
   */
  removeIndices() {
    this._indices = undefined;
    return this;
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
   * Get attribute
   *
   * @param {string} name - Name of the attribute.
   * @return {BufferAttribute} - Buffer attribute object.
   */
  getAttribute(name) {
    return this._attributes[name];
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

export default BufferGeometry;
