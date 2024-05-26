/**
 * Definition of Menubar View.
 *
 * @author Ditra Amadia
 */

import { ModelController, ProjectController } from "../controllers/index.js";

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

    this._initFileMenu();
    this._initModelMenu();
  }

  /**
   * Initialize the file menu.
   */
  static _initFileMenu() {
    const _li_openProject =
      this._section_menuBar.querySelector("#open-project");
    _li_openProject.addEventListener("click", () => {
      ProjectController.import();
    });

    const _li_saveProject =
      this._section_menuBar.querySelector("#save-project");
    _li_saveProject.addEventListener("click", () => {
      ProjectController.export();
    });
  }

  /**
   * Initialize the model menu.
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
