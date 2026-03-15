# Control de Equipos en Laboratorio

Aplicación móvil para registrar, visualizar y gestionar dispositivos tecnológicos en el laboratorio.

## Requerimientos implementados

| RF | Descripción |
|----|-------------|
| RF1 | Encabezado con título y logo CECAR |
| RF2 | TextInput y Picker para registro |
| RF3 | TouchableOpacity con ActivityIndicator (1.5 s) |
| RF4 | FlatList con formato "Tipo – Nombre" |
| RF5 | Botón eliminar en cada dispositivo |
| RF6 | Contador de dispositivos |
| RF7 | Validación: mensaje si nombre vacío |
| RF8 | Diseño Flexbox |
| RF9 | Indicador "No hay dispositivos registrados" |

## Instalación y ejecución

```bash
npm install
npm start
```

- **Web:** Presione `w` en la terminal
- **Android:** Presione `a`
- **iOS:** Presione `i`

## Logo CECAR

Para usar el logo real, reemplace la URL en `App.js` por `require('./assets/logo-cecar.png')` y agregue la imagen en `assets/`.
