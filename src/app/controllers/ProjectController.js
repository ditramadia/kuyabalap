/**
 * Definition of Project Controller.
 *
 * @author Ditra Amadia
 */

import { ObjectModel, MaterialModel } from "../models/index.js";
import { SceneController } from "./SceneController.js";
import { CameraController } from "./CameraController.js";
import { ComponentController } from "./ComponentController.js";
import { EditorController } from "./EditorController.js";
import { ModalController } from "./ModalController.js";
import { ModelController } from "./ModelController.js";
import { MenubarView } from "../views/MenubarView.js";

/**
 * Project Controller.
 * This controller is responsible for initializing, saving, and loading the project.
 */
class ProjectController {
  /**
   * Project name.
   * Appears on the browser tab. Changable by the user trough the control menu.
   *
   * @access private
   * @type {string} _name - The project name.
   * @default "Untitled"
   */
  static _name;

  /**
   * Initialize the project.
   * This method should be called only once. It initializes the project by initializing the views, the default materials, objects, scene, and camera.
   *
   * @param {string} name - The project name.
   */
  static init(name = "Untitled") {
    this._name = name;

    // Initialize components tree
    ComponentController.init();

    // Initialize modal
    ModalController.init();

    // Initialize Model Menu
    MenubarView.init(document.querySelector("#menubar"));

    // Initialize editor
    EditorController.init();

    // Initialize default materials
    MaterialModel.init();

    // Initialize default objects
    ObjectModel.init();

    // Initialize default scene
    SceneController.init();
    document.title = this._name;

    // Initialize camera
    CameraController.init();
  }

  /**
   * Get the project name.
   *
   * @return {string} The project name.
   */
  static get name() {
    return this._name;
  }

  /**
   * Set the project name.
   *
   * @param {string} newName - The new project name.
   */
  static set name(newName) {
    this._name = newName;
    document.title = this._name;
  }
}

export { ProjectController };
