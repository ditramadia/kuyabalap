/**
 * Definition of Model Controller.
 *
 * @author Ditra Amadia
 */

import { ObjectModel } from "../models/index.js";
import { SceneController } from "./SceneController.js";
import { Skeleton } from "../kuya-balap/KuyaBalap.js";
import { ComponentController } from "./ComponentController.js";
import { MenubarView } from "../views/MenubarView.js";

/** Model Controller */
class ModelController {
  /**
   * Build the model from the json.
   *
   * @param {Object} json - The json to build the model.
   */
  static _build(json) {
    const importedModel = Skeleton.build(json);
    importedModel.name = json.name;
    SceneController.scene.add(importedModel);
    ObjectModel.add(importedModel);

    ComponentController.render();
  }

  /**
   * Export the model to a json file.
   */
  static import() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";

    input.addEventListener("change", (e) => {
      const file = e.target.files[0];

      // TODO: Check if the file is a json file
      if (!file || file.type !== "application/json") return;

      const reader = new FileReader();

      reader.onload = (e) => {
        const json = JSON.parse(e.target.result);

        // TODO: Check if the file is a model
        if (json.fileType !== "model") return;

        ModelController._build(json);
      };

      reader.onerror = (e) => {
        console.error("Failed to read file", e);
      };

      reader.readAsText(file);
    });

    input.click();
  }
}

export { ModelController };
