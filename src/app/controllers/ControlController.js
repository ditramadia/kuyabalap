/**
 * Definition of Control View.
 *
 * @author Ditra Amadia
 */

import { Mesh, Vector3, VirtualCamera } from "../kuya-balap/KuyaBalap.js";
import { MaterialModel, ObjectModel } from "../models/index.js";
import { ControlView } from "../views/index.js";

/** Control controller class */
class ControlController {
  /**
   * Flag to check if object list need to be updated.
   *
   * @type {boolean}
   * @default true
   */
  static isUpdate = true;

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

  static _orbitController;

  /**
   * Get position of the control.
   *
   * @return {Vector3} - Position of the control.
   */
  static get position() {
    return ControlController._position;
  }

  /**
   * Set position of the control.
   *
   * @param {Vector3} position - Position of the control.
   */
  static set position(position) {
    ControlController._position = position;
  }

  /**
   * Update position of the control.
   */
  static _updatePosition() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      ControlController.position = new Vector3([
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
  }

  /**
   * Get rotation of the control.
   *
   * @return {Vector3} - Rotation of the control.
   */
  static get rotation() {
    return ControlController._rotation;
  }

  /**
   * Set rotation of the control.
   *
   * @param {Vector3} rotation - Rotation of the control.
   */
  static set rotation(rotation) {
    ControlController._rotation = rotation;
  }

  /**
   * Update rotation of the control.
   */
  static _updateRotation() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      ControlController.rotation = new Vector3([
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
  }

  /**
   * Get scale of the control.
   *
   * @return {Vector3} - Scale of the control.
   */
  static get scale() {
    return ControlController._scale;
  }

  /**
   * Set scale of the control.
   *
   * @param {Vector3} scale - Scale of the control.
   */
  static set scale(scale) {
    ControlController._scale = scale;
  }

  /**
   * Update scale of the control.
   *
   * @param {Vector3} scale - Scale of the control.
   */
  static _updateScale() {
    if (ObjectModel.selectedData.length > 0) {
      const firstObject = ObjectModel.selectedData[0];
      ControlController.scale = new Vector3([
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
  }

  static get orbitController() {
    return ControlController._orbitController;
  }

  static set orbitController(orbitController) {
    ControlController._orbitController = orbitController;
  }

  static changeCamera(type) {
    const camera = ObjectModel.data.find(
      (object) => object instanceof VirtualCamera
    );
    camera.switch(type);
    this.orbitController.camera = camera.camera;
  }

  /**
   * Render controls.
   */
  static render() {
    if (!ControlController.isUpdate) return;

    const selectedObjects = ObjectModel.selectedData;
    ControlView.reset();

    if (selectedObjects.length === 0) {
      return;
    }

    if (selectedObjects.length >= 1) {
      ControlController._updatePosition();
      ControlController._updateRotation();
      ControlController._updateScale();

      ControlView.renderPosition(ControlController.position.toArray());
      ControlView.renderRotation(ControlController.rotation.toArray());
      ControlView.renderScale(ControlController.scale.toArray());

      if (selectedObjects.length === 1) {
        if (selectedObjects[0] instanceof Mesh) {
          ControlView.renderMaterial(
            selectedObjects[0].material,
            MaterialModel.data
          );
        }
        if (selectedObjects[0] instanceof VirtualCamera) {
          ControlView.renderCamera(selectedObjects[0].camera);
        }
      }
    }

    ControlController.isUpdate = false;
  }
}

export { ControlController };
