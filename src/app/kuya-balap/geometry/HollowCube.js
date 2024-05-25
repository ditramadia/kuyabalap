import { BufferGeometry } from '../core/BufferGeometry.js';
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowCube extends BufferGeometry {

  /**
   * 
   * @param {number} size 
   * @param {number} thicksize 
   */

  constructor(size = 1, thicksize = 1) {
    super();
    this.size = size;
    this.thicksize = thicksize;
    const smallSize = thicksize;
    const halfSmallSize = smallSize / 2;
    const positions = [];

    const addCube = (positions, x, y, z, halfSize) => {
      const hw = halfSize;
      const hh = halfSize;
      const hd = halfSize;

      // Front face
      positions.push(-hw + x, -hh + y, hd + z);
      positions.push(hw + x, -hh + y, hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(-hw + x, hh + y, hd + z);
      positions.push(-hw + x, -hh + y, hd + z);

      // Back face
      positions.push(-hw + x, -hh + y, -hd + z);
      positions.push(-hw + x, hh + y, -hd + z);
      positions.push(hw + x, hh + y, -hd + z);
      positions.push(hw + x, hh + y, -hd + z);
      positions.push(hw + x, -hh + y, -hd + z);
      positions.push(-hw + x, -hh + y, -hd + z);

      // Top face
      positions.push(-hw + x, hh + y, -hd + z);
      positions.push(-hw + x, hh + y, hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(hw + x, hh + y, -hd + z);
      positions.push(-hw + x, hh + y, -hd + z);

      // Bottom face
      positions.push(-hw + x, -hh + y, -hd + z);
      positions.push(hw + x, -hh + y, -hd + z);
      positions.push(hw + x, -hh + y, hd + z);
      positions.push(hw + x, -hh + y, hd + z);
      positions.push(-hw + x, -hh + y, hd + z);
      positions.push(-hw + x, -hh + y, -hd + z);

      // Right face
      positions.push(hw + x, -hh + y, -hd + z);
      positions.push(hw + x, hh + y, -hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(hw + x, hh + y, hd + z);
      positions.push(hw + x, -hh + y, hd + z);
      positions.push(hw + x, -hh + y, -hd + z);

      // Left face
      positions.push(-hw + x, -hh + y, -hd + z);
      positions.push(-hw + x, -hh + y, hd + z);
      positions.push(-hw + x, hh + y, hd + z);
      positions.push(-hw + x, hh + y, hd + z);
      positions.push(-hw + x, hh + y, -hd + z);
      positions.push(-hw + x, -hh + y, -hd + z);
    };

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if ((x === 0 && y === 0 && z === 0) || (x === 0 && y === 0) || (x === 0 && z === 0) || (y === 0 && z === 0)) {
            continue; 
          }
          addCube(positions, x * size, y * size, z * size, halfSmallSize);
        }
      }
    }

    const vertices = new Float32Array(positions);
    this.setAttribute("position", new BufferAttribute(vertices, 3));
    this.calculateNormals();
  }

  get type() {
    return "HollowCube";
  }

  toJSON() {
    return {
      type: this.type,
      size: this.size,
      thicksize: this.thicksize,
    };
  }

  static fromJSON(json) {
    return new HollowCube(json.size, json.thicksize);
  }

}