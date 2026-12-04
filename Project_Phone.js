let startButton;

// Store the phone tilt values
let tiltX = 0;
let tiltY = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Set up the motion sensor for shake detection
  setupMotion(10);

  // Create the phone tilt activation button
  startButton = createButton("ENABLE PHONE TILT");
  startButton.position(width / 2 - 85, height - 80);

  startButton.mousePressed(function() {
    setupOrientation(2);
    startButton.html("SENSOR ACTIVATION REQUESTED");
  });
}

function draw() {
  background(80, 120, 60);

  // Gets the latest orientation data from the phone
  if (typeof orientationSensor !== "undefined" &&
      orientationSensor.hasNewValue) {

    let orientation = orientationSensor.get();

    // Left/right tilt into a value between -1 and 1
    tiltX = constrain(
      map(orientation.gamma, -90, 90, -1, 1),
      -1, 1
    );

    // Forward/backward tilt into a value between -1 and 1
    tiltY = constrain(
      map(orientation.beta, -180, 180, -1, 1),
      -1, 1
    );
  }

  // Checks if the phone has detected a new movement
  if (motionSensor.hasNewValue) {

    let motion = motionSensor.get();

    shake = Math.sqrt(
      motion.x * motion.x +
      motion.y * motion.y +
      motion.z * motion.z
    );

    console.log("Shake detected:", shake);
  }

  // A blue circle that follows the phone's tilt
  fill(100, 200, 255);
  noStroke();

  circle(
    width / 2 + tiltX * 100,
    height / 2 + tiltY * 100,
    30
  );

  // Display text
  fill(255);
  textAlign(CENTER);
  textSize(22);
  text("Friend Controller", width / 2, 60);

  textSize(16);
  text("Tilt your phone to move the circle", width / 2, 100);
  text("Shake value: " + Math.round(shake), width / 2, 130);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  startButton.position(width / 2 - 85, height - 80);
}
