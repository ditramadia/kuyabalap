/**
 * Definition of Shader Material Class
 *
 * @author Eunice Siregar
 */

/** Shader Material Class */
class ShaderMaterial {
  static _idCounter = 0;

  /**
   * Shader material id.
   *
   * @access protected
   * @type {string}
   */
  _id = "M" + (ShaderMaterial._idCounter++).toString();

  /**
   * Shader material name.
   *
   * @access protected
   * @type {string}
   */
  _name;

  /**
   * Fragment shader source.
   *
   * @access protected
   * @type {string}
   */
  _fragmentShader;

  /**
   * Vertex shader source.
   *
   * @access protected
   * @type {string}
   */
  _vertexShader;

  /**
   * Uniforms of the shader material.
   *
   * @access protected
   * @type {string}
   */
  _uniforms;

  /**
   * Type of the shader material.
   *
   * @access protected
   * @type {string}
   */
  _type;

  /**
   * Create a shader material with values.
   *
   * @param {string} vertexShader - Vertex shader source code.
   * @param {string} fragmentShader - Fragment shader source code.
   * @param {string} uniforms - Uniforms of the shader material.
   * @param {Color?} uniforms.color - Color of the material.
   * @param {Color?} uniforms.ambient - Ambient color of the material.
   * @param {Color?} uniforms.diffuse - Diffuse color of the material.
   * @param {Color?} uniforms.specular - Specular color of the material.
   * @param {number?} uniforms.shininess - Shininess of the material.
   * @param {Vector3?} uniforms.lightPosition - Position of the light.
   */
  constructor(name, vertexShader, fragmentShader, uniforms) {
    this._name = name;
    this._vertexShader = vertexShader;
    this._fragmentShader = fragmentShader;
    this._uniforms = uniforms;

    this._idCounter++;
  }

  /**
   * Get the id of the shader material.
   *
   * @return {number} - Id of the shader material.
   */
  get id() {
    return this._id;
  }

  /**
   * Get the name of the shader material.
   *
   * @return {string} - Name of the shader material.
   */
  get name() {
    return this._name;
  }

  /**
   * Set the name of the shader material.
   *
   * @param {string} name - Name of the shader material.
   */
  set name(name) {
    this._name = name;
  }

  /**
   * Get the type of the shader material.
   *
   * @return {string} - Type of the shader material.
   */
  get type() {
    return this._type;
  }

  /**
   * Set the type of the shader material.
   *
   * @param {string} type - Type of the shader material.
   */
  set type(type) {
    this._type = type;
  }

  /**
   * Get the uniforms of the shader material.
   *
   * @return {string} - Uniforms of the shader material.
   */
  get uniforms() {
    return this._uniforms;
  }

  /**
   * Set the uniforms of the shader material.
   *
   * @param {string} uniforms - Uniforms of the shader material.
   */
  set uniforms(uniforms) {
    this.uniforms = uniforms;
  }

  /**
   * Get the fragment shader source code.
   *
   * @return {string} - Fragment shader source code.
   */
  get fragmentShader() {
    return this._fragmentShader;
  }

  /**
   * Set the fragment shader source code.
   *
   * @param {string} fragmentShader - Fragment shader source code.
   */
  set fragmentShader(fragmentShader) {
    this.fragmentShader = fragmentShader;
  }

  /**
   * Get the vertex shader source code.
   *
   * @return {string} - Vertex shader source code.
   */
  get vertexShader() {
    return this._vertexShader;
  }

  /**
   * Set the vertex shader source code.
   *
   * @param {string} vertexShader - Vertex shader source code.
   */
  set vertexShader(vertexShader) {
    this._vertexShader = vertexShader;
  }

  /**
   * Compare the shader material with another material.
   *
   * @param {ShaderMaterial} material - Material to compare.
   * @return {boolean} - True if the materials are equal, false otherwise.
   */
  equals(material) {
    return this._type === material.type;
  }

  get type() {
    return "ShaderMaterial";
  }

   /**
   * Save the material to JSON.
   */
   toJSON() {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      uniforms: this.uniforms,
    };

    
  }

  /**
   * Load the material from JSON.
   *
   * @param {Object} json - JSON object to load.
   * @return {ShaderMaterial} - Shader material loaded from JSON.
   */
  fromJSON(json) {
    const { name, vertexShader, fragmentShader, uniforms } = json;
    return new ShaderMaterial(name, vertexShader, fragmentShader, uniforms);
  }

}

export { ShaderMaterial };
