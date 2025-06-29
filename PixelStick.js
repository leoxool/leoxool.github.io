//import '/sLED.js';
class PixelStick {
  constructor(_x, _y, _countOfLEDs) {
    this.posX = _x;
    this.posY = _y;
    this.countOfLEDs = _countOfLEDs;
    this.sizeOfLEDs = height / this.countOfLEDs;
    this.direction = "h";
    this.LEDs = [];
    this.imgData = [];
    this.imgDataCol = 0;
    this.isOn = false;
    this.frameQ = 0;
    for (let i = 0; i < this.countOfLEDs; i++) {
      this.LEDs[i] = new LED(
        0 + this.posX,
        i * this.sizeOfLEDs + this.posY,
        this.sizeOfLEDs
      );
    }
  }

  loadData(_imgData) {
    // let col = _imgData[0].length;
    // let row = _imgData.length;
    // for (let i = 0; i < col; i++) {
    //   this.imgData[i] = [];
    //   for (let j = 0; j < row; j++) {
    //     // this.imgData[i][j] = _imgData[i][j];
    //   }
    // }
    this.imgData = _imgData;
  }

  show() {
    if (this.imgData.length > 0) {
      let col = this.imgDataCol;
      //let row = this.imgData[0].length;
      for (let i = 0; i < this.countOfLEDs; i++) {
        this.LEDs[i].posX = this.posX;
        this.LEDs[i].posY = i * this.sizeOfLEDs + this.posY;
        this.LEDs[i].display();
        this.LEDs[i].displayColor(
          this.imgData[i * col + this.frameQ][0],
          this.imgData[i * col + this.frameQ][1],
          this.imgData[i * col + this.frameQ][2]
          //this.imgData[i * col + this.frameQ][3]
        );
      }
      this.frameQ += 1;
      if (this.frameQ >= this.imgDataCol) {
        this.frameQ = 0;
      }
    }
  }

  on() {
    if (this.isOn == false) {
      for (let i = 0; i < this.countOfLEDs; i++) {
        this.LEDs[i].isOn = true;
        this.isOn = true;
        this.frameQ = 1;
      }
      return;
    }
  }
  off() {
    if (this.isOn) {
      for (let i = 0; i < this.countOfLEDs; i++) {
        this.LEDs[i].isOn = false;
        this.isOn = false;
        this.frameQ = 1;
      }
      return;
    }
  }
}
