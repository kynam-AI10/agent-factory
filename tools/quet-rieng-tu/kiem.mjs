// Bài test. Dữ liệu mẫu nằm trong bộ nhớ, không tạo và không sửa file nào.
// Khoá, email, đường dẫn mẫu đều ghép từ nhiều mảnh lúc chạy.
import assert from 'node:assert/strict';
import path from 'node:path';
import { chay, che, quetNoiDung, taoMauTuCam } from './quet.mjs';

const ghep = (...manh) => manh.join('');
const DUOI = ghep('Ab3dEf6h', 'Jk9mNp2q', 'Rs5tUv8x', 'Yz1cGw4n');
const KHOA = {
  'khoá sk-': ghep('s', 'k', '-', 'proj-', DUOI),
  'khoá lin_api_': ghep('lin', '_api_', DUOI),
  'khoá ghp_': ghep('gh', 'p_', DUOI),
  'khoá AKIA': ghep('AK', 'IA', 'Q7WZ3XK9', 'M2PL5TRB'),
};
const EMAIL = ghep('nguoi.thu', '@', 'vi-du.test');
const TEN_MAY = 'nguoimau';
const WIN = (ten) => ghep('C:', '\\', 'Users', '\\', ten, '\\', 'du-an');
const MAC = (ten) => ghep('/', 'Users', '/', ten, '/', 'du-an');
const GIA_TRI_ENV = ghep('mat-khau-', 'gia-de-thu-', '42');

let soCa = 0;
let soDongMau = 0;
const hong = [];
const dongDaKiem = new Set();

function ca(dong, ten, ham) {
  soCa += 1;
  dongDaKiem.add(dong);
  try {
    ham();
  } catch (e) {
    hong.push(`dòng ${dong}: ${ten}\n    ${e.message.split('\n').join('\n    ')}`);
  }
}

function quet(tenFile, noiDung, tuCam = []) {
  soDongMau += noiDung.split('\n').length;
  return quetNoiDung(tenFile, noiDung, taoMauTuCam(tuCam));
}
const loai = (...doiSo) => quet(...doiSo).map((p) => p.loai);

// Hệ file giả trong bộ nhớ, chỉ có các hàm đọc.
const GOC = path.resolve('/bo-nho');
const FILE_TU_CAM = path.join(GOC, 'cong-cu', 'tu-cam.local.txt');
const loi = (code) => Object.assign(new Error(code), { code });

function heGia(cacFile, { khongDocDuoc = [], lienKet = [] } = {}) {
  const bang = new Map(
    Object.entries(cacFile).map(([ten, nd]) => [path.join(GOC, ten), Buffer.from(nd)]),
  );
  for (const nd of bang.values()) soDongMau += nd.toString('utf8').split('\n').length;
  const cacDuong = [...bang.keys(), ...lienKet.map((t) => path.join(GOC, t))];
  const laThuMuc = (p) => p === GOC || cacDuong.some((f) => f.startsWith(p + path.sep));
  return {
    statSync(p) {
      if (!laThuMuc(p) && !bang.has(p)) throw loi('ENOENT');
      return { isDirectory: () => laThuMuc(p) };
    },
    readdirSync(p) {
      const ten = new Set(
        cacDuong.filter((f) => f.startsWith(p + path.sep)).map((f) => f.slice(p.length + 1).split(path.sep)[0]),
      );
      return [...ten].map((name) => {
        const day = path.join(p, name);
        return { name, isDirectory: () => laThuMuc(day), isFile: () => bang.has(day) };
      });
    },
    readFileSync(p) {
      if (khongDocDuoc.some((t) => path.join(GOC, t) === p)) throw loi('EACCES');
      if (!bang.has(p)) throw loi('ENOENT');
      return bang.get(p);
    },
  };
}

const chayGia = (cacFile, tuyChon) => chay([GOC], { he: heGia(cacFile, tuyChon), fileTuCam: FILE_TU_CAM });
const cacPhatHien = (kq) => kq.dong.filter((d) => d.includes(' | '));

// Dòng 1: mỗi phát hiện một dòng, bỏ qua đúng chỗ.
ca(1, 'in đúng dạng "loại | file:dòng | đoạn đã che"', () => {
  const kq = chayGia({ 'a/b.md': `dòng một\nliên hệ ${EMAIL}\n` });
  assert.deepEqual(cacPhatHien(kq), [`email | a/b.md:2 | ${che(EMAIL)}`]);
});
ca(1, 'số dòng đúng với xuống dòng kiểu Windows', () => {
  assert.equal(quet('a.txt', `x\r\ny\r\n${EMAIL}\r\n`)[0].dong, 3);
});
ca(1, 'bỏ qua .git, node_modules, ảnh, nhị phân', () => {
  const kq = chayGia({
    '.git/config': EMAIL,
    'node_modules/goi/index.js': EMAIL,
    'anh.PNG': EMAIL,
    'so-do.svg': EMAIL,
    'tai-lieu.pdf': EMAIL,
    'du-lieu.dat': Buffer.concat([Buffer.from([0, 1, 2]), Buffer.from(EMAIL)]),
  });
  assert.equal(kq.ma, 0);
  assert.equal(kq.dong.at(-1), 'Sạch');
});
ca(1, 'vẫn đọc được file UTF-16 (PowerShell hay tạo)', () => {
  const kq = chayGia({ 'ghi.txt': Buffer.from(`﻿${EMAIL}`, 'utf16le') });
  assert.equal(cacPhatHien(kq).length, 1);
});

// Dòng 2: khoá bí mật.
for (const [ten, khoa] of Object.entries(KHOA)) {
  ca(2, `bắt được ${ten}`, () => {
    assert.deepEqual(loai('a.js', `const k = "${khoa}";`), [ten]);
  });
}
ca(2, 'bắt được sk- đứng sau \\n viết trong chuỗi', () => {
  assert.deepEqual(loai('a.json', `"dong\\n${KHOA['khoá sk-']}"`), ['khoá sk-']);
});
ca(2, 'không bắt task-, risk-, tiền tố đứng một mình', () => {
  const vanBan = ghep('ta', 'sk', '-management-and-planning ri', 'sk', '-assessment-report-2026 ', 'sk- lin_api_ ghp_ AKIA');
  assert.deepEqual(loai('a.md', vanBan), []);
});
for (const tenFile of ['.env', '.env.local', '.env.example', '.ENV']) {
  ca(2, `bắt dòng TÊN=giá trị dài trong ${tenFile}`, () => {
    assert.deepEqual(loai(tenFile, `MAT_KHAU=${GIA_TRI_ENV}`), ['biến .env']);
  });
}
ca(2, 'bắt cả dòng có export, dấu nháy, hoặc đã ghi chú bằng #', () => {
  const noiDung = `export A_B="${GIA_TRI_ENV}"\n# CU=${GIA_TRI_ENV}\n  C = '${GIA_TRI_ENV}'`;
  const kq = quet('.env', noiDung);
  assert.deepEqual(kq.map((p) => p.loai), ['biến .env', 'biến .env', 'biến .env']);
  for (const p of kq) assert.equal(p.doan, che(GIA_TRI_ENV));
});
ca(2, 'ngưỡng 20 ký tự tính cả dòng: 19 bỏ, 20 bắt', () => {
  assert.deepEqual(loai('.env', `A=${'x'.repeat(17)}`), []);
  assert.deepEqual(loai('.env', `A=${'x'.repeat(18)}`), ['biến .env']);
});
ca(2, 'giá trị trống không báo, file khác .env không áp luật này', () => {
  assert.deepEqual(loai('.env', 'TEN_BIEN_RAT_DAI_CHUA_DIEN=\nTEN_BIEN_RAT_DAI_CHUA_DIEN=""'), []);
  assert.deepEqual(loai('cau-hinh.txt', `MAT_KHAU=${GIA_TRI_ENV}`), []);
});
ca(2, 'khoá trong .env chỉ báo một lần', () => {
  assert.deepEqual(loai('.env', `KHOA=${KHOA['khoá ghp_']}`), ['khoá ghp_']);
});
ca(2, 'file .env nằm sâu trong thư mục vẫn được kiểm', () => {
  const kq = chayGia({ 'a/b/.env': `MAT_KHAU=${GIA_TRI_ENV}` });
  assert.deepEqual(cacPhatHien(kq), [`biến .env | a/b/.env:1 | ${che(GIA_TRI_ENV)}`]);
});

// Dòng 3: email.
ca(3, 'bắt được email', () => {
  assert.deepEqual(loai('a.md', `Gửi <${EMAIL}>.`), ['email']);
});
ca(3, 'không bắt logo@2x.png, goi@1.2.3, @ten', () => {
  const vanBan = ghep('logo', '@', '2x.png goi', '@', '1.2.3 ', '@', 'types/node');
  assert.deepEqual(loai('a.md', vanBan), []);
});

// Dòng 4: đường dẫn máy.
const DUONG_DAN = {
  'Windows': WIN(TEN_MAY),
  'Windows viết trong JSON (gạch chéo đôi)': WIN(TEN_MAY).replaceAll('\\', '\\\\'),
  'Windows gạch xuôi': WIN(TEN_MAY).replaceAll('\\', '/'),
  'Windows chữ thường': WIN(TEN_MAY).toLowerCase(),
  'Windows tên có dấu cách': WIN('Nguoi Mau'),
  'Windows không có gạch chéo cuối': ghep('C:', '\\', 'Users', '\\', TEN_MAY),
  'macOS': MAC(TEN_MAY),
  'Git Bash': ghep('/c', MAC(TEN_MAY)),
};
for (const [ten, duong] of Object.entries(DUONG_DAN)) {
  ca(4, `bắt được đường dẫn ${ten}`, () => {
    assert.deepEqual(loai('a.md', `mở ${duong} ra`), ['đường dẫn máy']);
  });
}
ca(4, 'không bắt chỗ điền và đường dẫn web /users/', () => {
  const vanBan = [WIN('<tên>'), MAC('<tên>'), WIN('%USERNAME%'), MAC('$USER'), MAC('...'), 'GET /users/123/'].join('\n');
  assert.deepEqual(loai('a.md', vanBan), []);
});

// Dòng 5: tên riêng.
ca(5, 'không phân biệt hoa thường, kể cả chữ có dấu', () => {
  assert.equal(quet('a.md', 'ĐẶNG đặng Đặng', ['đặng']).length, 3);
});
ca(5, 'khớp cả chữ có dấu viết dạng tách (NFD)', () => {
  assert.equal(quet('a.md', 'Đặng'.normalize('NFD'), ['Đặng']).length, 1);
});
ca(5, 'khớp nguyên từ: không bắt trong từ dài hơn', () => {
  assert.equal(quet('a.md', 'name namespace Namibia', ['nam']).length, 0);
  assert.equal(quet('a.md', 'Nam, (nam) nam_key nam-2', ['nam']).length, 4);
});
ca(5, 'đọc danh sách có BOM, CRLF, dòng trống', () => {
  const kq = chayGia({ 'cong-cu/tu-cam.local.txt': '﻿Lan\r\n\r\n  Huệ \r\n', 'a.md': 'lan và HUỆ' });
  assert.deepEqual(cacPhatHien(kq).map((d) => d.split(' | ')[0]), ['tên riêng', 'tên riêng']);
});
ca(5, 'không quét chính file danh sách', () => {
  const kq = chayGia({ 'cong-cu/tu-cam.local.txt': 'Lan\n', 'a.md': 'không có gì' });
  assert.equal(kq.ma, 0);
  assert.deepEqual(kq.dong, ['Sạch']);
});
ca(5, 'không có danh sách thì nói rõ và vẫn kiểm loại khác', () => {
  const kq = chayGia({ 'a.md': EMAIL });
  assert.match(kq.dong[0], /chưa có .*tu-cam\.local\.txt, bỏ qua kiểm tên riêng/);
  assert.equal(cacPhatHien(kq).length, 1);
});
ca(5, 'danh sách trống thì nói rõ', () => {
  const kq = chayGia({ 'cong-cu/tu-cam.local.txt': '\n', 'a.md': 'x' });
  assert.match(kq.dong[0], /đang trống/);
});

// Dòng 6: không in nguyên văn.
ca(6, 'khoá chỉ còn 4 ký tự đầu, sau là dấu sao', () => {
  for (const khoa of Object.values(KHOA)) assert.equal(che(khoa), `${khoa.slice(0, 4)}********`);
});
ca(6, 'toàn bộ đầu ra không chứa quá 4 ký tự liền của bất kỳ khoá, email, giá trị nào', () => {
  const biMat = [...Object.values(KHOA), EMAIL, GIA_TRI_ENV];
  const kq = chayGia({
    'a.md': biMat.join(' '),
    '.env': biMat.map((v, i) => `BIEN_${i}=${v}`).join('\n'),
    [`ten-file-${KHOA['khoá ghp_']}.txt`]: biMat.join('\n'),
    [`thu-${EMAIL}/b.txt`]: KHOA['khoá sk-'],
  });
  assert.equal(kq.ma, 1);
  // Bỏ cột tên loại: nhãn "khoá lin_api_" là chữ cố định, không lấy từ file.
  const tatCa = kq.dong.map((d) => (d.includes(' | ') ? d.slice(d.indexOf(' | ') + 3) : d)).join('\n');
  for (const v of biMat) {
    for (let i = 0; i + 5 <= v.length; i += 1) {
      assert.ok(!tatCa.includes(v.slice(i, i + 5)), `lộ một đoạn của mẫu số ${biMat.indexOf(v)}`);
    }
  }
});
ca(6, 'chuỗi ngắn không bị in nguyên văn', () => {
  assert.equal(che('Nam'), 'N********');
  assert.equal(che('true'), 'tr********');
});
ca(6, 'tên riêng bị che cả trong tên file và trong phần đầu email', () => {
  const email = ghep('lan.tran', '@', 'vi-du.test');
  const kq = chayGia({ 'cong-cu/tu-cam.local.txt': 'Lan\n', 'ghi-chu-Lan.md': `Lan ${email}` });
  assert.equal(cacPhatHien(kq).length, 3);
  assert.doesNotMatch(kq.dong.join('\n'), /lan/i);
});
ca(6, 'tên người dùng trong đường dẫn cũng bị che', () => {
  const kq = chayGia({ 'a.md': WIN(TEN_MAY) });
  assert.ok(!kq.dong.join('\n').includes(TEN_MAY.slice(0, 5)));
});

// Dòng 7: kết luận và mã thoát.
ca(7, 'sạch: in "Sạch", mã 0', () => {
  const kq = chayGia({ 'a.md': 'không có gì riêng' });
  assert.equal(kq.ma, 0);
  assert.equal(kq.dong.at(-1), 'Sạch');
});
ca(7, 'có phát hiện: in tổng số, mã 1', () => {
  const kq = chayGia({ 'a.md': `${EMAIL}\n${EMAIL}`, 'b.md': KHOA['khoá ghp_'] });
  assert.equal(kq.ma, 1);
  assert.equal(kq.dong.at(-1), 'Tổng số phát hiện: 3');
  assert.ok(!kq.dong.includes('Sạch'));
});
ca(7, 'file không đọc được: không kết luận "Sạch", mã 2', () => {
  const kq = chayGia({ 'a.md': 'x' }, { khongDocDuoc: ['a.md'] });
  assert.equal(kq.ma, 2);
  assert.ok(!kq.dong.includes('Sạch'));
});
ca(7, 'liên kết không được quét: không kết luận "Sạch", mã 2', () => {
  const kq = chayGia({ 'a.md': 'x' }, { lienKet: ['noi-khac'] });
  assert.equal(kq.ma, 2);
  assert.ok(!kq.dong.includes('Sạch'));
});
ca(7, 'thư mục không có hoặc thiếu đối số: mã 2', () => {
  assert.equal(chay([path.join(GOC, 'khong-co')], { he: heGia({}), fileTuCam: FILE_TU_CAM }).ma, 2);
  assert.equal(chay([], { he: heGia({}) }).ma, 2);
});

if (hong.length) {
  console.log(`HỎNG: ${hong.length}/${soCa} ca\n- ${hong.join('\n- ')}`);
  process.exitCode = 1;
} else {
  const cacDong = [...dongDaKiem].sort().join(', ');
  console.log(`ĐẠT: ${soCa} ca, ${soDongMau} dòng dữ liệu mẫu đã kiểm, cho các dòng "Xong khi" ${cacDong}.`);
}
