/**
 * Definition of Mesh Class
 *
 * @author Eunice Siregar
 */

import ObjectNode from "../core/ObjectNode";
import BufferGeometry from "../core/BufferGeometry";
import ShaderMaterial from "../material/ShaderMaterial";

/**
 * Mesh class for representing 3D objects.
 *
 * @extends ObjectNode
 */
class Mesh extends ObjectNode {
  /**
   * Geometry of the mesh.
   *
   * @access private
   * @type {BufferGeometry}
   */
  _geometry;
  /**
   * Material of the mesh.
   *
   * @access private
   * @type {ShaderMaterial}
   */
  _material;

  /**
   * Create a mesh with geometry and material.
   *
   * @param {BufferGeometry} geometry - Geometry of the mesh.
   * @param {ShaderMaterial} material - Material of the mesh.
   */
  constructor(geometry, material) {
    super();
    this._geometry = geometry;
    this._material = material;
  }

  /**
   * Get the geometry of the mesh.
   *
   * @return {BufferGeometry} The geometry of the mesh.
   */
  get geometry() {
    return this._geometry;
  }

  /**
   * Set the geometry of the mesh.
   *
   * @param {BufferGeometry} value - The geometry of the mesh.
   */
  set geometry(value) {
    this._geometry = value;
  }

  /**
   * Get the material of the mesh.
   *
   * @return {ShaderMaterial} The material of the mesh.
   */
  get material() {
    return this._material;
  }

  /**
   * Set the material of the mesh.
   *
   * @param {ShaderMaterial} value - The material of the mesh.
   */
  set material(value) {
    this._material = value;
  }
}

export default Mesh;
