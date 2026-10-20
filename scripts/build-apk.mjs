// Builds the signed release APK: web build for Android → cap sync → Gradle assembleRelease,
// then copies it to release/ and public/downloads/. Uses Android Studio's bundled JDK when
// JAVA_HOME is not set. Fails loudly on any step.
import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const version = JSON.parse(await import('node:fs').then((fs) => fs.readFileSync('package.json', 'utf8'))).version
const env = { ...process.env }
if (!env.JAVA_HOME) {
  const studioJdk = 'C:/Program Files/Android/Android Studio/jbr'
  if (existsSync(studioJdk)) env.JAVA_HOME = studioJdk
}
const run = (cmd, cwd = '.') => execSync(cmd, { stdio: 'inherit', cwd, env })

run('npx vite build --mode android')
rmSync('dist/downloads', { recursive: true, force: true }) // never ship the APK inside the APK
run('npx cap sync android')
run(process.platform === 'win32' ? '.\\gradlew.bat assembleRelease' : './gradlew assembleRelease', 'android')

const apk = join('android', 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk')
const name = `VirasatShield-v${version}.apk`
for (const dir of ['release', join('public', 'downloads')]) {
  mkdirSync(dir, { recursive: true })
  copyFileSync(apk, join(dir, name))
}
console.log(`\n✓ ${name} → release/ and public/downloads/`)
