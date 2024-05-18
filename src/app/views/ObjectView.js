/**
 * Definition of Object View.
 *
 * @author Ditra Amadia
 */

import { Camera, ObjectNode, VirtualCamera } from "../kuya-balap/KuyaBalap.js";
import { ObjectListController } from "../controllers/index.js";

/** Object view class */
class ObjectView {
  /**
   * Object List Section DOM
   *
   * @access private
   * @type {HTMLObjectElement}
   */
  static _section_objectList;

  /**
   * Initialize object view.
   *
   * @param {HTMLObjectElement} - Object list DOM.
   */
  static init(dom) {
    ObjectView._section_objectList = dom;
  }

  /**
   * Render single item into the object list.
   *
   * @param {ObjectNode} item - The object.
   * @param {number} i - Object level in the tree.
   */
  static _renderItem(parentDiv, item, i) {
    const div_newItemContainer = document.createElement("div");
    div_newItemContainer.className = "object-item-container";
    parentDiv.appendChild(div_newItemContainer);

    const div_newItem = document.createElement("div");
    div_newItem.className = "object-item text-body";
    div_newItem.setAttribute("key", item._id.toString());
    div_newItem.style.paddingLeft = `${(i * 12 + 4).toString()}px`;
    div_newItem.innerHTML = item.name;
    div_newItemContainer.appendChild(div_newItem);

    item.children.forEach((child) => {
      if (child instanceof VirtualCamera || child instanceof Camera) return;
      ObjectView._renderItem(div_newItemContainer, child, i + 1);
    });
  }

  /**
   * Render all objects into the object list.
   *
   * @param {ObjectNode[]} data - The objects.
   */
  static _render(data) {
    data.forEach((item) => {
      ObjectView._renderItem(this._section_objectList, item, 0);
    });
  }

  /**
   * Create listener for a single object.
   *
   * @param {HTMLObjectElement} dom - Object item DOM.
   */
  static _createItemListener(dom) {
    dom.addEventListener("click", () => {
      if (dom.classList.contains("selected")) {
        ObjectListController.deselectObject(dom.getAttribute("key"));
      } else {
        ObjectListController.select(dom.getAttribute("key"));
      }
    });
  }

  /**
   * Create listener for all objects.
   */
  static _createListeners() {
    const objectItemsDiv =
      ObjectView._section_objectList.querySelectorAll(".object-item");
    objectItemsDiv.forEach((objectItemDiv) => {
      ObjectView._createItemListener(objectItemDiv);
    });
  }

  /**
   * Reset all selected object in the object list.
   */
  static resetSelectedObject() {
    const objectItemsDiv = ObjectView._section_objectList.querySelectorAll(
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
      const objectItemDiv = ObjectView._section_objectList.querySelector(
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
  static _updateObject(selectedData) {
    ObjectView._updateSelectedObject(selectedData);
  }

  /**
   * Reset object list section.
   */
  static _reset() {
    ObjectView._section_objectList.innerHTML = "";
  }

  /**
   * Update object list section.
   *
   * @param {ObjectNode[]} data
   */
  static update(data, selectedData) {
    ObjectView._reset();
    ObjectView._render(data);
    ObjectView._updateObject(selectedData);
    ObjectView._createListeners();
  }
}

export { ObjectView };
