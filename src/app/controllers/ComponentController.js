/**
 * Definition of Object List Controller.
 *
 * @author Ditra Amadia
 */

import { EditorController } from "./index.js";
import { ObjectModel } from "../models/index.js";
import { ComponentView } from "../views/index.js";
import { Vector3 } from "../kuya-balap/KuyaBalap.js";

/**
 * Component Controller.
 * This controller is responsible for managing the component tree.
 */
class ComponentController {
  /**
   * Initialize the component controller.
   * This method should be called only once.
   */
  static init() {
    ComponentView.init(document.querySelector("#object-tree"), {
      addBoxBtn: document.querySelector("#add-box-btn"),
      addPlaneBtn: document.querySelector("#add-plane-btn"),
      addSkeletonBtn: document.querySelector("#add-skeleton-btn"),
      addRigBtn: document.querySelector("#add-rig-btn"),
      addHollowCubeBtn: document.querySelector("#add-hollowcube-btn"),
      addHollowCylinderBtn: document.querySelector("#add-hollowcylinder-btn"),
      addHollowPyramidBtn: document.querySelector("#add-hollowpyramid-btn"),
      addHollowPrismBtn: document.querySelector("#add-hollowprism-btn"),
    });
  }

  /**
   * Toggle select object.
   *
   * @param {string} objectId - The object id.
   */
  static toggleSelect(objectId) {
    let isSelected = false;
    ObjectModel.selectedData.forEach((object) => {
      if (object.id.toString() === objectId.toString()) {
        isSelected = true;
      }
    });

    if (isSelected) {
      let flag;
      if (ObjectModel.selectedData.length > 1) flag = true;

      if (flag) {
        if (event.ctrlKey) {
          ObjectModel.deselect(objectId);
        } else {
          ObjectModel.resetSelected();
          ObjectModel.select(objectId);
        }
      } else {
        ObjectModel.resetSelected();
      }
    } else {
      if (!event.ctrlKey) ObjectModel.resetSelected();
      ObjectModel.select(objectId);
    }

    ComponentController.render();
    EditorController.render();
  }

  /**
   * Render object list into the object list.
   */
  static render() {
    ComponentView.update(ObjectModel.data, ObjectModel.selectedData);
  }
}

export { ComponentController };
