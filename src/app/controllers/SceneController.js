/**
 * Definition of Scene Controller.
 *
 * @author Ditra Amadia
 */

import { Scene, WebGL } from "../kuya-balap/KuyaBalap.js";
import { SceneView } from "../views/index.js";
import { CameraController } from "./CameraController.js";
import { ComponentController } from "./ComponentController.js";

/**
 * Scene Controller
 * This controller is responsible for managing the scene, including rendering the scene.
 */
class SceneController {
  /**
   * Scene
   *
   * @access private
   * @type {Scene} _scene - The scene.
   */
  static _scene;

  /**
   * Initialize the scene.
   * This method should be called only once. It initializes the scene.
   */
  static init() {
    SceneController._scene = new Scene();
    SceneView.init(document.querySelector("#scene"));
  }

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

  /**
   * Render the scene.
   * Other than rendering the scene, it updates the components.
   */
  static render() {
    const webgl = new WebGL(SceneView.sceneSec);
    webgl.clearColor.set(0.137, 0.137, 0.137);
    webgl.render(SceneController._scene, CameraController.camera.camera);

    // Update components
    // ComponentController.render();

    // Update orbit controls
    CameraController.OrbitControl.update();

    requestAnimationFrame(SceneController.render);
  }
}

export { SceneController };
