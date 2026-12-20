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

// 2. Wire persistent signing/debug.keystore explicitly into android/app/build.gradle
//    AND bump versionCode / Obtainium-aligned versionName
const keystoreSrc = path.join('signing', 'debug.keystore');
const keystoreDst = path.join('android', 'app', 'debug.keystore');
const gradlePath = path.join('android', 'app', 'build.gradle');

if (!fs.existsSync(keystoreSrc)) {
  console.error('ERROR: signing/debug.keystore is missing! Commit signing/debug.keystore so Obtainium updates keep the same signature.');
  process.exit(1);
}

fs.copyFileSync(keystoreSrc, keystoreDst);
console.log('Copied persistent signing/debug.keystore -> android/app/debug.keystore');

if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const runNumberRaw = process.env.GITHUB_RUN_NUMBER;
  const runNumber = parseInt(runNumberRaw || '1', 10);
  const versionCode = Number.isFinite(runNumber) && runNumber >= 1 ? runNumber + 10 : 11;
  const baseVer = pkg.version || '1.3.1';
  const versionName = runNumberRaw ? `v${baseVer}-b${runNumberRaw}` : `v${baseVer}`;

  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "${versionName}"`);

  if (!gradle.includes('signingConfigs {')) {
    const signingBlock = `    signingConfigs {
        debug {
            storeFile file("debug.keystore")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
    }
    buildTypes {`;
    if (gradle.includes('    buildTypes {')) {
      gradle = gradle.replace('    buildTypes {', signingBlock);
    } else if (gradle.includes('buildTypes {')) {
      gradle = gradle.replace('buildTypes {', signingBlock);
    } else {
      console.error('Could not locate buildTypes block in android/app/build.gradle');
      process.exit(1);
    }
    console.log('Injected explicit signingConfigs.debug into android/app/build.gradle');
  }

  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated build.gradle -> versionCode ${versionCode}, versionName ${versionName}`);
}

// 3. Use Google's Maven Central mirror first to avoid GitHub Actions HTTP 429 rate limits
const rootGradlePath = path.join('android', 'build.gradle');
if (fs.existsSync(rootGradlePath)) {
  let rootGradle = fs.readFileSync(rootGradlePath, 'utf8');
  const mirrorUrl = 'https://maven-central.storage-download.googleapis.com/maven2/';
  if (!rootGradle.includes(mirrorUrl)) {
    rootGradle = rootGradle.replace(
      /mavenCentral\(\)/g,
      `maven { url "${mirrorUrl}" }\n        mavenCentral()`
    );
    fs.writeFileSync(rootGradlePath, rootGradle, 'utf8');
    console.log('Patched android/build.gradle with Google Maven Central mirror.');
  }
}
