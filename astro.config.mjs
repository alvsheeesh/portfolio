import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Español en la raíz (/), inglés en /en/. Las rutas se generan en src/pages y src/pages/en.
export default defineConfig({
    site: 'https://alvss.dev',
    trailingSlash: 'ignore',
    // «Sobre mí» y «Contacto» son ahora secciones de la home: los enlaces viejos siguen funcionando.
    redirects: {
        '/about': '/#experience',
        '/contact': '/#contact',
        '/en/about': '/en/#experience',
        '/en/contact': '/en/#contact',
    },
    integrations: [
        tailwind(),
        sitemap({
            i18n: {
                defaultLocale: 'es',
                locales: { es: 'es-ES', en: 'en-US' },
            },
        }),
    ],
});
