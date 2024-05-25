/**
 * Definition of ModalController.
 *
 * @author Ditra Amadia
 */

import { ModalView } from "../views/index.js";

/** Modal controller class. */
class ModalController {
  /**
   * Open create material modal.
   */
  static openCreateMaterial() {
    ModalView.renderCreateMaterial();
  }

  /**
   * Close modal.
   */
  static closeModal() {
    ModalView.clear();
  }
}

export { ModalController };
