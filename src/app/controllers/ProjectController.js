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
    ProjectController._name = newName;
    document.title = this._name;
  }

  static _build(json) {
    ProjectController.name = json.name;

    const materials = json.materials;
    const objects = json.objects;

    MaterialModel.build(materials);
    ObjectModel.build(objects);
  }

  static _export() {
    const json = {
      name: ProjectController.name,
      fileType: "project",
    };

    json["materials"] = MaterialModel.export();
    json["objects"] = ObjectModel.export();

    return json;
  }

  static import() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";

    input.addEventListener("change", (e) => {
      const file = e.target.files[0];

      if (!file || file.type !== "application/json") return;

      const reader = new FileReader();

      reader.onload = (e) => {
        const json = JSON.parse(e.target.result);

        if (json.fileType !== "project") return;

        // TODO: Clear project before importing.
        ProjectController._build(json);
      };

      reader.onerror = (e) => {
        console.error("Failed to read file", e);
      };

      reader.readAsText(file);
    });

    input.click();
  }

  static export() {
    const json = ProjectController._export();
    const jsonData = JSON.stringify(json);

    const blob = new Blob([jsonData], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${ProjectController.name}.json`;
    a.click();
  }
}

export { ProjectController };
