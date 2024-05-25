
// buffer geometry
import { BufferGeometry } from "../kuya-balap/core/BufferGeometry.js";
import { BoxGeometry, HollowPyramid } from "../kuya-balap/KuyaBalap.js";
import { PlaneGeometry } from "../kuya-balap/KuyaBalap.js";
import { HollowCube } from "../kuya-balap/KuyaBalap.js";
import { HollowCylinder } from "../kuya-balap/KuyaBalap.js";

// objects
import { Mesh } from "../kuya-balap/KuyaBalap.js";
import { Scene } from "../kuya-balap/KuyaBalap.js";
import { Camera } from "../kuya-balap/KuyaBalap.js";
import { Rig } from "../kuya-balap/KuyaBalap.js";
import { Skeleton } from "../kuya-balap/KuyaBalap.js";

// materials
import { PhongMaterial } from "../kuya-balap/KuyaBalap.js";
// import { ShaderMaterial } from "../kuya-balap/KuyaBalap.js";
// import { MaterialModel } from "../kuya-balap/KuyaBalap.js";
import { BasicMaterial } from "../kuya-balap/KuyaBalap.js";

export function DeserializeGeometry(json) {
    switch (json.type) {
        case "BoxGeometry":
            return BoxGeometry.fromJSON(json);
        case "PlaneGeometry":
            return PlaneGeometry.fromJSON(json);
        case "HollowCube":
            return HollowCube.fromJSON(json);
        case "HollowCylinder":
            return HollowCylinder.fromJSON(json);
        case "HollowPyramid":
            return HollowPyramid.fromJSON(json);
        default:
            return null;
    }
}

export function DeserializeMaterial(json) {
    switch (json.type) {
        case "BasicMaterial":
            return BasicMaterial.fromJSON(json);
        case "PhongMaterial":
            return PhongMaterial.fromJSON(json);
        default:
            return null;
    }
}

export function DeserializeObject(json) {
    switch (json.type) {
        case "Mesh":
            return Mesh.fromJSON(json);
        case "Rig":
            return Rig.fromJSON(json);
        case "Skeleton":
            return Skeleton.fromJSON(json);
        case "Scene":
            return Scene.fromJSON(json);
        default:
            return null;
    }
}