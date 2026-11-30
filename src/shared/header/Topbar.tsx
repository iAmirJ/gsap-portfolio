export default function Topbar() {
    return (
        <div className="topbar container-2200 d-none d-md-block bg-neutral-900 changeless mx-lg-3 mx-2">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="date d-flex align-items-center gap-2">
                                <span className="d-inline-block rounded-circle bg-success" style={{ width: 8, height: 8 }} />
                                <p className="fz-font-label text-white my-0">
                                    Islamabad, Pakistan &bull; Available for Full-Time / Contract (Open to Relocate)
                                </p>
                            </div>
                            <div className="d-flex align-items-center gap-4">
                                <a href="tel:+923051925331" className="fz-font-label fw-500 text-white text-decoration-none">
                                    <span>+92 305 1925331</span>
                                </a>
                                <a href="mailto:amirjaved1925@gmail.com" className="fz-font-body text-white fw-500 text-decoration-none">
                                    <span>amirjaved1925@gmail.com</span>
                                </a>
                                <a href="https://github.com/iAmirJ" target="_blank" rel="noreferrer" className="fz-font-label fw-500 text-white text-decoration-none">
                                    <span>GitHub</span>
                                </a>
                                <a href="https://linkedin.com/in/iAmirJ" target="_blank" rel="noreferrer" className="fz-font-label fw-500 text-white text-decoration-none">
                                    <span>LinkedIn</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
