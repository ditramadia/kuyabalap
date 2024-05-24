/**
 * Definition of Virtual Camera.
 *
 * @author Ditra Amadia
 */

import {
  ObjectNode,
  PerspectiveCamera,
  OrthographicCamera,
  ObliqueCamera,
} from "../KuyaBalap.js";

/** Virtual camera class */
class VirtualCamera extends ObjectNode {
  /**
   * Cameras list.
   *
   * @access private
   * @type {Camera[]}
   */
  _cameras;

  /**
   * Active camera.
   *
   * @access private
   * @type {Camera}
   * @default null
   */
  _camera = null;

  /**
   * Initialize virtual camera.
   *
   * @param {HTMLCanvasElement} canvas - The canvas.
   */
  constructor(canvas) {
    super();

    const perspectiveCamera = new PerspectiveCamera(
      60,
      canvas.width / canvas.clientHeight,
      0.01,
      9999
    );
    perspectiveCamera.position.set(0, 300, 1000);

    const orthographicCamera = new OrthographicCamera(
      canvas.clientHeight * 2,
      -canvas.clientHeight * 2,
      -canvas.clientWidth * 2,
      canvas.clientWidth * 2,
      0.01,
      9999
    );
    orthographicCamera.position.set(0, 300, 1000);

    const obliqueCamera = new ObliqueCamera(
      canvas.clientHeight * 2,
      -canvas.clientHeight * 2,
      -canvas.clientWidth * 2,
      canvas.clientWidth * 2,
      -1000,
      1000
    );
    obliqueCamera.position.set(100, 100, 100);

    this._cameras = [perspectiveCamera, orthographicCamera, obliqueCamera];

    this.add(this._cameras[0]);
    this.add(this._cameras[1]);
    this.add(this._cameras[2]);

    this.switch("perspective");
  }

  /**
   * Get active camera.
   *
   * @return {Camera} - Active camera.
   */
  get camera() {
    return this._camera;
  }

  /**
   * Set active camera.
   *
   * @param {Camera} camera - Active camera.
   */
  set camera(camera) {
    this._camera = camera;
  }

  /**
   * Switch camera type.
   *
   * @param {string} type - Camera type.
   */
  switch(type) {
    if (type === "perspective") this._camera = this._cameras[0];
    else if (type === "orthographic") this._camera = this._cameras[1];
    else if (type === "oblique") this._camera = this._cameras[2];
  }

}

export { VirtualCamera };
