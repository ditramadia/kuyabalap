/**
 * Definition of Buffer Geometry Class
 *
 * @author Eunice Siregar
 */

import { BufferGeometry } from "../core/BufferGeometry.js";
import { BufferAttribute } from "../core/BufferAttribute.js";

/** Plane Geometry Class */
class PlaneGeometry extends BufferGeometry {
  /**
   * Width of the plane.
   *
   * @type {number}
   */
  width;

  /**
   * Height of the plane.
   *
   * @type {number}
   */
  height;

  /**
   * Create a plane geometry.
   *
   * @param {number} width - Width of the plane.
   * @param {number} height - Height of the plane.
   */
  constructor(width = 1, height = 1) {
    super();
    this.width = width;
    this.height = height;
    const hw = width / 2,
      hh = height / 2;
    const vertices = new Float32Array([
      -hw,
      0,
      -hh,
      hw,
      0,
      -hh,
      hw,
      0,
      hh,
      -hw,
      0,
      hh,
      -hw,
      0,
      -hh,
      hw,
      0,
      hh,
    ]);
    this.setAttribute("position", new BufferAttribute(vertices, 3));
    this.calculateNormals();
  }

  get type() {
    return "PlaneGeometry";
  }
  
  /**
   * Save the plane geometry to JSON.
   */
  toJSON() {
    return {
      type: this.type,
      width: this.width,
      height: this.height,
    };
  }

  /**
   * Load the plane geometry from JSON.
   *
   * @param {Object} json - JSON object.
   * @return {PlaneGeometry} - Plane geometry object.
   */
  static fromJSON(json) {
    return new PlaneGeometry(json.width, json.height);
  }
}

export { PlaneGeometry };
