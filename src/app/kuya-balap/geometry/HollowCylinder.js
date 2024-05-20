// HollowCylinder.js

import { BufferGeometry } from '../core/BufferGeometry.js';
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowCylinder extends BufferGeometry {
  constructor(radius = 1, length = 1, thickness = 1, segments = 32) {
    super();
    const positions = [];

    const generateCylinder = (positions, radius, length, thickness, segments) => {
      const halfLength = length / 2;
      const innerRadius = radius - thickness;
      
      for (let i = 0; i < segments; i++) {
        const theta1 = (i / segments) * Math.PI * 2;
        const theta2 = ((i + 1) / segments) * Math.PI * 2;

        const z1Outer = radius * Math.cos(theta1);
        const y1Outer = radius * Math.sin(theta1);
        const z2Outer = radius * Math.cos(theta2);
        const y2Outer = radius * Math.sin(theta2);

        const z1Inner = innerRadius * Math.cos(theta1);
        const y1Inner = innerRadius * Math.sin(theta1);
        const z2Inner = innerRadius * Math.cos(theta2);
        const y2Inner = innerRadius * Math.sin(theta2);

        // Create vertices for the outer side faces
        positions.push(halfLength, y1Outer, z1Outer);
        positions.push(halfLength, y2Outer, z2Outer);
        positions.push(-halfLength, y2Outer, z2Outer);

        positions.push(-halfLength, y2Outer, z2Outer);
        positions.push(-halfLength, y1Outer, z1Outer);
        positions.push(halfLength, y1Outer, z1Outer);

        // Create vertices for the inner side faces
        positions.push(halfLength, y1Inner, z1Inner);
        positions.push(-halfLength, y1Inner, z1Inner);
        positions.push(-halfLength, y2Inner, z2Inner);

        positions.push(-halfLength, y2Inner, z2Inner);
        positions.push(halfLength, y2Inner, z2Inner);
        positions.push(halfLength, y1Inner, z1Inner);

        // Create vertices for the front faces
        positions.push(halfLength, y1Outer, z1Outer);
        positions.push(halfLength, y1Inner, z1Inner);
        positions.push(halfLength, y2Inner, z2Inner);

        positions.push(halfLength, y2Inner, z2Inner);
        positions.push(halfLength, y2Outer, z2Outer);
        positions.push(halfLength, y1Outer, z1Outer);

        // Create vertices for the back faces
        positions.push(-halfLength, y1Outer, z1Outer);
        positions.push(-halfLength, y2Outer, z2Outer);
        positions.push(-halfLength, y2Inner, z2Inner);

        positions.push(-halfLength, y2Inner, z2Inner);
        positions.push(-halfLength, y1Inner, z1Inner);
        positions.push(-halfLength, y1Outer, z1Outer);
      }
    };

    generateCylinder(positions, radius, length, thickness, segments);

    const vertices = new Float32Array(positions);
    this.setAttribute("position", new BufferAttribute(vertices, 3));
    this.calculateNormals();
  }
}
