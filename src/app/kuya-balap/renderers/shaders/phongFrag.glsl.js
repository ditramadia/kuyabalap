export default `
precision mediump float;

uniform float u_shininess;
uniform vec3 u_lightPosition;
uniform vec3 u_cameraPosition;
uniform vec4 u_ambient;
uniform vec4 u_diffuse;
uniform vec4 u_specular;

varying vec4 v_color;
varying vec3 v_normal, v_pos;

void main() {
    vec3 N = normalize(v_normal);
    vec3 L = normalize(normalize(u_lightPosition) - v_pos);
    vec3 V = normalize(u_cameraPosition - v_pos);

    vec3 R = reflect(L, N);

    float kDiff = max(dot(L, N), 0.0);
    vec3 diffuse = kDiff * u_diffuse.rgb;

    float kSpec = pow(max(dot(R, V), 0.0), u_shininess);
    vec3 specular = kSpec * u_specular.rgb;

    gl_FragColor = v_color * vec4(
        0.1 * u_ambient.a * u_ambient.rgb + 
        u_diffuse.a * diffuse +
        u_specular.a * specular
    , 1.0);
}
`;
