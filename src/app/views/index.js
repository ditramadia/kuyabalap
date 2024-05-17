import { ObjectView } from "./ObjectView.js";
import { SceneView } from "./SceneView.js";

ObjectView.init(document.querySelector("#object-list"));
SceneView.init(document.querySelector("#scene"));

export { ObjectView, SceneView };
