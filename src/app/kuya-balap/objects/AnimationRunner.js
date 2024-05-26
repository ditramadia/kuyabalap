import { Vector3 } from "../KuyaBalap.js";
import { ObjectNode } from "../core/ObjectNode.js";
export class AnimationRunner {
  /**
   * Boolean animation playing
   * @type {boolean}
   */
  isPlaying = false;
  /**
   * FPS of the animation
   * @type {number}
   */
  fps = 30;
  /**
   * Root node of the scene graph
   * @type {ObjectNode}
   */
  _root;
  /**
   * Current frame of the animation
   * @type {number}
   */
  currentFrame = 0;
  /**
   * Delta frame of the animation
   * @type {number}
   */
  _deltaFrame = 0;
  /**
   * Current animation
   * @type {AnimationClip}
   * @private
   */
  _currentAnimation;

  /**
   * Constructor
   * @param {string} animFile - The animation file
   * @param {ObjectNode} root - The root node of the scene graph
   * @param {Object} options - The options
   * @param {number} options.fps - The FPS of the animation
   *
   */

  constructor(animFile, root, { fps = 30 } = {}) {
    this._currentAnimation = this._load(animFile);
    this.fps = fps;
    this._root = root;
  }
  /**
   * Current frame of the animation
   *
   */
  get currentFrame() {
    return this.currentFrame;
  }
  /**
   * Length of the frames
   */
  get length() {
    return this._currentAnimation.length;
  }

  /**
   * Get the frame of the animation
   */
  get _frame() {
    return this._currentAnimation[this.currentFrame];
  }


  /**
   * Update the animation
   */
  update(deltaSecond) {
    // if (this.isPlaying) {
      this._deltaFrame += deltaSecond * this.fps;
      if (this._deltaFrame >= 1) {
        // 1 frame
        this.currentFrame = (this.currentFrame + Math.floor(this._deltaFrame)) % this.length;
        this._deltaFrame %= 1;
        this.updateSceneGraph(this._currentAnimation[this.currentFrame]);
      }
    // }
  }

  /**
   * Update Scene Graph
   */

  updateSceneGraph(frame) {
    // console.log(frame);
    // // console.log(frame.content);
    // console.log(this._root);
    let obj;
    if (!frame) return;
    for(let i in frame.content) {
      console.log(i)
      obj = this.findObject(frame.content[i].name);
      console.log(obj);
      if (frame.content[i].transforms.position){
        obj._position = new Vector3([frame.content[i].transforms.position[0], frame.content[i].transforms.position[1], frame.content[i].transforms.position[2]]);

      }
      if (frame.content[i].transforms.rotation){
        obj._rotation = new Vector3([frame.content[i].transforms.rotation[0], frame.content[i].transforms.rotation[1], frame.content[i].transforms.rotation[2]]);
      }
    }
  }

/**
 * Find object in the scene graph
 * @param {string} name - The name of the object
 * @param {ObjectNode} root - The root node of the scene graph
 */
  findObject(name, root = this._root) {
    // search object name from root
    for (let i in root.children) {
      const child = root.children[i];
      if (child.name === name) {
        return child;
      }
      const result = this.findObject(name, child);
      if (result) {
        return result;
      }
    }
  }


  /**
   * Load the animation from JSON file
   */
  _load(animFile) {
    // Load animation from file
    const animationData = JSON.parse(JSON.stringify(animFile));
    // console.log(animationData.frame);
    return animationData.frame;

  }
}