import Link from 'next/link';

const ServicesComponent = () => {
    return (
        <div className="container-fluid px-3 px-md-5 py-4">
            <div className="row row-cols-1 row-cols-md-2 g-3">
                <div className="col">
                    <DetailsCard items={advanceitems} title={'Advance Authorization - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={dfiaitems} title={'DFIA Scheme – Key Highlights'} />
                </div>
                <div className="col">
                    {/* <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">Export Promotion Capital Goods ( EPCG )</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Card subtitle</h6>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                    </div> */}
                    <DetailsCard items={epcgitems} title={'Export Promotion Capital Goods - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={rodtepItems} title={'RoDTEP - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={rosctlItems} title={'RoSCTL - Key Highlights'} />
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

const epcgitems = [
    {
        title: 'Zero-Duty Capital Goods Import',
        body: 'Import new capital goods—including machinery, spares, moulds, and dies for pre-production, production, and post-production—at zero Customs Duty (including IGST and Compensation Cess) to upgrade your manufacturing setup.',
        href: '/epcg-details',
        open: true,
    },
    {
        title: '6x Export Obligation Over 6 Years',
        body: 'Fulfill a Specific Export Obligation equal to 6 times the duty saved amount within 6 years from the date of authorization issue, alongside maintaining your Average Export Obligation based on the preceding three licensing years.',
        href: '/epcg-details',
        open: false,
    },
    {
        title: 'Domestic Sourcing via Invalidation Letter',
        body: 'Prefer buying machinery from an Indian manufacturer instead of importing? Convert your EPCG license into an Invalidation Letter so domestic suppliers can avail Deemed Export benefits while you save on capital costs.',
        href: '/epcg-details',
        open: false,
    },
    {
        title: 'End-to-End EPCG Filing & EODC Closure',
        body: 'We handle your complete EPCG lifecycle—from ANF-5A online filing, Customs bond/BG execution, and 6-month installation certificate submission to block-wise EO tracking and final EODC redemption.',
        href: '/epcg-details',
        open: false,
    },
];

const rodtepItems = [
    {
        title: 'Refund of Embedded Unrefunded Taxes',
        body: 'Claim remission on central, state, and local duties—such as mandi tax, electricity duty, stamp duty, and fuel taxes—that are not refunded under GST or any other mechanism, making your exports more price-competitive.',
        href: '/rodtep-details',
        open: true,
    },
    {
        title: 'Electronic Duty Credit Scrips (e-Scrips)',
        body: 'Benefits are issued as transferable electronic duty credit scrips in your ICEGATE electronic credit ledger based on notified HS-code rates—eliminating physical paperwork and speeding up utilization.',
        href: '/rodtep-details',
        open: false,
    },
    {
        title: 'Freely Transferable & Customs Duty Offset',
        body: 'Use your RoDTEP e-scrips to pay Basic Customs Duty on your own imports, or transfer them to another importer in the market for immediate liquidity.',
        href: '/rodtep-details',
        open: false,
    },
    {
        title: 'Shipping Bill Mapping & ICEGATE Support',
        body: 'We ensure accurate RoDTEP declarations on your shipping bills, verify scroll generation on ICEGATE, resolve EGM/BRC mismatches, and manage scrip generation end-to-end.',
        href: '/rodtep-details',
        open: false,
    },
];

const rosctlItems = [
    {
        title: 'Dedicated Rebate for Apparel & Made-Ups',
        body: 'Specifically designed for exporters of garments and textile made-ups (Chapters 61, 62, and 63), compensating for embedded state and central taxes incurred during manufacturing.',
        href: '/rosctl-details',
        open: true,
    },
    {
        title: 'Higher Sector-Specific Rebate Rates',
        body: 'Enjoy notified rebate percentages tailored to the labor-intensive textile and apparel value chain, helping protect margins in competitive global markets.',
        href: '/rosctl-details',
        open: false,
    },
    {
        title: 'Tradable e-Scrips via ICEGATE',
        body: 'Rebate amounts are credited as transferable electronic scrips that can be used to offset Basic Customs Duty or sold to other importers.',
        href: '/rosctl-details',
        open: false,
    },
    {
        title: 'Complete RoSCTL Filing & Reconciliation',
        body: 'We handle shipping bill verification, ANF-4R / ICEGATE scrip generation, and post-export reconciliation so no eligible rebate is left unclaimed.',
        href: '/rosctl-details',
        open: false,
    },
];

function DetailsCard({ items, title }) {
    return (
        <div className="card shadow-sm">
            <div className="card-header text-center fw-bold">
                {title}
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