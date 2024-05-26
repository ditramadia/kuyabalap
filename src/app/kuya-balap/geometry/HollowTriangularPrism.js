import { BufferGeometry } from "../core/BufferGeometry.js";
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowTringularPrism extends BufferGeometry {
  constructor(radius = 1, length = 1, thickness = 0.2) {
    super();
    const positions = [];
    const halfLength = length / 2;
    const innerRadius = radius - thickness;

    const angles = [0, (2 / 3) * Math.PI, (4 / 3) * Math.PI];

    function getCoordinates(radius, angle) {
      return [radius * Math.cos(angle), radius * Math.sin(angle)];
    }

    for (let i = 0; i < 3; i++) {
      const next = (i + 1) % 3;

      const [x1Outer, z1Outer] = getCoordinates(radius, angles[i]);
      const [x2Outer, z2Outer] = getCoordinates(radius, angles[next]);

      const [x1Inner, z1Inner] = getCoordinates(innerRadius, angles[i]);
      const [x2Inner, z2Inner] = getCoordinates(innerRadius, angles[next]);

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
}
