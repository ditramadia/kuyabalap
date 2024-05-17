import { ObjectView } from "./ObjectView.js";
import { SceneView } from "./SceneView.js";
import { ControlView } from "./ControlView.js";
import { ModalView } from "./ModalView.js";

ObjectView.init(document.querySelector("#object-list"));
SceneView.init(document.querySelector("#scene"));
ControlView.init(document.querySelector("#control"));
ModalView.init(document.querySelector("#modal-container"));

export { ObjectView, SceneView, ControlView, ModalView };
