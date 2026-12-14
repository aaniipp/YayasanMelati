// Build versi React lalu salin hasilnya ke folder utama,
// supaya GitHub Pages ("Deploy from a branch") langsung menampilkan versi terbaru.
// Jalankan: npm run build:pages
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const build = path.join(root, 'build');

execSync('npx react-scripts build', { cwd: root, stdio: 'inherit' });

fs.rmSync(path.join(root, 'static'), { recursive: true, force: true });
fs.cpSync(build, root, { recursive: true });
fs.rmSync(build, { recursive: true, force: true });
fs.writeFileSync(path.join(root, '.nojekyll'), '');

console.log('\nSelesai. Commit perubahan di folder utama lalu push ke main.');
