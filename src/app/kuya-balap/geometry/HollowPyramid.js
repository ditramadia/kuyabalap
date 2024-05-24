import { BufferGeometry } from '../core/BufferGeometry.js';
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowPyramid extends BufferGeometry {
    constructor(radius = 1, height = 1, thickness = 0.2, segments = 32) {
        super();
        const positions = [];
        const innerRadius = radius - thickness;
        const angleIncrement = (2 * Math.PI) / segments;

        function getCoordinates(radius, angle) {
          return [radius * Math.cos(angle), radius * Math.sin(angle)];
        }

        const apex = [0, height, 0];
        for (let i = 0; i < segments; i++) {
          const angle = i * angleIncrement;
          const nextAngle = (i + 1) * angleIncrement;

          const [x1Outer, z1Outer] = getCoordinates(radius, angle);
          const [x2Outer, z2Outer] = getCoordinates(radius, nextAngle);
          const [x1Inner, z1Inner] = getCoordinates(innerRadius, angle);
          const [x2Inner, z2Inner] = getCoordinates(innerRadius, nextAngle);

          positions.push(
            x1Outer, 0, z1Outer,
            x2Outer, 0, z2Outer,
            ...apex
          );

          positions.push(
            x1Outer, 0, z1Outer,
            x1Inner, 0, z1Inner,
            x2Inner, 0, z2Inner,
            x2Inner, 0, z2Inner,
            x2Outer, 0, z2Outer,
            x1Outer, 0, z1Outer
          );
        }

        this.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
        this.calculateNormals();
    }
}