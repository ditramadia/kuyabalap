/**
 * WebGL Renderer Class
 * @class
 */
export class WebGL {
  /**
   * Canvas element
   * @type {HTMLCanvasElement}
   * @member @private
   * @default null
   */
  _canvas = null;

  /**
   * Create a WebGL utility class with default values.
   * @constructor
   * @param {HTMLCanvasElement} canvas - Canvas element
   */
  constructor(canvas = null) {
    this._canvas = canvas;

    this._gl = this._canvas.getContext("webgl");
    if (!this._gl) {
      alert("WebGL not supported in your browser!");
    }

    gl.setViewport(0, 0, this._canvas.clientWidth, this._canvas.clientHeight);
    this._adjustCanvas();

    const ro = new ResizeObserver(this._adjustCanvas.bind(this));
    ro.observe(this._canvas, { box: "content-box" });
  }

  /**
   * Adjust the canvas size
   * @method @private
   */
  _adjustCanvas() {
    const canvas = this._canvas;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      this.setViewport(0, 0, width, height);
    }
  }

  /**
   * Create a shader program from the source
   * @method @private
   * @param {string} source - Shader source
   * @param {GLenum} type - Shader type
   * @returns {WebGLShader} - The shader
   */
  _createShader(source, type) {
    let gl = this._gl;
    let shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      return shader;
    }

    alert(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  /**
   * Create a program from the vertex and fragment shaders
   * @method @private
   * @param {WebGLShader} vertexShader - The vertex shader
   * @param {WebGLShader} fragmentShader - The fragment shader
   * @returns {WebGLProgram?} - The program
   */
  _createProgram(vertexShader, fragmentShader) {
    let gl = this._gl;
    let program = gl.createProgram();

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return program;
    }

    alert(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  /**
   * Create attribute setters from the program
   * @method @private
   * @param {WebGLProgram} program
   * @returns {Object<string, Function>}
   */
  _createAttribSetters(program) {
    let gl = this._gl;

    function createAttribSetter(info) {
      // Initialization time
      const loc = gl.getAttribLocation(program, info.name);
      const buf = gl.createBuffer();
      return (...values) => {
        // Rendering time
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        const v = values[0];
        if (v instanceof BufferAttribute) {
          if (v.isDirty) {
            // Data Changed Time
            gl.bufferData(gl.ARRAY_BUFFER, v.data, gl.STATIC_DRAW);
            v.consume();
          }
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(
            loc,
            v.size,
            v.dtype,
            v.normalize,
            v.stride,
            v.offset
          );
        } else {
          gl.disableVertexAttribArray(loc);
          if (v instanceof Float32Array)
            gl[`vertexAttrib${v.length}fv`](loc, v);
          else gl[`vertexAttrib${values.length}f`](loc, ...values);
        }
      };
    }

    const attribSetters = {};
    const numAttribs = gl.getProgramParameter(program, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < numAttribs; ++i) {
      const info = gl.getActiveAttrib(program, i);
      if (!info) continue;
      attribSetters[info.name] = createAttribSetter(info);
    }
    return attribSetters;
  }

  /**
   * Set attribute to the program
   * @param {programInfo} programInfo - The program info
   * @param {string} attributeName - Attribute name
   * @param  {attributeDataType} data - Attribute data types
   */
  _setAttribute(programInfo, attributeName, ...data) {
    const setters = programInfo.attributeSetters;
    if (attributeName in setters) {
      const shaderName = `a_${attributeName}`;
      setters[shaderName](...data);
    }
  }

  /**
   * Set attributes to the program by calling setAttribute
   * @param {programInfo} programInfo - The program info
   * @param {Map<string: AttributeSingleDataType>} attributes - Program attributes
   */
  setAttributes(programInfo, attributes) {
    for (let attributeName in attributes) {
      this._setAttribute(programInfo, attributeName, attributes[attributeName]);
    }
  }
}
