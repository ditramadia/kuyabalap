class SceneView {
  static _sceneSec;

  static _canvas;

  static init(dom) {
    SceneView._sceneSec = dom;
    SceneView._canvas = SceneView._sceneSec.querySelector("#canvas");
  }

  static get sceneSec() {
    return SceneView._sceneSec;
  }

  static get canvas() {
    return SceneView._canvas;
  }
}

export { SceneView };
