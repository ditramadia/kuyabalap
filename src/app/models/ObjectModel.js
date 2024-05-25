/**
 * Definition of Object Model.
 *
 * @author Ditra Amadia
 */

import { ObjectNode } from "../kuya-balap/KuyaBalap.js";

/** Object model class. */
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
   * @param {ObjectNode[]} data - The list of objects.
   * @param {string} id - The id of the selected object.
   */
  static select(data, id) {
    data.forEach((object) => {
      if (object.id.toString() === id) ObjectModel._selectedData.push(object);
      if (object.children) ObjectModel.select(object.children, id);
    });
  }

  /**
   * Remove object from list of deselected objects.
   *
   * @param {ObjectNode[]} data - The list of objects.
   * @param {string} id - The id of the deselected object.
   */
  static deselect(data, id) {
    data.forEach((object, idx) => {
      if (object.id.toString() === id) data.splice(idx, 1);
      if (object.children) ObjectModel.deselect(object.children, id);
    });
  }

  static clear() {
    ObjectModel._data = [];
    ObjectModel._selectedData = [];
  }

  static refresh() {
    ObjectModel._selectedData = [];
  }

  toJSON(){
    return {
      data: this.data,
      selectedData: this.selectedData
    }
  }
}

export { ObjectModel };
