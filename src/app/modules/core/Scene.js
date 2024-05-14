import { Vector3 } from "../math/Vector3";
import { ObjectNode } from "./ObjectNode";

/**
 * Scene class
 * @class
 * @extends ObjectNode
 */
export class Scene extends ObjectNode {
  constructor() {
    super();

    /**
     * Background color of the scene
     * @type {Vector3}
     * @member @private
     * @default [1, 1, 1]
     */
    this._background = new Vector3([0, 0, 0]);
  }

  /**
   * Getter methods
   * @method @public
   */
  get background() {
    return this._background;
  }

  /**
   * Setter methods
   * @method @public
   */
  set background(value) {
    this._background = value;
  }
}
