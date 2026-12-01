import React from 'react';
import { Waves, Cpu, Zap, Radio, ArrowRight, CheckCircle } from 'lucide-react';
import ScopeEstimator from './ScopeEstimator';

const SolutionsPage = ({ onNavigateTab, onSelectProductById }) => {
  const solutionsList = [
    {
      id: 'marine-acoustics',
      title: 'Marine Robotics & Sonar',
      icon: <Waves size={26} className="solution-head-icon" />,
      desc: 'Software for underwater and surface vehicles: sonar viewers, ground stations, telemetry and simulation.',
      features: [
        'Live polar sweep for the Ping360 scanning sonar',
        'Obstacle detection from raw sonar returns',
        'Network discovery and control of sonar devices',
        'Raw scan logging to CSV for later analysis'
      ],
      associatedProduct: 'Sonar Viewer',
      productId: 'sonar-viewer'
    },
    {
      id: 'embedded-ai',
      title: 'Embedded Systems & Firmware',
      icon: <Cpu size={26} className="solution-head-icon" />,
      desc: 'Firmware and tools for microcontrollers such as the ESP32, STM32 and Arduino, and the sensors and actuators around them.',
      features: [
        'Sensor integration over I2C, SPI and UART',
        'Thruster, ESC and servo control',
        'FreeRTOS tasks on the ESP32',
        'Simulating firmware before it meets hardware (RoboSim Studio)'
      ],
      associatedProduct: 'RoboSim Studio',
      productId: 'robosim-studio'
    },
    {
      id: 'media-streaming',
      title: 'Media & Audio Apps',
      icon: <Zap size={26} className="solution-head-icon" />,
      desc: 'Desktop apps for editing video, downloading media and playing music.',
      features: [
        'Multi-track video editing with a GPU preview',
        'FFmpeg-based export and conversion',
        'Media downloads with quality choice and trimming',
        'Synced lyrics, playlists and offline listening'
      ],
      associatedProduct: 'NfyniQCUT',
      productId: 'nfyniq-cut'
    },
    {
      id: 'custom-dev',
      title: 'Universal Custom Software & Sensor Integration',
      icon: <Radio size={26} className="solution-head-icon" />,
      desc: 'Full-stack engineering across cross-platform native desktop utilities, mobile companion applications (iOS & Android), industrial sensor drivers, and web analytics dashboards.',
      features: [
        'Multi-platform desktop software (Windows, macOS, Linux)',
        'Native Android and iOS mobile app engineering',
        'Microcontroller firmware and sensor abstraction layers',
        'High-concurrency web portals and WebSocket live telemetry'
      ],
      associatedProduct: null,
      productId: null
    }
  ];

  return (
    <div className="page-container">
      {/* Top Breadcrumb & In-Page Back Button */}
      <div className="page-top-nav-bar">
        <button 
          className="inpage-back-btn" 
          onClick={() => window.dispatchEvent(new CustomEvent('nav-to-tab', { detail: 'home' }))}
        >
          <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} />
          <span>Back to Home</span>
        </button>
        <div className="page-nav-crumbs">
          <span>NfyniQ</span> / <span className="active-crumb">Domain Solutions</span>
        </div>
      </div>

      {/* Header */}
      <div className="page-header-block">
        <div className="section-badge">Domain Applications</div>
        <h1 className="page-title">Specialized Engineering Solutions</h1>
        <p className="page-subtitle">
          Software for marine robotics, embedded systems, media apps and custom telemetry.
        </p>
      </div>

      {/* Solutions Grid */}
      <div className="solutions-detailed-grid">
        {solutionsList.map(sol => (
          <div key={sol.id} className="solution-detailed-card">
            <div className="sol-card-header">
              <div className="sol-icon-box">{sol.icon}</div>
              <h3 className="sol-card-title">{sol.title}</h3>
            </div>
            
            <p className="sol-card-desc">{sol.desc}</p>
            
            <div className="sol-features-block">
              <span className="sol-features-title">Key Architectural Capabilities</span>
              <ul className="sol-features-list">
                {sol.features.map((feat, idx) => (
                  <li key={idx}>
                    <CheckCircle size={13} className="sol-check" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sol-card-footer">
              {sol.productId ? (
                <button 
                  className="sol-prod-btn"
                  onClick={() => onSelectProductById(sol.productId)}
                >
                  <span>Explore {sol.associatedProduct}</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button 
                  className="sol-prod-btn"
                  onClick={() => onNavigateTab('contact')}
                >
                  <span>Discuss Custom Solution</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Scope Estimator Widget */}
      <div style={{ marginTop: '4rem', marginBottom: '3rem' }}>
        <ScopeEstimator onNavigateTab={onNavigateTab} />
      </div>

      {/* Solutions Banner */}
      <div className="service-bottom-cta-banner">
        <div className="service-bottom-cta-content">
          <h3 className="bottom-cta-heading">Require a Custom Domain Architecture?</h3>
          <p className="bottom-cta-subtext">
            Our engineering team can design specialized control software, custom communication drivers, or native analytics applications to match your exact hardware requirements.
          </p>
          <button 
            className="btn-cta-primary"
            onClick={() => onNavigateTab('contact')}
          >
            <span>Request Engineering Consultation</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;
