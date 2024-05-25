/**
 * Definition of Skeleton Class
 *
 * @author Ditra Amadia
 */

import { DeserializeObject } from "../../utils/Deserializer.js";
import { ObjectNode } from "../core/ObjectNode.js";
import { Mesh } from "./Mesh.js";
import { Rig } from "./Rig.js";

/** Skeleton class */
class Skeleton extends ObjectNode {
  /**
   * Build the skeleton from the json.
   *
   * @param {Object} json - The json to build the skeleton.
   * @return {Skeleton} The skeleton built from the json.
   */
  static build(json) {
    const newSkeleton = new Skeleton();

    const content = json.content;

    for (let key in content) {
      let obj;
      if (content[key].type === "Mesh") {
        obj = Mesh.build(content[key]);
        console.log(obj);
      } else {
        obj = Rig.build(content[key]);
      }

      newSkeleton.add(obj);
    }

    return newSkeleton;
  }

  toJSON() {
    return {
      name: this.name,
      type: "Skeleton",
      content: this.children.map((child) => child.toJSON()),
    };
  }

  static fromJSON(json) {
    const skeleton = new Skeleton();
    skeleton.name = json.name;

    if (json.content && Array.isArray(json.content)) {
      json.content.forEach((child) => {
        skeleton.add(DeserializeObject(child));
      });
    }
    return skeleton;
  }
}

export { Skeleton };
