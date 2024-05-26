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
    this._data = [
      new BasicMaterial({
        name: "Basic Default",
        color: new Color(0.77, 0.77, 0.77),
      }),
      new PhongMaterial({
        name: "Phong Default",
        ambient: new Color(0.77, 0.77, 0.77),
        diffuse: new Color(0.77, 0.77, 0.77),
        specular: new Color(0.77, 0.77, 0.77),
        shininess: 16,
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
  
  toJSON(){
    return MaterialModel._data.map((material) => material.toJSON());
  }

  static fromJSON(json) {
    MaterialModel._data = json.map((material) => {
      if (material.type === "BasicMaterial") {
        return new BasicMaterial({
          name: material.name,
          color: Color.fromJSON(material.color),
        });
      } else if (material.type === "PhongMaterial") {
        return new PhongMaterial({
          name: material.name,
          ambient: Color.fromJSON(material.ambient),
          diffuse: Color.fromJSON(material.diffuse),
          specular: Color.fromJSON(material.specular),
          shininess: material.shininess,
          lightPosition: Vector3.fromJSON(material.lightPosition),
        });
      }
    });
  }

}

export { MaterialModel };
