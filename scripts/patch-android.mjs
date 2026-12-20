import fs from 'node:fs';
import path from 'node:path';

// 1. Patch AndroidManifest.xml with notification and wake-lock permissions
const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found at:', manifestPath);
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK',
];

const toInsert = permissions
  .filter((perm) => !xml.includes(perm))
  .map((perm) => `    <uses-permission android:name="${perm}" />`)
  .join('\n');

if (toInsert) {
  xml = xml.replace('</manifest>', `${toInsert}\n</manifest>`);
  fs.writeFileSync(manifestPath, xml, 'utf8');
  console.log('Patched AndroidManifest.xml with required permissions.');
} else {
  console.log('AndroidManifest.xml already contains required permissions.');
}

// 2. Bump versionCode & versionName so Android treats future builds as clean in-place updates
const gradlePath = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const runNumberRaw = process.env.GITHUB_RUN_NUMBER;
  const runNumber = parseInt(runNumberRaw || '1', 10);
  const versionCode = Number.isFinite(runNumber) && runNumber >= 1 ? runNumber + 10 : 11;
  const baseVer = pkg.version || '1.0.0';
  const versionName = runNumberRaw ? `v${baseVer}-b${runNumberRaw}` : `v${baseVer}`;

  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "${versionName}"`);
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated build.gradle -> versionCode ${versionCode}, versionName ${versionName}`);
}
