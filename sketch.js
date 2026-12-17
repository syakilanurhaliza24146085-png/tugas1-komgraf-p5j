// Variabel parameter transformasi
let x = 300;   // Posisi horizontal awal (tengah kanvas)
let y = 200;   // Posisi vertikal awal (tengah kanvas)
let a = 0;     // Sudut rotasi (radian)
let s = 1;     // Faktor skala
let m = 1;     // Faktor mirror horizontal (1 = normal, -1 = cermin)
let h = 0;     // Sudut shear horizontal (radian)

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220, 238, 255); // Latar belakang biru langit

  // Isolasi transformasi dengan push() dan pop() agar teks info tetap diam
  push();
  translate(x, y);
  rotate(a);
  scale(s * m, s);
  shearX(h);

  // Gambar objek pesawat sederhana (kombinasi segitiga & persegi panjang)
  gambarPesawat();
  pop();

  // Tampilkan informasi kontrol di layar
  tampilkanInfo();
}

function gambarPesawat() {
  stroke(40);
  strokeWeight(1.5);

  // Sayap utama (segitiga)
  fill(70, 130, 180);
  triangle(-10, -15, -10, -65, 25, -15); // Sayap atas
  triangle(-10, 15, -10, 65, 25, 15);    // Sayap bawah

  // Ekor belakang (segitiga)
  fill(220, 80, 60);
  triangle(-50, -15, -70, -40, -35, -15); // Ekor atas
  triangle(-50, 15, -70, 40, -35, 15);    // Ekor bawah

  // Badan pesawat (persegi panjang)
  fill(240, 240, 245);
  rect(-55, -15, 95, 30);

  // Hidung / moncong pesawat (segitiga)
  fill(220, 80, 60);
  triangle(40, -15, 75, 0, 40, 15);

  // Kaca kokpit (persegi panjang)
  fill(135, 206, 250);
  rect(15, -8, 15, 16);
}

function keyPressed() {
  // Translasi: W, A, S, D (bergeser 10 piksel)
  if (key === 'w' || key === 'W') y -= 10;
  if (key === 's' || key === 'S') y += 10;
  if (key === 'a' || key === 'A') x -= 10;
  if (key === 'd' || key === 'D') x += 10;

  // Rotasi: R (putar 15 derajat / PI/12 radian)
  if (key === 'r' || key === 'R') {
    a += PI / 12;
  }

  // Scaling: + dan - (ubah skala 0.1, batas minimum 0.1)
  if (key === '+' || key === '=') {
    s += 0.1;
  }
  if (key === '-' || key === '_') {
    s = max(0.1, s - 0.1);
  }

  // Mirror horizontal: X (mencerminkan terhadap sumbu Y)
  if (key === 'x' || key === 'X') {
    m *= -1;
  }

  // Shear horizontal: H (miring 10 derajat, dibatasi sampai 60 derajat)
  if (key === 'h' || key === 'H') {
    h += PI / 18;
    if (h > PI / 3) {
      h = 0; // Kembali normal jika sudah melewati 60 derajat
    }
  }
}

function tampilkanInfo() {
  fill(30);
  noStroke();
  textSize(12);
  text("Kontrol Keyboard:", 15, 20);
  text("W / A / S / D : Translasi (Geser 10 px)", 15, 38);
  text("R             : Rotasi (+15° / PI/12 rad)", 15, 54);
  text("+ / -         : Scaling (Perbesar / Perkecil)", 15, 70);
  text("X             : Mirror Horizontal (Sumbu Y)", 15, 86);
  text("H             : Shear Horizontal (+10°, reset > 60°)", 15, 102);
}