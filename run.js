let input; //upload Button
let img; //image
let imgW; //image width in window
let imgH; //image height in window
let imgProportion; //image proportion by width and height
let imgData = []; //image color of every pixel

let row; //number of LED screen  width
let col; //number of LED screen height
let numberOfLEDs = 120; //number of LED screen height
let sizeOfLEDs; //size of every single LEDs

let scanerX = 0;
let scaning = false;

let isImgLoaded = false; //event of image loaditon

let wW; //windowWidth
let wH; //windowHeight

let pixelStick; //instance of PixelStick

var socket;

function preload() {
  //img = loadImage("me.jpg", imgLoaded); //load deflut image
}

function setup() {
  wW = windowWidth;
  wH = windowHeight;
  createCanvas(wW, wH);
  noCursor();
  background(0);

  pixelStick = new PixelStick(wW / 2, 0, numberOfLEDs);

  //////////upload image///////////
  input = createFileInput(handleFile, true);
  input.hide();
  input.position(wW - 90, wH - 90);
  input.class("bu");
  input.id("uploadFile");
}

function windowResized() {
  wW = windowWidth;
  wH = windowHeight;
  createCanvas(wW, wH);
  background(0);
  pixelStick.posX = wW / 2;
  input.position(wW - 90, wH - 90);
}

//////action of scaning//////
function mousePressed() {
  pixelStick.on();
}

function mouseReleased() {
  pixelStick.off();
}

function draw() {
  ///////auto hide upload button////////

  if (mouseX > windowWidth - 120 && mouseY > windowHeight - 120) {
    input.show();
    input.x += (mouseX - input.x - 70) / 7;
    input.y += (mouseY - input.y - 70) / 7;
    input.position(input.x, input.y);
  } else {
    input.x += (wW + 50 - input.x) / 7;
    input.y += (wH + 50 - input.y) / 7;
    input.position(input.x, input.y);
    if (input.x > wW) {
      input.hide();
    }
  }
  if (scaning) {
    // scan();
  }
  //background(0);
  let courser = new LED(mouseX, mouseY, 3, true);
  courser.display(255);
  pixelStick.posX = mouseX;
  pixelStick.show();
}

////////handle file uploading////////
function handleFile(file) {
  if (file.type === "image") {
    img = loadImage(file.data, imgLoaded);
  } else {
    img = null;
  }
}

function imgLoaded() {
  ////////make sure the image display largest in window //////////
  wW = windowWidth;
  wH = windowHeight;
  imgProportion = img.width / img.height;
  imgH = wH;
  imgW = imgH * imgProportion;
  if (imgW >= wW) {
    imgW = wW;
    imgH = imgW / imgProportion;
  }
  isImgLoaded = true;
  handleImgData();
}

///////display in LED screen way///////////
function display() {
  createCanvas(wW, wH);
  background(0);
  noStroke();
  sizeOfLEDs = int(wH / numberOfLEDs);

  if (isImgLoaded) {
    row = int(imgW / sizeOfLEDs);
    col = numberOfLEDs;
    let dx = imgH / img.height;
    let dy = imgW / img.width;
    for (let i = 0; i < row; i++) {
      for (let j = 0; j < col; j++) {
        let c = img.get((i * sizeOfLEDs) / dx, (j * sizeOfLEDs) / dy);
        fill(c);
        ellipse(
          i * sizeOfLEDs + wW / 2 - imgW / 2 + sizeOfLEDs / 2,
          j * sizeOfLEDs + wH / 2 - imgH / 2 + sizeOfLEDs / 2,
          sizeOfLEDs,
          sizeOfLEDs
        );
      }
    }
  }
}

//////////handle image pixels color info //////
function handleImgData() {
  col = int(imgW / pixelStick.sizeOfLEDs);

  row = numberOfLEDs;
  let dx = imgH / img.height;
  let dy = imgW / img.width;
  for (let i = 0; i < col; i++) {
    for (let j = 0; j < row; j++) {
      let c = img.get(
        (i * pixelStick.sizeOfLEDs) / dx,
        (j * pixelStick.sizeOfLEDs) / dy
      );
      imgData[j * col + i] = c;
    }
  }
  pixelStick.loadData(imgData);
  pixelStick.imgDataCol = col;
}

function scan() {
  let jj = imgH / img.height;
  scanerX += sizeOfLEDs;
  image(
    img,
    wW / 2 - imgW / 2 + scanerX,
    wH / 2 - imgH / 2,
    sizeOfLEDs,
    imgH,
    scanerX / jj,
    0,
    sizeOfLEDs / jj,
    img.height
  );
  if (scanerX > imgW) {
    scanerX = 0;
    scaning = false;
  }
}
