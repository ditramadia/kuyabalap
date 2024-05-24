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
      name: "Basic Default",
      color: new Color(0.77, 0.77, 0.77, 1),
    }),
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
      name: "Phong Default",
      ambient: new Color(0.77, 0.77, 0.77),
      diffuse: new Color(0.77, 0.77, 0.77),
      specular: new Color(0.77, 0.77, 0.77),
      shininess: 16,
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
