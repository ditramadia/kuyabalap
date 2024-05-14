/**
 * Definition of Scene Class
 *
 * @author Ditra Amadia
 */

import Color from "../maths/Color";
import ObjectNode from "./ObjectNode";

/** Scene class */
class Scene extends ObjectNode {
  /**
   * Background color of the scene.
   *
   * @access private
   * @type {Color}
   * @default Color.BLACK()
   */
  _background = Color.BLACK();

  constructor() {
    super();
    this._background = new Color.BLACK();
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
}

export default Scene;
