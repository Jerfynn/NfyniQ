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

import smartbmsStatus from '../assets/products/smartbms_status.webp';
import smartbmsSettings from '../assets/products/smartbms_settings.webp';
import camStart from '../assets/products/nfyniqcam_start.webp';
import camSettings from '../assets/products/nfyniqcam_settings.webp';
import gliderDemo from '../assets/products/gliderview_demo.webp';
import sshLogin from '../assets/products/sshstudio_login.webp';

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
    id: 'nfyniq-smartbms',
    name: 'NfyniQ SmartBMS',
    isNew: true,
    accent: '#45D6CB',
    tagline: 'Bluetooth App for Lithium Battery BMS Boards',
    shortDesc: 'Monitor and configure lithium battery BMS boards over Bluetooth: live pack and cell data, charts, switches, protection limits and CSV logs.',
    keyCapability: 'Auto-detects JBD, Daly, JK and Webber BMS boards over Bluetooth LE and shows live pack, cell and temperature data.',
    category: 'Battery & Energy',
    version: 'v1.0.1',
    badge: 'Android',
    image: smartbmsStatus,
    gallery: [smartbmsStatus, smartbmsSettings],
    overview: 'NfyniQ SmartBMS is an Android app for lithium battery packs with a Bluetooth BMS. It finds the battery, tries each supported protocol and keeps the one that answers, then shows state of charge, voltage, current, power, remaining capacity and every cell voltage, with balancing and temperature readings. Charts track the pack over time, switches turn charging, discharging and balancing on or off, and the protection limits can be read and changed behind a PIN. A demo battery lets you try the app without hardware.',
    features: [
      'Supports JBD / Xiaoxiang, Daly, JK (Jikong) and Webber BMS boards, detected automatically',
      'Dashboard with SOC gauge, voltage, current, power, remaining capacity and time to full or empty',
      'Cell grid with highest, lowest and balancing cells, cell spread and temperatures',
      'Charts for voltage, current, SOC, cell spread and temperature',
      'Charge, discharge and balancer switches with confirmation',
      'Protection limits behind a PIN, with range checks before writing',
      'Alarm history, CSV logging, background monitoring with alarm alerts',
      'Raw data console for bringing up an unsupported BMS; demo battery for trying the app'
    ],
    applications: [
      'Checking home-built and off-the-shelf LiFePO4 and Li-ion packs',
      'Battery monitoring on robots, boats, e-bikes and solar storage',
      'Setting protection limits and testing a BMS before installation'
    ],
    techSpecs: {
      'Built with': 'Kotlin, Jetpack Compose',
      'Connection': 'Bluetooth Low Energy',
      'BMS protocols': 'JBD, Daly, JK02, Webber',
      'Supported OS': 'Android 8.0 or newer'
    },
    downloads: [
      { name: 'Android App (.apk)', file: 'NfyniQ-SmartBMS-1.0.1.apk', size: '1.4 MB', path: `${RELEASES}/smartbms-v1.0.1/NfyniQ-SmartBMS-1.0.1.apk` }
    ],
    dlTags: ['Android 8.0+', 'Bluetooth LE', 'Demo mode'],
    releaseNotes: [
      'Signed with the permanent NfyniQ release key, so later versions install over it',
      'If you installed 1.0.0, uninstall it first (it used a temporary key)',
      'JBD, Daly, JK and Webber protocols with auto-detection',
      'Charts, switches, protection limits and CSV logging',
      'Demo battery and raw data console'
    ],
    docId: 'smartbms-manual'
  },
  {
    id: 'nfyniq-cam',
    name: 'NfyniQ Cam',
    isNew: true,
    accent: '#3BA4F0',
    tagline: 'PTZ Camera Control for the Skydroid G20',
    shortDesc: 'Live RTSP video, pan-tilt-zoom control, patrol, target tracking and recording for PTZ cameras on the Skydroid G20 ground controller.',
    keyCapability: 'Low-latency RTSP video with on-screen, stick or gamepad PTZ control, presets, patrol and visual target tracking.',
    category: 'Cameras & Drones',
    version: 'v1.0.1',
    badge: 'Android',
    image: camStart,
    gallery: [camStart, camSettings],
    overview: 'NfyniQ Cam runs on the Skydroid G20 ground controller and controls a pan-tilt-zoom camera over the Skydroid radio link. It plays the camera’s RTSP video with low latency, moves the camera with a swipe, the on-screen zoom rocker, the G20’s own sticks and buttons, or a USB or Bluetooth gamepad, and records video and photos with date and time file names. Presets, an automatic patrol between them and visual target tracking keep the camera on what matters. The live video can also be shared to a laptop on the G20’s hotspot.',
    features: [
      'Low-latency RTSP video with automatic reconnect and recording to MP4',
      'Pan, tilt and zoom by swipe, zoom rocker, G20 sticks and buttons, or a USB / Bluetooth gamepad',
      'Presets and an automatic patrol that visits them in order',
      'Visual target tracking: draw a box and the camera keeps the target centred',
      'Supports the SHJ-TW10 (ONVIF) and ZT6 cameras, each with its own settings',
      'Photos and videos in an in-app gallery, named by date and time',
      'Shares the live stream to a laptop on the G20 hotspot',
      'Camera clock kept in sync with the controller'
    ],
    applications: [
      'Long-range surveillance from drones, boats and masts',
      'Inspection with a zoom camera over a radio link',
      'Recording patrols and events in the field'
    ],
    techSpecs: {
      'Built with': 'Kotlin, Android views, LibVLC',
      'Camera control': 'ONVIF, SIYI protocol',
      'Controller': 'Skydroid G20 (Skydroid RCSDK)',
      'Supported OS': 'Android 10 or newer (ARM)'
    },
    downloads: [
      { name: 'Android App (.apk)', file: 'NfyniQ-Cam-1.0.1.apk', size: '90.7 MB', path: `${RELEASES}/cam-v1.0.1/NfyniQ-Cam-1.0.1.apk` }
    ],
    dlTags: ['Android 10+', 'Skydroid G20', 'RTSP'],
    releaseNotes: [
      'Signed with the permanent NfyniQ release key, so later versions install over it',
      'If you installed 1.0.0, uninstall it first (it used a temporary key)',
      'RTSP video, PTZ control, presets and patrol',
      'Visual target tracking and recording',
      'Stream sharing over the G20 hotspot'
    ],
    docId: 'nfyniqcam-manual'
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
    id: 'gliderview',
    name: 'GliderView',
    tagline: 'Telemetry Station for Underwater Gliders',
    shortDesc: 'Ground station for underwater gliders: live telemetry over a serial port, a 3D attitude view, map, dive analytics and dive history.',
    keyCapability: 'Reads ten telemetry channels in CSV, JSON or tagged formats and shows them live with a 3D model of the glider.',
    category: 'Marine & Acoustic Systems',
    version: 'v1.0.0',
    badge: 'Windows',
    image: gliderDemo,
    gallery: [gliderDemo],
    overview: 'GliderView is a ground station for underwater gliders. It reads telemetry from a serial port (roll, pitch, heading, depth, temperature, pressure, battery voltage, current, state of charge and state of health) in CSV, JSON or tagged key-value form, and shows it live alongside a 3D model of the glider that follows its attitude. Tabs cover the map, analytics, depth control, the dive-cycle configuration and a dive history with power calculations that you can export to CSV. A demo mode shows the interface without a vehicle.',
    features: [
      'Ten telemetry channels over a serial port, in CSV, JSON or tagged formats',
      '3D view of the glider that follows roll, pitch and heading',
      'Map view, analytics and depth control tabs',
      'Dive-cycle configuration and dive history with power calculations',
      'Export the dive history to CSV',
      'Raw data monitor in Settings; built-in demo mode'
    ],
    applications: [
      'Monitoring underwater glider sea trials',
      'Checking a vehicle’s sensors and attitude on the bench',
      'Reviewing dives and battery use after a mission'
    ],
    techSpecs: {
      'Built with': 'Python, PySide6 (QtPy), PyOpenGL, PyQtGraph',
      'Input': 'Serial port (CSV, JSON or tagged values)',
      'Supported OS': 'Windows 10/11 (x64)'
    },
    downloads: [
      { name: 'Windows Installer (.exe)', file: 'GliderView_Setup_v1.0.0.exe', size: '37.8 MB', path: `${RELEASES}/gliderview-v1.0.0/GliderView_Setup_v1.0.0.exe` }
    ],
    dlTags: ['Windows 10/11 x64', 'Installer', 'Demo mode'],
    releaseNotes: [
      'Live telemetry with a 3D attitude view',
      'Map, analytics, depth control and cycle configuration',
      'Dive history with CSV export'
    ],
    docId: 'gliderview-manual'
  },
  {
    id: 'ssh-remote-studio',
    name: 'SSH Remote Studio',
    tagline: 'Remote Workspace for Jetson and Raspberry Pi',
    shortDesc: 'Edit files, run commands, transfer folders and watch CPU, memory and temperatures on a Linux board over SSH, all in one window.',
    keyCapability: 'SFTP file explorer, code editor, terminals, service and log control and a live system monitor over one SSH connection.',
    category: 'Developer Tools',
    version: 'v3.0.0',
    badge: 'Windows',
    image: sshLogin,
    gallery: [sshLogin],
    overview: 'SSH Remote Studio is a desktop workspace for Linux boards such as the NVIDIA Jetson and Raspberry Pi. Connect over SSH with a password or key, browse the board’s files, open them in a code editor with syntax highlighting, and save them straight back. Run commands in terminal tabs, upload and download files and folders, compress and extract archives on the board, search inside files, start and stop systemd services, follow logs, and watch CPU, memory and temperatures in the system monitor. It comes with Retro 98, dark and light themes.',
    features: [
      'SSH sign-in with a password or key; saved devices (passwords are never saved)',
      'SFTP file explorer with upload, download, bookmarks and quick open (Ctrl+P)',
      'Code editor with syntax highlighting, find and replace, and optional .bak backups',
      'Terminal tabs and a run output panel',
      'Compress and extract zip and tar archives on the board',
      'Search in files across the remote folder',
      'systemd service control and log viewer',
      'System monitor: CPU, memory, swap, temperatures and tegrastats on Jetson'
    ],
    applications: [
      'Developing on a Jetson or Raspberry Pi from a Windows PC',
      'Updating code and config on robots in the field',
      'Checking services, logs and temperatures on a running vehicle'
    ],
    techSpecs: {
      'Built with': 'Python, PySide6 (Qt 6), Paramiko',
      'Connection': 'SSH and SFTP',
      'Supported OS': 'Windows 10/11 (x64), single .exe, no install'
    },
    downloads: [
      { name: 'Windows Standalone Executable (.exe)', file: 'SSH-Remote-Studio-3.0.0.exe', size: '49.4 MB', path: `${RELEASES}/sshstudio-v3.0.0/SSH-Remote-Studio-3.0.0.exe` }
    ],
    dlTags: ['Windows 10/11 x64', 'Portable .exe', 'No Install'],
    releaseNotes: [
      'File explorer, editor, terminals and transfers over SSH',
      'Archives, search in files, services and logs',
      'System monitor with Jetson tegrastats',
      'Retro 98, dark and light themes'
    ],
    docId: 'sshstudio-manual'
  },
  {
    id: 'sonar-viewer',
    name: 'Sonar Viewer',
    tagline: 'Desktop Viewer for the Ping360 Scanning Sonar',
    shortDesc: 'Connect to a Blue Robotics Ping360 over Ethernet, watch the live 360° sweep, set range, gain and sector, and record every scan to CSV.',
    keyCapability: 'Finds Ping360 sonars on the network, draws the live polar sweep, marks the nearest obstacle and logs raw scans to CSV.',
    category: 'Marine & Acoustic Systems',
    version: 'v1.0.0',
    badge: 'Ping360',
    image: sonarRadar,
    gallery: [sonarRadar, sonarDashboard],
    overview: 'Sonar Viewer is a desktop app for the Blue Robotics Ping360 scanning sonar. It finds sonars on the local network (or connects to an IP address you type), then draws the live 360° polar sweep. You can change the range, receiver gain, step angle, colour palette and scan sector while it runs. It marks the nearest strong echo as an obstacle, records each scan with its raw samples to a CSV file, and saves screenshots. A built-in simulator lets you try the interface without a sonar.',
    features: [
      'Finds Ping360 sonars on the network by UDP broadcast, or connect manually by IP and port',
      'Live 360° polar sweep with range rings, zoom and pan',
      'Range from 2 to 30 m, receiver gain, and step angles from 0.9° to 7.2°',
      'Sector scanning between a start and end angle, plus pause and resume',
      'Five colour palettes: Amber, Viridis, Copper, Flame and Grayscale',
      'Nearest-obstacle readout that ignores the transmit pulse',
      'Records timestamp, angle, range, gain, obstacle distance and raw samples to CSV; PNG screenshots'
    ],
    applications: [
      'Checking a Ping360 on the bench or in a test tank',
      'Watching for obstacles around an ROV or AUV',
      'Collecting raw sonar data for later analysis in Python, MATLAB or Excel'
    ],
    techSpecs: {
      'Sonar': 'Blue Robotics Ping360 (Ethernet)',
      'Built with': 'Python, PySide6 (Qt 6), Blue Robotics brping library',
      'Recording': 'CSV, one row per ping',
      'Supported OS': 'Windows 10/11 (x64), macOS, Linux (Debian/Ubuntu)'
    },
    downloads: [
      { name: 'Windows Setup (.exe)', file: 'SonarViewer_Setup.exe', size: '47.6 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/SonarViewer_Setup.exe' },
      { name: 'macOS App (.zip)', file: 'sonarviewer-macos-app.zip', size: '36.0 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/sonarviewer-macos-app.zip' },
      { name: 'Linux Deb (.zip)', file: 'sonarviewer-linux-deb.zip', size: '76.2 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/sonarviewer-linux-deb.zip' }
    ],
    releaseNotes: [
      'Network discovery of Ping360 sonars and manual IP connection',
      'Live polar sweep with range, gain, step angle, sector and palette controls',
      'CSV recording with raw samples, and screenshots',
      'Builds for Windows, macOS and Linux'
    ],
    dlTags: ['Windows', 'macOS', 'Linux'],
    docId: 'sonar-manual'
  },
  {
    id: 'ai-embedded-studio',
    name: 'AI Embedded Studio',
    tagline: 'Lightweight Code Editor in the Style of VS Code',
    shortDesc: 'A small desktop code editor with a file explorer, tabs, syntax highlighting, a built-in terminal and one-click run for Python, C and C++.',
    keyCapability: 'Open a folder, edit files in tabs, and run Python or compile and run C/C++ from the editor.',
    category: 'Developer Tools',
    version: 'v1.0.0',
    badge: 'Early Preview',
    image: aiStudioMain,
    gallery: [aiStudioMain],
    overview: 'AI Embedded Studio is a lightweight code editor for Windows, laid out like VS Code: activity bar, file explorer, tabbed editor, output panel and terminal. It highlights Python, C, C++, Arduino (.ino), Java and JavaScript/TypeScript, suggests words as you type, and remembers your open files and layout. Press Run to run a Python file, or to compile and run a C or C++ file with gcc or g++. This is an early preview: the AI chat, serial monitor and board upload items in the menus are placeholders for later versions.',
    features: [
      'File explorer with create, rename and delete, and tabbed editing',
      'Syntax highlighting for Python, C, C++, Arduino, Java and JavaScript/TypeScript',
      'Word completion as you type, and search',
      'Run Python files; compile and run C and C++ with gcc or g++ (needs a compiler on PATH)',
      'Built-in terminal and output panel',
      'Light and dark themes; remembers open files, recent folders and panel sizes'
    ],
    applications: [
      'Quick edits and small scripts without a heavy IDE',
      'Learning Python, C and C++'
    ],
    techSpecs: {
      'Built with': 'Python and Tkinter',
      'Run support': 'Python; C/C++ through gcc/g++ on PATH',
      'Not yet available': 'AI chat, serial monitor, board upload',
      'Supported OS': 'Windows 10/11 (x64), single .exe, no install'
    },
    downloads: [
      { name: 'Windows Standalone Executable (.exe)', file: 'AI_Embedded_Studio.exe', size: '10.1 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/AI_Embedded_Studio.exe' }
    ],
    releaseNotes: [
      'VS Code-style layout with explorer, tabs, output panel and terminal',
      'Syntax highlighting and word completion',
      'Run Python, and compile and run C/C++',
      'Single portable .exe'
    ],
    dlTags: ['Windows 10/11 x64', 'Portable .exe', 'Early preview'],
    docId: 'ai-studio-intro'
  },
  {
    id: 'nfyndown',
    name: 'NfynDown',
    tagline: 'Video and Audio Downloader for Windows',
    shortDesc: 'Paste a link, pick the quality, and save a video as MP4 or its audio as MP3. Handles single links, batches and trimmed clips.',
    keyCapability: 'yt-dlp downloads with a simple interface: quality choice, MP3 audio, start and end times, batch queue and history.',
    category: 'Desktop Utility Software',
    version: 'v1.0.0',
    badge: 'Utility',
    image: nfyndownMain,
    gallery: [nfyndownMain, nfyndownSettings, nfyndownSplash],
    overview: 'NfynDown is a desktop downloader built on yt-dlp and FFmpeg. Paste a link from YouTube, Instagram, Facebook, TikTok or X, press Analyze to see the title, thumbnail, length and available qualities, then save it as an MP4 video or an MP3 audio file. You can download just part of a video by setting a start and end time, queue several links as a batch, and look back through your download history. For posts that need you to be signed in, it can use cookies from Chrome, Edge or Firefox, or a cookies.txt file you import. Download only content you have the right to save.',
    features: [
      'Analyze a link to see its title, thumbnail, length and available qualities',
      'Save as MP4 video at the quality you pick, or as MP3 audio',
      'Download part of a video with a start and end time',
      'Batch queue for several links, and a searchable download history',
      'Uses your browser’s cookies (Chrome, Edge, Firefox) or an imported cookies.txt for posts that need sign-in',
      'Four colour themes; FFmpeg included or installed automatically'
    ],
    applications: [
      'Saving your own uploads or freely licensed videos for offline viewing',
      'Keeping just the audio of a lecture or talk',
      'Cutting a short clip from a longer video'
    ],
    techSpecs: {
      'Built with': 'Python, pywebview, yt-dlp',
      'Formats': 'MP4 video, MP3 audio, images',
      'Media engine': 'FFmpeg (bundled)',
      'Supported OS': 'Windows 10/11 (x64), single .exe, no install'
    },
    downloads: [
      { name: 'Windows Standalone Executable (.exe)', file: 'NfynDown.exe', size: '54.2 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/NfynDown.exe' }
    ],
    releaseNotes: [
      'Link analysis with quality choice',
      'MP4 video and MP3 audio, with optional start and end times',
      'Batch queue and download history',
      'Browser cookies or imported cookies.txt for sign-in-only posts'
    ],
    dlTags: ['Windows 10/11 x64', 'Portable .exe', 'No Install'],
    docId: 'nfyndown-manual'
  },
  {
    id: 'nfyniq-music',
    name: 'NfyniQ Music',
    tagline: 'Music Player with Synced Lyrics and Playlists',
    shortDesc: 'Search and play music, sing along with synced lyrics, build playlists, and save songs to play offline.',
    keyCapability: 'Search and stream, line-by-line synced lyrics with tap-to-seek, playlists, offline downloads and a sleep timer.',
    category: 'Audio & Media',
    version: 'v1.0.0',
    badge: 'Desktop Player',
    image: musicMain,
    gallery: [musicMain, musicSearch, musicSetup],
    overview: 'NfyniQ Music (Youtify) is a music player for Windows. Pick your languages when you first open it and the Home screen fills with artists and songs to match. Search for any song, play it, and open the lyrics view to follow along line by line; tap a line to jump to it. Like songs to collect them in Favorites, make your own playlists, and download tracks to play without an internet connection. When the queue runs out it adds similar songs, and a sleep timer stops playback when you want.',
    features: [
      'Search with suggestions and recently played history',
      'Synced lyrics (from LRCLIB) that follow the song; tap a line to jump to it',
      'Favorites and your own playlists, with shuffle and repeat',
      'Download tracks to play offline',
      'Home screen tuned to the languages you choose (Tamil, English, Hindi, Telugu, Malayalam, Korean and more)',
      'Up Next queue that keeps going with similar songs',
      'Sleep timer and listening insights (top artists and songs)'
    ],
    applications: [
      'Everyday listening on a Windows PC',
      'Singing along with synced lyrics',
      'Keeping favourite songs for offline listening'
    ],
    techSpecs: {
      'Built with': 'Flutter (Windows desktop), Riverpod',
      'Playback': 'media_kit (libmpv)',
      'Lyrics': 'LRCLIB',
      'Supported OS': 'Windows 10/11 (x64)'
    },
    downloads: [
      { name: 'Windows Setup Installer (.exe)', file: 'NfyniQ_Music_Setup.exe', size: '34.6 MB', path: 'https://github.com/Jerfynn/NfyniQ/releases/download/v1.0.0/NfyniQ_Music_Setup.exe' }
    ],
    releaseNotes: [
      'Search, playback and an Up Next queue',
      'Synced lyrics with tap-to-seek',
      'Favorites, playlists and offline downloads',
      'Sleep timer and listening insights'
    ],
    dlTags: ['Windows 10/11 x64', 'Installer'],
    docId: 'youtify-manual'
  }
];
