import { ShaderMaterial } from "./ShaderMaterial.js";
import { Color } from "../maths/Color.js";
import { Vector3 } from "../maths/Vector3.js";

import phongVertShaderSrc from "../renderers/shaders/phongVert.glsl.js";
import phongFragShaderSrc from "../renderers/shaders/phongFrag.glsl.js";

class PhongMaterial extends ShaderMaterial {
  /**
   * Ambient color of the material.
   *
   * @access private
   * @type {Color}
   */
  _ambient;

  /**
   * Diffuse color of the material.
   *
   * @access private
   * @type {Color}
   */
  _diffuse;

  /**
   * Specular color of the material.
   *
   * @access private
   * @type {Color}
   */
  _specular;

  /**
   * Shininess of the material.
   *
   * @access private
   * @type {number}
   */
  _shininess;

  /**
   * Position of the light.
   *
   * @access private
   * @type {Vector3}
   */
  _lightPosition;

  /**
   *
   * @param {Object} options - Options for the phong material.
   * @param {string} options.name - Name of the material.
   * @param {Color} options.ambient - Ambient color of the material.
   * @param {Color | Texture} options.diffuse - Diffuse color of the material.
   * @param {Color | Texture} options.specular - Specular color of the material.
   * @param {number} options.shininess - Shininess of the material.
   * @param {Vector3} options.lightPosition - Position of the light.
   */
  constructor(options = {}) {
    const { name, ambient, diffuse, specular, shininess, lightPosition } =
      options;
    super(name, phongVertShaderSrc, phongFragShaderSrc, {
      ambient,
      diffuse,
      specular,
      shininess,
      lightPosition,
    });
    this._ambient = this.uniforms["ambient"];
    this._diffuse = this.uniforms["diffuse"];
    this._specular = this.uniforms["specular"];
    this._shininess = this.uniforms["shininess"];
    this._lightPosition = this.uniforms["lightPosition"];
    this._type = "PhongMaterial";
  }

  /**
   * Get the ambient color of the material.
   *
   * @return {Color} - Ambient color of the material.
   */
  get ambient() {
    return this.uniforms["ambient"];
  }

  /**
   * Get the diffuse color of the material.
   *
   * @return {Color} - Diffuse color of the material.
   */
  get diffuse() {
    return this.uniforms["diffuse"];
  }

  /**
   * Get the specular color of the material.
   *
   * @return {Color} - Specular color of the material.
   */
  get specular() {
    return this.uniforms["specular"];
  }

  /**
   * Get the shininess of the material.
   *
   * @return {number} - Shininess of the material.
   */
  get shininess() {
    return this.uniforms["shininess"];
  }

  get type() {
    return "PhongMaterial";
  }

  /**
   * Get the position of the light.
   *
   * @return {Vector3} - Position of the light.
   */
  get lightPosition() {
    return this.uniforms["lightPosition"];
  }
   /**
     * Save the material to JSON.
     */
   toJSON(){
    return {
        ...super.toJSON(),
        ambient: this.ambient.toJSON(),
        diffuse: this.diffuse.toJSON(),
        specular: this.specular.toJSON(),
        shininess: this.shininess,
        lightPosition: this.lightPosition.toJSON(),
    };
}

/**
 * Load the material from JSON.
 * @param {Object} json - JSON representation of the material.
 * @return {PhongMaterial} - A new phong material.
 */
static fromJSON(json) {
    const material =  new PhongMaterial({
        name: json.name,
        ambient: Color.fromJSON(json.ambient),
        diffuse: Color.fromJSON(json.diffuse),
        specular: Color.fromJSON(json.specular),
        shininess: json.shininess,
        lightPosition: Vector3.fromJSON(json.lightPosition),
    });
    return material;
  }

}

export { PhongMaterial };
