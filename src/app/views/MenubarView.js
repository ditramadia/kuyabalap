/**
 * Definition of Menubar View.
 *
 * @author Ditra Amadia
 */

import { ModelController } from "../controllers/index.js";

/** Menutbar View */
class MenubarView {
  /**
   * The section of the menu bar.
   *
   * @access private
   * @type {HTMLElement} _section_menuBar - The section of the menu bar.
   */
  static _section_menuBar;

  /**
   * Initialize the menubar view.
   *
   * @param {HTMLElement} dom - The menu bar section.
   */
  static init(dom) {
    this._section_menuBar = dom;

    this._initModelMenu();
  }

  /**
   * Initialize the model menu.
   *
   * @access private
   */
  static _initModelMenu() {
    const _li_importModel =
      this._section_menuBar.querySelector("#import-model");
    _li_importModel.addEventListener("click", () => {
      ModelController.import();
    });
  }
}

export { MenubarView };
