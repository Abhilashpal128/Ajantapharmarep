import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  FlaskConical,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AJANTA_FACILITIES,
  KEY_METRICS,
  THERAPEUTIC_AREAS,
  type PlantInfo,
} from '../data/ajantaData';
import { AjantaLogo } from './AjantaLogo';

type FilterType = 'All' | PlantInfo['type'];

export const LandingSections: React.FC = () => {
  const [plantFilter, setPlantFilter] = useState<FilterType>('All');

  const visibleFacilities =
    plantFilter === 'All'
      ? AJANTA_FACILITIES
      : AJANTA_FACILITIES.filter((p) => p.type === plantFilter);

  const scrollToTop = () => {
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-body">
      {/* Key Numbers Banner */}
      <section id="metrics" className="section-container metrics-section">
        <div className="section-head">
          <span className="section-eyebrow">Global Scale &amp; Heritage</span>
          <h2>50+ years of delivering quality specialty formulations.</h2>
          <p>
            Headquartered in Mumbai since 1973, Ajanta Pharma combines branded generics across India
            and emerging markets with a select US generics portfolio.
          </p>
        </div>

        <div className="metrics-grid">
          {KEY_METRICS.map((m) => (
            <div key={m.label} className="metric-card">
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-sub">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Therapeutic Leadership */}
      <section id="therapies" className="section-container therapies-section">
        <div className="section-head">
          <span className="section-eyebrow">Therapeutic Focus</span>
          <h2>First-to-market specialties built for patient compliance.</h2>
          <p>
            Focused leadership across chronic and acute therapies with dosage innovations ranging
            from extended-release tablets to sterile ophthalmic drops and topicals.
          </p>
        </div>

        <div className="therapies-grid">
          {THERAPEUTIC_AREAS.map((area) => (
            <article key={area.name} className="therapy-card">
              <div className="therapy-top">
                <span
                  className="therapy-dot"
                  style={{ backgroundColor: area.color }}
                />
                <span className="therapy-market">{area.market}</span>
              </div>
              <h3>{area.name}</h3>
              <div className="therapy-flagship">{area.flagship}</div>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 7 Plants & R&D Centre */}
      <section id="facilities" className="section-container facilities-section">
        <div className="facilities-header-row">
          <div className="section-head left-aligned">
            <span className="section-eyebrow">Infrastructure</span>
            <h2>7 World-Class Plants &amp; Mumbai R&amp;D Centre</h2>
            <p>
              Six finished formulation units, one captive API facility, and a 100,000 sq. ft.
              Research Centre staffed by 850+ scientists.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter facilities">
            {(['All', 'Finished Formulations', 'API Manufacturing', 'R&D Centre'] as FilterType[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={plantFilter === tab}
                  className={`filter-pill ${plantFilter === tab ? 'active' : ''}`}
                  onClick={() => setPlantFilter(tab)}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="facilities-grid">
          {visibleFacilities.map((plant) => (
            <div key={plant.name} className="facility-card">
              <div className="facility-type-row">
                <span className="facility-type-pill">
                  {plant.type === 'R&D Centre' ? (
                    <FlaskConical size={13} />
                  ) : plant.type === 'API Manufacturing' ? (
                    <ShieldCheck size={13} />
                  ) : (
                    <Building2 size={13} />
                  )}
                  {plant.type}
                </span>
                <div className="facility-badges">
                  {plant.approvals.map((badge) => (
                    <span key={badge} className="approval-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <h3>{plant.name}</h3>
              <div className="facility-location">
                <MapPin size={14} /> {plant.location}
              </div>
              <p className="facility-highlight">{plant.highlight}</p>
              <div className="facility-dosage">
                <span>Capabilities:</span> {plant.dosageForms}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Purpose, Mission & Vision */}
      <section id="purpose" className="section-container purpose-section">
        <div className="purpose-banner">
          <div className="purpose-quote-block">
            <span className="purpose-tag">
              <Sparkles size={14} /> Our Core Belief
            </span>
            <blockquote>
              “What we produce is not just medicines – it’s a means to improve lives.”
            </blockquote>
            <p className="purpose-lead">
              Guided by Managing Director <strong>Yogesh Agrawal</strong> and Joint Managing
              Director <strong>Rajesh Agrawal</strong>, Ajanta Pharma operates with a pioneering
              mindset across 34+ countries.
            </p>
          </div>

          <div className="purpose-pillars">
            <div className="pillar-card">
              <div className="pillar-icon">
                <HeartHandshake size={20} />
              </div>
              <h4>Mission</h4>
              <p>Serve Global Healthcare needs through Empathy, Innovation, and Technology.</p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Compass size={20} />
              </div>
              <h4>Vision</h4>
              <p>
                Be a leading player in the global pharma space and enhance enduring value for all
                stakeholders.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Award size={20} />
              </div>
              <h4>Core Values</h4>
              <p>
                Excellence in quality, ethical Integrity, and disciplined Teamwork across 30+
                nationalities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <AjantaLogo size="md" showTagline />
            </div>
            <p>
              Data &amp; portfolio overview grounded on official company disclosures from{' '}
              <a
                href="https://www.ajantapharma.com/"
                target="_blank"
                rel="noreferrer"
              >
                ajantapharma.com
              </a>
              .
            </p>
          </div>

          <div className="footer-actions">
            <button type="button" className="footer-top-btn" onClick={scrollToTop}>
              Replay 3D Showcase ↑
            </button>
            <a
              href="https://www.ajantapharma.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-ext-btn"
            >
              Visit Official Website <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
