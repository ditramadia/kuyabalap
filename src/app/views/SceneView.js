/**
 * Definition of Scene View.
 *
 * @author Ditra Amadia
 */

/** Scene view class */
class SceneView {
  /**
   * Scene section DOM.
   *
   * @access private
   * @type {HTMLSectionElement}
   */
  static _sceneSec;

  /**
   * Canvas DOM.
   *
   * @access private
   * @type {HTMLCanvasElement}
   */
  static _canvas;

  /**
   * Initialize scene view.
   *
   * @param {HTMLSectionElement} dom - Scene section DOM.
   */
  static init(dom) {
    SceneView._sceneSec = dom;
    SceneView._canvas = SceneView._sceneSec.querySelector("#canvas");
  }

  /**
   * Get scene section.
   *
   * @return {HTMLSectionElement} - Scene section.
   */
  static get sceneSec() {
    return SceneView._sceneSec;
  }

  /**
   * Get canvas.
   *
   * @return {HTMLCanvasElement} - Canvas.
   */
  static get canvas() {
    return SceneView._canvas;
  }
}

export { SceneView };
