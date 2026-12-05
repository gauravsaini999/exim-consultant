import Link from 'next/link';

const ServicesComponent = () => {
    return (
        <div className="container-fluid px-3 px-md-5 py-4">
            <div className="row row-cols-1 row-cols-md-2 g-3">
                <div className="col">
                    {/* <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title text-center mb-4">Advance Authorisation License</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Duty-Free Raw Material Imports</h6>
                            <p class="card-text mb-4">Import raw materials, components, and packaging required for manufacturing export products without paying Basic Customs Duty, IGST, or Compensation Cess—directly lowering your production cost and improving global price competitiveness.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Flexible Eligibility & Norm Fixation</h6>
                            <p class="card-text mb-4">Available to manufacturer-exporters and merchant-exporters tied to supporting manufacturers. Whether your product falls under Standard Input Output Norms (SION) or requires ad-hoc/self-declared norm fixation, we structure your application for smooth approval.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Export Obligation & EODC Closure</h6>
                            <p class="card-text mb-4">Fulfill your Export Obligation (EO) within the prescribed timeline with a minimum 15% value addition. We track your shipping bills, manage extensions if needed, and handle complete EODC (Export Obligation Discharge Certificate) closure with DGFT and Customs.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Hassle-Free DGFT Filing & Compliance</h6>
                            <p class="card-text">From preparing documentation and online DGFT portal filing to Customs bond/BG coordination and post-export redemption, we manage the entire Advance Authorisation lifecycle for a transparent professional fee—saving you time and avoiding costly penalties.</p>
                            <Link href="#" className="card-link">Learn More</Link>
                        </div>
                    </div> */}
                    <DetailsCard items={advanceitems} />
                </div>
                <div className="col">
                    {/* <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title text-center mb-4">DFIA License</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Post-Export BCD-Free Authorisation</h6>
                            <p class="card-text mb-4">Designed for exporters who complete shipments first and claim duty-free import entitlement afterward—exempting Basic Customs Duty (BCD) on eligible inputs (excluding IGST and Compensation Cess) once export proceeds are realized.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Notified SION & 20% Value Addition</h6>
                            <p class="card-text mb-4">Applies to export products covered under notified Standard Input Output Norms (SION) with a minimum 20% value addition, without pre-import or Actual User conditions on permitted inputs.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Freely Transferable Scrip Option</h6>
                            <p class="card-text mb-4">Once exports and foreign-exchange realization (e-BRC) are verified after filing ANF-4G prior to shipment, the issued DFIA authorization can be transferred or sold for permitted inputs—giving exporters flexibility over how they monetize or use the benefit.</p>
                            <h6 class="card-subtitle mb-2 text-muted">Pre-Shipment Filing to Scrip Issuance</h6>
                            <p class="card-text">We handle pre-export ANF-4G filing, SION and port mapping, shipping bill and e-BRC reconciliation, and DGFT Regional Authority follow-ups for a transparent consultancy fee—helping you avoid documentation gaps and delays.</p>
                        </div>
                    </div> */}
                    <DetailsCard items={dfiaitems} />
                </div>
                <div className="col">
                    <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">Export Promotion Capital Goods ( EPCG )</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Card subtitle</h6>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">RoDTeP</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Card subtitle</h6>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">RoSCTL</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Card subtitle</h6>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const advanceitems = [
    {
        title: 'Duty-Free Raw Material Imports',
        body: 'Import raw materials, components, and packaging required for manufacturing export products without paying Basic Customs Duty, IGST, or Compensation Cess—directly lowering your production cost and improving global price competitiveness.',
        href: '/advance-details',
        open: true,
    },
    {
        title: 'Flexible Eligibility & Norm Fixation',
        body: 'Available to manufacturer-exporters and merchant-exporters tied to supporting manufacturers. Whether your product falls under Standard Input Output Norms (SION) or requires ad-hoc/self-declared norm fixation, we structure your application for smooth approval.',
        href: '/advance-details',
        open: false,
    },
    {
        title: 'Export Obligation & EODC Closure',
        body: 'Fulfill your Export Obligation (EO) within the prescribed timeline with a minimum 15% value addition. We track your shipping bills, manage extensions if needed, and handle complete EODC (Export Obligation Discharge Certificate) closure with DGFT and Customs.',
        href: '/advance-details',
        open: false,
    },
    {
        title: 'Hassle-Free DGFT Filing & Compliance',
        body: 'From preparing documentation and online DGFT portal filing to Customs bond/BG coordination and post-export redemption, we manage the entire Advance Authorisation lifecycle for a transparent professional fee—saving you time and avoiding costly penalties.',
        href: '/advance-details',
        open: false,
    }
];

const dfiaitems = [
    {
        title: 'Post-Export BCD-Free Authorisation',
        body: 'Designed for exporters who complete shipments first and claim duty-free import entitlement afterward—exempting Basic Customs Duty (BCD) on eligible inputs once export proceeds are realized.',
        href: '/dfia-details',
        open: true,
    },
    {
        title: 'Notified SION & 20% Value Addition',
        body: 'Applies to export products covered under notified Standard Input Output Norms (SION) with a minimum 20% value addition, without pre-import or Actual User conditions on permitted inputs.',
        href: '/dfia-details',
        open: false,
    },
    {
        title: 'Freely Transferable Scrip Option',
        body: 'Once exports and foreign-exchange realization (e-BRC) are verified after filing ANF-4G prior to shipment, the issued DFIA authorization can be transferred or sold for permitted inputs.',
        href: '/dfia-details',
        open: false,
    },
    {
        title: 'Pre - Shipment Filing to Scrip Issuance',
        body: 'We handle pre-export ANF-4G filing, SION and port mapping, shipping bill and e-BRC reconciliation, and DGFT Regional Authority follow-ups for a transparent consultancy fee—helping you avoid documentation gaps and delays.',
        href: '/dfia-details',
        open: false,
    }
];

function DetailsCard({ items }) {
    return (
        <div className="card shadow-sm">
            <div className="card-header text-center fw-bold">
                DFIA Scheme – Key Highlights
            </div>

            <div className="list-group list-group-flush">
                {items.map((item) => (
                    <details
                        key={item.title}
                        open={item.open}
                        className="list-group-item py-3"
                    >
                        <summary className="fw-semibold" style={{ cursor: 'pointer' }}>
                            {item.title}
                        </summary>
                        <div className="mt-2 pt-2 border-top">
                            <p className="mb-2">{item.body}</p>
                            <Link href={item.href} className="btn btn-sm btn-outline-primary">
                                Learn More
                            </Link>
                        </div>
                    </details>
                ))}
            </div>
        </div>
    );
}

export default ServicesComponent;