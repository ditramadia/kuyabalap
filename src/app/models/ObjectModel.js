/**
 * Definition of Object Model.
 *
 * @author Ditra Amadia
 */

import { ObjectController } from "../controllers/ObjectController.js";
import { Mesh, ObjectNode } from "../kuya-balap/KuyaBalap.js";

/**
 * Object model class.
 * This model is responsible for storing and managing objects within the scene, excluding the scene object.
 */
class ObjectModel {
  /**
   * List of objects.
   *
   * @access private
   * @type {ObjectNode[]}
   * @default []
   */
  static _data = [];

  /**
   * List of selected objects.
   *
   * @access private
   * @type {ObjectNode[]}
   * @default []
   */
  static _selectedData = [];

  /**
   * Initialize the object model.
   * This method should be called only once. It initializes an empty list of objects.
   */
  static init() {
    this._data = [];
    this._selectedData = [];
  }

  /**
   * Get the list of objects.
   *
   * @return {ObjectNode[]} - The list of objects
   */
  static get data() {
    return ObjectModel._data;
  }

  /**
   * Set the list of objects.
   *
   * @param {ObjectNode[]} data - The list of objects.
   */
  static set data(data) {
    ObjectModel._data = data;
  }

  /**
   * Get the list of selected objects.
   *
   * @return {ObjectNode[]} - The list of objects
   */
  static get selectedData() {
    return ObjectModel._selectedData;
  }

  /**
   * Set the list of selected objects.
   *
   * @param {ObjectNode[]} data - The list of objects.
   */
  static set selectedData(data) {
    ObjectModel._selectedData = data;
  }

  /**
   * Add an object into the list of objects.
   *
   * @param {ObjectNode} object - The object to be added.
   */
  static add(object) {
    ObjectModel._data.push(object);
  }

  /**
   * Add object to list of selected objects.
   *
   * @param {string} id - The id of the selected object.
   */
  static select(id) {
    ObjectModel._data.forEach((object) => {
      if (object.id.toString() === id.toString()) {
        ObjectModel._selectedData.push(object);
      }

      if (object.children.length > 0) {
        object.children.forEach((child) => {
          if (child.id.toString() === id.toString()) {
            ObjectModel._selectedData.push(child);
          }
        });
      }
    });
  }

  /**
   * Remove object from list of deselected objects.
   *
   * @param {string} id - The id of the deselected object.
   */
  static deselect(id) {
    ObjectModel._selectedData.forEach((object, idx) => {
      if (object.id.toString() === id.toString())
        ObjectModel._selectedData.splice(idx, 1);
    });
  }

  /**
   * Reset list of objects.
   */
  static resetSelected() {
    ObjectModel._selectedData = [];
  }

  /**
   * Build object from json.
   *
   * @param {Object} json - JSON representation of the object.
   */
  static build(json) {
    for (let key in json) {
      ObjectController.build(json[key]);
    }
  }

  /**
   * Export object to json.
   */
  static export() {
    let json = {};

    ObjectModel._data.forEach((object) => {
      if (object instanceof Mesh) {
        json[object.id] = ObjectController.export(object);
      }
    });

    return json;
  }
}

export { ObjectModel };
