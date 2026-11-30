import aiStudioMain from '../assets/products/ai_studio_main.webp';
import nfyndownMain from '../assets/products/nfyndown_main.webp';
import nfyndownSettings from '../assets/products/nfyndown_settings.webp';
import nfyndownSplash from '../assets/products/nfyndown_splash.webp';
import musicMain from '../assets/products/music_main.webp';
import musicSearch from '../assets/products/music_search.webp';
import musicSetup from '../assets/products/music_setup.webp';
import sonarRadar from '../assets/products/sonar_radar.webp';
import sonarDashboard from '../assets/products/sonar_dashboard.webp';

import chatIcon from '../assets/products/icon_chat.png';
import chatDesktop22 from '../assets/products/chat_v22_desktop.webp';
import chatPhones22 from '../assets/products/chat_v22_phones.webp';
import chatScreenShare22 from '../assets/products/chat_v22_screen_share.webp';
import chatUrgent22 from '../assets/products/chat_v22_urgent_alert.webp';
import reminderDashboard from '../assets/products/reminder_dashboard.webp';
import reminderCompanions from '../assets/products/reminder_companions.webp';
import reminderIcon from '../assets/products/icon_reminder.png';

import robosimRover from '../assets/products/robosim_rover.webp';
import robosimAuv from '../assets/products/robosim_auv.webp';
import robosimQuad from '../assets/products/robosim_quad.webp';
import robosimDesigner from '../assets/products/robosim_designer.webp';
import robosimSensors from '../assets/products/robosim_sensors.webp';
import robosimElectronics from '../assets/products/robosim12_electronics.webp';
import robosimFirmware from '../assets/products/robosim12_firmware.webp';
import robosimHarbour from '../assets/products/robosim12_harbour.webp';
import robosimWarehouse from '../assets/products/robosim12_warehouse.webp';
import robosimAuv12 from '../assets/products/robosim12_auv.webp';
import robosimBuilder from '../assets/products/robosim12_builder.webp';
import robosimMission from '../assets/products/robosim12_mission.webp';

import cutEditor from '../assets/products/nfyniqcut_editor.webp';
import cutEffects from '../assets/products/nfyniqcut_effects.webp';
import cutMixer from '../assets/products/nfyniqcut_mixer.webp';

const RELEASES = 'https://github.com/Jerfynn/NfyniQ/releases/download';
const BASE = import.meta.env.BASE_URL;

export const productsData = [
  {
    id: 'nfyniq-cut',
    name: 'NfyniQCUT',
    isNew: true,
    accent: '#3B82F6',
    tagline: 'Free Video Editor for Windows',
    shortDesc: 'A multi-track video editor with a GPU preview, keyframes, 82 effects, animations, transitions, an audio mixer and MP4 export. Every feature is free.',
    keyCapability: 'Multi-track timeline with ripple editing, a WebGPU preview, keyframes, effects and a mixer, exported to MP4 with hardware encoders when your PC has them.',
    category: 'Video Editing',
    version: 'v0.1.0',
    badge: 'First Release',
    image: cutEditor,
    gallery: [cutEditor, cutEffects, cutMixer],
    overview: 'NfyniQCUT is a free video editor for Windows. Import video, photos and audio, arrange them on a multi-track timeline, and see the result in a real-time GPU preview. Add titles, effects, animations, filter looks and transitions, animate any property with keyframes, balance the sound in the mixer, then export an MP4. Export picks the fastest encoder your PC has (NVENC, Quick Sync, AMF or Media Foundation) and falls back on its own. FFmpeg is bundled, so there is nothing else to install.',
    features: [
      'Multi-track timeline: move, trim, split, snap, copy and paste, multi-select and ripple editing',
      'Real-time WebGPU preview with position, scale, rotation, opacity and colour adjustments',
      'Keyframes for position, scale, rotation, opacity, brightness, contrast, saturation and volume',
      '82 effect presets in 8 categories, with live thumbnails rendered on the selected clip',
      '42 in animations, 42 out animations and 25 loops; 12 filter looks; 6 transitions',
      'Text with 8 style presets, fonts, outline, background box and shadow',
      'Audio waveforms on the timeline and a mixer with volume, pan, mute, solo and meters',
      'Unlimited undo, .nqproj projects, and .nqpack packages to share an edit with its media'
    ],
    applications: [
      'YouTube videos, reels and shorts (16:9, 9:16, 1:1 and 4:5 frame sizes)',
      'Project demos and screen recordings with titles and transitions',
      'Quick cuts of event, travel and family footage',
      'Learning to edit without a subscription'
    ],
    techSpecs: {
      'Built with': 'Electron, React and TypeScript',
      'Preview': 'WebGPU compositor (WGSL shaders), hardware video decoding',
      'Export': 'MP4 (H.264 + AAC) via NVENC, Quick Sync, AMF or Media Foundation',
      'Media engine': 'FFmpeg 9.1 (LGPL build, bundled)',
      'Supported OS': 'Windows 10/11 (x64)'
    },
    downloads: [
      { name: 'Windows Installer (.exe)', file: 'NfyniQCUT-0.1.0-setup.exe', size: '165.3 MB', path: `${RELEASES}/cut-v0.1.0/NfyniQCUT-0.1.0-setup.exe` }
    ],
    dlTags: ['Windows 10/11 x64', 'Installer', 'Free'],
    releaseNotes: [
      'First public release',
      'Multi-track timeline with ripple editing, keyframes and unlimited undo',
      'Effects, animations, filter looks, transitions, text and an audio mixer',
      'MP4 export with automatic hardware encoder selection'
    ],
    docId: 'nfyniqcut-manual'
  },
  {
    id: 'robosim-studio',
    name: 'RoboSim Studio',
    isNew: true,
    accent: '#2F6FB3',
    tagline: 'Robot Simulation Workbench for Land, Water and Air',
    shortDesc: 'Program robots in Lua or in ESP32 firmware on a simulated electronics bench, then test them in physics simulations on land, in water and in the air.',
    keyCapability: 'Ten vehicle types in seven scenes, Lua controllers or Arduino-ESP32 firmware on a wired electronics bench, fault injection and underwater realism.',
    category: 'Robotics Simulation',
    version: 'v1.2.0',
    badge: 'New Release',
    image: robosimElectronics,
    gallery: [robosimElectronics, robosimHarbour, robosimWarehouse, robosimAuv12, robosimBuilder, robosimFirmware, robosimMission, robosimRover, robosimQuad],
    overview: 'RoboSim Studio is a robot simulation workspace for Windows. You build a scene, add robots, fit them with sensors and run them in physics simulations of land, water and air. A robot knows only what its sensors report. Drive it from the keyboard, program it with a Lua controller, or, new in 1.2, wire it up on an electronics bench with an ESP32 and real sensor modules and run Arduino-ESP32 firmware that reads the simulated sensors and drives the thrusters through ESCs. Seabed terrain, currents, acoustic modems, USBL positioning, batteries and fault injection make the tests realistic.',
    features: [
      'Ten vehicles: rover, surface vehicle, AUV, quadcopter, warehouse robot, forklift, car, Otter USV, rudder boat and underwater glider',
      'Seven scenes: Land, Sea, Pond, Warehouse, Harbour, Deep ocean and City',
      'Electronics bench: ESP32 DevKit V1 and 17 parts (battery, ESCs, servo, IMU, compass, depth, GPS, sonar, leak sensor and more)',
      'Arduino-ESP32 firmware on two simulated cores with FreeRTOS tasks, queues, semaphores and interrupts',
      'Electrical rules check from a DC solution of the circuit: over-voltage, shorts, I2C conflicts, missing grounds',
      'Serial monitor, decoded I2C/UART bus view and a logic analyser',
      'Lua controllers, keyboard driving, mission planning and fault injection',
      'Vehicle builder with mount points; import OBJ, STL, glTF, GLB or URDF and use the model’s shape for physics'
    ],
    applications: [
      'Developing and testing autonomy code and firmware before sea or field trials',
      'Learning embedded electronics: wiring, power, I2C, UART, PWM and FreeRTOS',
      'AUV navigation with DVL dead reckoning, USBL and acoustic communication',
      'Teaching robotics, sensors and control in a safe, repeatable way'
    ],
    techSpecs: {
      'Vehicles': '10 (land, surface, underwater and air)',
      'Programming': 'Lua 5.4 controllers, or Arduino-ESP32 C++ firmware',
      'Electronics': 'ESP32 DevKit V1 + 17 parts, electrical rules check',
      'Model import': 'OBJ, STL, glTF, GLB, URDF',
      'Requirements': 'Windows 10/11 64-bit, OpenGL 3.3 graphics'
    },
    downloads: [
      { name: 'Windows Installer (.exe)', file: 'RoboSimStudio-1.2-Setup.exe', size: '6.5 MB', path: `${RELEASES}/robosim-v1.2/RoboSimStudio-1.2-Setup.exe` },
      { name: 'Portable (.zip, no install)', file: 'RoboSimStudio-1.2-win64-portable.zip', size: '7.6 MB', path: `${RELEASES}/robosim-v1.2/RoboSimStudio-1.2-win64-portable.zip` },
      { name: 'User Manual (PDF)', file: 'RoboSim_Studio_1.2_User_Manual.pdf', size: '5.4 MB', path: `${BASE}manuals/RoboSim_Studio_1.2_User_Manual.pdf` }
    ],
    dlTags: ['Windows 10/11 x64', 'Installer or portable', 'OpenGL 3.3'],
    releaseNotes: [
      'Electronics bench with an ESP32 and 17 parts, wired to the vehicle’s thrusters and sensors',
      'Arduino-ESP32 firmware with FreeRTOS, plus serial monitor, bus and logic views',
      'Vehicle packages (.rsvpkg) and ESP32 AUV and rover examples',
      'From 1.1: Warehouse, Harbour, Deep ocean and City scenes, and six new vehicles'
    ],
    previousVersions: [
      {
        version: '1.0.1',
        date: 'November 2026',
        notes: 'Four vehicles in Land, Sea and Pond scenes, Lua controllers, seabed terrain, USBL, acoustic modem and batteries.',
        downloads: [
          { name: 'Windows Installer (.exe)', file: 'RoboSimStudio-1.0.1-Setup.exe', size: '7.6 MB', path: `${RELEASES}/robosim-v1.0.1/RoboSimStudio-1.0.1-Setup.exe` },
          { name: 'User Manual (PDF)', file: 'RoboSim_Studio_1.0.1_User_Manual.pdf', size: '7.6 MB', path: `${BASE}manuals/RoboSim_Studio_1.0.1_User_Manual.pdf` }
        ]
      }
    ],
    docId: 'robosim-manual'
  },
  {
    id: 'nfyniq-chat',
    name: 'NfyniQ Chat',
    isNew: true,
    icon: chatIcon,
    accent: '#6C5CFA',
    tagline: 'Offline Office Messenger for Windows & Android',
    shortDesc: 'Encrypted chat, file sharing and screen sharing over your own Wi-Fi — now with an Android app. No internet, no accounts, nothing uploaded to a server.',
    keyCapability: 'End-to-end encrypted messaging between PCs, linked phones that share your PC chats, screen sharing and full-screen urgent alerts.',
    category: 'Local Network Communication',
    version: 'v2.2.0',
    badge: 'Now on Android',
    image: chatDesktop22,
    gallery: [chatDesktop22, chatPhones22, chatScreenShare22, chatUrgent22],
    overview: 'NfyniQ Chat is a messenger for teams that share a network. Everyone who opens it on the same Wi-Fi or LAN shows up automatically, and messages, files and screens travel straight between devices — it works with the internet switched off and nothing ever leaves the building. Version 2.2 adds end-to-end encryption between computers, screen sharing, urgent full-screen alerts, groups and voice messages, plus phones: link your own phone to use the same chats as your PC, or invite someone without a computer to join from theirs.',
    features: [
      'End-to-end encrypted messages between computers (X25519 key exchange, AES-256-GCM)',
      'Android app: link your phone to your PC with a QR code or 6-digit code — same chats, kept in sync',
      'Invite people without a computer to join from their phone as themselves',
      'Screen sharing: show your screen to a colleague with one click, full-screen on their side',
      'Urgent alerts that take over the recipient’s screen until they tap Got it',
      'Groups, voice messages, reactions, pinned and edited messages',
      'Send files and whole folders of any size; paste screenshots with Ctrl+V',
      'Search chats and messages, code formatting, light and dark themes'
    ],
    applications: [
      'Workshops and labs passing logs, CAD files and photos between PCs and phones',
      'Test bays and field sites that need instant alerts with no internet',
      'Showing a colleague your screen across the office without a meeting link',
      'Air-gapped or privacy-sensitive networks where data must stay local'
    ],
    techSpecs: {
      'Encryption': 'X25519 + AES-256-GCM between computers',
      'Discovery': 'UDP broadcast beacon on port 41234',
      'Messages & Files': 'Direct TCP connections (port 50505)',
      'Phone Link': 'Wi-Fi connection to a PC running NfyniQ Chat (port 50600)',
      'Internet Required': 'No — works entirely on the local network',
      'Supported OS': 'Windows 10/11 (x64), Android 5.1+'
    },
    downloads: [
      { name: 'Windows Installer (.exe)', file: 'NfyniQ-Chat-Setup-2.2.0.exe', size: '78.2 MB', path: `${RELEASES}/chat-v2.2.0/NfyniQ-Chat-Setup-2.2.0.exe` },
      { name: 'Android App (.apk)', file: 'NfyniQ-Chat-2.2.0.apk', size: '3.9 MB', path: `${RELEASES}/chat-v2.2.0/NfyniQ-Chat-2.2.0.apk` }
    ],
    dlTags: ['Windows 10/11 x64', 'Android 5.1+', 'Works Offline'],
    releaseNotes: [
      'New Android app — link your phone to your PC, or invite someone who has no computer',
      'End-to-end encryption between computers',
      'Screen sharing and full-screen urgent alerts',
      'Groups, voice messages, reactions, pins, edits and folder sharing'
    ],
    docId: 'nfyniq-chat-manual'
  },
  {
    id: 'smart-reminder',
    name: 'Smart Reminder Assistant',
    isNew: true,
    icon: reminderIcon,
    accent: '#FF4B5C',
    tagline: 'Natural-Language Reminders with Animated Companions',
    shortDesc: 'Type a reminder the way you would say it. When it is due, an animated companion drops down on a silk thread to tell you.',
    keyCapability: 'Plain-English scheduling ("every 30 mins: eye break"), on-screen companions with Done and Snooze, and quiet tray operation.',
    category: 'Productivity & Wellbeing',
    version: 'v1.2.0',
    badge: 'New Release',
    image: reminderDashboard,
    gallery: [reminderDashboard, reminderCompanions],
    overview: 'Smart Reminder Assistant turns a quick sentence into a reminder. Type "stretch in 45 min", "standup at 4:30 pm" or "every 30 mins: eye break" and it understands the time, the category and whether it repeats. When a reminder is due, one of four animated companions drops in on a silk thread with Done and Snooze buttons. It lives in the system tray, can start quietly with Windows, and keeps running when you close the window.',
    features: [
      'Natural-language input: "in 45 min", "at 4:30 pm", "tomorrow at 11am", "every 30 mins"',
      'Four animated companions — Sparky, Mochi, Weaver and Dash — each with its own entrance',
      'Done, Snooze 5 min and Snooze 15 min right on the pop-up',
      'Choose the corner, the size and how the companion arrives',
      'Runs in the system tray, starts with Windows, optional sounds',
      'Global shortcut Ctrl+Shift+R to add a reminder from anywhere'
    ],
    applications: [
      'Healthy work habits: water, eye rest and stretch breaks',
      'Meetings, stand-ups and calls during a busy day',
      'Focus sprints and recurring routines',
      'Anyone who ignores ordinary notification toasts'
    ],
    techSpecs: {
      'Architecture': 'Electron desktop application',
      'Time Parsing': 'Natural-language date engine (chrono)',
      'Background Mode': 'System tray with optional start at sign-in',
      'Shortcut': 'Ctrl+Shift+R global hotkey',
      'Supported OS': 'Windows 10/11 (x64)'
    },
    downloads: [
      { name: 'Windows Installer (.exe)', file: 'Smart-Reminder-Assistant-Setup-1.2.0.exe', size: '105.7 MB', path: `${RELEASES}/reminder-v1.2.0/Smart-Reminder-Assistant-Setup-1.2.0.exe` }
    ],
    dlTags: ['Windows 10/11 x64', 'Installer', 'Runs in Tray'],
    releaseNotes: [
      'Four companions with their own entrances and celebrations',
      'Repeating reminders such as "every 30 mins: eye break"',
      'Choose companion size, corner and arrival style',
      'Ctrl+Shift+R global shortcut and start-at-sign-in option'
    ],
    docId: 'smart-reminder-manual'
  },
  {
    id: 'sonar-viewer',
    name: 'Sonar Viewer',
    tagline: 'Hydro-Acoustic Scanning & Bathymetric Imaging Suite',
    shortDesc: 'Professional 360° underwater acoustic visualizer, bathymetric seabed mapping, and real-time transducer tracking software.',
    keyCapability: 'Real-time 360° hydro-acoustic echo capture with dynamic noise filters and multi-device telemetry.',
    category: 'Marine & Acoustic Systems',
    version: 'v1.2.3',
    badge: 'Marine Grade',
    image: sonarRadar,
    gallery: [sonarRadar, sonarDashboard],
    overview: 'Sonar Viewer is an advanced bathymetric and acoustic scanning workstation engineered for hydro-acoustic sensors, sub-sea mapping arrays, and marine research vessels. It processes real-time transducer pulse telemetry over serial and TCP/IP interfaces, rendering high-precision 360° polar radar scans with configurable sector sweeps, receiver gain curves, and digital thermocline noise-cancellation filters.',
    features: [
      'Circular 360° hydro-acoustic polar sweep visualizer with configurable sector limits',
      'Real-time receiver gain calibration and variable range scale adjustments (10m to 1000m)',
      'Multi-device discovery dashboard with IP/Port manual connections and live replay',
      'Digital thermocline and sea-surface clutter cancellation filter pipelines',
      'Acoustic echo intensity heatmaps and screenshot / data logging utilities',
      'High-throughput WebSocket ping streaming server for third-party integrations'
    ],
    applications: [
      'Sub-sea pipeline inspections and underwater cabling path surveys',
      'Bathymetric seabed topography mapping and obstacle avoidance',
      'Hydrophone array sensor calibration and acoustic telemetry monitoring',
      'Autonomous Underwater Vehicle (AUV) & ROV navigation support'
    ],
    techSpecs: {
      'Architecture': 'Cross-Platform Native Desktop (C++ / React / Electron)',
      'Sensor Protocols': 'Serial USB (RS-232/485), TCP/IP Socket, NMEA 0183',
      'Scan Frequency': '20 kHz – 120 kHz Tunable Hydrophone Bandwidth',
      'Supported OS': 'Windows 10/11 (x64), macOS 12+ (Apple Silicon/Intel), Linux Debian/Ubuntu',
      'Memory Footprint': 'Minimal runtime overhead (< 180 MB RAM)'
    },
    downloads: [
      { name: 'Windows Setup (.exe)', file: 'SonarViewer_Setup.exe', size: '47.6 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/SonarViewer_Setup.exe' },
      { name: 'macOS App (.zip)', file: 'sonarviewer-macos-app.zip', size: '36.0 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/sonarviewer-macos-app.zip' },
      { name: 'Linux Deb (.zip)', file: 'sonarviewer-linux-deb.zip', size: '76.2 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/sonarviewer-linux-deb.zip' }
    ],
    releaseNotes: [
      '360° hydro-acoustic polar swept PPI radar visualization',
      'Dynamic receiver gain curve calibration and range scale adjustments (10m - 1000m)',
      'High-throughput WebSocket ping telemetry streaming for AUV & ROV integration',
      'Signed standalone installer builds for Windows, macOS, and Linux'
    ],
    dlTags: ['Windows', 'macOS', 'Linux'],
    docId: 'sonar-manual'
  },
  {
    id: 'ai-embedded-studio',
    name: 'AI Embedded Studio',
    tagline: 'Embedded Firmware & Edge AI Development IDE',
    shortDesc: 'Complete development studio for training, compiling, and deploying neural network models and firmware directly to edge microcontrollers.',
    keyCapability: 'Integrated code editor, hardware abstraction layers, and INT8 model quantization for MCU deployment.',
    category: 'Embedded & Edge AI',
    version: 'v1.0.0',
    badge: 'Standalone IDE',
    image: aiStudioMain,
    gallery: [aiStudioMain],
    overview: 'AI Embedded Studio is a purpose-built integrated engineering environment designed to bridge high-level machine learning models with low-level embedded hardware. Featuring a dedicated code workspace, device tree explorer, and compiler integrations for ARM Cortex-M, STM32, ESP32, and custom MCU boards, it empowers engineers to quantize models, manage sensor libraries, and flash target boards seamlessly.',
    features: [
      'Integrated C/C++/Arduino firmware editor with multi-file project workspace tree',
      'Automatic hardware I2C/SPI peripheral scanners and sensor address discovery tools',
      'Neural network quantization engine (FP32 to INT8/INT4) optimized for microcontrollers',
      'Direct COM/Serial port flashing and real-time interactive terminal monitor',
      'Embedded library manager for AUV thrusters, magnetic sensors, barometers, and relays',
      'Custom hardware code generator producing zero-dependency C++ inference runtimes'
    ],
    applications: [
      'Edge AI inferencing for smart sensors and anomaly detection',
      'Firmware development for Autonomous Underwater Vehicles (AUVs) and robotic thrusters',
      'Industrial IoT sensor nodes and predictive maintenance units',
      'Embedded microcontroller prototyping on STM32, ESP32, Teensy, and Arduino'
    ],
    techSpecs: {
      'Runtime Engine': 'Standalone Self-Contained Desktop Application (PyInstaller / Python / C++)',
      'Supported Targets': 'ARM Cortex-M (M0/M3/M4/M7), ESP32, STM32 Series, Teensy, AVR',
      'Communication': 'USB-UART / Serial COM at up to 921600 baud, SWD/JTAG',
      'Model Formats': 'TFLite Micro, ONNX Runtime Edge, C Array Header Exporter',
      'Supported OS': 'Windows 10/11 (x64 Standalone Executable)'
    },
    downloads: [
      { name: 'Windows Standalone Executable (.exe)', file: 'AI_Embedded_Studio.exe', size: '10.1 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/AI_Embedded_Studio.exe' }
    ],
    releaseNotes: [
      'Integrated C/C++ MCU code workspace with multi-file project tree',
      'Neural network quantization engine (FP32 to INT8/INT4) for microcontrollers',
      'Automatic I2C/SPI peripheral sensor address discovery',
      'Zero-dependency standalone Windows executable release'
    ],
    dlTags: ['Windows 10/11 x64', 'Portable .exe', 'No Install'],
    docId: 'ai-studio-intro'
  },
  {
    id: 'nfyndown',
    name: 'NfynDown',
    tagline: 'High-Speed Parallel Media & Stream Downloader',
    shortDesc: 'Premium parallel segmented downloader with multi-threaded chunk pipelines, cookie session bypass, and batch queue managers.',
    keyCapability: 'Segmented multi-thread acceleration with automatic FFmpeg post-processing and cookie authentication.',
    category: 'Desktop Utility Software',
    version: 'v1.0.0',
    badge: 'Hardware Accelerated',
    image: nfyndownMain,
    gallery: [nfyndownMain, nfyndownSettings, nfyndownSplash],
    overview: 'NfynDown is a high-performance, multi-threaded download client crafted to handle large dataset transfers, media streams, and firmware bundles. Built with an intuitive dark aesthetic, it features single-link analyzers, batch job queues, dynamic theme switchers, browser cookie extraction for protected endpoints, and integrated FFmpeg transcoding pipelines.',
    features: [
      'High-throughput segmented multi-threaded download engine with auto-reconnect',
      'Single link fast analysis alongside batch processing queue management',
      'Cookie authentication scanner supporting Chrome, Edge, and Firefox browser sessions',
      'Built-in FFmpeg core integration for automatic high-definition audio/video merging',
      'Customizable theme engine (Violet Glow, Cyberpunk Orange, Emerald Neon, Deep Blue)',
      'Detailed download history tracker with search and file path launcher'
    ],
    applications: [
      'High-speed retrieval of large firmware images and remote dataset packages',
      'Batch downloading of video, audio, and multimedia streams across platforms',
      'Automated background media processing and format standardization',
      'Low-bandwidth resilient downloading with aggressive chunk-level resume'
    ],
    techSpecs: {
      'Transcoding Engine': 'FFmpeg Core with MP4/MKV/MP3/FLAC encoding pipelines',
      'Network Protocols': 'HTTP/HTTPS, HLS (m3u8), DASH, WebSocket segments',
      'Supported OS': 'Windows 10/11 (x64 Standalone Executable)',
      'Installation': 'No dependencies needed — ready to run out of the box'
    },
    downloads: [
      { name: 'Windows Standalone Executable (.exe)', file: 'NfynDown.exe', size: '54.2 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/NfynDown.exe' }
    ],
    releaseNotes: [
      'Multi-threaded async segmented chunk download engine',
      'Automated FFmpeg high-definition audio and video muxing',
      'Integrated browser session cookie decryption support (Chrome/Edge/Firefox)',
      'Standalone portable Windows binary with zero external dependencies'
    ],
    dlTags: ['Windows 10/11 x64', 'Portable .exe', 'No Install'],
    docId: 'nfyndown-manual'
  },
  {
    id: 'nfyniq-music',
    name: 'NfyniQ Music',
    tagline: 'Futuristic Hi-Fi Audio Streaming & Player',
    shortDesc: 'Desktop audio player featuring real-time synchronized karaoke lyrics, 10-band graphic equalizer, gapless crossfade, and offline playback.',
    keyCapability: '10-band graphic EQ, seamless DJ crossfade, real-time tap-to-seek lyrics, and intelligent music recommendations.',
    category: 'Audio & Media Streaming',
    version: 'v1.0.0',
    badge: 'Desktop Audio Suite',
    image: musicMain,
    gallery: [musicMain, musicSearch, musicSetup],
    overview: 'NfyniQ Music (Youtify) is a modern desktop streaming application engineered with high-fidelity audio processing, personalized multilingual recommendations, and an ambient player interface. Featuring real-time synced lyrics that follow playback line-by-line, a 10-band hardware-calibrated equalizer, bass boost, gapless playback, and offline downloads, it delivers an uncompromising listening experience.',
    features: [
      'Live synchronized karaoke lyrics with active line glow and tap-to-seek playback',
      '10-Band Graphic Equalizer with 7 presets, rotary Bass Boost, and 3D Virtualizer',
      'Audio Crossfade (1.0s to 12.0s duration) and bit-perfect Gapless Playback',
      'Multilingual personalized discovery covering Tamil, English, Hindi, Korean, and more',
      'Offline music downloading engine with dedicated local library playback',
      'Full playlist management, automated Smart Queue recommendations, and sleep timer'
    ],
    applications: [
      'High-fidelity personal and studio music playback on desktop systems',
      'Karaoke performance and synchronized lyric sing-alongs with instant line seek',
      'Custom acoustic equalization tailored to specific headphones and sound systems',
      'Offline media playback without continuous internet connectivity'
    ],
    techSpecs: {
      'Frontend Framework': 'Flutter Desktop Windows Native Shell (High-DPI Render Engine)',
      'Audio Core': 'LibMPV-2 Hardware Audio Pipeline with Sub-millisecond Seek Accuracy',
      'Audio Processing': '10-Band Frequency Biquad Filters (31Hz – 16kHz), 3D Spatial Virtualizer',
      'Supported OS': 'Windows 10/11 (x64 Installer Package with all DLLs bundled)',
      'Package Format': 'Self-Extracting Inno Setup Installer'
    },
    downloads: [
      { name: 'Windows Setup Installer (.exe)', file: 'NfyniQ_Music_Setup.exe', size: '34.6 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/NfyniQ_Music_Setup.exe' }
    ],
    releaseNotes: [
      'Line-by-line real-time synchronized lyrics with tap-to-seek',
      '10-Band hardware-calibrated Graphic Equalizer with bass boost',
      'Gapless playback and customizable crossfade transitions (1.0s - 12.0s)',
      'Offline music caching and multilingual smart recommendations'
    ],
    dlTags: ['Windows 10/11 x64', 'Installer'],
    docId: 'youtify-manual'
  }
];
