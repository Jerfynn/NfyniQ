import React, { useState, useEffect } from 'react';
import { productsData } from '../data/productsData';
import { Download, Search, CheckCircle, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

// FUTURISTIC & HIGH-PERFORMANCE DOWNLOADS HUB
export const Downloads = () => {
  const [selectedOS, setSelectedOS] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedChangelog, setSelectedChangelog] = useState(null);
  const [focusId, setFocusId] = useState(null);

  // Arriving from a product's quick-download button: scroll to that product
  useEffect(() => {
    const id = sessionStorage.getItem('dl-focus');
    if (!id) return;
    sessionStorage.removeItem('dl-focus');
    setFocusId(id);
    const t = setTimeout(() => {
      const el = document.getElementById(`dl-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 350);
    const t2 = setTimeout(() => setFocusId(null), 2600);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);

  const filteredProducts = productsData.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(search.toLowerCase()) || 
                          prod.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
                          prod.category.toLowerCase().includes(search.toLowerCase());
    
    if (selectedOS === 'All') return matchesSearch;
    if (selectedOS === 'Windows') {
      return matchesSearch && prod.downloads.some(d => d.name.toLowerCase().includes('windows'));
    }
    if (selectedOS === 'macOS') {
      return matchesSearch && prod.downloads.some(d => d.name.toLowerCase().includes('macos'));
    }
    if (selectedOS === 'Linux') {
      return matchesSearch && prod.downloads.some(d => d.name.toLowerCase().includes('linux'));
    }
    if (selectedOS === 'Android') {
      return matchesSearch && prod.downloads.some(d => d.name.toLowerCase().includes('android'));
    }
    return matchesSearch;
  });


  return (
    <div className="page-container dl-page-wrapper">
      {/* Top Breadcrumb */}
      <div className="page-top-nav-bar">
        <button 
          className="inpage-back-btn" 
          onClick={() => window.dispatchEvent(new CustomEvent('nav-to-tab', { detail: 'home' }))}
        >
          <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} />
          <span>Back to Home</span>
        </button>
        <div className="page-nav-crumbs">
          <span>NfyniQ</span> / <span className="active-crumb">Downloads Hub</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="page-header-block" style={{ margin: '0 auto 2.5rem' }}>
        <div className="section-badge" style={{ background: 'var(--surface-2)', color: 'var(--teal)', borderColor: 'var(--border)' }}>
          Release Hub
        </div>
        <h1 className="page-title">Downloads</h1>
        <p className="page-subtitle">
          Installers, apps and manuals for every NfyniQ product, for Windows, Android, macOS and Linux.
        </p>
      </div>

      {/* Interactive Filter & Search Controls */}
      <div className="dl-controls-bar">
        <div className="dl-os-pills">
          {['All', 'Windows', 'Android', 'macOS', 'Linux'].map((os) => (
            <button
              key={os}
              className={`dl-os-pill-btn ${selectedOS === os ? 'active' : ''}`}
              onClick={() => setSelectedOS(os)}
            >
              <span>{os === 'All' ? 'All Platforms' : os}</span>
            </button>
          ))}
        </div>

        <div className="dl-search-box-wrap">
          <Search size={15} className="dl-search-ico" />
          <input
            type="text"
            className="dl-search-field"
            placeholder="Search software or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Modern Downloads Grid */}
      <div className="dl-cards-grid">
        {filteredProducts.map((prod) => (
          <div key={prod.id} id={`dl-${prod.id}`} className={`dl-software-card ${focusId === prod.id ? 'dl-focus' : ''}`}>
            {/* Card Media Header */}
            <div className="dl-card-banner">
              <img src={prod.image} alt={prod.name} className="dl-banner-img" />
              <div className="dl-banner-overlay"></div>
              <div className="dl-banner-badges">
                <span className="dl-badge-category">{prod.category}</span>
                <span className="dl-badge-version">{prod.version}</span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="dl-card-content">
              <div className="dl-card-header-row">
                <h3 className="dl-software-title">{prod.name}</h3>
                {prod.isNew && (
                  <span className="dl-clean-badge dl-new-badge">
                    <Sparkles size={13} />
                    <span>New</span>
                  </span>
                )}
              </div>

              <p className="dl-software-desc">{prod.shortDesc}</p>

              {/* Security & Build Specs */}
              <div className="dl-specs-tags-row">
                {(prod.dlTags || []).map(tag => (
                  <span key={tag} className="dl-spec-tag">{tag}</span>
                ))}
              </div>

              {/* Direct Platform Download Buttons */}
              <div className="dl-platform-list">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <span className="dl-section-label">Compiled Packages</span>
                  {prod.releaseNotes && (
                    <button 
                      className="dl-changelog-trigger-btn"
                      onClick={() => setSelectedChangelog(prod)}
                    >
                      <Sparkles size={11} /> What's New in {prod.version}
                    </button>
                  )}
                </div>

                {prod.downloads.map((dl, idx) => (
                  <React.Fragment key={idx}>
                  <a
                    href={dl.path}
                    className="dl-direct-package-btn"
                  >
                    <div className="dl-pkg-info">
                      <Download size={15} className="dl-pkg-ico" />
                      <div className="dl-pkg-names">
                        <span className="dl-pkg-platform">{dl.name}</span>
                        <span className="dl-pkg-filename">{dl.file}</span>
                      </div>
                    </div>
                    <span className="dl-pkg-size">{dl.size}</span>
                  </a>
                  </React.Fragment>
                ))}

                {prod.previousVersions && prod.previousVersions.length > 0 && (
                  <details className="dl-older-versions">
                    <summary>Older versions</summary>
                    {prod.previousVersions.map((pv) => (
                      <div key={pv.version} className="dl-older-version">
                        <span className="dl-section-label">Version {pv.version}{pv.date ? ` · ${pv.date}` : ''}</span>
                        {pv.downloads.map((dl) => (
                          <a key={dl.file} href={dl.path} className="dl-direct-package-btn">
                            <div className="dl-pkg-info">
                              <Download size={15} className="dl-pkg-ico" />
                              <div className="dl-pkg-names">
                                <span className="dl-pkg-platform">{dl.name}</span>
                                <span className="dl-pkg-filename">{dl.file}</span>
                              </div>
                            </div>
                            <span className="dl-pkg-size">{dl.size}</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </details>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="dl-card-bottom-actions">
                <button
                  className="dl-doc-link-btn"
                  onClick={() => {
                    sessionStorage.setItem('active-doc-topic', prod.docId);
                    window.dispatchEvent(new CustomEvent('nav-to-tab', { detail: 'documentation' }));
                  }}
                >
                  <BookOpen size={14} />
                  <span>Read User Manual</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Release Notes / What's New Modal */}
      {selectedChangelog && (
        <div className="product-modal-backdrop" onClick={() => setSelectedChangelog(null)}>
          <div className="product-modal-content changelog-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="product-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} style={{ color: 'var(--teal)' }} />
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                  {selectedChangelog.name} — Release Notes
                </h3>
              </div>
              <button className="product-modal-close" onClick={() => setSelectedChangelog(null)}>
                ✕
              </button>
            </div>
            <div style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', alignItems: 'center' }}>
                <span className="dl-badge-version">{selectedChangelog.version} Stable</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Production Release Build</span>
              </div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Key Highlights & Enhancements:
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selectedChangelog.releaseNotes?.map((note, nIdx) => (
                  <li key={nIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle size={15} style={{ color: 'var(--success)', flexShrink: 0, marginTop: '2px' }} />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <button 
                className="btn-primary-accent" 
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setSelectedChangelog(null)}
              >
                <span>Close Release Notes</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// MODERN DOCUMENTATION PAGE (Supports multiple software products)
export const Documentation = () => {
  const [search, setSearch] = useState('');
  const [activeTopic, setActiveTopic] = useState('nfyniqcut-manual');

  useEffect(() => {
    const savedTopic = sessionStorage.getItem('active-doc-topic');
    if (savedTopic) {
      setActiveTopic(savedTopic);
      sessionStorage.removeItem('active-doc-topic');
    }
  }, []);

  const docTopics = [
    // NfyniQCUT
    { id: 'nfyniqcut-manual', label: 'NfyniQCUT: Getting Started', category: 'NfyniQCUT' },
    { id: 'nfyniqcut-shortcuts', label: 'Keyboard Shortcuts', category: 'NfyniQCUT' },

    // RoboSim Studio
    { id: 'robosim-manual', label: 'RoboSim Studio: Getting Started', category: 'RoboSim Studio' },
    { id: 'robosim-code', label: 'Controller Code (Lua)', category: 'RoboSim Studio' },
    { id: 'robosim-electronics', label: 'Electronics & ESP32 Firmware', category: 'RoboSim Studio' },

    // NfyniQ SmartBMS and NfyniQ Cam
    { id: 'smartbms-manual', label: 'NfyniQ SmartBMS User Manual', category: 'NfyniQ SmartBMS' },
    { id: 'nfyniqcam-manual', label: 'NfyniQ Cam User Manual', category: 'NfyniQ Cam' },

    // NfyniQ Chat
    { id: 'nfyniq-chat-manual', label: 'NfyniQ Chat User Manual', category: 'NfyniQ Chat' },
    { id: 'nfyniq-chat-phones', label: 'Phones (Android & iPhone)', category: 'NfyniQ Chat' },
    { id: 'nfyniq-chat-network', label: 'Network & Firewall Setup', category: 'NfyniQ Chat' },

    // Smart Reminder Assistant
    { id: 'smart-reminder-manual', label: 'Smart Reminder User Manual', category: 'Smart Reminder Assistant' },

    // GliderView and SSH Remote Studio
    { id: 'gliderview-manual', label: 'GliderView User Manual', category: 'GliderView' },
    { id: 'sshstudio-manual', label: 'SSH Remote Studio User Manual', category: 'SSH Remote Studio' },

    // Sonar Viewer / Ping Viewer
    { id: 'sonar-manual', label: 'Sonar Viewer User Manual', category: 'Sonar Viewer' },

    // AI Embedded Studio
    { id: 'ai-studio-intro', label: 'AI Embedded Studio Guide', category: 'AI Embedded Studio' },

    // NfynDown
    { id: 'nfyndown-manual', label: 'NfynDown User Manual', category: 'NfynDown' },

    // NfyniQ Music
    { id: 'youtify-manual', label: 'NfyniQ Music User Manual', category: 'NfyniQ Music' }
  ];

  const filteredTopics = docTopics.filter(t => 
    t.label.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const renderDocContent = () => {
    switch (activeTopic) {
      // ==========================================
      // SONAR VIEWER / PING VIEWER MANUALS
      // ==========================================
      case 'robosim-manual':
        return (
          <>
            <h3 className="doc-section-title">RoboSim Studio 1.2 — Getting Started</h3>
            <p>RoboSim Studio is a robot simulation workbench for Windows. Build a scene, add robots, fit sensors, plan routes and run them in physics simulations of land, water and air. Program them in Lua, or in ESP32 firmware on a simulated electronics bench.</p>
            <p><a href={`${import.meta.env.BASE_URL}manuals/RoboSim_Studio_1.2_User_Manual.pdf`} target="_blank" rel="noopener noreferrer"><strong>Open the complete user manual (PDF, 44 pages)</strong></a></p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Install</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Run <code>RoboSimStudio-1.2-Setup.exe</code> and follow the wizard, or unzip <code>RoboSimStudio-1.2-win64-portable.zip</code> and run <code>RoboSimStudio.exe</code> without installing. It needs 64-bit Windows 10 or 11 and OpenGL 3.3 graphics.</li>
              <li>If Windows shows “Windows protected your PC”, click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
              <li>Start it from the Start menu, the desktop, or by double-clicking a <code>.rsim</code> project. Your files are kept in <code>Documents\RoboSim</code>.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Scenes and robots</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Land</strong> — flat ground with obstacles: rover and quadcopter.</li>
              <li><strong>Sea</strong> — 30 m deep with waves and current: surface vehicle, AUV and quadcopter.</li>
              <li><strong>Pond</strong> — 40 × 30 m fresh-water basin, 2.5 m deep: surface vehicle, AUV and quadcopter.</li>
              <li><strong>Warehouse</strong> — indoors with racks and pallets, no GPS: warehouse robot and forklift (wheel odometry for navigation).</li>
              <li><strong>Harbour</strong> — quay, pier, moored ships, channel buoys, containers and a crane.</li>
              <li><strong>Deep ocean</strong> — 400 m deep with swell, a strong surface current and a thermocline.</li>
              <li><strong>City</strong> — crossroads, buildings, parked cars, crossings and street lamps.</li>
            </ul>
            <p>Ten vehicles: rover, surface vehicle, AUV, quadcopter, warehouse robot, forklift, car, Otter USV, rudder boat and underwater glider. Each has its own physics, starter code and keyboard keys.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Your first run</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>On the Welcome tab, open an example (for instance <em>Rover obstacle course</em>), or add a robot from the Robots view.</li>
              <li>Fit sensors from the Components view — the starter code for a rover needs a GPS and an IMU.</li>
              <li>Plan a route in the Missions view: click on the map to drop waypoints, Esc to finish.</li>
              <li>Press <kbd>F5</kbd> to run, <kbd>F6</kbd> to pause and <kbd>Shift</kbd>+<kbd>F5</kbd> to stop and reset.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>4. Driving by hand</h4>
            <p>In Properties › Control set <strong>Driven by</strong> to <strong>Keyboard</strong>, press <kbd>F5</kbd> and click the 3D view. W A S D drives; hold <kbd>Shift</kbd> for full power. A quadcopter needs an IMU fitted to fly by hand.</p>
          </>
        );

      case 'robosim-electronics':
        return (
          <>
            <h3 className="doc-section-title">RoboSim Studio — Electronics &amp; ESP32 Firmware</h3>
            <p>New in 1.2. Every vehicle has an electronics bench (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd>) with an ESP32 DevKit V1 and 17 parts: LiPo battery, buck converter, AMS1117, ESC + thruster, servo, TB6612 motor driver, MPU-6050, QMC5883L, MS5837-30BA, NEO-6M GPS, INA219, HC-SR04, leak sensor, LED, resistor, button and potentiometer.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Wire it</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Drag pins together to wire them. ESCs, servos and motor drivers link to the vehicle’s actuators; sensor modules link to its sensors.</li>
              <li>The PROBLEMS tab runs an electrical rules check from a DC solution of the circuit: unpowered or over-voltage parts, 5 V on 3.3 V pins, shorts, missing common ground, swapped SDA/SCL, I2C address conflicts and more.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Write the firmware</h4>
            <p>Open <code>firmware.ino</code> with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>. It is Arduino-ESP32 C++ running on two simulated cores with FreeRTOS: tasks pinned to cores, priorities, delays, semaphores, mutexes, queues, notifications and interrupts. LEDC PWM, ESP32Servo, Wire, Serial, analogRead and pulseIn are supported. A crash prints a Guru Meditation with the line number and reboots, like the real chip.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Run it</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Set <strong>Driven by</strong> to <strong>Firmware (ESP32)</strong> and press Run. The firmware reads the simulated sensors through the device models and drives the vehicle through its ESCs.</li>
              <li>Watch the SERIAL MONITOR, decoded I2C/UART traffic in BUS, and GPIO levels and PWM pulses in LOGIC. Hover a pin for its live voltage.</li>
              <li>Try the examples: ESP32 AUV (five ESCs, IMU, compass, depth, GPS, leak sensor; dives to 1.5 m and cruises) and ESP32 Rover (TB6612 and HC-SR04; avoids walls).</li>
            </ul>
            <p>Export a whole vehicle (design, sensors, electronics and firmware) as one <code>.rsvpkg</code> package to share it.</p>
          </>
        );

      case 'nfyniqcut-manual':
        return (
          <>
            <h3 className="doc-section-title">NfyniQCUT 0.1 — Getting Started</h3>
            <p>NfyniQCUT is a free video editor for Windows. Every feature is free.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Install</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Run <code>NfyniQCUT-0.1.0-setup.exe</code> and choose where to install it. FFmpeg is included.</li>
              <li>If Windows shows “Windows protected your PC”, click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Your first edit</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Click <strong>New Project</strong>, name it and pick a frame size (16:9, 9:16, 1:1, 4:5 or 4K) and frame rate.</li>
              <li>Import video, photos and audio with <strong>Import</strong> (<kbd>Ctrl</kbd>+<kbd>I</kbd>) or drag them in from Explorer.</li>
              <li>Double-click a media item, or drag it, to put it on the timeline. Drag clips to move them, drag their edges to trim, press <kbd>S</kbd> to split.</li>
              <li>Select a clip to change it in Properties: position, scale, rotation, opacity, colour, speed and volume. Click the ◆ next to a value to keyframe it.</li>
              <li>Add titles from the Text tab (or press <kbd>T</kbd>), and effects, animations, filter looks and transitions from their tabs.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Sound</h4>
            <p>Audio clips show their waveform. Open the <strong>Mixer</strong> (<kbd>M</kbd>) for per-track volume, pan, mute and solo with live meters, plus a master fader.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>4. Export</h4>
            <p>Press <strong>Export</strong> (<kbd>Ctrl</kbd>+<kbd>E</kbd>) to make an MP4 (H.264 + AAC). In Auto mode it uses NVENC, Quick Sync or AMF when your graphics card has them, then Media Foundation.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>5. Projects</h4>
            <p>Projects are saved as <code>.nqproj</code> files, with unlimited undo while you work. <strong>File → Share Project</strong> makes one <code>.nqpack</code> file with the project and all its media, so someone else can open your edit.</p>
          </>
        );

      case 'nfyniqcut-shortcuts':
        return (
          <>
            <h3 className="doc-section-title">NfyniQCUT — Keyboard Shortcuts</h3>
            <p>Press <kbd>F1</kbd> in the app to see this list.</p>
            <pre className="doc-code-block">{`Space            Play / pause
S                Split at playhead
Delete           Delete selected clip
Shift+Del        Ripple delete
Left / Right     Previous / next frame (Shift = 1 second)
Home             Go to start
Ctrl+Z / Ctrl+Y  Undo / redo
Ctrl+S           Save (Ctrl+Shift+S = save as)
Ctrl+O           Open project
Ctrl+I           Import media
Ctrl+E           Export
Ctrl+D           Duplicate selection
Ctrl+C / X / V   Copy / cut / paste at playhead
Ctrl+Shift+V     Paste insert
Ctrl+A           Select all clips
R                Toggle ripple edit mode
T                Add text at playhead
N                Toggle snapping
M                Toggle audio mixer
Ctrl+wheel       Zoom timeline
Shift+wheel      Scroll timeline`}</pre>
          </>
        );

      case 'smartbms-manual':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ SmartBMS — User Manual</h3>
            <p>NfyniQ SmartBMS reads and configures lithium battery BMS boards over Bluetooth Low Energy.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Install</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>NfyniQ-SmartBMS-1.0.1.apk</code> on your phone (Android 8.0 or newer) and open it. If you installed version 1.0.0, uninstall it first. Allow installs from your browser if Android asks.</li>
              <li>Open the app and tap <strong>Allow Bluetooth access</strong>. Turn on Bluetooth (and Location on older Android versions).</li>
            </ol>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Connect</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Keep the phone within a few metres of the battery. Batteries appear in the list as they are found; <strong>Batteries only</strong> hides other Bluetooth devices.</li>
              <li>Tap a battery. The app tries JBD, Daly, JK and Webber protocols and keeps the one that answers. You can also choose the BMS type yourself.</li>
              <li>No battery at hand? Tap <strong>Demo</strong> for a simulated 16S LiFePO4 pack.</li>
            </ul>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Screens</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Status:</strong> state of charge, voltage, current, power, remaining capacity, switches, cell voltages, balancing and temperatures.</li>
              <li><strong>Charts:</strong> voltage, current, state of charge, cell spread and temperature over 5 minutes, 30 minutes, 2 hours or the whole session.</li>
              <li><strong>Settings:</strong> protection limits. Tap <strong>Read from BMS</strong>, then <strong>Unlock to edit</strong> with your PIN (default <code>1234</code>). Values are range-checked before they are written.</li>
              <li><strong>More:</strong> alarm history, the raw data console, CSV log files and app settings.</li>
            </ul>
            <p>Change protection limits only if you know what your cells and wiring can take.</p>
          </>
        );

      case 'nfyniqcam-manual':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ Cam — User Manual</h3>
            <p>NfyniQ Cam runs on the Skydroid G20 ground controller and controls a PTZ camera over the Skydroid radio link.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Network</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>The Skydroid link uses the <code>192.168.144.x</code> network, so give the camera an address there (for example <code>192.168.144.68</code>), avoiding <code>.10</code>–<code>.12</code>, which the link units use.</li>
              <li>Connect the camera to the air unit’s Ethernet port and power both.</li>
            </ul>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Install</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Copy <code>NfyniQ-Cam-1.0.1.apk</code> to the G20 and install it. If version 1.0.0 is installed, uninstall it first.</li>
              <li>Open the app, tap <strong>SETTINGS</strong>, choose the camera model and check the IP address, then <strong>SAVE</strong>. The start screen shows when the link, ONVIF and video are up.</li>
            </ol>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Use</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Swipe on the video to pan and tilt; use the <strong>ZOOM</strong> rocker, the G20 sticks and buttons, or a USB or Bluetooth gamepad.</li>
              <li><strong>PRESETS</strong> saves and recalls positions; <strong>START PATROL</strong> visits them in turn. Any swipe stops the patrol.</li>
              <li><strong>TRACK</strong>, then draw a box around a target, and the camera keeps it centred.</li>
              <li><strong>PHOTO</strong> and <strong>REC</strong> save to Pictures/NfyniQCam and Movies/NfyniQCam, named by date and time.</li>
              <li>The <strong>SHARE</strong> tab in Settings shows the address to watch the live video from a laptop on the G20 hotspot.</li>
            </ul>
          </>
        );

      case 'gliderview-manual':
        return (
          <>
            <h3 className="doc-section-title">GliderView — User Manual</h3>
            <p>GliderView shows live telemetry from an underwater glider received over a serial port.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Install</h4>
            <p>Run <code>GliderView_Setup_v1.0.0.exe</code>. If SmartScreen appears, click <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Telemetry format</h4>
            <p>Send ten values per line: roll, pitch, yaw, depth, temperature, pressure, battery voltage, battery current, state of charge and state of health. CSV is recommended:</p>
            <pre className="doc-code-block">{`12.42,-5.21,184.73,42.7,18.4,5.18,14.82,1.25,85.0,98.2`}</pre>
            <p>JSON (<code>{'{"roll": 12.42, "pitch": -5.21, ...}'}</code>) and tagged values (<code>R:12.42,P:-5.21,Y:184.73,...</code>) also work.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Tabs</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>3D View</strong> and <strong>Map View</strong>: the glider’s attitude and position.</li>
              <li><strong>Analytics</strong> and <strong>Depth Control</strong>: telemetry plots and depth.</li>
              <li><strong>Cycle Config</strong> and <strong>Dive History</strong>: the dive cycle and power use per cycle, with <strong>Export to CSV</strong>.</li>
              <li><strong>Settings</strong>: the serial port and the raw data monitor.</li>
            </ul>
          </>
        );

      case 'sshstudio-manual':
        return (
          <>
            <h3 className="doc-section-title">SSH Remote Studio — User Manual</h3>
            <p>SSH Remote Studio is a workspace for Linux boards such as the NVIDIA Jetson and Raspberry Pi, over one SSH connection.</p>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>1. Connect</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Run <code>SSH-Remote-Studio-3.0.0.exe</code>. There is nothing to install.</li>
              <li>Enter the board’s IP address, port (22) and username, and sign in with a password or an SSH key. Tick <strong>Save this device</strong> to keep it in the list; passwords are never saved.</li>
            </ol>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>2. Work on the board</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Explorer:</strong> browse files, create, upload and download files and folders, and bookmark folders. <kbd>Ctrl</kbd>+<kbd>P</kbd> opens a file by name.</li>
              <li><strong>Editor:</strong> syntax highlighting, find and replace; <strong>Save</strong> writes straight to the board, with an optional <code>.bak</code> backup.</li>
              <li><strong>Terminal:</strong> open as many terminal tabs as you need.</li>
              <li><strong>Archives:</strong> compress or extract zip and tar files on the board itself.</li>
              <li><strong>Search:</strong> search inside files across a folder.</li>
            </ul>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>3. Watch the board</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Services:</strong> start, stop and check systemd services.</li>
              <li><strong>Logs:</strong> follow a service’s journal or a log file.</li>
              <li><strong>Monitor:</strong> CPU, memory, swap and temperatures, plus <code>tegrastats</code> on a Jetson.</li>
            </ul>
          </>
        );

      case 'robosim-code':
        return (
          <>
            <h3 className="doc-section-title">RoboSim Studio — Controller Code (Lua)</h3>
            <p>On <strong>Code</strong>, each robot runs its own <code>controller.lua</code>. RoboSim calls <code>loop(dt)</code> at the robot’s control rate (20 Hz by default, 100 Hz for the quadcopter). The code only knows what the robot’s sensors report.</p>
            <pre className="doc-code-block">{`function setup()            -- once, when you press Run
  print("Hello from " .. robot.name)
end

function loop(dt)           -- at the control rate
  local gps = sensor("GPS") -- nil if not fitted
  if gps and gps.fix then
    actuators.left, actuators.right = 0.5, 0.5
  end
end`}</pre>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: '700' }}>Actuator names</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Rover:</strong> left, right (−1 to 1)</li>
              <li><strong>Surface vehicle:</strong> port, starboard (−1 to 1)</li>
              <li><strong>AUV:</strong> stern, heave_fore, heave_aft, sway_fore, sway_aft (−1 to 1)</li>
              <li><strong>Quadcopter:</strong> front_left, front_right, rear_left, rear_right (0 to 1)</li>
            </ul>
            <p>Thruster robots can use <code>{'allocate{surge, sway, heave, yaw}'}</code> to mix commands onto any thruster layout. Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> to check code for errors without running. The full programming interface is in chapter 5 of the PDF manual.</p>
          </>
        );

      case 'nfyniq-chat-manual':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ Chat 2.2 — User Manual</h3>
            <p>NfyniQ Chat lets everyone on the same Wi-Fi or wired network message, share files and share screens. It needs no internet connection and no account — everything travels directly between devices on your network.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>1. Install on Windows</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>NfyniQ-Chat-Setup-2.2.0.exe</code> from the Downloads page and run it.</li>
              <li>If Windows shows <strong>“Windows protected your PC”</strong>, click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
              <li>On first launch Windows asks about the firewall. Tick <strong>Private networks</strong> and click <strong>Allow</strong>.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>2. Getting started</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Type your name once. Everyone else on the network with the app open appears in your list, with a green dot when online.</li>
              <li><strong>Everyone</strong> is a room for the whole network. Click a person to chat one-to-one, or create a <strong>group</strong> for a team.</li>
              <li>Chats between computers are <strong>end-to-end encrypted</strong> — the lock next to a name confirms it.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>3. Sharing</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Files and folders:</strong> drag them into a chat or click the paperclip. Any size works; progress shows on the bubble.</li>
              <li><strong>Screenshots:</strong> copy one and press <kbd>Ctrl</kbd>+<kbd>V</kbd> in the message box.</li>
              <li><strong>Voice messages:</strong> tap the microphone button to record and send a voice note.</li>
              <li><strong>Screen sharing:</strong> click the screen icon at the top of a chat. A red bar shows while you’re sharing; click <strong>Stop</strong> to end.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>4. Urgent alerts</h4>
            <p>For things that can’t wait — “pressure test starting, clear the bay” — send an <strong>urgent alert</strong>. It fills the recipient’s screen until they tap <strong>Got it</strong>. Use it sparingly.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>5. Everyday features</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Hover or long-press a message to <strong>reply</strong>, <strong>react</strong>, <strong>forward</strong>, <strong>pin</strong>, <strong>edit</strong> or delete it.</li>
              <li><kbd>Ctrl</kbd>+<kbd>K</kbd> searches chats and messages. Wrap code in triple backticks to format it.</li>
              <li>The moon/sun button switches light and dark themes.</li>
            </ul>
          </>
        );

      case 'nfyniq-chat-phones':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ Chat — Phones</h3>
            <p>Phones join NfyniQ Chat through a PC that’s running it on the same Wi-Fi. There are two ways to use a phone:</p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Link your own phone</strong> — use NfyniQ on the phone <em>as yourself</em>, with the same chats, history and groups as your PC, kept in sync.</li>
              <li><strong>Invite someone new</strong> — for a person without a computer. They pick their own name and join as a separate person. Their messages wait on the PC until their phone picks them up.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Android</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>NfyniQ-Chat-2.2.0.apk</code> on the phone from the Downloads page and open it.</li>
              <li>If Android asks, allow your browser to <strong>install unknown apps</strong>, then tap <strong>Install</strong>.</li>
              <li>On the PC, click the <strong>Phones</strong> icon in the sidebar. In the app, choose <strong>This is my phone</strong> and scan the QR code or type the 6-digit code.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>iPhone</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>On the PC, open <strong>Phones</strong> and point the iPhone camera at the QR code.</li>
              <li>Open the link in Safari, then tap <strong>Share → Add to Home Screen</strong>. NfyniQ now opens like an app.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Keep it safe</h4>
            <p>The link QR code and 6-digit code sign in <strong>as you</strong>, so don’t share them. The code expires after 10 minutes. You can see and unlink your phones from the same Phones panel on the PC.</p>
          </>
        );

      case 'nfyniq-chat-network':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ Chat — Network & Firewall Setup</h3>
            <p>If colleagues don’t appear in your list, work through these checks in order.</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Same network:</strong> everyone must be on the same Wi-Fi or LAN (guest networks are often isolated).</li>
              <li><strong>Private network profile:</strong> in Windows Settings → Network & internet → your Wi-Fi → set the network profile to <strong>Private</strong>.</li>
              <li><strong>Firewall:</strong> allow NfyniQ Chat on Private networks (Windows Security → Firewall → Allow an app through firewall).</li>
              <li><strong>Add by IP:</strong> some office networks block discovery between devices. Ask your colleague for the IP shown in their app and use <strong>Add someone by IP address</strong>.</li>
            </ol>
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Ports used</h4>
            <pre className="doc-code-block">{`UDP 41234   discovery beacon (finding people on the network)
TCP 50505   messages and file transfers
TCP 50600   phones (Android app / iPhone home-screen app)`}</pre>
            <p>Traffic never leaves your local network. If phones can’t connect, check that the PC allows port 50600 on Private networks and that the phone isn’t on a guest Wi-Fi.</p>
          </>
        );

      case 'smart-reminder-manual':
        return (
          <>
            <h3 className="doc-section-title">Smart Reminder Assistant — User Manual</h3>
            <p>Smart Reminder Assistant turns a quick sentence into a reminder. When it’s due, an animated companion drops in on a silk thread to tell you.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>1. Install</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>Smart-Reminder-Assistant-Setup-1.2.0.exe</code> and run it.</li>
              <li>If SmartScreen appears, click <strong>More info</strong> → <strong>Run anyway</strong>.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>2. Writing reminders</h4>
            <p>Type into the box the way you would say it, then press Enter:</p>
            <pre className="doc-code-block">{`stretch in 45 min
standup at 4:30 pm
call the supplier tomorrow at 11am
every 30 mins: eye break`}</pre>
            <p>The app works out the time, picks an icon (water, eyes, movement, meetings and more), and sets repeats for phrases like <em>every 30 mins</em>.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>3. When a reminder is due</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Your companion drops in with the reminder. Choose <strong>Done</strong>, <strong>5 min</strong> or <strong>15 min</strong> to snooze.</li>
              <li>Pick your companion — <strong>Sparky</strong>, <strong>Mochi</strong>, <strong>Weaver</strong> or <strong>Dash</strong> — plus its size, screen corner and how it arrives, in the dashboard.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>4. Running in the background</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Closing the window keeps the app running in the system tray, so reminders still fire.</li>
              <li>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> anywhere to open the reminder box.</li>
              <li>Right-click the tray icon to turn <strong>start with Windows</strong> on or off, or to quit.</li>
            </ul>
          </>
        );

      case 'sonar-manual':
        return (
          <>
            <h3 className="doc-section-title">Sonar Viewer — User Manual</h3>
            <p>Sonar Viewer is a desktop app for the <strong>Blue Robotics Ping360</strong> scanning sonar, built with Qt for Python (PySide6) and the Blue Robotics <code>brping</code> library. It shows the live polar sweep, finds obstacles and records scans to CSV.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>1. Install</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Windows:</strong> run <code>SonarViewer_Setup.exe</code>. If SmartScreen appears, click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
              <li><strong>macOS:</strong> unzip <code>sonarviewer-macos-app.zip</code> and open <code>SonarViewer.app</code>.</li>
              <li><strong>Linux:</strong> unzip <code>sonarviewer-linux-deb.zip</code> and install the <code>.deb</code> with <code>sudo apt install ./sonarviewer-1.0.0_amd64.deb</code>.</li>
              <li>Connect the Ping360 to the computer’s Ethernet port.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>2. Device Discovery & Connection</h4>
            <p>Upon launching, the <strong>Discovery Dashboard</strong> appears:</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Discovered Devices:</strong> Devices discovered via UDP network broadcast appear as clickable cards. Click <strong>Connect</strong> on any card.</li>
              <li><strong>Manual IP Connection:</strong> Enter your Sonar's IP address (e.g. <code>169.254.106.152</code>) and UDP Port (default: <code>12345</code>), then click <strong>Connect Manually</strong>.</li>
              <li><strong>Rescan:</strong> Click <strong>Rescan Network</strong> to broadcast discovery packets across the local subnet.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>3. Radar Canvas & Viewport Navigation</h4>
            <p>Once connected, the screen transitions to the high-resolution polar radar visualizer:</p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>360° Polar Display:</strong> Centered radar grid with concentric range rings showing acoustic distance in meters.</li>
              <li><strong>Cyan Sweep Needle:</strong> Bright indicator line displaying the exact real-time orientation of the sonar transducer.</li>
              <li><strong>Compass Markings:</strong> Outer cardinal (0°, 90°, 180°, 270°) and ordinal reference points.</li>
            </ul>
            <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: 'var(--surface-2)', textAlign: 'left' }}>
                    <th style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Action</th>
                    <th style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Gesture</th>
                    <th style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Zoom In / Out</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Mouse Scroll Wheel</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Zooms towards cursor location (0.5x to 5.0x).</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Pan View</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Left-Click + Drag</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Shifts the radar center across the canvas.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Reset View</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Reset Zoom/Pan</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Resets zoom to 1.0x and re-centers the display.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Clear Buffer</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Clear Scan Buffer</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Wipes historical echoes and restarts fresh scan accumulation.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>4. Sidebar Controls & Palettes</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Receiver Gain (0% – 100%):</strong> Adjusts sensitivity. Lower it in small tanks where echoes are strong.</li>
              <li><strong>Scan Range (2 m – 30 m):</strong> Sets how far out the sonar listens. Shorter ranges sweep faster.</li>
              <li><strong>Color Palettes:</strong> 5 color LUTs: <em>Amber (Classic gold), Viridis (Scientific gradient), Copper (Warm bronze), Flame (Thermal contrast), Grayscale (Monochrome)</em>.</li>
              <li><strong>Angular Resolution:</strong> Adjust step sizes: <code>0.9° (Fine/400 steps)</code>, <code>1.8° (Default/200 steps)</code>, <code>3.6° (Fast/100 steps)</code>, <code>5.4° (Very Fast)</code>, <code>7.2° (Max Speed/50 steps)</code>.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>5. Sector Sweep Configuration</h4>
            <p>Constrain the transducer to scan back and forth within a target angular window:</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Enter <strong>Start Angle</strong> (e.g. <code>45°</code>) and <strong>End Angle</strong> (e.g. <code>225°</code>).</li>
              <li>Click <strong>Set Sector</strong>. The motor will sweep between these limits, auto-reversing at boundaries.</li>
              <li><em>Reset to 360°:</em> Enter Start: <code>0°</code>, End: <code>360°</code>, and click Set Sector.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>6. Obstacle Detection & Telemetry Tracking</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Ringdown Rejection:</strong> Automatically filters out the first 8% of returns to reject transducer self-pulse ringdown.</li>
              <li><strong>Target Computation:</strong> When return density ≥ 80 (out of 255):<br />
                <code>Obstacle Distance = (Peak Sample Index / Total Samples) * Scan Range (m)</code>
              </li>
              <li><strong>Status Indicator:</strong> Displays live readings such as <code>Obstacle: 4.25m | Density: 185</code> or <code>Obstacle: Clear</code>.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>7. CSV Recording & Screenshots</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Click <strong>🔴 Record Data</strong>. The app creates a timestamped file in <code>recordings/sonar_scan_YYYYMMDD_HHMMSS.csv</code> logging Timestamp, Heading Angle, Range, Gain, Target Distance, and 400 raw acoustic return samples.</li>
              <li>The CSV opens in Excel, or in Python with pandas, MATLAB and similar tools.</li>
              <li>Click <strong>📸 Take Screenshot</strong> to save the sonar view as a PNG.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>8. Offline Simulator Mode</h4>
            <p>Click <strong>Start Local Simulator</strong> on the discovery screen to run a simulated sonar on <code>127.0.0.1</code> and try the interface without hardware.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>9. Troubleshooting & FAQ</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Connection Timeout:</strong> Ensure your Ethernet adapter is set to DHCP or configured with a Link-Local IP (e.g. <code>169.254.106.100</code>, Subnet <code>255.255.0.0</code>).</li>
              <li><strong>Slow sweep:</strong> lower the scan range (for example from 30 m to 10 m), or use a larger step angle such as 3.6° or 7.2°.</li>
            </ul>
          </>
        );

      // ==========================================
      // AI EMBEDDED STUDIO MANUALS
      // ==========================================
      case 'ai-studio-intro':
        return (
          <>
            <h3 className="doc-section-title">AI Embedded Studio — Guide</h3>
            <p>AI Embedded Studio is a lightweight code editor laid out like VS Code. This version is an early preview: you can edit and run code, while the <strong>AI</strong> and <strong>Embedded</strong> menus (AI chat, serial monitor, board upload) are placeholders for later versions.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>1. Start</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>AI_Embedded_Studio.exe</code> and run it. There is nothing to install.</li>
              <li>Open a folder from the File menu. It appears in the explorer on the left; click a file to open it in a tab.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>2. Edit</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Syntax highlighting for Python, C, C++, Arduino (<code>.ino</code>), Java and JavaScript/TypeScript.</li>
              <li>Word suggestions appear as you type.</li>
              <li>Create, rename and delete files and folders from the explorer.</li>
              <li>Switch between light and dark themes. Open files, recent folders and panel sizes are remembered.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>3. Run</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Python:</strong> runs the open file with Python.</li>
              <li><strong>C / C++:</strong> compiles with <code>gcc</code> or <code>g++</code> and runs the result. Install a compiler (for example MinGW-w64) and add it to PATH first.</li>
              <li>Choose where output goes with the run profile: the output panel, the terminal, or in the background.</li>
            </ul>
          </>
        );

      // ==========================================
      // NFYNDOWN MANUALS
      // ==========================================
      case 'nfyndown-manual':
        return (
          <>
            <h3 className="doc-section-title">NfynDown — User Manual</h3>
            <p>NfynDown is a lightweight desktop application for downloading media from popular platforms such as <strong>YouTube, Instagram, TikTok, Twitter/X, and Facebook</strong>. It provides a simple graphical interface built with pywebview and utilizes yt-dlp under the hood.</p>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Installation & First Launch</h4>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Download <code>NfynDown.exe</code> from the Downloads page and run it. There is nothing to install.</li>
              <li>Run the application — it will automatically detect and configure bundled FFmpeg/FFprobe binaries.</li>
              <li>If FFmpeg is missing, use <strong>Install FFmpeg Automatically</strong> in Settings.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Main Interface Elements</h4>
            <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: 'var(--surface-2)', textAlign: 'left' }}>
                    <th style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Section</th>
                    <th style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>URL Input (Top)</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Paste a video/post URL you wish to download.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Analyze Button</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Retrieves video title, duration, available resolutions, and thumbnail.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Format Selector</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Choose Video (MP4), Audio (MP3), or Image.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Resolution Selector</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Pick desired quality (e.g. 1080p, 720p, 480p).</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: '600' }}>Settings (⚙️)</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>Import cookies, select custom download directories, and configure themes.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>Step-by-Step Workflows</h4>
            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>1. Download a YouTube Video</h5>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Copy the YouTube video URL.</li>
              <li>Paste into URL field and click <strong>Analyze Link</strong>.</li>
              <li>Choose <strong>Video (MP4)</strong> and the quality, then click <strong>Start Download</strong>.</li>
              <li>Files save automatically to <code>%USERPROFILE%\Downloads\NfynDown</code>.</li>
            </ol>

            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>2. Download an Instagram Reel / Post</h5>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Copy the Instagram Reel or Post link.</li>
              <li>If the post needs you to be signed in, NfynDown tries your browser’s cookies. If that fails, import a <code>cookies.txt</code> file in Settings (it is stored in <code>%LOCALAPPDATA%\NfynDown</code>).</li>
              <li>Click <strong>Analyze</strong> and download.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>More</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Part of a video:</strong> set a <strong>Start Time</strong> and <strong>End Time</strong> before downloading.</li>
              <li><strong>Several links:</strong> add them to the queue and press <strong>Start Batch Download</strong>.</li>
              <li><strong>History:</strong> the History tab lists past downloads; <strong>Clear History</strong> empties it.</li>
              <li>Download only content you have the right to save.</li>
            </ul>
          </>
        );

      // ==========================================
      // NFYNIQ MUSIC (YOUTIFY) MANUALS
      // ==========================================
      case 'youtify-manual':
        return (
          <>
            <h3 className="doc-section-title">NfyniQ Music — User Manual</h3>
            <p>NfyniQ Music is a music player for Windows with synced lyrics, playlists and offline downloads.</p>
            
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>1. Getting Started & First-Time Setup</h4>
            <p>When you open <strong>NfyniQ</strong> for the first time, you will be guided through a quick 2-step setup:</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Select Music Languages:</strong> Tap one or more language chips (e.g., <em>Tamil, English, Hindi, Telugu, Malayalam, Punjabi, Korean, Spanish</em>). Your Home screen and recommendations will automatically tailor themselves to your chosen languages!</li>
              <li><strong>Choose a Username:</strong> Type your desired username and tap <strong>"Get Started"</strong> to enter the app.</li>
            </ol>
            <div style={{ borderLeft: '4px solid var(--teal)', background: 'rgba(13,148,136,0.04)', padding: '10px 15px', borderRadius: '4px', fontStyle: 'italic', marginBottom: '1rem' }}>
              <strong>TIP:</strong> You can update your language preferences or change your username anytime by tapping the <strong>Settings (⚙️)</strong> icon in the top right corner of the Home screen.
            </div>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>2. Main Navigation</h4>
            <p>NfyniQ features 3 primary navigation sections accessible from the bottom bar (on mobile/tablets) or sidebar (on laptops/desktops):</p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>🏠 Home:</strong> Your personalized hub with Quick Play tracks, language-based Top Artists & Composers, and tailored song recommendations.</li>
              <li><strong>🔍 Search:</strong> Instant search engine with live suggestions and your <strong>Recently Played</strong> listening history.</li>
              <li><strong>📚 Library:</strong> Your music collection, including <strong>Favorites</strong>, custom playlists, and <strong>Downloaded Tracks</strong> for offline playback.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>3. Music Playback & Now Playing Screen</h4>
            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>3.1 Mini Player (Bottom Bar)</h5>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Play / Pause:</strong> Tap the center Play/Pause icon.</li>
              <li><strong>Like (♥):</strong> Tap the heart icon to immediately add or remove the song from your <strong>Favorites</strong>.</li>
              <li><strong>Open Fullscreen:</strong> Tap anywhere on the track title or album cover to expand the <strong>Fullscreen Player</strong>.</li>
            </ul>

            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>3.2 Fullscreen Player Controls</h5>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Scrubbing Slider:</strong> Drag the progress slider to jump to any point in the track.</li>
              <li><strong>Previous / Next:</strong> Tap <strong>⏮</strong> to restart or go to the previous song; tap <strong>⏭</strong> to skip to the next track.</li>
              <li><strong>🔀 Shuffle Queue (Top-Left Button):</strong> Randomizes the order of songs in your current queue.</li>
              <li><strong>🔁 Repeat Track (Top-Right Button):</strong> Continuously repeats the current song.</li>
                            <li><strong>≡ Up Next Queue (Bottom-Right Button):</strong> Opens a sheet showing upcoming queued songs. Tap any song to jump straight to it.</li>
              <li><strong>⋮ More Options:</strong> Opens the song options menu (Add to Playlist, Download, View Artist, etc.).</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>4. 🎤 Live Synchronized Lyrics (Karaoke Mode)</h4>
            <p>Sing along with real-time lyrics that scroll in sync with the song:</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Open the <strong>Fullscreen Player</strong>.</li>
              <li>Tap the <strong>Microphone (🎤)</strong> icon in the top-right header.</li>
              <li>The album art will smoothly transition to <strong>Karaoke Mode</strong>:
                <ul style={{ paddingLeft: '1.25rem', marginTop: '0.25rem' }}>
                  <li>The current singing line glows in <strong>vibrant orange</strong> with larger text.</li>
                  <li>The lyrics view auto-scrolls to keep the singing line centered.</li>
                </ul>
              </li>
              <li><strong>Tap to seek:</strong> tap any lyric line to jump to that point in the song. Lyrics come from LRCLIB, so some songs have none.</li>
              <li>Tap the <strong>🎤</strong> icon again to switch back to the Album Cover view.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>5. 📁 Playlist Management System</h4>
            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>7.1 ❤️ Favorites Playlist</h5>
            <p>Built-in permanent playlist that automatically collects every song you tap <strong>Like (♥)</strong> on. It cannot be accidentally deleted.</p>
            
            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>7.2 ➕ Creating Custom Playlists</h5>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Go to the <strong>📚 Library</strong> tab.</li>
              <li>Tap the <strong>➕ (Add)</strong> button in the top header.</li>
              <li>Enter a Playlist Name (e.g., <em>Workout Energy, Late Night Chill, Tamil Hits</em>) and optional description.</li>
              <li>Tap <strong>"Create"</strong>.</li>
            </ol>

            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>7.3 Adding Songs to Playlists</h5>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Tap the <strong>⋮ (Three Dots)</strong> menu on any track anywhere in the app.</li>
              <li>Select <strong>"Add to Playlist"</strong> and pick the target playlist (or create a new one on the spot!).</li>
            </ul>

            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>7.4 Managing Playlists</h5>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Open any playlist in your Library to <strong>Play All</strong>, <strong>Shuffle Play</strong>, or use the in-playlist <strong>Search Bar</strong> to filter songs.</li>
              <li>Custom playlists can be renamed or deleted via the top-right menu.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>6. 📥 Offline Music Downloads</h4>
            <p>Listen to your favorite songs without an internet connection:</p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Tap the <strong>⋮ (Three Dots)</strong> menu on any song.</li>
              <li>Tap <strong>"Download Track"</strong>.</li>
              <li>The track will be downloaded directly to your device storage.</li>
              <li>Go to <strong>📚 Library</strong> and tap <strong>"Downloaded Tracks"</strong> to play them offline.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>7. 😴 Sleep Timer & Listening Insights</h4>
            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>9.1 Sleep Timer</h5>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Open <strong>(⚙️) Settings</strong> on the Home screen.</li>
              <li>Tap <strong>"Sleep Timer"</strong>.</li>
              <li>Select your desired duration: <em>15 Minutes, 30 Minutes, 45 Minutes, 60 Minutes, or End of Track</em>.</li>
              <li>Playback stops when the timer runs out.</li>
            </ol>

            <h5 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>9.2 Listening Insights (NfyniQ Wrapped)</h5>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>Open <strong>(⚙️) Settings</strong> on the Home screen.</li>
              <li>Tap <strong>"Listening Insights"</strong>.</li>
              <li>View your personalized music dashboard: Total Minutes Listened, Top 5 Most Played Artists, and Top 5 Most Played Songs.</li>
            </ol>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>8. 👤 Artist Profile Pages</h4>
            <p>Explore all popular hits from your favorite composers and singers:</p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li>On the <strong>Home screen</strong>, scroll horizontally through the <strong>"Top Artists & Composers"</strong> cards (customized to your languages like <em>Anirudh, A. R. Rahman, Taylor Swift, Arijit Singh</em>, etc.).</li>
              <li>Tap any artist card to open their <strong>Artist Profile Page</strong>.</li>
              <li>Tap <strong>Follow</strong> and play their popular songs.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--teal)', fontWeight: '700' }}>9. 💡 Pro Tips & Shortcuts</h4>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              <li><strong>Background audio:</strong> music keeps playing when the window is minimized.</li>
              <li><strong>Colours:</strong> the player background follows the colours of the current cover art.</li>
              <li><strong>Keeps playing:</strong> when the queue finishes, similar songs are added automatically.</li>
            </ul>
          </>
        );

      default:
        return (
          <>
            <h3 className="doc-section-title">Documentation</h3>
            <p>Select a topic from the sidebar to inspect user manuals, setup guides, and technical references for NfyniQ products.</p>
          </>
        );
    }
  };

  const categories = [...new Set(docTopics.map(t => t.category))];

  return (
    <div className="page-container doc-page-container">
      {/* Header */}
      <div className="doc-deck-header">
        <div>
          <div className="section-badge">Knowledge base</div>
          <h1 className="page-title" style={{ margin: '0.25rem 0' }}>Documentation</h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            User manuals and setup guides for every NfyniQ product.
          </p>
        </div>
      </div>

      {/* Permanently Dark Parallel Documentation Frame */}
      <div className="doc-parallel-frame">
        {/* Left Fixed Sidebar */}
        <aside className="doc-sidebar-pane">
          <div className="doc-search-box">
            <Search size={14} className="doc-search-icon" />
            <input
              type="text"
              className="doc-search-input"
              placeholder="Search topics & commands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="doc-topics-tree">
            {categories.map(cat => {
              const topics = filteredTopics.filter(t => t.category === cat);
              if (topics.length === 0) return null;
              return (
                <div key={cat} className="doc-category-group">
                  <span className="doc-cat-label">
                    {cat}
                  </span>
                  <div className="doc-cat-items">
                    {topics.map(topic => (
                      <button
                        key={topic.id}
                        className={`doc-nav-item-btn ${activeTopic === topic.id ? 'active' : ''}`}
                        onClick={() => {
                          setActiveTopic(topic.id);
                          const contentPane = document.getElementById('doc-content-pane');
                          if (contentPane) contentPane.scrollTop = 0;
                        }}
                      >
                        <span className="doc-item-indicator"></span>
                        <span className="doc-item-text">{topic.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Parallel Content Pane */}
        <section id="doc-content-pane" className="doc-content-pane">
          <div className="doc-content-article">
            {renderDocContent()}
          </div>
        </section>
      </div>
    </div>
  );
};

