/**
 * Definition of Mesh Class
 *
 * @author Eunice Siregar
 */

import { ObjectNode } from "../core/ObjectNode.js";
import { BufferGeometry } from "../core/BufferGeometry.js";
import { BoxGeometry } from "../geometry/BoxGeometry.js";
import { Color } from "../maths/Color.js";
import { Vector3 } from "../maths/Vector3.js";
import { ShaderMaterial } from "../materials/ShaderMaterial.js";
import { PhongMaterial } from "../materials/PhongMaterial.js";
import { Rig } from "./Rig.js";
import { DeserializeGeometry, DeserializeMaterial, DeserializeObject } from "../../utils/Deserializer.js";
import { BasicMaterial } from "../KuyaBalap.js";
/**
 * Mesh class for representing 3D objects.
 *
 * @extends ObjectNode
 */
class Mesh extends ObjectNode {
  /**
   * Mesh counter.
   *
   * @static
   * @access private
   * @type {number}
   */
  static _meshCounter = 1;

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
   * @param {ShaderMaterial?} material - Material of the mesh.
   */
  constructor(
    geometry,
    material = new PhongMaterial(
      new PhongMaterial({
        name: "Phong Default",
        ambient: new Color(0.77, 0.77, 0.77),
        diffuse: new Color(0.77, 0.77, 0.77),
        specular: new Color(0.77, 0.77, 0.77),
        shininess: 16,
        lightPosition: new Vector3([400, 400, 400]),
      })
    )
  ) {
    super();

    this._name = `Object${Mesh._meshCounter}`;
    this._geometry = geometry;
    this._material = material;
    Mesh._meshCounter++;
  }

  get type() {
    return "Mesh";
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

  /**
   * Build the mesh from the json.
   *
   * @param {Object} json - The json to build the mesh.
   * @return {Mesh} The mesh built from the json.
   */
  static build(json) {
    let newMesh = new Mesh(
      new BoxGeometry(
        json.dimensions[0],
        json.dimensions[1],
        json.dimensions[2]
      )
    );
    newMesh.name = json.name;

    if (json.transforms) {
      if (json.transforms.position) {
        newMesh.position.set(
          json.transforms.position[0],
          json.transforms.position[1],
          json.transforms.position[2]
        );
      }
      if (json.transforms.rotation) {
        newMesh.rotation.set(
          json.transforms.rotation[0],
          json.transforms.rotation[1],
          json.transforms.rotation[2]
        );
      }
      if (json.transforms.scale) {
        newMesh.scale.set(
          json.transforms.scale[0],
          json.transforms.scale[1],
          json.transforms.scale[2]
        );
      }
    }

    for (let key in json.children) {
      let obj;
      if (json.children[key].type === "Mesh") {
        obj = Mesh.build(json.children[key]);
      } else {
        obj = Rig.build(json.children[key]);
      }

      newMesh.add(obj);
    }

    return newMesh;
  }

  /**
   * Save the mesh to JSON.
   */
  toJSON() {
    return {
      ...super.toJSON(),
      geometry: this._geometry.toJSON(),
      material: this._material.toJSON(),
    };
  }

  /**
   * Load the mesh from JSON.
   */
  static fromJSON(json) {
    const mesh = new Mesh(
      DeserializeGeometry(json.geometry),
      DeserializeMaterial(json.material),
    );
    mesh._id = json.id;
    mesh.name = json.name;
    mesh.position = Vector3.fromJSON(json.position);
    mesh.rotation = Vector3.fromJSON(json.rotation);
    mesh.scale = Vector3.fromJSON(json.scale);
    if (json.children && Array.isArray(json.children) && json.children.length > 0) {
      console.log(json.children);
      json.children.forEach((child) => {
        mesh.add(DeserializeObject(child));
      });
    }
    return mesh;
  }
}

export { Mesh };
