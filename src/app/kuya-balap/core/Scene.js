/**
 * Definition of Scene Class
 *
 * @author Ditra Amadia
 */

import { Color } from "../maths/Color.js";
import { ObjectNode } from "./ObjectNode.js";

/** Scene class */
class Scene extends ObjectNode {
  /**
   * Background color of the scene.
   *
   * @access private
   * @type {Color}
   * @default Color(0.133, 0.133, 0.133, 1)
   */
  _background = new Color(0.133, 0.133, 0.133, 1);

  constructor() {
    super();
    this._background = new Color(0.133, 0.133, 0.133, 1);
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

export { Scene };
