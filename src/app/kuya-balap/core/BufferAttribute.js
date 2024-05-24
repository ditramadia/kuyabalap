/**
 * Definition of Buffer Attribute Class
 *
 * @author Ditra Amadia
 */

/** Buffer attribute class */
class BufferAttribute {
  /**
   * Buffer data.
   *
   * @access private
   * @type {ArrayBuffer}
   */
  _data;

  /**
   * Buffer size.
   *
   * @access private
   * @type {number}
   */
  _size;

  /**
   * Buffer type.
   *
   * @access private
   * @type {number}
   * @default WebGLRenderingContext.FLOAT
   */
  _dtype = WebGLRenderingContext.FLOAT;

  /**
   * Buffer normalization flag.
   *
   * @access private
   * @type {boolean}
   * @default false
   */
  _normalize = false;

  /**
   * Buffer stride.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  _stride = 0;

  /**
   * Buffer offset.
   *
   * @access private
   * @type {number}
   * @default 0
   */
  _offset = 0;

  /**
   * Buffer attribute dirty flag.
   *
   * @access private
   * @type {boolean}
   * @default true
   */
  _isDirty = true;

  /**
   * Create a buffer attribute.
   *
   * @param {ArrayBuffer} data - Data of buffer attribute.
   * @param {number} size - Size of buffer attribute.
   * @param {Object} options - Options of buffer attribute.
   * @param {number?} options.dtype - Type of buffer attribute.
   * @param {boolean?} options.normalize - Normalize flag of buffer attribute.
   * @param {number?} options.stride - Stride of buffer attribute.
   * @param {number?} options.offset - Offset of buffer attribute.
   */
  constructor(data, size, options = undefined) {
    this._data = data;
    this._size = size;
    if (!options) return;
    this._dtype = options.dtype || this._dtype;
    this._normalize = options.normalize || this._normalize;
    this._stride = options.stride || this._stride;
    this._offset = options.offset || this._offset;
  }

  /**
   * Set data at index.
   *
   * @param {number} index - Index of data.
   * @param {ArrayBuffer} data - Data to set.
   */
  set(index, data) {
    this._isDirty = true;
    index *= this._size;
    for (let i = 0; i < this._size; i++) {
      this._data[index + i] = data[i];
    }
  }

  /**
   * Get data of buffer attribute.
   *
   * @return {ArrayBuffer} - Data of buffer attribute.
   */
  get data() {
    return this._data;
  }

  /**
   * Set data of buffer attribute.
   *
   * @param {ArrayBuffer} data - Data of buffer attribute.
   */
  set data(data) {
    this._data = data;
    this._isDirty = true;
  }

  /**
   * Get size of buffer attribute.
   *
   * @return {number} - Size of buffer attribute.
   */
  get size() {
    return this._size;
  }

  /**
   * Set size of buffer attribute.
   *
   * @param {number} size - Size of buffer attribute.
   */
  set size(size) {
    this._size = size;
    this._isDirty = true;
  }

  /**
   * Get type of buffer attribute.
   *
   * @return {number} - Type of buffer attribute.
   */
  get dtype() {
    return this._dtype;
  }

  /**
   * Set type of buffer attribute.
   *
   * @param {number} dtype - Type of buffer attribute.
   */
  set dtype(dtype) {
    this._dtype = dtype;
    this._isDirty = true;
  }

  /**
   * Get normalize flag of buffer attribute.
   *
   * @return {boolean} - Normalize flag of buffer attribute.
   */
  get normalize() {
    return this._normalize;
  }

  /**
   * Set normalize flag of buffer attribute.
   *
   * @param {boolean} normalize - Normalize flag of buffer attribute.
   */
  set normalize(normalize) {
    this._normalize = normalize;
    this._isDirty = true;
  }

  /**
   * Get stride of buffer attribute.
   *
   * @return {number} - Stride of buffer attribute.
   */
  get stride() {
    return this._stride;
  }

  /**
   * Set stride of buffer attribute.
   *
   * @param {number} stride - Stride of buffer attribute.
   */
  set stride(stride) {
    this._stride = stride;
    this._isDirty = true;
  }

  /**
   * Get offset of buffer attribute.
   *
   * @return {number} - Offset of buffer attribute.
   */
  get offset() {
    return this._offset;
  }

  /**
   * Set offset of buffer attribute.
   *
   * @param {number} offset - Offset of buffer attribute.
   */
  set offset(offset) {
    this._offset = offset;
    this._isDirty = true;
  }

  /**
   * Get dirty flag of buffer attribute.
   *
   * @return {boolean} - Dirty flag of buffer attribute.
   */
  get isDirty() {
    return this._isDirty;
  }

  /**
   * Consume buffer attribute.
   */
  consume() {
    this._isDirty = false;
  }

  /**
   * Get count of buffer attribute.
   *
   * @return {number} - Count of buffer attribute.
   */
  get count() {
    return this._data.length / this._size;
  }

  /**
   * Get length of buffer attribute.
   *
   * @return {number} - Length of buffer attribute.
   */
  get length() {
    return this._data.length;
  }

  /**
   * Get data at index.
   *
   * @param {number} index - Index of data.
   * @param {number} size - Size of data to get.
   * @return {Array} - Data at index.
   */
  get(index, size) {
    index *= this._size;
    if (!size) size = this._size;

    const data = [];
    for (let i = 0; i < size; i++) {
      data.push(this._data[index + i]);
    }
    return data;
  }

  /**
   * Save buffer attribute to JSON.
   */
  toJSON() {
    return {
      data: Array.from(this._data),
      size: this._size,
      dtype: this._dtype,
      normalize: this._normalize,
      stride: this._stride,
      offset: this._offset,
    };
  }

  /**
   * Load buffer attribute from JSON.
   */
  fromJSON(json) {
    this._data = new Float32Array(json.data);
    this._size = json.size;
    this._dtype = json.dtype;
    this._normalize = json.normalize;
    this._stride = json.stride;
    this._offset = json.offset;
  }
}

export { BufferAttribute };
