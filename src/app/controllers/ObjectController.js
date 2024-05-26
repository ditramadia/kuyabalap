/**
 * Definition of Object Controller.
 *
 * @author Ditra Amadia
 */

import {
  ObjectNode,
  BoxGeometry,
  Mesh,
  PlaneGeometry,
  Skeleton,
  Rig,
  HollowCube,
  HollowCylinder,
  HollowPyramid
} from "../kuya-balap/KuyaBalap.js";
import { HollowTringularPrism } from "../kuya-balap/geometry/HollowTriangularPrism.js";
import { ObjectModel, MaterialModel } from "../models/index.js";
import { ComponentController } from "./ComponentController.js";
import { SceneController } from "./SceneController.js";

/**
 * Object Controller.
 * This controller is responsible for adding objects into the scene.
 */
class ObjectController {
  /**
   * Add an object into the scene.
   *
   * @param {ObjectNode} child - The object to be added.
   * @param {ObjectNode} parent - The parent object. If not provided, the object will be added to the scene.
   */
  static add(child, parent = null) {
    if (!parent) {
      SceneController.scene.add(child);
      ObjectModel.add(child);
    } else {
      parent.add(child);
    }
    ComponentController.render();
  }

  /**
   * Add a box into the scene.
   */
  static createBox() {
    const box = new Mesh(new BoxGeometry(10, 10, 10), MaterialModel.data[1]);
    box.scale.set(10, 10, 10);

    if (ObjectModel.selectedData.length > 0) {
      ObjectController.add(box, ObjectModel.selectedData[0]);
    } else {
      ObjectController.add(box);
    }
  }

  /**
   * Add a plane into the scene.
   */
  static createPlane() {
    const plane = new Mesh(new PlaneGeometry(10, 10), MaterialModel.data[0]);
    plane.scale.set(15, 15, -1);

    if (ObjectModel.selectedData.length > 0) {
      ObjectController.add(plane, ObjectModel.selectedData[0]);
    } else {
      ObjectController.add(plane);
    }
  }

  /**
   * Add a skeleton into the scene.
   */
  static createSkeleton() {
    const skeleton = new Skeleton();

    if (ObjectModel.selectedData.length > 0) {
      ObjectController.add(skeleton, ObjectModel.selectedData[0]);
    } else {
      ObjectController.add(skeleton);
    }
  }

  /**
   * Add a rig into the scene.
   */
  static createRig() {
    const rig = new Rig();

    if (ObjectModel.selectedData.length > 0) {
      ObjectController.add(rig, ObjectModel.selectedData[0]);
    } else {
      ObjectController.add(rig);
    }
  }

  /**
   * Add a hollow cube into the scene.
   */
  static createHollowCube() {
    const hollowCube = new Mesh(new HollowCube(10, 10, 10), MaterialModel.data[1]);
    hollowCube.scale.set(10, 10, 10);

    if (ObjectModel.selectedData.length > 0) {
      ObjectController.add(hollowCube, ObjectModel.selectedData[0]);
    } else {
      ObjectController.add(hollowCube);
    }
  }

    /**
     * Add a hollow cylinder into the scene.
     */
    static createHollowCylinder() {
      const hollowCylinder = new Mesh(new HollowCylinder(10, 10, 1), MaterialModel.data[1]);
      hollowCylinder.scale.set(10, 10, 10);

      if (ObjectModel.selectedData.length > 0) {
        ObjectController.add(hollowCylinder, ObjectModel.selectedData[0]);
      } else {
        ObjectController.add(hollowCylinder);
      }
    }

    /**
     * Add a hollow pyramid into the scene.
     */
    static createHollowPyramid() {
      const hollowPyramid = new Mesh(new HollowPyramid(10, 10, 1), MaterialModel.data[1]);
      hollowPyramid.scale.set(10, 10, 10);

      if (ObjectModel.selectedData.length > 0) {
        ObjectController.add(hollowPyramid, ObjectModel.selectedData[0]);
      } else {
        ObjectController.add(hollowPyramid);
      }
    }

    static createHollowPrism() {
      const hollowPrism = new Mesh(new HollowTringularPrism(10, 10, 1), MaterialModel.data[1]);
      hollowPrism.scale.set(10, 10, 10);

      if (ObjectModel.selectedData.length > 0) {
        ObjectController.add(hollowPrism, ObjectModel.selectedData[0]);
      } else {
        ObjectController.add(hollowPrism);
      }
    }

  /**
   * Build an object from JSON.
   *
   * @param {Object} json - JSON representation of the object.
   */
  static build(json) {
    let object;

    if (json.type === "Mesh") {
      object = Mesh.build(json);
    }
    ObjectController.add(object);
  }

  static export(object) {
    const json = object.export();

    return json;
  }
}

export { ObjectController };
