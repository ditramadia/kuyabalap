import {ObjectNode} from "../core/ObjectNode";
import {BufferGeometry} from "../geometry/BufferGeometry";
import {ShaderMaterial} from "../material/ShaderMaterial";
export class Mesh extends ObjectNode {
    /**
     * Geometry of the mesh
     * @type {BufferGeometry}
     * @member @private
     */
    geometry
    /**
     * Material of the mesh
     * @type {ShaderMaterial}
     * @member @private
     */
    material


    /**
     * Constructor
     * @constructor
     * @param {BufferGeometry} geometry - Geometry of the mesh
     * @param {ShaderMaterial} material - Material of the mesh
     */
    constructor(geometry, material) {
        super();
        this.geometry = geometry;
        this.material = material;
    }
}

