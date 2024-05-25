/**
 * Definition of Object List Controller.
 *
 * @author Ditra Amadia
 */

import { ControlController } from "./index.js";
import { ObjectModel } from "../models/index.js";
import { ObjectView } from "../views/index.js";
import { Vector3 } from "../kuya-balap/KuyaBalap.js";

/** Object list controller class. */
class ObjectListController {
  /**
   * Flag to check if object list need to be updated.
   *
   * @type {boolean}
   * @default true
   */
  static isUpdate = true;

  /**
   * Select object from object list.
   *
   * Id of the selected object
   */
  static select(objectId) {
    ObjectModel.select(ObjectModel.data, objectId);

    ObjectListController.isUpdate = true;
    ControlController.isUpdate = true;
  }

  /**
   * Deselect object from object list.
   *
   * @param {number} objectId - Id of the desecleted object
   */
  static deselectObject(objectId) {
    ObjectModel.deselect(ObjectModel.selectedData, objectId);
    ObjectListController.isUpdate = true;
    ControlController.isUpdate = true;
  }

  /**
   * Render object list into the object list.
   *
   * @param {ObjectView}
   * @param {ObjectModel}
   */
  static render() {
    if (!ObjectListController.isUpdate) return;

    ObjectView.update(ObjectModel.data, ObjectModel.selectedData);

    ObjectListController.isUpdate = false;
  }

  static refresh() {
    ObjectListController.isUpdate = true;
  }
}

export { ObjectListController };
