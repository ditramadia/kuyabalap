import { BufferGeometry } from '../core/BufferGeometry.js';
import { BufferAttribute } from "../core/BufferAttribute.js";

export class HollowPyramid extends BufferGeometry {
    /**
     * 
     * @param {number} radius 
     * @param {number} height 
     * @param {number} thickness 
     * @param {number} segments 
     */

    constructor(radius = 1, height = 1, thickness = 1, segments = 32) {
        super();
        this.radius = radius;
        this.height = height;
        this.thickness = thickness;
        this.segments = segments;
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

    get type() {
        return "HollowPyramid";
    }

    toJSON() {
      return {
        type: this.type,
        radius: this.radius,
        height: this.height,
        thickness: this.thickness,
        segments: this.segments
      }
    }

    static fromJSON(json) {
      return new HollowPyramid(json.radius, json.height, json.thickness, json.segments);
    }
}