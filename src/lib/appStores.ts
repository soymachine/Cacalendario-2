// Enlaces a las tiendas de las dos apps nativas. null = aún no publicada:
// las páginas muestran «Muy pronto» en su lugar.
//  · App Store: https://apps.apple.com/app/id<Apple ID de App Store Connect>
//    (App Store Connect → la app → App Information → Apple ID). El enlace
//    corto, sin país ni nombre, redirige a la tienda de cada país.
//  · Google Play: https://play.google.com/store/apps/details?id=<package>

/** Apple ID de Fluxia (pacientes, PA, com.fluxiahealth.app). */
export const APP_STORE_ID = '6795603658';
/** Apple ID de Fluxia Pro (profesionales, MA, com.fluxiahealth.medics). */
export const MEDICS_APP_STORE_ID = '6796047715';

// Fluxia — pacientes (PA)
export const APP_STORE_URL: string | null = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const PLAY_STORE_URL: string | null = 'https://play.google.com/store/apps/details?id=com.fluxiahealth.app';

// Fluxia Pro — profesionales sanitarios (MA)
export const MEDICS_APP_STORE_URL = `https://apps.apple.com/app/id${MEDICS_APP_STORE_ID}`;
export const MEDICS_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.fluxiahealth.medics';

/** Esquema propio de la app (app.json → expo.scheme): abre la app si está instalada. */
export const APP_SCHEME_URL = 'fluxia://';
