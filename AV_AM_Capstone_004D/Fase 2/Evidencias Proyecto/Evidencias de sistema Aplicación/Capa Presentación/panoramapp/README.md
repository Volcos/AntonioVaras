# Capstone - Panoramapp

Aplicación móvil desarrollada en Flutter para la visualización y gestión de eventos (estilo Ticketmaster), implementando un diseño minimalista "Glassmorphism" inspirado en ecosistemas modernos (iOS).

##  Requisitos Previos

Para poder ejecutar y compilar este proyecto en otro ordenador, necesitas instalar y configurar las siguientes herramientas:

1. **Flutter SDK**: [Descargar e instalar Flutter](https://docs.flutter.dev/get-started/install)
   *Nota: El lenguaje Dart viene incluido automáticamente con la instalación de Flutter.*
2. **Android Studio**: [Descargar Android Studio](https://developer.android.com/studio)
   *Necesario para obtener el SDK de Android y crear emuladores virtuales.*

##  Configuración del Entorno (Paso a Paso)

### 1. Configurar Variables de Entorno y SDK
1. **Variables de entorno del PC**: Añade la ruta de la carpeta `bin` de Flutter a las variables de entorno del sistema (`PATH`) para que el comando `flutter` esté disponible en cualquier terminal.
2. **Configurar Flutter en Android Studio**:
   - Abre **Android Studio**.
   - Ve a **Settings / Preferences** (Configuración).
   - Dirígete a **Languages & Frameworks** (Lenguajes y Frameworks) > **Flutter**.
   - En el campo **Flutter SDK path**, selecciona o ingresa la ruta absoluta donde tienes instalado Flutter en tu PC (ej. `C:\src\flutter` o la ruta correspondiente).
   - Haz clic en **Apply** y **OK**.

### 2. Clonar el repositorio
Abre tu terminal y ejecuta:
```bash
git clone https://github.com/Volcos/AntonioVaras.git
cd panoramapp
```

### 3. Instalar las dependencias
Desde la raíz del proyecto, descarga todas las librerías necesarias con el manejador de paquetes de Flutter:
```bash
flutter pub get
```

### 4. Configurar el Emulador (Android Studio)
1. Abre **Android Studio**.
2. Dirígete a **Device Manager** (Tools > Device Manager o el ícono de móvil en la barra superior).
3. Haz clic en **Create Virtual Device** (Crear Dispositivo Virtual).
4. Elige un modelo de teléfono (ej. Pixel 7) y pulsa "Next".
5. Descarga una imagen de sistema reciente (ej. API 34 o 35) y pulsa "Next" y luego "Finish".
6. Inicia el emulador dándole al botón de **Play** (▶️) en la lista de tus dispositivos.

##  Ejecutar la Aplicación

Con el emulador abierto (o un teléfono físico conectado mediante cable/WiFi con la Depuración USB activada):

Opción 1: Desde la **Terminal**:
```bash
flutter run
```

Opción 2: Desde **Android Studio** o **VS Code**:
Abre el archivo `lib/main.dart` y presiona el botón de **Run** (Play) o la tecla `F5`.

##  Construir el APK (Instalación Manual)

Si deseas generar el archivo ejecutable (`.apk`) para instalar la aplicación en un teléfono físico Android:

Para una versión de **Pruebas** (Debug):
```bash
flutter build apk --debug
```
*El archivo se generará en: `build/app/outputs/flutter-apk/app-debug.apk`*

Para la versión final de **Producción** (Release, requiere configuración de firmado/keystore en el futuro):
```bash
flutter build apk --release
```

##  Características y Funcionalidades Recientes

- **Sistema de Notificaciones Locales**: Notificaciones push inmediatas al registrar o crear un nuevo evento y notificaciones programadas automáticamente para la fecha de término del evento (`flutter_local_notifications`).
- **Cumplimiento Legal de Privacidad y Términos de Uso**: 
  - Proceso de registro con verificación obligatoria (Opt-in) de **Términos y Condiciones** y **Política de Privacidad**.
  - Ajustado a la **Ley N.º 21.855 de Protección de Datos Personales de Chile** y estándares internacionales (GDPR).
  - Incluye ventanas modales con información detallada sobre el tratamiento de datos y derechos **ARCO** (Acceso, Rectificación, Cancelación y Oposición).

##  Arquitectura del Sistema (Arquitectura de 3 Capas)

El proyecto está diseñado bajo una **Arquitectura de 3 Capas** respaldada por microservicios en la nube (Google Cloud Run), sincronización espacial y cliente móvil en Flutter:

### 1. Capa de Presentación (`lib/views/` - Flutter)
- **Módulo HTTP**: Conexión cliente con los servicios backend de la API.
- **State Management**: Gestión reactiva de estado (ValueNotifier y controladores locales).
- **Flutter Map (MapLibre)**: Visualización cartográfica interactiva, marcadores geolocalizados y renderizado de áreas de proximidad.

### 2. Capa de Negocio (`lib/service/` & Backend Cloud Run)
Dividida en servicios móviles y componentes backend desplegados en Google Cloud Run:
- **Cloud Run (Node.js + Fastify)**:
  - *Módulo de Enrutamiento*: Gestión de endpoints REST para autenticación y eventos.
  - *Módulo de Eventos*: Lógica de negocio y procesamiento de solicitudes CRUD.
- **Cloud Run Job (Node.js)**:
  - *Orquestador de tareas*: Automatización de procesos en segundo plano.
  - *Extracción*: Scrapers basados en Playwright y Clientes HTTP para recolección de eventos externos.
  - *Tratamiento de datos*: Normalización, limpieza y enriquecimiento de la información de eventos.

### 3. Capa de Datos
- **PostgreSQL + PostGIS**: Base de datos relacional y espacial optimizada para consultas geográficas (almacenamiento de coordenadas, comunas y gestión geoespacial de eventos).

### 4. Fuentes Externas
- **Cloud Scheduler**: Planificador de tareas para ejecución periódica de scrapers y sincronización.
- **APIs & Páginas Web**: Fuentes externas de extracción de eventos.
- **API Geodificación (OpenStreetMap / Nominatim)**: Servicio de geocodificación inversa y búsqueda de direcciones geográficas.
