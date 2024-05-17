/**
 * Definition of Material Controller.
 *
 * @author Ditra Amadia
 */

import { BasicMaterial, Color } from "../kuya-balap/KuyaBalap.js";
import { MaterialModel } from "../models/index.js";
import { ControlController } from "./index.js";

/** Material controller class. */
class MaterialController {
  /**
   * Create new material.
   *
   * @param {string} name - Name of the material.
   * @param {'Basic' | 'Phong'} type - Type of the material.
   * @param {string} color - Color of the material.
   */
  static create(name, type, color) {
    if (type === "Basic") {
      color = Color.hex2rgb(color);
      const material = new BasicMaterial({
        name: name,
        color: new Color(...color),
      });
      MaterialModel.add(material);
      ControlController.changeMaterial(material.id);
      ControlController.isUpdate = true;
    }
  }
}

export { MaterialController };
