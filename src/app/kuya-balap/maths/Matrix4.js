/**
 * Definition of Matrix4 Class
 *
 * @author Ditra Amadia
 */

import { Vector3 } from "./Vector3.js";

/** Matrix4 Class */
class Matrix4 {
  /**
   * 4x4 matrix data.
   *
   * @access private
   * @type {any[]}
   */
  _data;

  /**
   * Create a 4x4 matrix.
   *
   * @param {any[]} data - 4x4 matrix data as a 1D array.
   */
  constructor(data) {
    if (data.length !== 16) throw new Error("Matrix4 must have 16 elements.");

    this._data = data;
  }

  /**
   * Copy the 4x4 matrix.
   *
   * @return {Matrix4} - Copied 4x4 matrix.
   */
  copy() {
    return new Matrix4(this._data);
  }

  /**
   * Get an element of matrix.
   *
   * @param {number} row - Element's row.
   * @param {number} col - Element's col.
   * @return {any} - The element at row and col.
   */
  get(row, col) {
    return this.data[row * 4 + col];
  }

  /**
   * Get the 4x4 matrix data.
   *
   * @return {T[]} - 4x4 matrix data.
   */
  get data() {
    return this._data;
  }

  /**
   * Get 4x4 identity matrix.
   *
   * @return {Matrix4} - Identity matrix.
   */
  static IDENTITY = () => {
    return new Matrix4([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  };

  /**
   * Get the determinant of a 4x4 matrix.
   *
   * @param {Matrix4} m - 4x4 matrix.
   * @return {number} - Determinant of 4x4 matrix.
   */
  static det(m) {
    const [
      m00,
      m01,
      m02,
      m03,
      m10,
      m11,
      m12,
      m13,
      m20,
      m21,
      m22,
      m23,
      m30,
      m31,
      m32,
      m33,
    ] = m.data;
    return (
      m03 * m12 * m21 * m30 -
      m02 * m13 * m21 * m30 -
      m03 * m11 * m22 * m30 +
      m01 * m13 * m22 * m30 +
      m02 * m11 * m23 * m30 -
      m01 * m12 * m23 * m30 -
      m03 * m12 * m20 * m31 +
      m02 * m13 * m20 * m31 +
      m03 * m10 * m22 * m31 -
      m00 * m13 * m22 * m31 -
      m02 * m10 * m23 * m31 +
      m00 * m12 * m23 * m31 +
      m03 * m11 * m20 * m32 -
      m01 * m13 * m20 * m32 -
      m03 * m10 * m21 * m32 +
      m00 * m13 * m21 * m32 +
      m01 * m10 * m23 * m32 -
      m00 * m11 * m23 * m32 -
      m02 * m11 * m20 * m33 +
      m01 * m12 * m20 * m33 +
      m02 * m10 * m21 * m33 -
      m00 * m12 * m21 * m33 -
      m01 * m10 * m22 * m33 +
      m00 * m11 * m22 * m33
    );
  }

  /**
   * Get the inverse of a 4x4 matrix.
   *
   * @param {Matrix4} m - 4x4 matrix.
   * @return {Matrix4} - Inverse of 4x4 matrix.
   */
  static inv(m) {
    const [
      m00,
      m01,
      m02,
      m03,
      m10,
      m11,
      m12,
      m13,
      m20,
      m21,
      m22,
      m23,
      m30,
      m31,
      m32,
      m33,
    ] = m.data;
    const s = 1 / Matrix4.det(m);

    return new Matrix4([
      (m12 * m23 * m31 -
        m13 * m22 * m31 +
        m13 * m21 * m32 -
        m11 * m23 * m32 -
        m12 * m21 * m33 +
        m11 * m22 * m33) *
        s,
      (m03 * m22 * m31 -
        m02 * m23 * m31 -
        m03 * m21 * m32 +
        m01 * m23 * m32 +
        m02 * m21 * m33 -
        m01 * m22 * m33) *
        s,
      (m02 * m13 * m31 -
        m03 * m12 * m31 +
        m03 * m11 * m32 -
        m01 * m13 * m32 -
        m02 * m11 * m33 +
        m01 * m12 * m33) *
        s,
      (m03 * m12 * m21 -
        m02 * m13 * m21 -
        m03 * m11 * m22 +
        m01 * m13 * m22 +
        m02 * m11 * m23 -
        m01 * m12 * m23) *
        s,
      (m13 * m22 * m30 -
        m12 * m23 * m30 -
        m13 * m20 * m32 +
        m10 * m23 * m32 +
        m12 * m20 * m33 -
        m10 * m22 * m33) *
        s,
      (m02 * m23 * m30 -
        m03 * m22 * m30 +
        m03 * m20 * m32 -
        m00 * m23 * m32 -
        m02 * m20 * m33 +
        m00 * m22 * m33) *
        s,
      (m03 * m12 * m30 -
        m02 * m13 * m30 -
        m03 * m10 * m32 +
        m00 * m13 * m32 +
        m02 * m10 * m33 -
        m00 * m12 * m33) *
        s,
      (m02 * m13 * m20 -
        m03 * m12 * m20 +
        m03 * m10 * m22 -
        m00 * m13 * m22 -
        m02 * m10 * m23 +
        m00 * m12 * m23) *
        s,
      (m11 * m23 * m30 -
        m13 * m21 * m30 +
        m13 * m20 * m31 -
        m10 * m23 * m31 -
        m11 * m20 * m33 +
        m10 * m21 * m33) *
        s,
      (m03 * m21 * m30 -
        m01 * m23 * m30 -
        m03 * m20 * m31 +
        m00 * m23 * m31 +
        m01 * m20 * m33 -
        m00 * m21 * m33) *
        s,
      (m01 * m13 * m30 -
        m03 * m11 * m30 +
        m03 * m10 * m31 -
        m00 * m13 * m31 -
        m01 * m10 * m33 +
        m00 * m11 * m33) *
        s,
      (m03 * m11 * m20 -
        m01 * m13 * m20 -
        m03 * m10 * m21 +
        m00 * m13 * m21 +
        m01 * m10 * m23 -
        m00 * m11 * m23) *
        s,
      (m12 * m21 * m30 -
        m11 * m22 * m30 -
        m12 * m20 * m31 +
        m10 * m22 * m31 +
        m11 * m20 * m32 -
        m10 * m21 * m32) *
        s,
      (m01 * m22 * m30 -
        m02 * m21 * m30 +
        m02 * m20 * m31 -
        m00 * m22 * m31 -
        m01 * m20 * m32 +
        m00 * m21 * m32) *
        s,
      (m02 * m11 * m30 -
        m01 * m12 * m30 -
        m02 * m10 * m31 +
        m00 * m12 * m31 +
        m01 * m10 * m32 -
        m00 * m11 * m32) *
        s,
      (m01 * m12 * m20 -
        m02 * m11 * m20 +
        m02 * m10 * m21 -
        m00 * m12 * m21 -
        m01 * m10 * m22 +
        m00 * m11 * m22) *
        s,
    ]);
  }

  /**
   * Multiply two 4x4 matrices.
   *
   * @param {Matrix4} a - 4x4 matrix.
   * @param {Matrix4} b - 4x4 matrix.
   * @return {Matrix4} - Resultant 4x4 matrix.
   */
  static mul = (a, b) => {
    let result = [];

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        let sum = 0;
        for (let k = 0; k < 4; k++) {
          sum += a.get(i, k) * b.get(k, j);
        }
        result.push(sum);
      }
    }

    return new Matrix4(result);
  };

  /**
   * Premultiply two 4x4 matrices.
   *
   * @param {Matrix4} a - 4x4 matrix.
   * @param {Matrix4} b - 4x4 matrix
   * @return {Matrix4} - Resultant 4x4 matrix
   */
  static premul = (a, b) => {
    return Matrix4.mul(b, a);
  };

  /**
   * Transform matrix by multiplying translation, rotation and scaling matrices.
   *
   * @param {Matrix4} t - Translation matrix.
   * @param {Matrix4} r - Rotation matrix.
   * @param {Matrix4} s - Scaling matrix.
   * @return {Matrix4} - Transformed matrix.
   */
  static transform = (t, r, s) => {
    return Matrix4.premul(t, Matrix4.premul(r, s));
  };

  /**
   * Get translation from matrix.
   *
   * @param {Matrix4} m - 4x4 matrix to find its scale.
   * @param {Vector3} - Vector to store the scale.
   * @return {Vector3} - Translation of the matrix.
   */
  static getTranslation(m, v = null) {
    if (v === null) v = new Vector3();
    return v.set(...m.data.slice(12, 15));
  }

  /**
   * Translation Matrix.
   *
   * @param {number} tx - Translation along the x-axis.
   * @param {number} ty - Translation along the y-axis.
   * @param {number} tz - Translation along the z-axis.
   * @return {Matrix4} - Translation matrix.
   */
  static translationMatrix3d = (tx, ty, tz) => {
    return new Matrix4([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1]);
  };

  /**
   * Rotation Matrix about the x-axis.
   *
   * @param {number} angle - Angle in degree.
   * @return {Matrix4} - Rotation matrix about the x-axis.
   */
  static rotationMatrixX = (angle) => {
    const cos = Math.cos((angle * Math.PI) / 180);
    const sin = Math.sin((angle * Math.PI) / 180);

    return new Matrix4([
      1,
      0,
      0,
      0,
      0,
      cos,
      sin,
      0,
      0,
      -sin,
      cos,
      0,
      0,
      0,
      0,
      1,
    ]);
  };

  /**
   * Rotation Matrix about the y-axis.
   *
   * @param {number} angle - Angle in degree.
   * @return {Matrix4} - Rotation matrix about the y-axis.
   */
  static rotationMatrixY = (angle) => {
    const cos = Math.cos((angle * Math.PI) / 180);
    const sin = Math.sin((angle * Math.PI) / 180);

    return new Matrix4([
      cos,
      0,
      -sin,
      0,
      0,
      1,
      0,
      0,
      sin,
      0,
      cos,
      0,
      0,
      0,
      0,
      1,
    ]);
  };

  /**
   * Rotation Matrix about the z-axis.
   *
   * @param {number} angle - Angle in degree.
   * @return {Matrix4} - Rotation matrix about the z-axis.
   */
  static rotationMatrixZ = (angle) => {
    const cos = Math.cos((angle * Math.PI) / 180);
    const sin = Math.sin((angle * Math.PI) / 180);

    return new Matrix4([
      cos,
      sin,
      0,
      0,
      -sin,
      cos,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
    ]);
  };

  /**
   * Rotation matrix.
   *
   * @param {number} yaw - .
   * @param {number} pitch - .
   * @param {number} roll - .
   * @return {Matrix4} - Rotation matrix.
   */
  static rotationMatrix3d = (yaw, pitch, roll) => {
    yaw = (yaw * Math.PI) / 180;
    pitch = (pitch * Math.PI) / 180;
    roll = (roll * Math.PI) / 180;
    const c = [Math.cos(yaw), Math.cos(pitch), Math.cos(roll)];
    const s = [Math.sin(yaw), Math.sin(pitch), Math.sin(roll)];

    return new Matrix4([
      c[1] * c[2],
      c[1] * s[2],
      -s[1],
      0,
      s[0] * s[1] * c[2] - c[0] * s[2],
      s[0] * s[1] * s[2] + c[0] * c[2],
      s[0] * c[1],
      0,
      c[0] * s[1] * c[2] + s[0] * s[2],
      c[0] * s[1] * s[2] - s[0] * c[2],
      c[0] * c[1],
      0,
      0,
      0,
      0,
      1,
    ]);
  };

  /**
   * Scaling Matrix.
   *
   * @param {number} sx - Scaling along the x-axis.
   * @param {number} sy - Scaling along the y-axis.
   * @param {number} sz - Scaling along the z-axis.
   * @return {Matrix4} - Scaling matrix.
   */
  static scalingMatrix3d = (sx, sy, sz) => {
    return new Matrix4([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, 0, 0, 0, 1]);
  };

  /**
   * Orthographic Projection Matrix.
   *
   * @param {number} top - Top value of the camera.
   * @param {number} bottom - Bottom value of the camera.
   * @param {number} left - Left value of the camera.
   * @param {number} right - Right value of the camera.
   * @param {number} near - Near value of the camera.
   * @param {number} far - Far value of the camera.
   * @return {Matrix4} - Orthographic projection matrix.
   */
  static ortho(top, bottom, left, right, near, far) {
    const a = 1 / (right - left);
    const b = 1 / (top - bottom);
    const c = 1 / (near - far);
    return new Matrix4([
      2 * a,
      0,
      0,
      0,
      0,
      2 * b,
      0,
      0,
      0,
      0,
      2 * c,
      0,
      (left + right) * -a,
      (bottom + top) * -b,
      (near + far) * c,
      1,
    ]);
  }

  /**
   * Perspective Projection Matrix.
   *
   * @param {number} fov - Field of view.
   * @param {number} aspect - Aspect ratio.
   * @param {number} near - Near value of the camera.
   * @param {number} far - Far value of the camera.
   * @return {Matrix4} - Perspective projection matrix.
   */
  static pers(fov, aspect, near, far) {
    // const f = Math.tan(0.5 * Math.PI * (1 - fov / 180));
    const f = Math.tan(0.5 * Math.PI * (1 - fov / 180));
    const nf = 1 / (near - far);

    return new Matrix4([
      f / aspect,
      0,
      0,
      0,
      0,
      f,
      0,
      0,
      0,
      0,
      (far + near) * nf,
      -1,
      0,
      0,
      2 * far * near * nf,
      0,
    ]);
  }

  static oblique(top, bottom, left, right, near, far, theta, scale = 1) {
    theta = (theta * Math.PI) / 180;
    return Matrix4.premul(
      Matrix4.ortho(top, bottom, left, right, near, far),
      new Matrix4([
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        -Math.cos(theta) * scale,
        Math.sin(theta) * scale,
        1,
        0,
        0,
        0,
        0,
        1,
      ])
    );
  }
}

export { Matrix4 };
