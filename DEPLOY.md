# Deploy en Render - Lucky Wheel

## Pasos para deployar en Render (Gratis)

### 1. Preparar el repositorio

Asegúrate de que tu código esté en GitHub, GitLab o Bitbucket.

### 2. Crear cuenta en Render

1. Ve a [render.com](https://render.com)
2. Crea una cuenta (puedes usar GitHub para login rápido)
3. Confirma tu email

### 3. Crear un nuevo Static Site

1. En el dashboard de Render, haz clic en **"New +"**
2. Selecciona **"Static Site"**
3. Conecta tu repositorio (GitHub/GitLab/Bitbucket)
4. Selecciona el repositorio `lucky-wheel`

### 4. Configurar el Static Site

Configura los siguientes valores:

- **Name**: `lucky-wheel` (o el nombre que prefieras)
- **Branch**: `main` (o `master` según tu repositorio)
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Environment**: `Node` (versión 18 o superior)

### 5. Deploy

1. Haz clic en **"Create Static Site"**
2. Render comenzará a construir y deployar tu aplicación
3. Espera a que termine el build (puede tardar 2-5 minutos)
4. Una vez completado, tendrás una URL como: `https://lucky-wheel.onrender.com`

### 6. (Opcional) Dominio personalizado

Si quieres usar tu propio dominio:
1. Ve a la configuración del sitio
2. Haz clic en **"Custom Domains"**
3. Agrega tu dominio

## Notas importantes

- El plan gratuito de Render puede tener algunos límites (tiempo de inactividad, etc.)
- Los cambios en tu repositorio se deployarán automáticamente cuando hagas push a la rama principal
- El archivo `render.yaml` está incluido pero no es necesario para Static Sites (solo para servicios web)

## Verificar que funciona

Después del deploy, visita la URL proporcionada por Render y verifica que:
- La rueda se carga correctamente
- Los nombres aparecen en los segmentos
- El botón SPIN funciona
- La pantalla de resultado se muestra correctamente

