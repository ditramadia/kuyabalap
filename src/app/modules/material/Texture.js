import { WebGLType } from '../core/Type.js'
export class Texture {
    /**
     * Image of the texture
     * @type {Image}
     */
    image
    /**
     * Wrap mode for S axis
     * @type {number}
     */
    wrapS
    /**
     * Wrap mode for T axis
     * @type {number}
     */
    wrapT
    /**
     * Magnification filter
     * @type {number}
     */
    magFilter
    /**
     * Minification filter
     * @type {number}
     */
    minFilter
    /**
     * Format of the texture
     * @type {WebGLTextureType}
     */
    format
    /**
     * Type of the texture
     * @type {WebGLType}
     */
    dtype
    /**
     * Generate mipmaps
     * @type {boolean}
     */
    generateMipmaps
    constructor(){
        this.wrapS = 33071
        this.wrapT = 33071
        this.magFilter = 9729
        this.minFilter = 9729
        this.format = 6408
        this.dtype = 5121
        this.generateMipmaps = true;
    }
}