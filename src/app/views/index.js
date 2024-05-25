import { ObjectView } from "./ObjectView.js";
import { SceneView } from "./SceneView.js";
import { ControlView } from "./ControlView.js";
import { ModalView } from "./ModalView.js";
import { MenubarView } from "./MenubarView.js";

ObjectView.init(document.querySelector("#object-list"));
SceneView.init(document.querySelector("#scene"));
ControlView.init(document.querySelector("#control"));
ModalView.init(document.querySelector("#modal-container"));
MenubarView.init(document.querySelector("#menubar"));

export { ObjectView, SceneView, ControlView, ModalView };
