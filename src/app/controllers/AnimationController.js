export class AnimationController {
    /**
     * Animation data
     * @access private
     */
    animationData;
    static import(){
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".json";
        input.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file || file.type !== "application/json") return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const animation = JSON.parse(e.target.result);
                return animation;
            };
            reader.readAsText(file);
        });
        input.click();
    }
  static fetchAnimationJSON(filename) {
    const xhr = new XMLHttpRequest();
    xhr.overrideMimeType("application/json");
    xhr.open("GET", `../asset/animation/${filename}`, false); // Set async parameter to false
    xhr.send(null);

    if (xhr.status === 200) {
        this.animationData = JSON.parse(xhr.responseText);
        console.log(this.animationData);
        return this.animationData;
    } else {
      throw new Error("Failed to load animation file");
    }
  }

  static getAnimationData() {
    return this.animationData;
  }
}