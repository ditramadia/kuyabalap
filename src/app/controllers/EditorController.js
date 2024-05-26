/**
 * Definition of Control View.
 *
 * @author Ditra Amadia
 */

import { Mesh, Vector3, VirtualCamera } from "../kuya-balap/KuyaBalap.js";
import { MaterialModel, ObjectModel } from "../models/index.js";
import { EditorView } from "../views/index.js";
import { CameraController } from "./CameraController.js";

/** Control controller class */
class EditorController {
  /**
   * Position of the control.
   *
   * @access private
   * @type {Vector3}
   * @default new Vector3()
   */
  static _position = new Vector3();

  /**
   * Rotation of the control.
   *
   * @access private
   * @type {Vector3}
   * @default new Vector3()
   */
  static _rotation = new Vector3();

  /**
   * Scale of the control.
   *
   * @access private
   * @type {Vector3}
   * @default new Vector3()
   */
  static _scale = new Vector3();

  static init() {
    EditorView.init(document.querySelector("#control"));
  }

  /**
   * Get position of the control.
   *
   * @return {Vector3} - Position of the control.
   */
  static get position() {
    return EditorController._position;
  }

  /**
   * Set position of the control.
   *
   * @param {Vector3} position - Position of the control.
   */
  static set position(position) {
    EditorController._position = position;
  }

  /**
   * Update position of the control.
   */
  static _updatePosition() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      EditorController.position = new Vector3([
        firstObject.position.x,
        firstObject.position.y,
        firstObject.position.z,
      ]);
    }
  }

  /**
   * Transform position of selected objects.
   *
   * @param {number[]} position - Position of the object.
   */
  static transformPosition(position) {
    const selectedObjects = ObjectModel.selectedData;

    const delta_x = position[0] - selectedObjects[0].position.x;
    const delta_y = position[1] - selectedObjects[0].position.y;
    const delta_z = position[2] - selectedObjects[0].position.z;

    selectedObjects.forEach((object) => {
      object.position.x += delta_x;
      object.position.y += delta_y;
      object.position.z += delta_z;
    });

    EditorController._updatePosition();
    EditorController.render();
  }

  /**
   * Get rotation of the control.
   *
   * @return {Vector3} - Rotation of the control.
   */
  static get rotation() {
    return EditorController._rotation;
  }

  /**
   * Set rotation of the control.
   *
   * @param {Vector3} rotation - Rotation of the control.
   */
  static set rotation(rotation) {
    EditorController._rotation = rotation;
  }

  /**
   * Update rotation of the control.
   */
  static _updateRotation() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      EditorController.rotation = new Vector3([
        firstObject.rotation.x,
        firstObject.rotation.y,
        firstObject.rotation.z,
      ]);
    }
  }

  /**
   * Transform rotation of selected objects.
   *
   * @param {number[]} rotation - Rotation of the object.
   */
  static transformRotation(rotation) {
    const selectedObjects = ObjectModel.selectedData;

    const delta_x = rotation[0] - selectedObjects[0].rotation.x;
    const delta_y = rotation[1] - selectedObjects[0].rotation.y;
    const delta_z = rotation[2] - selectedObjects[0].rotation.z;

    selectedObjects.forEach((object) => {
      object.rotation.x += delta_x;
      object.rotation.y += delta_y;
      object.rotation.z += delta_z;
    });

    EditorController._updateRotation();
    EditorController.render();
  }

  /**
   * Get scale of the control.
   *
   * @return {Vector3} - Scale of the control.
   */
  static get scale() {
    return EditorController._scale;
  }

  /**
   * Set scale of the control.
   *
   * @param {Vector3} scale - Scale of the control.
   */
  static set scale(scale) {
    EditorController._scale = scale;
  }

  /**
   * Update scale of the control.
   *
   * @param {Vector3} scale - Scale of the control.
   */
  static _updateScale() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      EditorController.scale = new Vector3([
        firstObject.scale.x,
        firstObject.scale.y,
        firstObject.scale.z,
      ]);
    }
  }

  /**
   * Transform scale of selected objects.
   *
   * @param {number[]} scale - Scale of the object.
   */
  static transformScale(scale) {
    const selectedObjects = ObjectModel.selectedData;

    const delta_x = scale[0] - selectedObjects[0].scale.x;
    const delta_y = scale[1] - selectedObjects[0].scale.y;
    const delta_z = scale[2] - selectedObjects[0].scale.z;

    selectedObjects.forEach((object) => {
      object.scale.x += delta_x;
      object.scale.y += delta_y;
      object.scale.z += delta_z;
    });

    EditorController._updateScale();
    EditorController.render();
  }

  /**
   * Change material of selected object.
   *
   * @param {number} materialId - Material id.
   */
  static changeMaterial(materialId) {
    const selectedObject = ObjectModel.selectedData[0];

    MaterialModel.data.forEach((material) => {
      if (material.id === materialId) {
        selectedObject.material = material;
      }
    });

    EditorController.render();
  }

  /**
   * Change camera type.
   *
   * @param {string} type - Camera type.
   */
  static changeCamera(type) {
    // const camera = ObjectModel.data.find(
    //   (object) => object instanceof VirtualCamera
    // );
    // camera.switch(type);
    // this.orbitController.camera = camera.camera;

    CameraController.switch(type);

    EditorController.render();
  }

  /**
   * Render controls.
   */
  static render() {
    const selectedObjects = ObjectModel.selectedData;
    EditorView.reset();

    if (selectedObjects.length === 0) {
      // TODO: Render scene editor (scene background color)
      return;
    }

    if (selectedObjects.length > 0) {
      EditorController._updatePosition();
      EditorController._updateRotation();
      EditorController._updateScale();

      EditorView.renderPosition(EditorController.position.toArray());
      EditorView.renderRotation(EditorController.rotation.toArray());
      EditorView.renderScale(EditorController.scale.toArray());

      if (selectedObjects.length === 1) {
        if (selectedObjects[0] instanceof Mesh) {
          EditorView.renderMaterial(
            selectedObjects[0].material,
            MaterialModel.data
          );
        }

        if (selectedObjects[0] instanceof VirtualCamera) {
          EditorView.renderCamera(selectedObjects[0].camera);
        }
      }
    }
  }
}

export { EditorController };
