/**
 * Definition of WenGL Class
 *
 * @author Ditra Amadia
 */

/**
 * @typedef {(v: number|number[])=> void} UniformSetters
 * @typedef {(v: BufferAttribute)=> void} AttribSetters
 * @typedef {{program: WebGLProgram, uniformSetters: Object<string, Function>, attributeSetters: Object<string, Function>}} ProgramInfo
 */

const SetterWebGLType = {
  [WebGLRenderingContext.FLOAT]: "1f",
  [WebGLRenderingContext.FLOAT_VEC2]: "2f",
  [WebGLRenderingContext.FLOAT_VEC3]: "3f",
  [WebGLRenderingContext.FLOAT_VEC4]: "4f",
  [WebGLRenderingContext.INT]: "1i",
  [WebGLRenderingContext.INT_VEC2]: "2i",
  [WebGLRenderingContext.INT_VEC3]: "3i",
  [WebGLRenderingContext.INT_VEC4]: "4i",
  [WebGLRenderingContext.BOOL]: "1i",
  [WebGLRenderingContext.BOOL_VEC2]: "2i",
  [WebGLRenderingContext.BOOL_VEC3]: "3i",
  [WebGLRenderingContext.BOOL_VEC4]: "4i",
  [WebGLRenderingContext.FLOAT_MAT2]: "Matrix2fv",
  [WebGLRenderingContext.FLOAT_MAT3]: "Matrix3fv",
  [WebGLRenderingContext.FLOAT_MAT4]: "Matrix4fv",
};

import { Color } from "../maths/Color.js";
import { ObjectNode } from "../core/ObjectNode.js";
import { ShaderMaterial } from "../materials/ShaderMaterial.js";
import { Mesh } from "../objects/Mesh.js";
import { Scene } from "../core/Scene.js";
import { Camera } from "../cameras/Camera.js";
import { BufferAttribute } from "../core/BufferAttribute.js";

/** WebGL class for rendering 3D graphics. */
class WebGL {
  /**
   * Scene section element
   *
   * @access private
   * @type {HTMLSectionElement}
   * @default null
   */
  _sceneSec = null;

  /**
   * Canvas element.
   *
   * @access private
   * @type {HTMLCanvasElement}
   * @default null
   */
  _canvas = null;

  /**
   * WebGL rendering context.
   *
   * @access private
   * @type {WebGLRenderingContext?}
   * @default null
   */
  _gl = null;

  /**
   * Canvas color on clear.
   *
   * @access private
   * @type {Color}
   * @default Color.BLACK()
   */
  _clearColor = Color.BLACK();

  /**
   * Shader cache.
   *
   * @access private
   * @type {Object<string, ProgramInfo>}
   * @default {}
   */
  _shaderCache = {};

  /**
   * Current program.
   *
   * @access private
   * @type {ProgramInfo}
   * @default null
   */
  _currentProgram = null;

  /**
   * Create a WebGL utility class with default values.
   *
   * @param {HTMLSectionElement} section - Section element.
   */
  constructor(sceneSec = null) {
    this._sceneSec = sceneSec;
    this._canvas = this._sceneSec.querySelector("#canvas");

    this._gl = this._canvas.getContext("webgl");
    if (!this._gl) {
      alert("WebGL not supported in your browser!");
    }

    this._clearColor = Color.BLACK();
    this._gl.viewport(
      0,
      0,
      this._sceneSec.clientWidth,
      this._sceneSec.clientHeight
    );
    this._adjustCanvas();

    const ro = new ResizeObserver(this._adjustCanvas.bind(this));
    ro.observe(this._canvas, { box: "content-box" });
  }

  /**
   * Adjust canvas size to match with scene section.
   *  */
  _adjustCanvas() {
    const canvas = this._canvas;
    const displayWidth = this._sceneSec.clientWidth;
    const displayHeight = this._sceneSec.clientHeight;

    const needResize =
      canvas.width !== displayWidth || canvas.height !== displayHeight;

    if (needResize) {
      canvas.width = displayWidth;
      canvas.style.width = `${displayWidth}px`;
      canvas.height = displayHeight;
      canvas.style.height = `${displayHeight}px`;
      this._gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  /**
   * Get canvas color on clear.
   *
   * @return {Color} - Canvas color on clear.
   */
  get clearColor() {
    return this._clearColor;
  }

  /**
   * Set the current program info.
   *
   * @param {ProgramInfo} programInfo - The program info.
   */
  _setProgramInfo(info) {
    if (this._currentProgram !== info) {
      this._gl.useProgram(info.program);
      this._currentProgram = info;
    }
  }

  /**
   * Set the uniform to the program.
   * @param {BufferAttribute} uniforms
   */
  _setUniforms(uniforms) {
    const setters = this._currentProgram.uniformSetters;
    for (let uniformName in uniforms) {
      const shaderName = `u_${uniformName}`;
      if (shaderName in setters) setters[shaderName](uniforms[uniformName]);
    }
  }

  /**
   * Create uniform setters from the program.
   *
   * @param {WebGLProgram} program - The program.
   * @return {UniformSetters} - The uniform setters.
   */
  _createUniformSetters(program) {
    let gl = this._gl;

    /**
     * Create uniform setter.
     *
     * @param {WebGLProgram} program
     * @param {ProgramInfo} info
     * @return {UniformSetters}
     */
    function createUniformSetter(info) {
      const loc = gl.getUniformLocation(program, info.name);
      const isArray = info.size > 1 && info.name.substr(-3) === "[0]";
      const type = SetterWebGLType[info.type];

      return (v) => {
        if (typeof v === "object" && "toArray" in v) v = v.toArray();
        if (isArray) {
          gl[`uniform${type}v`](loc, v);
        } else {
          if (type.substr(0, 6) === "Matrix")
            gl[`uniform${type}`](loc, false, v.data);
          else {
            if (Array.isArray(v)) gl[`uniform${type}`](loc, ...v);
            else gl[`uniform${type}`](loc, v);
          }
        }
      };
    }

    const uniformSetters = {};
    const numUniforms = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < numUniforms; ++i) {
      const info = gl.getActiveUniform(program, i);
      if (!info) break;
      let name =
        info.name.substr(-3) === "[0]"
          ? info.name.substr(0, info.name.length - 3)
          : info.name;
      uniformSetters[name] = createUniformSetter(info);
    }
    return uniformSetters;
  }

  /**
   * Set attributes to the program by calling setAttribute.
   *
   * @param {BufferAttribute} attributes - Program attributes.
   */
  _setAttributes(attributes) {
    const setters = this._currentProgram.attributeSetters;
    for (let attrName in attributes) {
      const shaderName = `a_${attrName}`;
      if (shaderName in setters) {
        setters[shaderName](attributes[attrName]);
      }
    }
  }

  /**
   * Create attribute setters from the program.
   *
   * @param {WebGLProgram} program - The program.
   * @return {AttribSetters} - The attribute setters.
   */
  _createAttribSetters(program) {
    let gl = this._gl;

    /**
     * Create attribute setter.
     *
     * @param {WebGLProgram} program - WebGL Program.
     * @param {ProgramInfo} info - Program Info.
     * @return {AttribSetters} - The attribute setter.
     */
    function createAttribSetter(info) {
      const loc = gl.getAttribLocation(program, info.name);
      const buf = gl.createBuffer();
      return (v) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(loc);
        gl.bufferData(gl.ARRAY_BUFFER, v.data, gl.STATIC_DRAW);
        gl.vertexAttribPointer(
          loc,
          v.size,
          v.dtype,
          v.normalize,
          v.stride,
          v.offset
        );
      };
    }

    const attribSetters = {};
    const numAttribs = gl.getProgramParameter(program, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < numAttribs; ++i) {
      const info = gl.getActiveAttrib(program, i);
      if (!info) break;
      attribSetters[info.name] = createAttribSetter(info);
    }
    return attribSetters;
  }

  /**
   * Create a shader program from the source.
   *
   * @param {shaderSource} source - Shader source.
   * @param {valueOf<ShaderType>} type - Shader type.
   * @return {WebGLShader?} - The shader.
   */
  _createShader(source, type) {
    let gl = this._gl;
    let shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

    alert(gl.getShaderInfoLog(shader));
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  /**
   * Create a program from the vertex and fragment shaders.
   *
   * @param {WebGLShader} vertexShader - The vertex shader.
   * @param {WebGLShader} fragmentShader - The fragment shader.
   * @return {ProgramInfo?} - The program info.
   */
  _createProgram(vertexShader, fragmentShader) {
    let gl = this._gl;
    let program = gl.createProgram();

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return {
        program,
        uniformSetters: this._createUniformSetters(program),
        attributeSetters: this._createAttribSetters(program),
      };
    }

    alert(gl.getProgramInfoLog(program));
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  /**
   * Create or get material to the shader cache.
   *
   * @param {ShaderMaterial} material - Material to create program.
   *
   * @return {ProgramInfo} - Created program.
   *
   * @throws {Error} - Unsupported material type.
   */
  _createOrGetMaterial(material) {
    if (material instanceof ShaderMaterial) {
      const progId = material._id;
      if (!(progId in this._shaderCache)) {
        this._shaderCache[progId] = this._createProgram(
          this._createShader(material.vertexShader, this._gl.VERTEX_SHADER),
          this._createShader(material.fragmentShader, this._gl.FRAGMENT_SHADER)
        );
      }
      return this._shaderCache[progId];
    } else {
      throw new Error("Unsupported material type");
    }
  }

  /**
   * Render each objects in the scene.
   *
   * @param {ObjectNode} object - The object to render.
   * @param {Object} uniforms - The uniforms to pass to the shader.
   * @param {number[]} uniforms.resolution - The resolution of the canvas.
   * @param {number[]} uniforms.time - The time in seconds.
   * @param {Matrix4} uniforms.worldMatrix - The world matrix of the object.
   */
  _renderObject(object, uniforms) {
    if (!object.visible) return;

    // Perspective camera.
    // if (object.id === 3) {
    //   console.log(object);
    // }

    object.computeWorldMatrix(false, true);

    if (object instanceof Mesh && object.geometry.attributes.position) {
      const material = object.material;
      const programInfo = this._createOrGetMaterial(material);
      this._setProgramInfo(programInfo);
      this._setAttributes(object.geometry.attributes);
      this._setUniforms({
        ...object.material.uniforms,
        ...uniforms,
        worldMatrix: object.worldMatrix,
        useVertexColor: object.geometry.useVertexColors,
      });
      this._gl.drawArrays(
        this._gl.TRIANGLES,
        0,
        object.geometry.attributes.position.count
      );
    }

    for (let key in object.children) {
      this._renderObject(object.children[key], uniforms);
    }
  }

  /**
   * Render the program.
   *
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera.
   */
  render(scene, camera) {
    let gl = this._gl;
    gl.clearColor(...this._clearColor.toArray());
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.DEPTH_TEST);

    const defaultUniforms = {
      cameraPosition: camera.worldPosition,
      viewMatrix: camera.viewProjectionMatrix,
    };
    this._renderObject(scene, defaultUniforms);
  }
}

export { WebGL };
