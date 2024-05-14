export class ShaderMaterial {
    /*
    * Fragment shader source code
    * @type {string}
    */
    fragmentShader
    /**
     * Vertex shader source code
     * @type {string}
     */
    vertexShader
    /**
     * Uniforms of the shader material
     * @type {string}
     */
    uniforms
    /**
     * Id of the shader material
     * @type {string}
     */
    id
    /**
     * Constructor
     * @constructor
     * @param {string} vertexShader - Vertex shader source code
     * @param {string} fragmentShader - Fragment shader source code
     * @param {string} uniforms - Uniforms of the shader material
     */
    constructor(vertexShader, fragmentShader, uniforms) {
        this.vertexShader = vertexShader;
        this.fragmentShader = fragmentShader;
        this.uniforms = uniforms;
    }

    /**
     * Set the id of the shader material
     * @method @public
     * @param {string} id - Id of the shader material
     */
    set id(id) {
        this.id = id;
    }
    /**
     * Get the id of the shader material
     * @method @public
     * @returns {string} - Id of the shader material
     */
    get id() {
        return this.id;
    }

    /**
     * Set the uniforms of the shader material
     * @method @public
     * @param {string} uniforms - Uniforms of the shader material
     */
    set uniforms(uniforms){
        this.uniforms = uniforms;
    }
    /**
     * Get the uniforms of the shader material
     * @method @public
     * @returns {string} - Uniforms of the shader material
     */
    get uniforms(){
        return this.uniforms;
    }
    /**
     * Set the fragment shader source code
     * @method @public
     * @param {string} fragmentShader - Fragment shader source code
     */
    set fragmentShader(fragmentShader){
        this.fragmentShader = fragmentShader;
    }
    /**
     * Get the fragment shader source code
     * @method @public
     * @returns {string} - Fragment shader source code
     */
    get fragmentShader(){
        return this.fragmentShader;
    }
    /**
     * Set the vertex shader source code
     * @method @public
     * @param {string} vertexShader - Vertex shader source code
     */
    set vertexShader(vertexShader){
        this.vertexShader = vertexShader;
    }
    /**
     * Get the vertex shader source code
     * @method @public
     * @returns {string} - Vertex shader source code
     */
    get vertexShader(){
        return this.vertexShader;
    }
    /**
     * Compare the shader material with another material
     * @method @public
     * @param {ShaderMaterial} material - Material to compare
     * @returns {boolean} - True if the materials are equal, false otherwise
     */
    equals(material){
        return this.id === material.id;
    }
}