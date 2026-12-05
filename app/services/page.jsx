import Link from 'next/link';
import { exported } from '@/json/content';

const ServicesComponent = () => {
    return (
        <div className="container-fluid px-3 px-md-5 py-4">
            <div className="row row-cols-1 row-cols-md-2 g-3">
                <div className="col">
                    <DetailsCard items={exported.advanceitems} title={'Advance Authorization - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={exported.dfiaitems} title={'DFIA Scheme – Key Highlights'} />
                </div>
                <div className="col">
                    {/* <div className="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">Export Promotion Capital Goods ( EPCG )</h5>
                            <h6 class="card-subtitle mb-2 text-muted">Card subtitle</h6>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                    </div> */}
                    <DetailsCard items={exported.epcgitems} title={'Export Promotion Capital Goods - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={exported.rodtepItems} title={'RoDTEP - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={exported.rosctlItems} title={'RoSCTL - Key Highlights'} />
                </div>
                <div className="col">
                    <DetailsCard items={exported.statusHolderItems} title={'Status Holder Certificate - Key Highlights'} />
                </div>
            </div>
        </div>
    );
}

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