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

/** Material model class. */
class MaterialModel {
  /**
   * Data of the material model.
   *
   * @type {BasicMaterial[]}
   */
  static _data = [
    new BasicMaterial({
      name: "Basic White",
      color: Color.WHITE(),
    }),
    new BasicMaterial({
      name: "Basic Black",
      color: Color.BLACK(),
    }),
    new BasicMaterial({
      name: "Basic Red",
      color: Color.RED(),
    }),
    new BasicMaterial({
      name: "Basic Green",
      color: Color.GREEN(),
    }),
    new BasicMaterial({
      name: "Basic Blue",
      color: Color.BLUE(),
    }),
    new PhongMaterial({
      name: "Phong Test",
      ambient: Color.RED(),
      diffuse: Color.GREEN(),
      specular: Color.BLUE(),
      shininess: 32,
      lightPosition: new Vector3([400, 400, 400]),
    }),
    new PhongMaterial({
      name: "Phong White",
      ambient: Color.RED(),
      diffuse: Color.GREEN(),
      specular: Color.BLUE(),
      shininess: 32,
      lightPosition: new Vector3([400, 400, 400]),
    }),
  ];

  /**
   * Get data of the material model.
   *
   * @return {BasicMaterial[]} - Data of the material model.
   */
  static get data() {
    return MaterialModel._data;
  }

  /**
   * Add object to the material model.
   *
   * @param {BasicMaterial} object - Object to be added.
   */
  static add(object) {
    MaterialModel._data.push(object);
  }
}

export { MaterialModel };
