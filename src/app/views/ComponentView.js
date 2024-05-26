/**
 * Definition of Component View.
 *
 * @author Ditra Amadia
 */

import { ObjectNode, Camera, Rig } from "../kuya-balap/KuyaBalap.js";
import {
  ComponentController,
  ObjectController,
  SceneController,
} from "../controllers/index.js";

/**
 * Component View.
 * This view is responsible for rendering and adding event listeners to the component tree.
 */
class ComponentView {
  /**
   * Component tree Section DOM.
   *
   * @access private
   * @type {HTMLElement}
   */
  static _section_componentTree;

  /**
   * Add Box Button DOM
   *
   * @access private
   * @type {HTMLElement}
   */
  static _div_addBoxBtn;

  /**
   * Add Plane Button DOM
   *
   * @access private
   * @type {HTMLElement}
   */
  static _div_addPlaneBtn;

  /**
   * Add Skeleton Button DOM
   *
   * @access private
   * @type {HTMLElement}
   */
  static _div_addSkeletonBtn;

  /**
   * Add Rig Button DOM
   *
   * @access private
   * @type {HTMLElement}
   */
  static _div_addRigBtn;

  /**
   * Add Hollow Cube Button DOM
   * 
   * @access private
   * @type {HTMLElement}
   */
  static _div_addHollowCubeBtn;

  /**
   * Add Hollow Cylinder Button DOM
   * 
   * @access private
   * @type {HTMLElement}
   */
  static _div_addHollowCylinderBtn;

  /**
   * Add Hollow Pyramid Button DOM
   * 
   * @access private
   * @type {HTMLElement}
   */
  static _div_addHollowPyramidBtn;

  /**
   * Initialize object view.
   *
   * @param {HTMLObjectElement} - Object list DOM.
   */
  static init(dom, addButtons) {
    ComponentView._section_componentTree = dom;

    // Create event listener for add box button
    ComponentView._div_addBoxBtn = addButtons.addBoxBtn;
    ComponentView._div_addBoxBtn.addEventListener("click", () => {
      ObjectController.createBox();
    });

    // Create event listener for add plane button
    ComponentView._div_addPlaneBtn = addButtons.addPlaneBtn;
    ComponentView._div_addPlaneBtn.addEventListener("click", () => {
      ObjectController.createPlane();
    });

    // Create event listener for add skeleton button
    ComponentView._div_addSkeletonBtn = addButtons.addSkeletonBtn;
    ComponentView._div_addSkeletonBtn.addEventListener("click", () => {
      ObjectController.createSkeleton();
    });

    // Create event listener for add rig button
    ComponentView._div_addRigBtn = addButtons.addRigBtn;
    ComponentView._div_addRigBtn.addEventListener("click", () => {
      ObjectController.createRig();
    });

    // Create event listener for add hollow cube button
    ComponentView._div_addHollowCubeBtn = addButtons.addHollowCubeBtn;
    ComponentView._div_addHollowCubeBtn.addEventListener("click", () => {
      ObjectController.createHollowCube();
    });

    // Create event listener for add hollow cylinder button
    ComponentView._div_addHollowCylinderBtn = addButtons.addHollowCylinderBtn;
    ComponentView._div_addHollowCylinderBtn.addEventListener("click", () => {
      ObjectController.createHollowCylinder();
    });

    // Create event listener for add hollow pyramid button
    ComponentView._div_addHollowPyramidBtn = addButtons.addHollowPyramidBtn;
    ComponentView._div_addHollowPyramidBtn.addEventListener("click", () => {
      ObjectController.createHollowPyramid();
    });

    ComponentView._div_addHollowPrismBtn = addButtons.addHollowPrismBtn;
    ComponentView._div_addHollowPrismBtn.addEventListener("click", () => {
      ObjectController.createHollowPrism();
    });
  }

  /**
   * Render single item into the object list.
   *
   * @param {ObjectNode} item - The object.
   * @param {number} i - Object level in the tree.
   */
  static _renderItem(parentDiv, item, i) {
    let div_newItemContainer = parentDiv;
    if (!(item instanceof Camera)) {
      div_newItemContainer = document.createElement("div");
      div_newItemContainer.className = "object-item-container";
      parentDiv.appendChild(div_newItemContainer);

      const div_newItem = document.createElement("div");
      div_newItem.className = "object-item text-body";
      div_newItem.setAttribute("key", item._id.toString());
      div_newItem.style.paddingLeft = `${(i * 12 + 4).toString()}px`;
      div_newItem.innerHTML = item.name;
      div_newItemContainer.appendChild(div_newItem);
    }

    item.children.forEach((child) => {
      ComponentView._renderItem(div_newItemContainer, child, i + 1);
    });
  }

  /**
   * Render all objects into the object list.
   *
   * @param {ObjectNode[]} data - The objects.
   */
  static _render(data) {
    data.forEach((item) => {
      ComponentView._renderItem(this._section_componentTree, item, 0);
    });
  }

  /**
   * Create listener for a single object.
   *
   * @param {HTMLObjectElement} dom - Object item DOM.
   */
  static _createItemListener(dom) {
    dom.addEventListener("click", () => {
      // if (dom.classList.contains("selected")) {
      //   dom.classList.remove("selected");
      //   ComponentController.deselectObject(dom.getAttribute("key"));
      // } else {
      //   dom.classList.add("selected");
      //   ComponentController.select(dom.getAttribute("key"));
      // }
      ComponentController.toggleSelect(dom.getAttribute("key"));
    });
  }

  /**
   * Create listener for all objects.
   */
  static _createListeners() {
    const objectItemsDiv =
      ComponentView._section_componentTree.querySelectorAll(".object-item");
    objectItemsDiv.forEach((objectItemDiv) => {
      ComponentView._createItemListener(objectItemDiv);
    });
  }

  /**
   * Reset all selected object in the object list.
   */
  static resetSelected() {
    const objectItemsDiv =
      ComponentView._section_componentTree.querySelectorAll(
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
  static _updateSelected(selectedData) {
    selectedData.forEach((object) => {
      const objectItemDiv = ComponentView._section_componentTree.querySelector(
        `.object-item[key='${object.id}']`
      );
      if (objectItemDiv) {
        objectItemDiv.classList.add("selected");
      }

      if (object.children.length > 0) {
        ComponentView._updateSelected(object.children);
      }
    });
  }

  /**
   * Reset object list section.
   */
  static _reset() {
    ComponentView._section_componentTree.innerHTML = "";
  }

  /**
   * Update object list section.
   *
   * @param {ObjectNode[]} data
   */
  static update(data, selectedData) {
    ComponentView._reset();
    ComponentView._render(data);
    ComponentView._updateSelected(selectedData);
    ComponentView._createListeners();
  }
}

export { ComponentView };
