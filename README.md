<!-- LOGO -->
<br />
<div align="center">
  <img src="public/logo-img.png" alt="Logo" height="80">

  <h3 align="center">OpenGNTG</h3>

  <p align="center">
    Tubes 1 IF3260 Computer Graphics
    <br />
    <br />
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
        <a href="#about-the-project">About The Project</a>
        <ul>
            <li><a href="#specification">Specification</a></li>
            <li><a href="#built-with">Built With</a></li>
        </ul>
    </li>
    <li>
        <a href="#usage">Usage</a>
    </li>
    <li>
        <a href="#authors">Author</a>
    </li>
  </ol>
</details>
<br/>
<br/>

<!-- ABOUT THE PROJECT -->
## About The Project

![OpenGNTG Overview][product-overview]

Tubes 2 of Computer Graphics (IF3260). A simple 3D Engine.

### Features

* KuyaBalap library (Primitive WebGL Library)
* Articulated models
* Hollow objects
* Save and load projects
* Save and load models
* Camera
  * Perspective
  * Orthographic
  * Oblique
  * Orbit Control
* Materials
  * Basic material
  * Phong material
* Scene graph
* Component editor
  * Transformation
  * Material

### Built With

* [![HTML][HTML]][HTML-url]
* [![CSS][CSS]][CSS-url]
* [![JS][JS]][JS-url]
* [![WebGL][WebGL]][WebGL-url]

<br/>
<br/>

<!-- USAGE -->
## Usage

### 1. Projects <br/>
- New project is initialized on first load.
- You can view the name of your project on the tab bar.
#### 1.1. Save
- To save a project, go to File > Save.
- Choose a directory to save the project.
- Your project will be saved as a json file.
#### 1.2. Load
- To load a project, go to File > Load.
- Choose a directory of your project.
- Your project should be in the format of json file.
- Your project will be loaded into Kuya Balap.

### 2. Objects
#### 2.1. Add objects
- You can create a new object by pressing the create buttons in the component panel.
- There are 4 objects you can create, there are cube, plane, rig, and skeleton.
#### 2.2 Edit objects
- Select an object from the component panel. You can also select multiple objects.
- Edit the transformations or materials from the editor panel.
#### 3. Materials
- There are 2 default materials from Kuya Balap, there are default basic material and phong basic material.
- To change the material of an object, select the object from the component panel and then change the material from the editor panel.
- To create a new material, select new material, then create new material window will appear.
- Fill the material options and then press create. Your new material will be automatically stored and applied to the selected object.

### 3. Camera
#### 3.1. Projections
- There are 3 projections you switch between you cameras. There are perspective, orthographic, and oblique.
- To change the projection, select the camera object in the component panel, and under the editor panel, select the projection.
#### 3.2. Orbit Controls
- Left click on the canvas to orbit the scene with your camera.
- Hold down shift while orbitting to pan the camera.

### 4. Models
#### 4.1. Import models
- Go to Model > Import in the menu bar.
- Choose a file of you articulated model in a json format.
- Click open, and your model will be imported into Kuya Balap.

<br/>
<br/>

<!-- AUTHOR -->

### Contributors

#### Library Contributors
| NIM | Name | Contribution | 
| :---: | :---: | :---: |
| 13521013 | Eunice Sarah Siregar | Camera, Perspective camera, Orthographic camera, Oblique camera, Orbit control, Event Listener, Box Geometry, Plane Geometry, Shader Material, Basic Material, Phong Material, Texture, Shader sources.
| 13521019 | Ditra Rizqa Amadia | Camera, Perspective camera, Orbit control, Shader material, Phong Material, Shader sources, Buffer Attribute, Buffer Geometry, Object Node, Scene, Phong Material, Color, Matrix4, Vector3, Mesh, Rig, Skeleton, Shader sources, WebGL renderer.
| 13521026 | Kartini Copa | -
| 13521029 | M Malik I Baharsyah | -

#### Program Contributors
| NIM | Name | Contribution | 
| :---: | :---: | :---: |
| 13521013 | Eunice Sarah Siregar | Animation
| 13521019 | Ditra Rizqa Amadia | UI, Save & Load project, Scene graph, component editor, import articulated models, controllers, models, views.
| 13521026 | Kartini Copa | -
| 13521029 | M Malik I Baharsyah | Save & Load project

#### Hollow Objects Contributors
| NIM | Name | Contribution | 
| :---: | :---: | :---: |
| 13521013 | Eunice Sarah Siregar | Hollowed Cube
| 13521019 | Ditra Rizqa Amadia | Hollowed Triungular Prism
| 13521026 | Kartini Copa | Hollowed Pyramid
| 13521029 | M Malik I Baharsyah | Hollowed Cylinder

#### Articulated Objects Contributors
| NIM | Name | Contribution | 
| :---: | :---: | :---: |
| 13521013 | Eunice Sarah Siregar | Spider 
| 13521019 | Ditra Rizqa Amadia | Villager
| 13521026 | Kartini Copa | Creeper
| 13521029 | M Malik I Baharsyah | Human

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[product-overview]: public/product-overview.png
[HTML]: https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white 
[HTML-url]: https://developer.mozilla.org/en-US/docs/Web/HTML
[CSS]: https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white
[CSS-url]: https://developer.mozilla.org/en-US/docs/Web/css
[JS]: https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E
[JS-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
[WebGL]: https://img.shields.io/badge/WebGL-990000?logo=webgl&logoColor=white&style=for-the-badge 
[WebGL-url]: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API