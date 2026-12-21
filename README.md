# Portal de tableros del grupo ERIA

Página de acceso a los modelos y tableros de control del Grupo de Evaluación de
Riesgos en Inocuidad de Alimentos (ERIA) del Instituto Nacional de Salud. Es la
versión de solo lectura del portal del grupo: las tarjetas abren cada tablero en
una pestaña nueva y nadie puede cambiar los enlaces desde la página.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página. No hace falta editarla. |
| `tableros.js` | La lista de tarjetas con sus enlaces. Es el único archivo que se edita. |

## Publicar el portal por primera vez

1. **Cuenta.** Entre a <https://github.com/signup> y cree la cuenta del grupo
   con el correo institucional del grupo. Active la verificación en dos pasos
   (Settings → Password and authentication).
2. **Repositorio.** Pulse **+** (arriba a la derecha) → **New repository**.
   - Nombre: por ejemplo `portal`. La dirección del portal será
     `https://<cuenta>.github.io/portal/`.
   - Visibilidad: **Public**. Con la cuenta gratuita, GitHub Pages solo publica
     desde repositorios públicos.
   - Pulse **Create repository**.
3. **Subir los archivos.** En el repositorio pulse **uploading an existing
   file** (o **Add file → Upload files**), arrastre `index.html`, `tableros.js`
   y este `README.md`, y pulse **Commit changes**.
4. **Activar la página.** **Settings → Pages**. En *Build and deployment*,
   *Source*: **Deploy from a branch**; *Branch*: **main** y carpeta
   **/ (root)**; pulse **Save**.
5. Espere uno o dos minutos y recargue esa misma pantalla: arriba aparece
   *Your site is live at https://<cuenta>.github.io/portal/*. Esa es la
   dirección que se comparte.

## Agregar o cambiar el enlace de un tablero

1. En el repositorio, abra `tableros.js` y pulse el lápiz (**Edit this file**).
2. Pegue la dirección del tablero entre las comillas de `enlace`, por ejemplo:

   ```js
   enlace: "https://<dirección-del-tablero>/"
   ```

   Debe empezar por `https://`. Conserve las comillas, las comas y las llaves.
3. Pulse **Commit changes**.
4. En uno o dos minutos el portal muestra la tarjeta como *Disponible*. Si no
   cambia, recargue sin caché (Ctrl + F5 en Windows, Cmd + Shift + R en Mac).

Si la página muestra «No se pudo leer la lista de tableros», se borró una
coma, comilla o llave en `tableros.js`. En la pestaña **History** del archivo
se puede ver la versión anterior y copiarla de nuevo.

Para poner una palabra en cursiva en el título o la descripción, escríbala
entre asteriscos: `*E. coli*`.

Para agregar un tablero nuevo, copie un bloque completo `{ ... },` y cambie sus
datos. Para quitarlo, borre su bloque completo.

## Quién puede ver y quién puede editar

- **Editar:** solo quien tenga la contraseña de la cuenta o haya sido agregado
  como colaborador (Settings → Collaborators).
- **Ver:** cualquier persona que tenga la dirección. La página no requiere
  contraseña y el repositorio es público, así que también se puede encontrar
  desde el perfil de la cuenta en GitHub. La página le pide a los buscadores
  que no la indexen, pero eso no impide que alguien llegue a ella. Por eso el
  portal solo debe contener enlaces y textos que se puedan mostrar a
  cualquiera; la protección de los datos depende de cada tablero.

## Probarlo en el computador

Abra `index.html` con doble clic: lee `tableros.js` de la misma carpeta.
