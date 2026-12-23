# Navidad · MAD Center

Micrositio estático de Navidad. No requiere instalación, compilación ni servicios externos.

## Publicar en GitHub Pages

1. Descomprime el ZIP y sube **todos los archivos y carpetas del interior** a la raíz de un repositorio público nuevo, por ejemplo `mad-navidad`. No subas solamente el ZIP ni encierres los archivos en una carpeta adicional.
2. En Settings → Pages, selecciona Deploy from a branch, rama `main`, carpeta `/ (root)`, y guarda.
3. Para el subdominio previsto, en GoDaddy → DNS crea este registro:

   | Tipo | Nombre | Valor | TTL |
   | -- | -- | -- | -- |
   | CNAME | navidad | diegojuliovalen.github.io | 1 hora o predeterminado |

4. En Settings → Pages, Custom domain debe ser `navidad.mad-center.com`. El archivo CNAME incluido también contiene ese nombre. Tras la comprobación DNS y emisión del certificado, activa Enforce HTTPS.
5. Abre https://navidad.mad-center.com/ y verifica que la animación y el favicon carguen antes de distribuir el enlace o QR.

No hay que modificar los registros del dominio principal ni el CNAME de Alasitas. Si se usara otro subdominio, cambia CNAME y todas las URLs absolutas de navidad.mad-center.com en index.html.

## Archivos

- index.html: página, etiquetas sociales Open Graph y Twitter Card.
- style.css / script.js: diseño y animación original del pesebre.
- mad-effects.css / mad-effects.js: cursor de MAD Center, virutas y pulsación con el símbolo corporativo. La pulsación también se activa con un toque en pantallas táctiles; los efectos respetan la preferencia de movimiento reducido.
- assets/: logo, texturas y Sagrada Familia, Reyes Magos y animales.
- favicon.ico, favicon-32.png, apple-touch-icon.png: iconos del sitio.
- og-image.jpg: portada social de 1200 × 630 px. Los servicios de mensajería pueden almacenar su propia caché de vistas previas.
- CNAME: subdominio previsto; .nojekyll: publicación estática.

La configuración DNS, la publicación y la obtención del certificado HTTPS se realizan en GitHub y GoDaddy y no vienen ejecutadas por el ZIP.
