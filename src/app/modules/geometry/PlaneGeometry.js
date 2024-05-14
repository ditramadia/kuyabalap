import { BufferGeometry } from './BufferGeometry.js';
import { BufferAttribute } from './BufferAttribute.js';
export class PlaneGeometry extends BufferGeometry {
    /**
     * Width of the plane
     * @type {number}
     */
    width
    /**
     * Height of the plane
     * @type {number}
     */
    height

    /**
     * Constructor
     * @constructor
     * @param {number} width - Width of the plane
     * @param {number} height - Height of the plane
     */

    constructor(width=1, height=1) {
        super();
        this.width = width;
        this.height = height;
        const hw = width/2, hh = height/2;
        const vertices = new Float32Array([
            -hw, 0, -hh,
            hw,  0, -hh,
            hw,  0, hh,
            -hw, 0, hh,
            -hw, 0, -hh,
            hw,  0, hh,
        ]);
        this.setAttribute('position', new BufferAttribute(vertices, 3));
        this.calculateNormals();
    }
}
