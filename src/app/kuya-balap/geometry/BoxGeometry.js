/**
 * Definition of Buffer Geometry Class
 *
 * @author Eunice Siregar
 */

import { BufferGeometry } from "../core/BufferGeometry.js";
import { BufferAttribute } from "../core/BufferAttribute.js";

/** Buffer geometry class */
class BoxGeometry extends BufferGeometry {
  /**
   * Width of the box.
   *
   * @type {number}
   */
  width;

  /**
   * Height of the box.
   *
   * @type {number}
   */
  height;

  /**
   * Depth of the box.
   *
   * @type {number}
   */
  depth;

  /**
   * Create a box geometry.
   *
   * @param {number} width - Width of the box.
   * @param {number} height - Height of the box.
   * @param {number} depth - Depth of the box.
   */
  constructor(width = 1, height = 1, depth = 1) {
    super();
    this.width = width;
    this.height = height;
    this.depth = depth;
    const hw = width / 2,
      hh = height / 2,
      hd = depth / 2;
    const vertices = new Float32Array([
      // Front face
      -hw,
      -hh,
      hd,
      hw,
      -hh,
      hd,
      hw,
      hh,
      hd,
      hw,
      hh,
      hd,
      -hw,
      hh,
      hd,
      -hw,
      -hh,
      hd,

      // Back face
      -hw,
      -hh,
      -hd,
      -hw,
      hh,
      -hd,
      hw,
      hh,
      -hd,
      hw,
      hh,
      -hd,
      hw,
      -hh,
      -hd,
      -hw,
      -hh,
      -hd,

      // Top face
      -hw,
      hh,
      -hd,
      -hw,
      hh,
      hd,
      hw,
      hh,
      hd,
      hw,
      hh,
      hd,
      hw,
      hh,
      -hd,
      -hw,
      hh,
      -hd,

      // Bottom face
      -hw,
      -hh,
      -hd,
      hw,
      -hh,
      -hd,
      hw,
      -hh,
      hd,
      hw,
      -hh,
      hd,
      -hw,
      -hh,
      hd,
      -hw,
      -hh,
      -hd,

      // Right face
      hw,
      -hh,
      -hd,
      hw,
      hh,
      -hd,
      hw,
      hh,
      hd,
      hw,
      hh,
      hd,
      hw,
      -hh,
      hd,
      hw,
      -hh,
      -hd,

      // Left face
      -hw,
      -hh,
      -hd,
      -hw,
      -hh,
      hd,
      -hw,
      hh,
      hd,
      -hw,
      hh,
      hd,
      -hw,
      hh,
      -hd,
      -hw,
      -hh,
      -hd,
    ]);
    this.setAttribute("position", new BufferAttribute(vertices, 3));
    this.calculateNormals();
  }

  /**
   * Save the box geometry to JSON.
   */
  toJSON() {
    return {
      width: this.width,
      height: this.height,
      depth: this.depth,
    };
  }
}

export { BoxGeometry };
