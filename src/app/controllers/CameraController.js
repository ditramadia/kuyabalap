/**
 * Definition of Camera Controller.
 *
 * @author Ditra Amadia
 */

import { VirtualCamera, OrbitControl } from "../kuya-balap/KuyaBalap.js";
import { SceneView } from "../views/SceneView.js";
import { ObjectController } from "./ObjectController.js";

/**
 * Camera Controller
 * This controller is responsible for managing the camera.
 */
class CameraController {
  /**
   * Virtual Camera.
   *
   * @access private
   * @type {VirtualCamera}
   */
  static _camera;

  /**
   * Orbit Controls.
   *
   * @access private
   * @type {OrbitControl}
   */
  static _orbitControl;

  static init() {
    // Initialize virtual camera
    CameraController._camera = new VirtualCamera(canvas);
    CameraController._camera.name = "Camera";
    ObjectController.add(CameraController._camera);

    // Initialize orbit controls
    CameraController._orbitControl = new OrbitControl(
      SceneView.canvas,
      CameraController._camera.camera
    );
  }

  /**
   * Get the camera.
   *
   * @return {VirtualCamera} The camera.
   */
  static get camera() {
    return CameraController._camera;
  }

  /**
   * Get the orbit controls.
   *
   * @return {OrbitControl} The orbit controls.
   */
  static get OrbitControl() {
    return CameraController._orbitControl;
  }

  static switch(type) {
    CameraController._camera.switch(type);
    CameraController._orbitControl.camera = CameraController._camera.camera;
  }
}

export { CameraController };
