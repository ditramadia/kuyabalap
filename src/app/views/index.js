import { ObjectView } from "./ObjectView.js";
import { SceneView } from "./SceneView.js";
import { ControlView } from "./ControlView.js";

ObjectView.init(document.querySelector("#object-list"));
SceneView.init(document.querySelector("#scene"));
ControlView.init(document.querySelector("#control"));

export { ObjectView, SceneView, ControlView };
