import {ShaderMaterial} from './ShaderMaterial.js';
import {Color} from '../maths/Color.js';
import fragmentPhong from './shaders/phongFrag.glsl.js';
import vertexPhong from './shaders/PhongVert.glsl.js';
export class PhongMaterial extends  ShaderMaterial{
    /**
     * 
     * @param {{name, ambient: Color, diffuse: Color | Texture, specular: Color | Texture, shininess: number}} options 
     */
    constructor(options={}) {
        const {name, ambient, diffuse, specular, shininess} = options;
        super({
            name,
            vertexShader: vertexPhong,
            fragmentShader: fragmentPhong,
            uniforms: {
                ambient: ambient || Color.WHITE(),
                diffuse: diffuse || Color.WHITE(),
                specular: specular || Color.WHITE(),
                shininess: shininess || 32,
            },
        });
    }
    /**
     * Get the ambient color of the material.
     * @type {Color}
     */
    get ambient(){
        return this.uniforms['ambient'];
    }

    /**
     * Get the diffuse color of the material.
     * @type {Color}
     */
    get diffuse(){
        return this.uniforms['diffuse'];
    }

    /**
     * Get the specular color of the material.
     * @type {Color}
     */
    get specular(){
        return this.uniforms['specular'];
    }

    /**
     * Get the shininess of the material.
     * @type {number}
     */
    get shininess(){
        return this.uniforms['shininess'];
    }
}