/**
 * Definition of Object List Controller.
 *
 * @author Ditra Amadia
 */

import { ObjectModel } from "../models/index.js";
import { ObjectView } from "../views/index.js";

/** Object list controller class. */
class ObjectListController {
  /**
   * Render object list into the object list.
   *
   * @param {ObjectView}
   * @param {ObjectModel}
   */
  static renderObjectList() {
    ObjectView.updateObjectList(ObjectModel.data);
  }

  /**
   * Select object from object list.
   *
   * Id of the selected object
   */
  static selectObject(objectId) {
    ObjectModel.select(ObjectModel.data, objectId);
    ObjectView.updateSelectedObject(ObjectModel.selectedData);
  }

  /**
   * Deselect object from object list.
   *
   * @param {number} objectId - Id of the desecleted object
   */
  static deselectObject(objectId) {
    ObjectModel.deselect(ObjectModel.selectedData, objectId);
    ObjectView.updateSelectedObject(ObjectModel.selectedData);
  }
}

export { ObjectListController };
