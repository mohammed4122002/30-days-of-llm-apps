// خطوط البراند (نفس موقع محمد): Marhey للعناوين، IBM Plex Sans Arabic للنص، Permanent Marker للإنجليزي
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';
const F: [string, string, string][] = [
  ['Marhey', 'Marhey-700-arabic.woff2', '700'], ['Marhey', 'Marhey-700-latin.woff2', '700'],
  ['Plex', 'IBMPlexSansArabic-400-arabic.woff2', '400'], ['Plex', 'IBMPlexSansArabic-400-latin.woff2', '400'],
  ['Plex', 'IBMPlexSansArabic-700-arabic.woff2', '700'], ['Plex', 'IBMPlexSansArabic-700-latin.woff2', '700'],
  ['PermanentMarker', 'PermanentMarker-400-latin.woff2', '400'],
];
F.forEach(([family, file, weight]) => loadFont({family, url: staticFile('fonts/' + file), weight}).catch(() => {}));
