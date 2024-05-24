/**
 * Definition of Scene Class
 *
 * @author Ditra Amadia
 */

import { Color } from "../maths/Color.js";
import { ObjectNode } from "./ObjectNode.js";
import { Vector3 } from "../maths/Vector3.js";
import { DeserializeObject } from "../../utils/Deserializer.js";

/** Scene class */
class Scene extends ObjectNode {
  /**
   * Scene counter.
   *
   * @static
   * @access private
   * @type {number}
   */
  static _sceneCounter = 1;

  /**
   * Background color of the scene.
   *
   * @access private
   * @type {Color}
   * @default Color(0.133, 0.133, 0.133, 1)
   */
  _background = new Color(0.133, 0.133, 0.133, 1);

  /**
   * Create a scene.
   */
  constructor() {
    super();
    this.name = `Scene${Scene._sceneCounter}`;
    this._background = new Color(0.133, 0.133, 0.133, 1);
    Scene._sceneCounter++;
  }

  /**
   * Get the background color of the scene.
   *
   * @return {Color} The background color of the scene.
   */
  get background() {
    return this._background;
  }

  /**
   * Set the background color of the scene.
   *
   * @param {Color} value - The background color of the scene.
   */
  set background(value) {
    this._background = value;
  }

  get type() {
    return "Scene";
  }

  /**
   * Save the scene to JSON.
   */
  toJSON() {
    return {
      ...super.toJSON(),
      background: this._background.toJSON(),
      children: this.children.map((child) => child.toJSON()),
    };
  }

  /**
   * Load the scene from JSON.
   * @param {Object} json - JSON representation of the scene.
   * @return {Scene} - A new scene.
   */
  static fromJSON(json) {
    const scene = new Scene();
    scene._id = json.id;
    scene.name = json.name;
    scene._background = Color.fromJSON(json.background);
    scene._position = Vector3.fromJSON(json.position);
    scene._rotation = Vector3.fromJSON(json.rotation);
    scene._scale = Vector3.fromJSON(json.scale);
    scene._parent = json.parent;

    if (json.children && Array.isArray(json.children)) {
      json.children.forEach((child) => {
        scene.add(DeserializeObject(child));
      });
    }
    return scene;
  }

}

export { Scene };
