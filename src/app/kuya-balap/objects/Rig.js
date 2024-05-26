/**
 * Definition of Rig Class
 *
 * @author Ditra Amadia
 */

import { DeserializeObject } from "../../utils/Deserializer.js";
import { ObjectNode } from "../core/ObjectNode.js";
import { Vector3 } from "../KuyaBalap.js";
import { Mesh } from "./Mesh.js";

/** Rig */
class Rig extends ObjectNode {
  /**
   * Rig counter.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  static _counter = 0;

  constructor() {
    super();
    Rig._counter++;
    this.name = `Rig${Rig._counter}`;
  }

  /**
   * Build the rig from the json.
   *
   * @param {Object} json - The json to build the rig.
   * @return {Rig} The rig built from the json.
   */
  static build(json) {
    let newRig = new Rig();
    newRig.name = json.name;

    if (json.transforms) {
      if (json.transforms.position) {
        newRig.position.set(
          json.transforms.position[0],
          json.transforms.position[1],
          json.transforms.position[2]
        );
      }
      if (json.transforms.rotation) {
        newRig.rotation.set(
          json.transforms.rotation[0],
          json.transforms.rotation[1],
          json.transforms.rotation[2]
        );
      }
      if (json.transforms.scale) {
        newRig.scale.set(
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

      newRig.add(obj);
    }

    return newRig;
  }

  toJSON() {
    let json = super.toJSON();
    json.type = "Rig";
    return json;
  }

  static fromJSON(json) {
    const rig = new Rig();
    rig._id = json.id;
    rig.name = json.name;
    rig._position = Vector3.fromJSON(json.position);
    rig._rotation = Vector3.fromJSON(json.rotation);
    rig._scale = Vector3.fromJSON(json.scale);

    if (json.children && Array.isArray(json.children)) {
      json.children.forEach((child) => {
        rig.add(DeserializeObject(child));
      });
    }
    return rig;
  }
}

export { Rig };
