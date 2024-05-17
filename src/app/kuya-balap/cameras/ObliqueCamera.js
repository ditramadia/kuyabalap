import { Matrix4 } from "../maths/Matrix4.js"
import { Camera } from "./Camera.js"
/**
 * Oblique Camera Class for camera node.
 * @extends Camera
 */
export class ObliqueCamera extends Camera{
    /** @type {number} */
    _top
    /** @type {number} */
    _bottom
    /** @type {number} */
    _left
    /** @type {number} */
    _right
    /** @type {number} */
    _near
    /** @type {number} */
    _far
    /** @type {number} */
    _theta
    /** @type {number} */
    _phi

    /**
     * Create an oblique camera with values.
     * @param {number} top - Top value of the camera.
     * @param {number} bottom - Bottom value of the camera.
     * @param {number} left - Left value of the camera.
     * @param {number} right - Right value of the camera.
     * @param {number} near - Near value of the camera.
     * @param {number} far - Far value of the camera.
     * @param {number} theta - Theta value of the camera.
     * @param {number} phi - Phi value of the camera.
     */
    constructor(top, bottom, left, right, near, far, theta = 45){
        super();
        this._top = top;
        this._bottom = bottom;
        this._left = left;
        this._right = right;
        this._near = near;
        this._far = far;
        this._theta = theta;
        this.computeProjectionMatrix()
    }

    /**
     * Compute the projection matrix of the camera.
     * @override
     */
    computeProjectionMatrix(){
        const d = [
            (this._right - this._left) / (2 * this.zoom),
            (this._top - this._bottom) / (2 * this.zoom),
            (this._right - this._left) / 2,
            (this._top - this._bottom) / 2,
        ];
        const border = [
            -(d[2] + d[0])/2,
            (d[2] + d[0])/2,
            -(d[3] + d[1])/2,
            (d[3] + d[1])/2,
        ]
        this._projectionMatrix = Matrix4.oblique(
            this._top,
            this._bottom,
            this._left,
            this._right,
            this._near,
            this._far,
            this._theta,
            1
        );
    }

}