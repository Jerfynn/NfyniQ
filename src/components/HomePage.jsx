import React from 'react';
import { ArrowRight, Download, Monitor, Smartphone, Cpu, Globe, CheckCircle2 } from 'lucide-react';
import { productsData } from '../data/productsData';
import heroShot from '../assets/products/robosim_rover.webp';

const services = [
  { icon: Monitor, title: 'Desktop Software', desc: 'Windows and cross-platform applications built with Qt, Python, C++ and Electron.' },
  { icon: Smartphone, title: 'Mobile Applications', desc: 'Android and iOS apps, including companion apps for hardware and devices.' },
  { icon: Cpu, title: 'Embedded & IoT', desc: 'Firmware, sensor integration and telemetry for microcontrollers and robots.' },
  { icon: Globe, title: 'Web Platforms', desc: 'Dashboards, portals and APIs that connect your systems and data.' }
];

const strengths = [
  'Software built and tested in-house',
  'Experience with marine, robotics and embedded systems',
  'Free tools for Windows and Android',
  'Direct support from the engineers who build it'
];

const platformsOf = (prod) => {
  const names = prod.downloads.map(d => d.name.toLowerCase());
  const list = [];
  if (names.some(n => n.includes('windows'))) list.push('Windows');
  if (names.some(n => n.includes('android'))) list.push('Android');
  if (names.some(n => n.includes('macos'))) list.push('macOS');
  if (names.some(n => n.includes('linux'))) list.push('Linux');
  if (list.length < 2) return list.join('');
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
};

const HomePage = ({ onNavigateTab, onSelectProduct }) => {
  const goDownload = (prod) => {
    sessionStorage.setItem('dl-focus', prod.id);
    onNavigateTab('downloads');
  };

  return (
    <div className="home">
      {/* Banner */}
      <section className="home-banner">
        <div className="container home-banner-grid">
          <div>
            <h1>Engineering software for real-world work</h1>
            <p className="home-banner-lead">
              NfyniQ Technologies develops desktop and mobile software for robotics, marine systems and everyday teamwork, and provides custom engineering for hardware, data and devices.
            </p>
            <div className="home-banner-actions">
              <button className="btn btn-dark" onClick={() => onNavigateTab('products')}>
                <span>Our Products</span>
                <ArrowRight size={16} />
              </button>
              <button className="btn btn-light" onClick={() => onNavigateTab('contact')}>
                <span>Contact Us</span>
              </button>
            </div>
          </div>
          <figure className="home-banner-image">
            <img src={heroShot} width="1600" height="875" alt="RoboSim Studio running a rover simulation with a planned route, sensors and live properties" />
          </figure>
        </div>
      </section>

      {/* Products */}
      <section className="home-block" aria-labelledby="home-products">
        <div className="container">
          <header className="block-head">
            <h2 id="home-products">Our Products</h2>
            <p>Software developed and maintained by NfyniQ. All products are free to download.</p>
          </header>

          <ul className="product-grid">
            {productsData.slice(0, 6).map(prod => (
              <li key={prod.id} className="product-card">
                <button className="product-card-image" onClick={() => onSelectProduct(prod)} aria-label={`${prod.name} details`}>
                  <img src={prod.image} alt="" loading="lazy" />
                </button>
                <div className="product-card-body">
                  <span className="product-card-category">{prod.category}</span>
                  <h3>
                    {prod.name}
                    {prod.isNew && <span className="label-new">New</span>}
                  </h3>
                  <p>{prod.shortDesc}</p>
                  <span className="product-card-meta">Version {prod.version.replace('v', '')} for {platformsOf(prod)}</span>
                </div>
                <div className="product-card-actions">
                  <button className="btn btn-light btn-sm" onClick={() => onSelectProduct(prod)}>Learn more</button>
                  <button className="btn btn-dark btn-sm" onClick={() => goDownload(prod)}>
                    <Download size={14} />
                    <span>Download</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {productsData.length > 6 && (
            <div className="block-foot">
              <button className="btn btn-light" onClick={() => onNavigateTab('products')}>
                <span>View all {productsData.length} products</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="home-block home-block-alt" aria-labelledby="home-services">
        <div className="container">
          <header className="block-head">
            <h2 id="home-services">Engineering Services</h2>
            <p>We also design and build custom software for companies and research teams.</p>
          </header>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="service-item">
                <span className="service-icon-circle"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <div className="block-foot">
            <button className="btn btn-light" onClick={() => onNavigateTab('services')}>
              <span>View all services</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="home-block" aria-labelledby="home-about">
        <div className="container home-about">
          <div>
            <h2 id="home-about">About NfyniQ</h2>
            <p>
              NfyniQ Technologies builds practical software for engineers and teams — from robot simulation and sonar visualisation to offline team messaging. Our background in robotics, underwater vehicles and embedded electronics shapes tools that work reliably in the field.
            </p>
            <button className="text-link" onClick={() => onNavigateTab('about')}>
              More about us <ArrowRight size={14} />
            </button>
          </div>
          <ul className="check-list">
            {strengths.map(s => (
              <li key={s}><CheckCircle2 size={18} /><span>{s}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className="home-cta">
        <div className="container home-cta-inner">
          <div>
            <h2>Need software for your project?</h2>
            <p>Tell us what you need and our engineering team will get back to you within one working day.</p>
          </div>
          <button className="btn btn-on-accent" onClick={() => onNavigateTab('contact')}>
            <span>Contact Us</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
