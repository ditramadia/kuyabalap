// m4 module
// 4 x 4 Homogenous matrix operations module

class m4 {
  /**
   * Multiply two 4x4 matrices
   * @param {Array of Arrays} a - 4x4 matrix
   * @param {Array of Arrays} b - 4x4 matrix
   * @returns {Array of Arrays} - Resultant 4x4 matrix
   */
  static multiply = (a, b) => {
    const a00 = a[0][0];
    const a01 = a[0][1];
    const a02 = a[0][2];
    const a03 = a[0][3];
    const a10 = a[1][0];
    const a11 = a[1][1];
    const a12 = a[1][2];
    const a13 = a[1][3];
    const a20 = a[2][0];
    const a21 = a[2][1];
    const a22 = a[2][2];
    const a23 = a[2][3];
    const a30 = a[3][0];
    const a31 = a[3][1];
    const a32 = a[3][2];
    const a33 = a[3][3];

    const b00 = b[0][0];
    const b01 = b[0][1];
    const b02 = b[0][2];
    const b03 = b[0][3];
    const b10 = b[1][0];
    const b11 = b[1][1];
    const b12 = b[1][2];
    const b13 = b[1][3];
    const b20 = b[2][0];
    const b21 = b[2][1];
    const b22 = b[2][2];
    const b23 = b[2][3];
    const b30 = b[3][0];
    const b31 = b[3][1];
    const b32 = b[3][2];
    const b33 = b[3][3];

    return [
      [
        b00 * a00 + b01 * a10 + b02 * a20 + b03 * a30,
        b00 * a01 + b01 * a11 + b02 * a21 + b03 * a31,
        b00 * a02 + b01 * a12 + b02 * a22 + b03 * a32,
        b00 * a03 + b01 * a13 + b02 * a23 + b03 * a33,
      ],
      [
        b10 * a00 + b11 * a10 + b12 * a20 + b13 * a30,
        b10 * a01 + b11 * a11 + b12 * a21 + b13 * a31,
        b10 * a02 + b11 * a12 + b12 * a22 + b13 * a32,
        b10 * a03 + b11 * a13 + b12 * a23 + b13 * a33,
      ],
      [
        b20 * a00 + b21 * a10 + b22 * a20 + b23 * a30,
        b20 * a01 + b21 * a11 + b22 * a21 + b23 * a31,
        b20 * a02 + b21 * a12 + b22 * a22 + b23 * a32,
        b20 * a03 + b21 * a13 + b22 * a23 + b23 * a33,
      ],
      [
        b30 * a00 + b31 * a10 + b32 * a20 + b33 * a30,
        b30 * a01 + b31 * a11 + b32 * a21 + b33 * a31,
        b30 * a02 + b31 * a12 + b32 * a22 + b33 * a32,
        b30 * a03 + b31 * a13 + b32 * a23 + b33 * a33,
      ],
    ];
  };

  /**
   * Identity Matrix
   * @returns {Array of Arrays} - Identity matrix
   */
  static identityMatrix = () => {
    return [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ];
  };

  /**
   * Transform matrix by multiplying translation, rotation and scaling matrices
   * @param {Array of Arrays} t - Translation matrix
   * @param {Array of Arrays} r - Rotation matrix
   * @param {Array of Arrays} s - Scaling matrix
   * @returns {Array of Arrays} - Transformed matrix
   */
  static transformMatrix = (t, r, s) => {
    return m4.multiply(m4.multiply(t, r), s);
  };

  /**
   * Translation Matrix
   * @param {number} tx - Translation along the x-axis
   * @param {number} ty - Translation along the y-axis
   * @param {number} tz - Translation along the z-axis
   * @returns {Array of Arrays} - Translation matrix
   */
  static translationMatrix = (tx, ty, tz) => {
    return [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [tx, ty, tz, 1],
    ];
  };

  /**
   * Rotation Matrix about the x-axis
   * @param {number} angleInRadians - Angle in radians
   * @returns {Array of Arrays} - Rotation matrix about the x-axis
   */
  static rotationMatrixX = (angleInRadians) => {
    const cos = Math.cos(angleInRadians);
    const sin = Math.sin(angleInRadians);

    return [
      [1, 0, 0, 0],
      [0, cos, -sin, 0],
      [0, sin, cos, 0],
      [0, 0, 0, 1],
    ];
  };

  /**
   * Rotation Matrix about the y-axis
   * @param {number} angleInRadians - Angle in radians
   * @returns {Array of Arrays} - Rotation matrix about the y-axis
   */
  static rotationMatrixY = (angleInRadians) => {
    const cos = Math.cos(angleInRadians);
    const sin = Math.sin(angleInRadians);

    return [
      [cos, 0, sin, 0],
      [0, 1, 0, 0],
      [-sin, 0, cos, 0],
      [0, 0, 0, 1],
    ];
  };

  /**
   * Rotation Matrix about the z-axis
   * @param {number} angleInRadians - Angle in radians
   * @returns {Array of Arrays} - Rotation matrix about the z-axis
   */
  static rotationMatrixZ = (angleInRadians) => {
    const cos = Math.cos(angleInRadians);
    const sin = Math.sin(angleInRadians);

    return [
      [cos, -sin, 0, 0],
      [sin, cos, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ];
  };

  /**
   * Scaling Matrix
   * @param {number} sx - Scaling along the x-axis
   * @param {number} sy - Scaling along the y-axis
   * @param {number} sz - Scaling along the z-axis
   * @returns {Array of Arrays} - Scaling matrix
   */
  static scalingMatrix = (sx, sy, sz) => {
    return [
      [sx, 0, 0, 0],
      [0, sy, 0, 0],
      [0, 0, sz, 0],
      [0, 0, 0, 1],
    ];
  };
}
