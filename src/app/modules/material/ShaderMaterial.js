/**
 * Definition of Shader Material Class
 *
 * @author Eunice Siregar
 */

/** Shader Material Class */
class ShaderMaterial {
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
   */
  constructor(vertexShader, fragmentShader, uniforms) {
    this.vertexShader = vertexShader;
    this.fragmentShader = fragmentShader;
    this.uniforms = uniforms;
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
    return this.uniforms;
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
    return this.fragmentShader;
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
    return this.vertexShader;
  }

  /**
   * Set the vertex shader source code.
   *
   * @param {string} vertexShader - Vertex shader source code.
   */
  set vertexShader(vertexShader) {
    this.vertexShader = vertexShader;
  }

  /**
   * Compare the shader material with another material.
   *
   * @method @public
   * @param {ShaderMaterial} material - Material to compare.
   * @return {boolean} - True if the materials are equal, false otherwise.
   */
  equals(material) {
    return this._type === material.type;
  }
}

export default ShaderMaterial;
