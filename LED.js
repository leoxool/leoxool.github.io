class LED {
  constructor(_x, _y, _size, _isOn = false) {
    this.posX = _x;
    this.posY = _y;
    this.size = _size;
    this.c = color(255);
    this.isOn = _isOn;
  }

  displayColor(r, g, b, a) {
    this.c = color(r, g, b, a);
  }

  display(c = this.c) {
    if (this.isOn) {
      noStroke();
      this.c = color(c);
      fill(this.c);
      ellipse(this.posX, this.posY, this.size, this.size);
    } else {
      noFill();
      //stroke(50);
      //ellipse(this.posX, this.posY, this.size, this.size);
    }
  }
}
