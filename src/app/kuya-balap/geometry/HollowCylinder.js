import { BufferGeometry } from '../core/BufferGeometry.js';
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowCylinder extends BufferGeometry {

  /**
   * 
   * @param {number} radius 
   * @param {number} length 
   * @param {number} thickness 
   * @param {number} segments 
   */

  constructor(radius = 1, length = 1, thickness = 1, segments = 32) {
    super();
    this.radius = radius;
    this.length = length;
    this.thickness = thickness;
    this.segments = segments;
    const positions = [];
    const halfLength = length / 2;
    const innerRadius = radius - thickness;

    for (let i = 0; i < segments; i++) {
      const theta1 = (i / segments) * Math.PI * 2;
      const theta2 = ((i + 1) / segments) * Math.PI * 2;

      const x1Outer = radius * Math.cos(theta1);
      const z1Outer = radius * Math.sin(theta1);
      const x2Outer = radius * Math.cos(theta2);
      const z2Outer = radius * Math.sin(theta2);

      const x1Inner = innerRadius * Math.cos(theta1);
      const z1Inner = innerRadius * Math.sin(theta1);
      const x2Inner = innerRadius * Math.cos(theta2);
      const z2Inner = innerRadius * Math.sin(theta2);

      // Outer surface
      positions.push(x1Outer, halfLength, z1Outer);
      positions.push(x2Outer, halfLength, z2Outer);
      positions.push(x2Outer, -halfLength, z2Outer);

      positions.push(x2Outer, -halfLength, z2Outer);
      positions.push(x1Outer, -halfLength, z1Outer);
      positions.push(x1Outer, halfLength, z1Outer);

      // Inner surface
      positions.push(x1Inner, halfLength, z1Inner);
      positions.push(x1Inner, -halfLength, z1Inner);
      positions.push(x2Inner, -halfLength, z2Inner);

      positions.push(x2Inner, -halfLength, z2Inner);
      positions.push(x2Inner, halfLength, z2Inner);
      positions.push(x1Inner, halfLength, z1Inner);

      // Top surface
      positions.push(x1Outer, halfLength, z1Outer);
      positions.push(x1Inner, halfLength, z1Inner);
      positions.push(x2Inner, halfLength, z2Inner);

      positions.push(x2Inner, halfLength, z2Inner);
      positions.push(x2Outer, halfLength, z2Outer);
      positions.push(x1Outer, halfLength, z1Outer);

      // Bottom surface
      positions.push(x1Outer, -halfLength, z1Outer);
      positions.push(x2Outer, -halfLength, z2Outer);
      positions.push(x2Inner, -halfLength, z2Inner);

      positions.push(x2Inner, -halfLength, z2Inner);
      positions.push(x1Inner, -halfLength, z1Inner);
      positions.push(x1Outer, -halfLength, z1Outer);
    }

    const vertices = new Float32Array(positions);
    this.setAttribute("position", new BufferAttribute(vertices, 3));
    this.calculateNormals();
  }

  get type() {
    return "HollowCylinder";
  }

  toJSON() {
    return {
      type: this.type,
      radius: this.radius,
      length: this.length,
      thickness: this.thickness,
      segments: this.segments,
    };
  }

  static fromJSON(json) {
    return new HollowCylinder(json.radius, json.length, json.thickness, json.segments);
  }
}
