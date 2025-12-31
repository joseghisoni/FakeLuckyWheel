# Lucky Wheel - Ruleta de la Suerte

Aplicación web de ruleta interactiva con la misma interfaz de usuario de la imagen proporcionada. Permite sortear números y configurar probabilidades personalizadas sin modificar el tamaño visual de los segmentos.

## Características

- ✅ Interfaz de usuario idéntica a la imagen (mismos colores, título, diseño)
- ✅ Ruleta con 7 segmentos visualmente iguales (números 1-6, con el 1 apareciendo dos veces)
- ✅ Sistema de sorteo funcional con animación suave
- ✅ Probabilidades personalizables por segmento (sin afectar el tamaño visual)
- ✅ Contador de sorteos realizados
- ✅ Panel de configuración de probabilidades

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en la URL que aparece en la terminal (generalmente `http://localhost:5173`)

## Uso

### Girar la Ruleta
- Haz clic en el botón **SPIN** en el centro de la ruleta para sortear un número
- La ruleta girará y se detendrá en un segmento aleatorio según las probabilidades configuradas

### Configurar Probabilidades
1. Haz clic en el botón **"Mostrar Probabilidades"** para abrir el panel de configuración
2. Ajusta los valores de probabilidad para cada segmento (0-100%)
3. Las probabilidades se normalizan automáticamente en el cálculo del sorteo
4. **Importante**: Los segmentos mantienen el mismo tamaño visual independientemente de las probabilidades

### Características de la UI
- **Título**: "LUCKY WHEEL" con "LUCKY" en teal y "WHEEL" en rojo
- **Línea superior**: Rojo a la izquierda, teal a la derecha
- **Estadísticas**: Muestra "Drawn: X" (número de sorteos) y "Repeat: No"
- **Rueda**: 7 segmentos con colores específicos según la imagen
- **Botones de navegación**: "back" (gris) y "home" (teal)
- **Galería de productos**: Placeholder en la parte inferior

## Tecnologías

- React 18
- TypeScript
- Vite
- CSS3

## Estructura del Proyecto

```
lucky-wheel/
├── src/
│   ├── components/
│   │   ├── LuckyWheel.tsx    # Componente principal de la ruleta
│   │   └── LuckyWheel.css    # Estilos de la ruleta
│   ├── App.tsx               # Componente raíz
│   ├── App.css               # Estilos globales
│   ├── main.tsx              # Punto de entrada
│   └── index.css             # Estilos base
├── index.html
├── package.json
└── README.md
```

## Notas Técnicas

- Los segmentos de la ruleta tienen el mismo tamaño visual (51.43° cada uno para 7 segmentos)
- Las probabilidades se aplican en el algoritmo de selección, no en el tamaño visual
- El sistema usa probabilidades ponderadas para determinar el resultado del sorteo
- La animación de rotación dura 3 segundos con una curva de animación suave

