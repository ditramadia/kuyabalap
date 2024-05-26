/**
 * Definition of Material Model.
 *
 * @author Ditra Amadia
 */

import {
  BasicMaterial,
  PhongMaterial,
  Color,
  Vector3,
} from "../kuya-balap/KuyaBalap.js";

/**
 * Material model class.
 * This model is responsible for storing and managing materials.
 */
class MaterialModel {
  /**
   * Data of the material model.
   *
   * @type {BasicMaterial[]}
   */
  static _data;

  /**
   * Initialize the material model.
   * This method should be called only once. It initializes the default materials.
   */
  static init() {
    MaterialModel._data = [
      new BasicMaterial({
        name: "Basic Default",
        color: new Color(0.77, 0.77, 0.77),
      }),
      new PhongMaterial({
        name: "Phong Default",
        ambient: new Color(0.77, 0.77, 0.77),
        diffuse: new Color(0.77, 0.77, 0.77),
        specular: new Color(0.77, 0.77, 0.77),
        shininess: 32,
        lightPosition: new Vector3([400, 400, 400]),
      }),
    ];
  }

  /**
   * Get data of the material model.
   *
   * @return {BasicMaterial[]} - Data of the material model.
   */
  static get data() {
    return MaterialModel._data;
  }

  /**
   * Add material.
   *
   * @param {BasicMaterial} material - Material to be added.
   */
  static add(material) {
    MaterialModel._data.push(material);
  }

  /**
   * Build material model from JSON.
   *
   * @param {Object} json - JSON object.
   */
  static build(json) {
    for (let key in json) {
      let newMaterial;
      if (json[key].type === "Basic") {
        newMaterial = BasicMaterial.build(json[key]);
      } else if (json[key].type === "Phong") {
        newMaterial = PhongMaterial.build(json[key]);
      }
      newMaterial.name = json[key].name;
      MaterialModel._data.push(newMaterial);
    }
  }

  static export() {
    let json = {};

    MaterialModel._data.forEach((material) => {
      json[material.id] = material.export();
    });

    return json;
  }
}

export { MaterialModel };
