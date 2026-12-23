// Quét một thư mục tìm thông tin riêng trước khi đẩy repo công khai.
// Công cụ chỉ đọc. Mọi đoạn in ra đều đã che.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const THU_MUC_CONG_CU = path.dirname(fileURLToPath(import.meta.url));
export const FILE_TU_CAM = path.join(THU_MUC_CONG_CU, 'tu-cam.local.txt');

const BO_QUA_TEN = new Set(['.git', 'node_modules']);
const DUOI_ANH = new Set('png jpg jpeg gif webp bmp ico tif tiff avif heic svg psd'.split(' '));
const DUOI_NHI_PHAN = new Set(
  'pdf zip gz tgz 7z rar docx xlsx pptx woff woff2 ttf otf eot exe dll so bin class jar wasm mp3 mp4 mov avi wav webm'.split(' '),
);

// "sk-" phải đứng đầu từ (hoặc sau \n, \r, \t viết trong chuỗi) để không bắt "task-...", "risk-...".
const MAU_KHOA = [
  ['khoá sk-', /(?:(?<![A-Za-z0-9])|(?<=\\[nrt]))sk-[A-Za-z0-9_-]{16,}/g],
  ['khoá lin_api_', /lin_api_[A-Za-z0-9]{16,}/g],
  ['khoá ghp_', /ghp_[A-Za-z0-9]{16,}/g],
  ['khoá AKIA', /AKIA[0-9A-Z]{12,}/g],
];

const MAU_EMAIL = /(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}/g;
// Tên ảnh kiểu logo@2x.png không phải email.
const MAU_ANH_2X = /@\d+x\.(?:png|jpe?g|gif|webp|svg|avif)$/i;

// Tên người dùng: hoặc có dấu cách nhưng theo sau là dấu gạch chéo, hoặc một từ liền.
// Chỗ điền kiểu <tên>, %USERNAME%, $USER, {user} không khớp.
const TEN_NGUOI_DUNG = String.raw`(?:[^\\/<>:"|?*$%{}\x60\s'.,;()\[\]+][^\\/<>:"|?*$%{}\x60\r\n]*(?=[\\/])|[^\\/<>:"|?*$%{}\x60\s'.,;()\[\]+]+)`;
const MAU_DUONG_DAN = new RegExp(
  String.raw`(?:(?<![A-Za-z])[A-Za-z]:[\\/]{1,4}(?:Users|users|USERS)[\\/]{1,4}|/Users/)(${TEN_NGUOI_DUNG})`,
  'g',
);

const DONG_ENV = /^\s*(?:#\s*)?(?:export\s+)?[A-Za-z_][A-Za-z0-9_.-]*\s*=\s*(.*?)\s*$/;

/** Giải mã nội dung file. Trả về null nếu là file nhị phân. */
export function giaiMa(buf) {
  if (buf[0] === 0xff && buf[1] === 0xfe) return new TextDecoder('utf-16le').decode(buf);
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder('utf-16be').decode(buf);
  if (buf.subarray(0, 8000).includes(0)) return null;
  return new TextDecoder('utf-8').decode(buf);
}

/** Mỗi tên riêng thành một mẫu: khớp nguyên từ, không phân biệt hoa thường. */
export function taoMauTuCam(tuCam) {
  return tuCam.map((tu) => {
    const an = tu.normalize('NFC').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?<![\\p{L}\\p{N}\\p{M}])${an}(?![\\p{L}\\p{N}\\p{M}])`, 'giu');
  });
}

/** Giữ tối đa 4 ký tự đầu và không quá một nửa chuỗi, phần sau thay bằng dấu sao. */
export function che(giaTri, mauTuCam = []) {
  const kyTu = Array.from(giaTri);
  let hien = kyTu.slice(0, Math.min(4, Math.floor(kyTu.length / 2))).join('');
  for (const mau of mauTuCam) hien = hien.replace(mau, (t) => '*'.repeat(t.length));
  return hien.replace(/[\x00-\x1f\x7f]/g, ' ') + '********';
}

/** Tìm trong một dòng. Trả về [{ loai, viTri, giaTri }], giaTri là phần nhạy cảm chưa che. */
function timTrongDong(dong, laEnv, mauTuCam) {
  const thay = [];
  for (const [loai, mau] of MAU_KHOA) {
    for (const m of dong.matchAll(mau)) thay.push({ loai, viTri: m.index, giaTri: m[0] });
  }
  for (const m of dong.matchAll(MAU_EMAIL)) {
    if (!MAU_ANH_2X.test(m[0])) thay.push({ loai: 'email', viTri: m.index, giaTri: m[0] });
  }
  for (const m of dong.matchAll(MAU_DUONG_DAN)) {
    thay.push({ loai: 'đường dẫn máy', viTri: m.index + m[0].length - m[1].length, giaTri: m[1] });
  }
  for (const mau of mauTuCam) {
    for (const m of dong.matchAll(mau)) thay.push({ loai: 'tên riêng', viTri: m.index, giaTri: m[0] });
  }
  if (laEnv && dong.trim().length >= 20) {
    const giaTri = DONG_ENV.exec(dong)?.[1].replace(/^["']|["']$/g, '');
    // Giá trị đã được báo là khoá thì không báo lần hai.
    if (giaTri && !thay.some((p) => p.giaTri === giaTri)) {
      thay.push({ loai: 'biến .env', viTri: dong.indexOf(giaTri, dong.indexOf('=') + 1), giaTri });
    }
  }
  return thay.sort((a, b) => a.viTri - b.viTri);
}

/** Quét nội dung một file. Trả về [{ loai, dong, doan }], doan đã che. */
export function quetNoiDung(tenFile, noiDung, mauTuCam = []) {
  const laEnv = path.basename(tenFile).toLowerCase().startsWith('.env');
  return noiDung.split(/\r\n|\n|\r/).flatMap((dong, i) =>
    timTrongDong(dong.normalize('NFC'), laEnv, mauTuCam).map((p) => ({
      loai: p.loai,
      dong: i + 1,
      doan: che(p.giaTri, mauTuCam),
    })),
  );
}

// Tên file cũng có thể chứa thông tin riêng, nên che trước khi in.
function cheDuongDan(duongDan, mauTuCam) {
  const s = duongDan.normalize('NFC');
  const khoang = [];
  for (const p of timTrongDong(s, false, mauTuCam)) {
    const cuoi = p.viTri + p.giaTri.length;
    const truoc = khoang.at(-1);
    if (truoc && p.viTri < truoc[1]) truoc[1] = Math.max(truoc[1], cuoi);
    else khoang.push([p.viTri, cuoi]);
  }
  let kq = s;
  for (const [dau, cuoi] of khoang.reverse()) {
    kq = kq.slice(0, dau) + che(s.slice(dau, cuoi), mauTuCam) + kq.slice(cuoi);
  }
  return kq.replace(/[\x00-\x1f\x7f]/g, '?');
}

const cungFile = (a, b) => {
  const chuan = (p) => (process.platform === 'win32' ? path.resolve(p).toLowerCase() : path.resolve(p));
  return chuan(a) === chuan(b);
};

function duyet(he, thuMuc, tuongDoi, boiCanh) {
  let cacMuc;
  try {
    cacMuc = he.readdirSync(thuMuc, { withFileTypes: true });
  } catch (e) {
    boiCanh.chuaKiem.push([tuongDoi || '.', e.code ?? e.name]);
    return;
  }
  cacMuc.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const muc of cacMuc) {
    if (BO_QUA_TEN.has(muc.name)) continue;
    const duongDan = path.join(thuMuc, muc.name);
    const ten = tuongDoi ? `${tuongDoi}/${muc.name}` : muc.name;
    if (muc.isDirectory()) {
      duyet(he, duongDan, ten, boiCanh);
    } else if (!muc.isFile()) {
      boiCanh.chuaKiem.push([ten, 'liên kết hoặc file đặc biệt']);
    } else {
      const duoi = path.extname(muc.name).slice(1).toLowerCase();
      // Danh sách tên riêng không đưa lên repo, quét nó chỉ tạo báo nhầm.
      if (DUOI_ANH.has(duoi) || DUOI_NHI_PHAN.has(duoi) || cungFile(duongDan, boiCanh.fileTuCam)) continue;
      try {
        const noiDung = giaiMa(he.readFileSync(duongDan));
        if (noiDung === null) continue;
        for (const p of quetNoiDung(muc.name, noiDung, boiCanh.mauTuCam)) {
          boiCanh.phatHien.push({ ...p, file: cheDuongDan(ten, boiCanh.mauTuCam) });
        }
      } catch (e) {
        boiCanh.chuaKiem.push([ten, e.code ?? e.name]);
      }
    }
  }
}

/**
 * Chạy lệnh quét. Trả về { ma, dong }: mã thoát và các dòng cần in.
 * Mã 0: sạch. Mã 1: có phát hiện. Mã 2: không chạy được hoặc chưa kiểm hết.
 */
export function chay(doiSo, { he = fs, fileTuCam = FILE_TU_CAM } = {}) {
  if (doiSo.length !== 1) {
    return { ma: 2, dong: ['Cách dùng: node tools/quet-rieng-tu/quet.mjs <thư mục>'] };
  }
  const dong = [];

  let tuCam = [];
  try {
    const noiDung = giaiMa(he.readFileSync(fileTuCam));
    if (noiDung === null) return { ma: 2, dong: ['Lỗi: tu-cam.local.txt không phải file chữ.'] };
    tuCam = noiDung.split(/\r\n|\n|\r/).map((s) => s.trim()).filter(Boolean);
    if (!tuCam.length) dong.push('Lưu ý: tu-cam.local.txt đang trống, bỏ qua kiểm tên riêng.');
  } catch (e) {
    if (e.code !== 'ENOENT') return { ma: 2, dong: [`Lỗi: không đọc được tu-cam.local.txt (${e.code ?? e.name}).`] };
    dong.push('Lưu ý: chưa có tools/quet-rieng-tu/tu-cam.local.txt, bỏ qua kiểm tên riêng.');
  }

  const goc = path.resolve(doiSo[0]);
  let laThuMuc = false;
  try {
    laThuMuc = he.statSync(goc).isDirectory();
  } catch {
    // Không có hoặc không đọc được: báo chung ở dưới, không in đường dẫn.
  }
  if (!laThuMuc) return { ma: 2, dong: [...dong, 'Lỗi: thư mục cần quét không có hoặc không phải thư mục.'] };

  const boiCanh = { fileTuCam, mauTuCam: taoMauTuCam(tuCam), phatHien: [], chuaKiem: [] };
  duyet(he, goc, '', boiCanh);
  const { phatHien, chuaKiem, mauTuCam } = boiCanh;

  for (const p of phatHien) dong.push(`${p.loai} | ${p.file}:${p.dong} | ${p.doan}`);
  for (const [ten, lyDo] of chuaKiem) dong.push(`Chưa kiểm được: ${cheDuongDan(ten, mauTuCam)} (${lyDo})`);

  if (phatHien.length) {
    dong.push(`Tổng số phát hiện: ${phatHien.length}`);
    return { ma: 1, dong };
  }
  if (chuaKiem.length) {
    dong.push(`Chưa kết luận được: còn ${chuaKiem.length} mục chưa kiểm.`);
    return { ma: 2, dong };
  }
  dong.push('Sạch');
  return { ma: 0, dong };
}

function laChayTrucTiep() {
  if (!process.argv[1]) return false;
  try {
    return cungFile(fs.realpathSync(process.argv[1]), fs.realpathSync(fileURLToPath(import.meta.url)));
  } catch {
    return false;
  }
}

if (laChayTrucTiep()) {
  try {
    const { ma, dong } = chay(process.argv.slice(2));
    console.log(dong.join('\n'));
    process.exitCode = ma;
  } catch (e) {
    // Không in thông điệp gốc: nó có thể chứa đường dẫn máy.
    console.log(`Lỗi khi quét (${e.code ?? e.name}).`);
    process.exitCode = 2;
  }
}
