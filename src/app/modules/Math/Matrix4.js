// Matrix4 module

/**
 * Matrix4 Class
 * @class @public @static
 */
export class Matrix4 {
  /**
   * 4x4 matrix data
   * @type {Array<Array<any>>}
   * @member @private
   */
  _data;

  /**
   * Constructor
   * @constructor
   * @param {Array} data - 4x4 matrix data
   */
  constructor(data) {
    if (data.length !== 16) throw new Error("Matrix4 must have 16 elements.");

    let __temp = [];
    for (let i = 0; i < 4; i++) {
      if (data[i].length !== 4)
        throw new Error("Matrix4 must have 4 elements in each row.");
      __temp.push([...data[i]]);
    }
    this._data = __temp;
  }

  /**
   * Getter methods
   * @method @public
   */
  get data() {
    return this._data;
  }

  /**
   * Identity Matrix
   * @method @public @static
   * @returns {Matrix4} - Identity matrix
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
   * Determinant of a 4x4 matrix
   * @method @public @static
   * @param {Matrix4} m - 4x4 matrix
   * @returns {number} - Determinant of 4x4 matrix
   */
  static det(m) {
    const [mRow0, mRow1, mRow2, mRow3] = m.data;
    const [m00, m01, m02, m03] = mRow0;
    const [m10, m11, m12, m13] = mRow1;
    const [m20, m21, m22, m23] = mRow2;
    const [m30, m31, m32, m33] = mRow3;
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
   * Inverse of a 4x4 matrix
   * @method @public @static
   * @param {Matrix4} m - 4x4 matrix
   * @returns {Matrix4} - Inverse of 4x4 matrix
   */
  static inv = (m) => {
    const [mRow0, mRow1, mRow2, mRow3] = m.data;
    const [m00, m01, m02, m03] = mRow0;
    const [m10, m11, m12, m13] = mRow1;
    const [m20, m21, m22, m23] = mRow2;
    const [m30, m31, m32, m33] = mRow3;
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
  };

  /**
   * Multiply two 4x4 matrices
   * @method @public @static
   * @param {Matrix4} a - 4x4 matrix
   * @param {Matrix4} b - 4x4 matrix
   * @returns {Matrix4} - Resultant 4x4 matrix
   */
  static mul = (a, b) => {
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
   * Premultiply 2 4x4 matrices
   * @method @public @static
   * @param {Matrix4} a - 4x4 matrix
   * @param {Matrix4} b - 4x4 matrix
   * @returns {Matrix4} - Resultant 4x4 matrix
   */
  static premul = (a, b) => {
    return Matrix4.mul(b, a);
  };

  /**
   * Multiply three 4x4 matrices
   * @method @public @static
   * @param {Matrix4} a - 4x4 matrix
   * @param {Matrix4} b - 4x4 matrix
   * @param {Matrix4} c - 4x4 matrix
   * @returns {Matrix4} - Resultant 4x4 matrix
   */
  static mul = (a, b, c) => {
    return Matrix4.mul(Matrix4.mul(a, b), c);
  };

  /**
   * Premultiply three 4x4 matrices
   * @method @public @static
   * @param {Matrix4} a - 4x4 matrix
   * @param {Matrix4} b - 4x4 matrix
   * @param {Matrix4} c - 4x4 matrix
   * @returns {Matrix4} - Resultant 4x4 matrix
   */
  static premul = (a, b, c) => {
    return Matrix4.premul(a, Matrix4.premul(b, c));
  };

  /**
   * Transform matrix by multiplying translation, rotation and scaling matrices
   * @method @public @static
   * @param {Matrix4} t - Translation matrix
   * @param {Matrix4} r - Rotation matrix
   * @param {Matrix4} s - Scaling matrix
   * @returns {Matrix4} - Transformed matrix
   */
  static transformMatrix = (t, r, s) => {
    return Matrix4.premul(t, r, s);
  };

  /**
   * Rotation matrix
   * @method @public @static
   * @param {xRad} xRad - Rotation about the x-axis in radians
   * @param {yRad} yRad - Rotation about the y-axis in radians
   * @param {zRad} zRad - Rotation about the z-axis in radians
   * @returns {Matrix4} - Rotation matrix
   */
  static rotationMatrix3d = (xRad, yRad, zRad) => {
    const xRotation = Matrix4.rotationMatrixX(xRad);
    const yRotation = Matrix4.rotationMatrixY(yRad);
    const zRotation = Matrix4.rotationMatrixZ(zRad);

    return Matrix4.multiply(Matrix4.multiply(xRotation, yRotation), zRotation);
  };

  /**
   * Rotation Matrix about the x-axis
   * @method @public @static
   * @param {number} angleInRadians - Angle in radians
   * @returns {Matrix4} - Rotation matrix about the x-axis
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
   * @method @public @static
   * @param {number} angleInRadians - Angle in radians
   * @returns {Matrix4} - Rotation matrix about the y-axis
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
   * @method @public @static
   * @param {number} angleInRadians - Angle in radians
   * @returns {Matrix4} - Rotation matrix about the z-axis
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
   * Translation Matrix
   * @method @public @static
   * @param {number} tx - Translation along the x-axis
   * @param {number} ty - Translation along the y-axis
   * @param {number} tz - Translation along the z-axis
   * @returns {Matrix4} - Translation matrix
   */
  static translationMatrix3d = (tx, ty, tz) => {
    return [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [tx, ty, tz, 1],
    ];
  };

  /**
   * Scaling Matrix
   * @method @public @static
   * @param {number} sx - Scaling along the x-axis
   * @param {number} sy - Scaling along the y-axis
   * @param {number} sz - Scaling along the z-axis
   * @returns {Matrix4} - Scaling matrix
   */
  static scalingMatrix = (sx, sy, sz) => {
    return [
      [sx, 0, 0, 0],
      [0, sy, 0, 0],
      [0, 0, sz, 0],
      [0, 0, 0, 1],
    ];
  };

  /**
   * Orthographic Projection Matrix
   * @method @public @static
   * @param {number} top - Top value of the camera
   * @param {number} bottom - Bottom value of the camera
   * @param {number} left - Left value of the camera
   * @param {number} right - Right value of the camera
   * @param {number} near - Near value of the camera
   * @param {number} far - Far value of the camera
   * @returns {Matrix4} - Orthographic projection matrix
   */
  static ortho(top, bottom, left, right, near, far) {
    const a = 1 / (right - left);
    const b = 1 / (top - bottom);
    const c = 1 / (near - far);
    return new Matrix4([
      [2 * a, 0, 0, 0],
      [0, 2 * b, 0, 0],
      [0, 0, 2 * c, 0],
      [(left + right) * -a, (bottom + top) * -b, (near + far) * c, 1],
    ]);
  }

  /**
   * Perspective Projection Matrix
   * @param {number} fov - Field of view
   * @param {number} aspect - Aspect ratio
   * @param {number} near - Near value of the camera
   * @param {number} far - Far value of the camera
   * @returns {Matrix4} - Perspective projection matrix
   */
  static pers(fov, aspect, near, far) {
    const f = Math.tan(0.5 * Math.PI * (1 - fov / 180));
    const nf = 1 / (near - far);

    return new Matrix4([
      [f / aspect, 0, 0, 0],
      [0, f, 0, 0],
      [0, 0, (far + near) * nf, -1],
      [0, 0, 2 * far * near * nf, 0],
    ]);
  }
}
