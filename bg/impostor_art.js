// bg/impostor_art.js: Nghe thuat ve 2.5D Impostor da dang hoa silhouette cong trinh va cay coi
// Xu ly BG01, BG02, BG03 trong THAI_HOA_AUDIT.md

export function paintImpostor(color, depth, options = {}) {
  const {
    width = 30,
    height = 9,
    kind = 'building',
    bays = 7,
    id = ''
  } = options;

  const c = color.getContext('2d');
  const d = depth.getContext('2d');
  const w = color.width;
  const h = color.height;

  c.clearRect(0, 0, w, h);
  d.clearRect(0, 0, w, h);

  function shape(points, fill, z) {
    for (const [context, paint] of [[c, fill], [d, `rgb(${z},${z},${z})`]]) {
      context.beginPath();
      points.forEach((point, index) => context[index ? 'lineTo' : 'moveTo'](point[0] * w, point[1] * h));
      context.closePath();
      context.fillStyle = paint;
      context.fill();
    }
  }

  function rect(x, y, rw, rh, fill, z) {
    shape([[x, y], [x + rw, y], [x + rw, y + rh], [x, y + rh]], fill, z);
  }

  // 1. CAY COI CO DO (Thong reo Nguyet Bieu, cay su dai)
  if (kind === 'tree') {
    // Than cay xam reu
    rect(0.47, 0.38, 0.06, 0.56, '#4E4839', 120);
    // Cac tang tan la thong Cung dinh nhap nho
    const foliage = [
      { x: 0.50, y: 0.42, rx: 0.38, ry: 0.28, fill: '#2A4A38', z: 140 },
      { x: 0.46, y: 0.32, rx: 0.32, ry: 0.22, fill: '#3E6649', z: 180 },
      { x: 0.50, y: 0.22, rx: 0.24, ry: 0.16, fill: '#5C8255', z: 210 },
      { x: 0.50, y: 0.12, rx: 0.16, ry: 0.12, fill: '#7A9E6E', z: 230 }
    ];
    for (const layer of foliage) {
      const points = [];
      const numPoints = 48;
      for (let i = 0; i < numPoints; i++) {
        const a = (i * Math.PI * 2) / numPoints;
        const r = 1.0 + 0.12 * Math.sin(a * 7) + 0.08 * Math.cos(a * 11);
        points.push([layer.x + Math.cos(a) * layer.rx * r, layer.y + Math.sin(a) * layer.ry * r]);
      }
      shape(points, layer.fill, layer.z);
    }
    return { kind, illustration: true, width, height };
  }

  // 2. CONG DAI CUNG MON (Gate 3 cua vom, tuong gach chu sa, mai chieu)
  if (id === 'dai_cung_mon' || kind === 'gate') {
    // Nen da Thanh
    rect(0.12, 0.80, 0.76, 0.08, '#7E887E', 185);
    // Tuong do chu sa kien co
    rect(0.16, 0.42, 0.68, 0.38, '#82322C', 125);
    // 3 Cua vom da (cua chinh giua lon, 2 cua ben nho)
    rect(0.43, 0.54, 0.14, 0.26, '#3B1816', 75);
    rect(0.24, 0.58, 0.10, 0.22, '#3B1816', 75);
    rect(0.66, 0.58, 0.10, 0.22, '#3B1816', 75);
    // Vanh vom da trang xam
    shape([[0.41, 0.54], [0.43, 0.50], [0.57, 0.50], [0.59, 0.54]], '#A8ABA0', 160);
    shape([[0.22, 0.58], [0.24, 0.55], [0.34, 0.55], [0.36, 0.58]], '#A8ABA0', 160);
    shape([[0.64, 0.58], [0.66, 0.55], [0.76, 0.55], [0.78, 0.58]], '#A8ABA0', 160);
    // Mai Hoang Luu Ly cong 4 goc dao
    shape([[0.10, 0.44], [0.18, 0.40], [0.34, 0.22], [0.66, 0.22], [0.82, 0.40], [0.90, 0.44], [0.86, 0.48], [0.14, 0.48]], '#B09044', 230);
    // Bo noc thep vang
    rect(0.34, 0.20, 0.32, 0.024, '#D6BD78', 245);
    return { kind: 'gate', illustration: true, width, height, id };
  }

  // 3. DAY NHA TA VU VA HUU VU (Side wing: day hanh lang dai nhieu nhip cot)
  if (id === 'ta_vu' || id === 'huu_vu' || kind === 'wing') {
    const wingBays = 9;
    rect(0.08, 0.81, 0.84, 0.07, '#838A82', 175);
    rect(0.12, 0.48, 0.76, 0.33, '#6E453B', 105);
    rect(0.13, 0.53, 0.74, 0.26, '#3D2824', 85);
    // Hang cot hanh lang deu dan
    for (let i = 0; i <= wingBays; i++) {
      rect(0.13 + (i * 0.74) / wingBays - 0.007, 0.49, 0.014, 0.30, '#9C5840', 150);
    }
    // Mai doc don gian chay dai
    shape([[0.06, 0.50], [0.14, 0.46], [0.28, 0.28], [0.72, 0.28], [0.86, 0.46], [0.94, 0.50], [0.90, 0.53], [0.10, 0.53]], '#9C8040', 220);
    rect(0.28, 0.265, 0.44, 0.02, '#C2A862', 235);
    return { kind: 'wing', illustration: true, width, height, bays: wingBays, id };
  }

  // 4. DIEN CAN CHANH HOAC CAC CUNG DIEN CHINH (Palace: Trung Thiem Diep Oc 2 tang mai)
  // Nen da
  rect(0.11, 0.80, 0.78, 0.08, '#8D9285', 180);
  // Than dien va hang cot
  rect(0.16, 0.44, 0.68, 0.36, '#7A4D40', 110);
  rect(0.18, 0.50, 0.64, 0.28, '#4E2C24', 90);
  for (let i = 0; i <= bays; i++) {
    rect(0.18 + (i * 0.64) / bays - 0.008, 0.46, 0.016, 0.33, '#A45B42', 155);
  }
  // Mai ha (mai duoi)
  shape([[0.08, 0.52], [0.16, 0.48], [0.26, 0.36], [0.74, 0.36], [0.84, 0.48], [0.92, 0.52], [0.88, 0.55], [0.12, 0.55]], '#A88842', 215);
  // Mai thuong (mai tren trung thiem)
  shape([[0.20, 0.38], [0.27, 0.34], [0.36, 0.18], [0.64, 0.18], [0.73, 0.34], [0.80, 0.38], [0.77, 0.41], [0.23, 0.41]], '#C2A250', 230);
  // Bo noc mai thuong thep vang
  rect(0.36, 0.165, 0.28, 0.022, '#DFCA86', 245);

  return { kind: 'palace', illustration: true, width, height, bays, id };
}
