/**
 * Definition of Material Controller.
 *
 * @author Ditra Amadia
 */

import {
  BasicMaterial,
  Color,
  PhongMaterial,
  Vector3,
} from "../kuya-balap/KuyaBalap.js";
import { MaterialModel } from "../models/index.js";
import { EditorController } from "./index.js";

/** Material controller class. */
class MaterialController {
  /**
   * Create new material.
   *
   * @param {string} name - Name of the material.
   * @param {'Basic' | 'Phong'} type - Type of the material.
   * @param {string} color - Color of the material.
   */
  static create(name, type, options) {
    if (type === "Basic") {
      options.color = Color.hex2rgb(options.color);
      const material = new BasicMaterial({
        name: name,
        color: new Color(...options.color),
      });
      MaterialModel.add(material);
      EditorController.changeMaterial(material.id);
    } else if (type === "Phong") {
      options.ambient = Color.hex2rgb(options.ambient);
      options.diffuse = Color.hex2rgb(options.diffuse);
      options.specular = Color.hex2rgb(options.specular);
      const material = new PhongMaterial({
        name: name,
        ambient: new Color(...options.ambient),
        diffuse: new Color(...options.diffuse),
        specular: new Color(...options.specular),
        shininess: options.shininess,
        lightPosition: new Vector3([400, 400, 400]),
      });
      MaterialModel.add(material);
      EditorController.changeMaterial(material.id);
    }
    EditorController.render();
  }
}

export { MaterialController };
