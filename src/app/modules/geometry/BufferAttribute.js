// Buffer Attribute module
// Class definition for buffer attribute

/**
 * Buffer attribute class
 * @class
 */
export class BufferAttribute {
  /**
   * Buffer data
   * @type {ArrayBuffer}
   * @member @private
   * @default null
   */
  _data;

  /**
   * Buffer size
   * @type {number}
   * @member @private
   * @default 0
   */
  _size;

  /**
   * Buffer type
   * @type {number}
   * @member @private
   * @default 0
   */
  _dtype;

  /**
   * Buffer normalization flag
   * @type {boolean}
   * @member @private
   * @default false
   */
  _normalize = false;

  /**
   * Buffer stride
   * @type {number}
   * @member @private
   * @default 0
   */
  _stride = 0;

  /**
   * Buffer offset
   * @type {number}
   * @member @private
   * @default 0
   */
  _offset = 0;

  /**
   * Buffer attribute dirty flag
   * @type {boolean}
   * @member @private
   * @default true
   */
  _isDirty = true;

  constructor(data, size, options) {
    this._data = data;
    this._size = size;
    this._dtype = options.dtype || WebGLRenderingContext.FLOAT;
    this._normalize = options.normalize || false;
    this._stride = options.stride || 0;
    this._offset = options.offset || 0;
  }

  /**
   * Getter methods
   * @method @public @readonly
   */
  get data() {
    return this._data;
  }
  get size() {
    return this._size;
  }
  get dtype() {
    return this._dtype;
  }
  get normalize() {
    return this._normalize;
  }
  get stride() {
    return this._stride;
  }
  get offset() {
    return this._offset;
  }
  get isDirty() {
    return this._isDirty;
  }

  /**
   * Setter methods
   * @method @public
   */
  set data(data) {
    this._data = data;
    this._isDirty = true;
  }
  set size(size) {
    this._size = size;
    this._isDirty = true;
  }
  set dtype(dtype) {
    this._dtype = dtype;
    this._isDirty = true;
  }
  set normalize(normalize) {
    this._normalize = normalize;
    this._isDirty = true;
  }
  set stride(stride) {
    this._stride = stride;
    this._isDirty = true;
  }
  set offset(offset) {
    this._offset = offset;
    this._isDirty = true;
  }

  /**
   * Consume buffer attribute
   * @method @public
   */
  consume() {
    this._isDirty = false;
  }

  /**
   * Get count of buffer attribute
   * @method @public @readonly
   * @returns {number} - Count of buffer attribute
   */
  get count() {
    return this._data.length / this._size;
  }

  /**
   * Get length of buffer attribute
   * @method @public
   * @returns {number} - Length of buffer attribute
   */
  get length() {
    return this._data.length;
  }

  /**
   * Set data at index
   * @method @public
   * @param {number} index - Index of data
   * @param {Array} data - Data to set
   */
  set(index, data) {
    this._isDirty = true;
    index *= this._size;
    for (let i = 0; i < this._size; i++) {
      this._data[index + i] = data[i];
    }
  }

  /**
   * Get data at index
   * @method @public @readonly
   * @param {number} index - Index of data
   * @param {number} size - Size of data to get
   * @returns {Array} - Data at index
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
}
