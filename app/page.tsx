import Link from 'next/link';

const schemes = [
  {
    title: 'Advance Authorisation',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    alt: 'Shipping containers at a busy export port',
    href: '/advance-authorisation-details',
    items: [
      {
        subtitle: 'Duty-Free Raw Material Imports',
        body: 'Import raw materials, components, and packaging without paying Basic Customs Duty, IGST, or Compensation Cess.',
        open: true,
      },
      {
        subtitle: 'SION & Ad-Hoc Norm Fixation',
        body: 'Structured filing for manufacturer-exporters and merchant-exporters under SION or self-declared norms.',
        open: false,
      },
      {
        subtitle: 'Export Obligation & EODC Closure',
        body: 'Complete tracking of shipping bills, extensions, and final EODC redemption with DGFT and Customs.',
        open: false,
      },
    ],
  },
  {
    title: 'DFIA (Duty Free Import Authorisation)',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80',
    alt: 'Cargo ship loaded with export containers',
    href: '/dfia-details',
    items: [
      {
        subtitle: 'Post-Export BCD-Free Authorisation',
        body: 'Complete shipments first and claim Basic Customs Duty exemption on eligible inputs once export proceeds are realized.',
        open: true,
      },
      {
        subtitle: 'Notified SION & 20% Value Addition',
        body: 'Applies to products under notified SION with a minimum 20% value addition and no Actual User condition.',
        open: false,
      },
      {
        subtitle: 'Freely Transferable Scrip Option',
        body: 'Transfer or sell your issued DFIA scrip for permitted inputs after e-BRC verification.',
        open: false,
      },
    ],
  },
  {
    title: 'EPCG Scheme',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
    alt: 'Industrial manufacturing machinery inside a factory',
    href: '/epcg-details',
    items: [
      {
        subtitle: 'Zero-Duty Capital Goods Import',
        body: 'Import machinery, spares, moulds, and dies at zero Customs Duty to upgrade your manufacturing setup.',
        open: true,
      },
      {
        subtitle: '6x Export Obligation Over 6 Years',
        body: 'Fulfill Specific Export Obligation equal to 6 times the duty saved within 6 years of license issue.',
        open: false,
      },
      {
        subtitle: 'Domestic Sourcing via Invalidation',
        body: 'Convert your EPCG license into an Invalidation Letter to source machinery from Indian manufacturers.',
        open: false,
      },
    ],
  },
  {
    title: 'RoDTEP & RoSCTL',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80',
    alt: 'Freight logistics and customs clearance operations',
    href: '/rodtep-details',
    items: [
      {
        subtitle: 'Refund of Embedded Unrefunded Taxes',
        body: 'Claim remission on mandi tax, electricity duty, stamp duty, and fuel taxes not refunded under GST.',
        open: true,
      },
      {
        subtitle: 'Apparel & Made-Ups Rebate (RoSCTL)',
        body: 'Dedicated higher rebate rates for garments and textile made-ups under Chapters 61, 62, and 63.',
        open: false,
      },
      {
        subtitle: 'Tradable ICEGATE e-Scrips',
        body: 'Use electronic duty credit scrips to offset Basic Customs Duty or transfer them for immediate liquidity.',
        open: false,
      },
    ],
  },
  {
    title: 'Status Holder & AEO Certification',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    alt: 'Export consultant reviewing trade compliance documents',
    href: '/status-holder-details',
    items: [
      {
        subtitle: '1-Star to 5-Star Export House',
        body: 'Gain official DGFT recognition, Bank Guarantee exemptions, and priority Customs clearances.',
        open: true,
      },
      {
        subtitle: 'AEO Tiered Customs Privileges',
        body: 'Unlock Direct Port Delivery (DPD), reduced physical inspections, and Mutual Recognition benefits.',
        open: false,
      },
      {
        subtitle: 'Complete Audit & Portal Filing',
        body: 'We verify e-BRC turnover, prepare compliance dossiers, and manage DGFT & Customs approvals.',
        open: false,
      },
    ],
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-light border-bottom py-5">
        <div className="container-fluid px-3 px-md-5">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6">
              <span className="badge bg-primary mb-2">DGFT &amp; Customs Consultancy</span>
              <h1 className="display-5 fw-bold mb-3">
                Fast, Hassle-Free DGFT Licenses for Exporters &amp; Importers
              </h1>
              <p className="lead text-muted mb-4">
                From Advance Authorisation, DFIA, and EPCG to RoDTEP scrips and EODC closure—we handle your end-to-end DGFT and Customs compliance so you can focus on global trade.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/contactus" className="btn btn-primary btn-lg">
                  Book a Consultation
                </Link>
                <Link href="/services" className="btn btn-outline-secondary btn-lg">
                  Explore Schemes
                </Link>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Global export import container port"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-4 border-bottom bg-white">
        <div className="container-fluid px-3 px-md-5">
          <div className="row row-cols-1 row-cols-md-3 g-4 text-center">
            <div className="col">
              <h5 className="fw-bold mb-1">Transparent Professional Fees</h5>
              <p className="text-muted mb-0">Clear pricing with no hidden charges or surprise add-ons.</p>
            </div>
            <div className="col">
              <h5 className="fw-bold mb-1">End-to-End DGFT &amp; Customs</h5>
              <p className="text-muted mb-0">From application filing and norm fixation to final EODC redemption.</p>
            </div>
            <div className="col">
              <h5 className="fw-bold mb-1">Zero Compliance Delays</h5>
              <p className="text-muted mb-0">Accurate documentation, e-BRC reconciliation, and ICEGATE tracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Schemes Grid */}
      <section id="schemes" className="py-5">
        <div className="container-fluid px-3 px-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Our Core EXIM &amp; DGFT Services</h2>
            <p className="text-muted">
              Click any subtitle below to expand key benefits and compliance details.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 g-4">
            {schemes.map((scheme) => (
              <div className="col" key={scheme.title}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={scheme.image}
                    alt={scheme.alt}
                    className="card-img-top"
                    style={{ height: '210px', objectFit: 'cover' }}
                  />
                  <div className="card-header text-center fw-bold fs-5 bg-white">
                    {scheme.title}
                  </div>

                  <div className="list-group list-group-flush flex-grow-1">
                    {scheme.items.map((item) => (
                      <details
                        key={item.subtitle}
                        open={item.open}
                        className="list-group-item py-3"
                      >
                        <summary className="fw-semibold" style={{ cursor: 'pointer' }}>
                          {item.subtitle}
                        </summary>
                        <div className="mt-2 pt-2 border-top">
                          <p className="mb-2 text-muted">{item.body}</p>
                        </div>
                      </details>
                    ))}
                  </div>

                  <div className="card-footer bg-white border-top-0 pb-3">
                    <Link
                      href={scheme.href}
                      className="btn btn-sm btn-outline-primary"
                      style={{ color: '#0d6efd' }}
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary text-white py-5">
        <div className="container-fluid px-3 px-md-5 text-center">
          <h2 className="fw-bold mb-2">Ready to Apply for Your DGFT License?</h2>
          <p className="mb-4">
            Speak with our EXIM consultants to check your eligibility and get a clear fee quote.
          </p>
          <Link href="/contactus" className="btn btn-light btn-lg fw-semibold">
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  );
}