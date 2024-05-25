/**
 * Definition of Scene Controller.
 *
 * @author Ditra Amadia
 */

import { Scene } from "../kuya-balap/KuyaBalap.js";

/** Scene Controller */
class SceneController {
  /**
   * Scene
   *
   * @access private
   * @type {Scene} _scene - The scene.
   */
  static _scene;

  /**
   * Get the scene.
   *
   * @return {Scene} The scene.
   */
  static get scene() {
    return SceneController._scene;
  }

  /**
   * Set the scene.
   *
   * @param {Scene} scene - The scene.
   */
  static set scene(scene) {
    SceneController._scene = scene;
  }
}

export { SceneController };
