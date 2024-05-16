/**
 * Definition of Object View.
 *
 * @author Ditra Amadia
 */

import { ObjectNode } from "../kuya-balap/KuyaBalap.js";
import { ObjectListController } from "../controllers/index.js";
import { ObjectModel } from "../models/ObjectModel.js";

/** Object view class */
class ObjectView {
  /**
   * Object List Section DOM
   *
   * @access private
   * @type {HTMLObjectElement}
   */
  static _objectListSec;

  /**
   * Initialize object view.
   *
   * @param {HTMLObjectElement} - Object list DOM.
   */
  static init(dom) {
    ObjectView._objectListSec = dom;
  }

  /**
   * Render single item into the object list.
   *
   * @param {ObjectNode} item - The object.
   * @param {number} i - Object level in the tree.
   */
  static _renderObjectItem(item, i) {
    const newItem = document.createElement("div");
    newItem.className = "object-item text-body";
    newItem.setAttribute("key", item._id.toString());
    newItem.style.paddingLeft = `${(i * 12 + 4).toString()}px`;
    newItem.innerHTML = item.name;
    ObjectView._objectListSec.appendChild(newItem);

    item.children.forEach((child) => {
      ObjectView._renderObjectItem(child, i + 1);
    });
  }

  /**
   * Render all objects into the object list.
   *
   * @param {ObjectNode[]} data - The objects.
   */
  static _renderObjectList(data) {
    data.forEach((item) => {
      ObjectView._renderObjectItem(item, 0);
    });
  }

  /**
   * Create listener for a single object.
   *
   * @param {HTMLObjectElement} dom - Object item DOM.
   */
  static _createObjectItemListener(dom) {
    dom.addEventListener("click", () => {
      if (dom.classList.contains("selected")) {
        ObjectListController.deselectObject(dom.getAttribute("key"));
      } else {
        ObjectListController.selectObject(dom.getAttribute("key"));
      }
    });
  }

  /**
   * Create listener for all objects.
   */
  static _createObjectsListener() {
    const objectItemsDiv =
      ObjectView._objectListSec.querySelectorAll(".object-item");
    objectItemsDiv.forEach((objectItemDiv) => {
      ObjectView._createObjectItemListener(objectItemDiv);
    });
  }

  /**
   * Reset all selected object in the object list.
   */
  static resetSelectedObject() {
    const objectItemsDiv = ObjectView._objectListSec.querySelectorAll(
      ".object-item.selected"
    );
    objectItemsDiv.forEach((objectItemDiv) => {
      objectItemDiv.classList.remove("selected");
    });
  }

  /**
   * Select all selected object in the object list.
   *
   * @param {ObjectNode[]} selectedData - Selected list of objects.
   */
  static _updateSelectedObject(selectedData) {
    selectedData.forEach((object) => {
      const objectItemDiv = ObjectView._objectListSec.querySelector(
        `.object-item[key='${object.id}']`
      );
      if (objectItemDiv) {
        objectItemDiv.classList.add("selected");
        object.children.forEach(() => {
          ObjectView._updateSelectedObject(object.children);
        });
      }
    });
  }

  /**
   * Update all selected object in the object list.
   *
   * @param {ObjectNode[]} selectedData - Selected list of objects.
   */
  static updateSelectedObject(selectedData) {
    ObjectView.resetSelectedObject();
    ObjectView._updateSelectedObject(selectedData);
  }

  /**
   * Update object list section.
   *
   * @param {ObjectNode[]} data
   */
  static updateObjectList(data) {
    ObjectView._renderObjectList(data);
    ObjectView._createObjectsListener();
  }
}

export { ObjectView };
