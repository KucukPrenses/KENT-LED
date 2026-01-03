
import Footer from "./Footer";
import Navbar from "./Navbar";
import Header from "./Header";
function ProductIndoor() {

  return (
    <div>
    {/* Spinner Start */}
   
    {/* Spinner End */}
    {/* Topbar Start */}
    <Header/>
    <Navbar/>
    {/* Navbar End */}
    {/* Page Header Start */}
           <div 
      className="container-fluid page-header position-relative"
      data-wow-delay="0.1s"
      style={{
        background: `
          url(/img/kentledarkaplan.jpg)
          center center no-repeat
        `,
        backgroundSize: 'cover',
        height: '400px',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Koyu overlay katmanı */}
      <div 
        className="position-absolute w-100 h-100" 
        style={{
          background: 'rgba(0, 0, 0, 0.5)', // Yarı şeffaf siyah katman
          top: 0,
          left: 0,
          zIndex: 1
        }}
      ></div>
      
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <h1 
          className="display-3 text-white mb-3 animated slideInDown"
          style={{
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)', // Metin gölgesi
            fontWeight: 'bold'
          }}
        >
          INDOOR ÜRÜNLERİMİZ
        </h1>
        <nav aria-label="breadcrumb animated slideInDown">
          <ol 
            className="breadcrumb text-uppercase mb-0"
          
          >
            <li className="breadcrumb-item">
              <a 
                className="text-white" 
                href="/main"
                style={{
                  textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
                  textDecoration: 'none'
                }}
              >
                Ana Sayfa
              </a>
            </li>
            <li className="breadcrumb-item">
              <a 
                className="text-white" 
                href="/product"
                style={{
                  textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
                  textDecoration: 'none'
                }}
              >
                ÜRÜNLERİMİZ
              </a>
            </li>
            <li 
              className="breadcrumb-item text-info active" 
              aria-current="page"
              style={{
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
                fontWeight: 'bold'
              }}
            >
              INDOOR
            </li>
          </ol>
        </nav>
      </div>
    </div>
    {/* Page Header End */}
    {/* Feature Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: '600px'}}>
        <p className="d-inline-block   border rounded-pill py-2 px-4" style={{ fontSize: '35px' }}>Ürünlerimiz</p>
          
        </div>
        
        <div className="row g-4">
    
          {/* 1.25MM INDOOR LED EKRAN Başlangıc*/}
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                      <div className="team-item position-relative rounded overflow-hidden equal-card">
                          <div className="overflow-hidden">
                              <img className="img-fluid" src="img/indoor8.png" alt="1.25MM Indoor Led Ekran" />
                          </div>
                          <div className="team-text bg-light text-center p-4">
                              <h5>1.25MM INDOOR LED EKRAN</h5>
                              <div className="team-social text-center">
                                  {/* Düzeltmeler burada: data-bs-target ve href güncellendi */}
                                  <a 
                                      href="#indoorLed125mmModal" // href de modal ID'sine yönlendirildi
                                      className="btn" 
                                      data-bs-toggle="modal" 
                                      data-bs-target="#indoorLed125mmModal" // Geçerli ve tutarlı ID
                                  >
                                      Detaylar
                                  </a>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Modal Tanımı - Düzeltmeler burada: id ve aria-labelledby güncellendi */}
                  <div className="modal fade" id="indoorLed125mmModal" tabIndex="-1" aria-labelledby="indoorLed125mmModalLabel" aria-hidden="true">
                      <div className="modal-dialog modal-xl modal-dialog-centered">
                          <div className="modal-content">
                              <div className="modal-header">
                                  {/* Modal başlığının ID'si güncellendi */}
                                  <h5 className="modal-title" id="indoorLed125mmModalLabel">1.25MM INDOOR LED EKRAN</h5>
                                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
                              </div>
                              <div className="modal-body">
  <div className="row align-items-center">
    {/* Sol taraf: Görsel ve buton */}
    <div className="col-md-4 text-center" style={{ position: "relative" }}>
      <img
        id="zoomableImage"
        src="img/indoor8.png"
        className="img-fluid mb-3"
        alt="1.25MM INDOOR LED EKRAN"
        style={{ borderRadius: "12px" }}
      />
      
    </div>

    {/* Sağ taraf: Sekmeli bilgi */}
    <div className="col-md-6">
      <ul className="nav nav-tabs" id="myTab" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className="nav-link active fs-5"
            id="home-tab"
            data-bs-toggle="tab"
            data-bs-target="#home"
            type="button"
            role="tab"
            aria-controls="home"
            aria-selected="true"
          >
            Ürün Bilgisi
          </button>
        </li>
        
      </ul>
      

      <div className="tab-content pt-4 fs-5" id="myTabContent">
        <div
          className="tab-pane fade show active"
          id="home"
          role="tabpanel"
          aria-labelledby="home-tab"
        >
          <li><b>Model Adı:</b> KENT_LED 1.25INDOOR</li>
            <li><b>MODÜL ADI	:</b> D1.25			</li>
            <li><b>MODÜL ÖLÇÜSÜ	:</b> 320MM X 160MM		</li>
            <li><b>PİKSEL ARALIĞI	:</b> 1.25 MM		</li>
            <li><b>TARAMA MODU	:</b> 32S / 64S		</li>
            <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b> 256 X 128 Dots		</li>
            <li><b>KABİN ÖLÇÜSÜ	:</b> 640 X 480		</li>
            <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>512 X 384 PİKSEL		</li>
            <li><b>PARLAKLIK	:</b> 350-400 CD/M²		</li>
            <li><b>MODÜL AĞIRLIĞI	:</b> 521g / 460g		</li>
            <li><b>LAMBA TİPİ	:</b> SMD1010		</li>
            <li><b>DRIVER IC	:</b> CONSTANT CURRRENT DRIVE		</li>
            <li><b>GRAY SCALE	:</b> 13-14		</li>
            <li><b>MTTF	:</b> 10,000 HOURS				</li>
            <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
        </div>
        

           
                    
                      
                     
                      
                    
         
           
          
     
      </div>
    </div>
  </div>
</div>

                          </div>
                      </div>
                  </div>
          {/* 1.25MM INDOOR LED EKRAN Bitiş*/}     
          
          {/* 1.53MM INDOOR LED EKRAN Başlangıc*/}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img
        className="img-fluid"
        src="img/indoor7.png"
        alt="1.53MM Indoor Led Ekran"
      />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>1.53MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed153mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed153mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı - 1.53MM INDOOR LED EKRAN için Benzersiz ID'ler */}
<div
  className="modal fade"
  id="indoorLed153mmModal"
  tabIndex="-1"
  aria-labelledby="indoorLed153mmModalLabel"
  aria-hidden="true"
>
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed153mmModalLabel">
          1.53MM INDOOR LED EKRAN
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Kapat"
        ></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          {/* Sol taraf */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor7.png"
              className="img-fluid mb-3"
              alt="1.53MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
          </div>

          {/* Sağ taraf: Sekmeler */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor153" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="productInfoTab-153"
                  data-bs-toggle="tab"
                  data-bs-target="#productInfoContent-153"
                  type="button"
                  role="tab"
                  aria-controls="productInfoContent-153"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              
               {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-153"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-153"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-153"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            {/* Sekme içerikleri */}
            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor153">
              {/* Ürün Bilgisi */}
              <div
                className="tab-pane fade show active"
                id="productInfoContent-153"
                role="tabpanel"
                aria-labelledby="productInfoTab-153"
              >
                <ul>
                   <li><b>MODEL ADI	:</b>KENT_LED 1.53INDOOR		</li>
                                    <li><b>MODÜL ADI	:</b>  D1.53		</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM		</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>1.53 MM		</li>
                                    <li><b>TARAMA MODU	:</b>	26S / 52S		</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>  208 X 104 Dots		</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480		</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  416 X 312 PİKSEL		</li>
                                    <li><b>PARLAKLIK	:</b> 350-400 CD/M²		</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>487g / 469g		</li>
                                    <li><b>LAMBA TİPİ	:</b> 	SMD1212		</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE		</li>
                                    <li><b>GRAY SCALE	:</b>13-14		</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS		</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                </ul>
              </div>

             
              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-153"
                role="tabpanel"
                aria-labelledby="projectsTab-153"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/tv24.jpg"
                        alt="tv24"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Tv Stüdyo</h5>
                        <p className="text-primary">TV 24</p>
                      </div>
                    </div>

                    
                  </div>
                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/tvstudio.jpg"
                        alt="tvstudio"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Tv Stüdyo</h5>
                        <p className="text-primary">360 TV</p>
                      </div>
                    </div>

                    
                  </div>
                  {/* Proje 3 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/genclikmerkezi.jpg"
                        alt="GenclikMerkezi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Gençlik Merkezi</h5>
                        <p className="text-primary">Başakşehir Belediyesi</p>
                      </div>
                    </div>
                  </div>
                 
                </div>
              </div>
              {/* PROJELER SONU */}

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
{/* 1.53MM INDOOR LED EKRAN Bitiş*/}

{/* 1.83MM INDOOR LED EKRAN Başlangıc*/}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img
        className="img-fluid"
        src="img/indoor1.png"
        alt="1.83MM Indoor Led Ekran"
      />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>1.83MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed183mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed183mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı - 1.83MM INDOOR LED EKRAN için Benzersiz ID'ler */}
<div
  className="modal fade"
  id="indoorLed183mmModal"
  tabIndex="-1"
  aria-labelledby="indoorLed183mmModalLabel"
  aria-hidden="true"
>
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed183mmModalLabel">
          1.83MM INDOOR LED EKRAN
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Kapat"
        ></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          {/* Sol taraf */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor1.png"
              className="img-fluid mb-3"
              alt="1.83MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
          </div>

          {/* Sağ taraf: Sekmeler */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor183" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="productInfoTab-183"
                  data-bs-toggle="tab"
                  data-bs-target="#productInfoContent-183"
                  type="button"
                  role="tab"
                  aria-controls="productInfoContent-183"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              
              
            </ul>

            {/* Sekme içerikleri */}
            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor153">
              {/* Ürün Bilgisi */}
              <div
                className="tab-pane fade show active"
                id="productInfoContent-183"
                role="tabpanel"
                aria-labelledby="productInfoTab-183"
              >
                <ul>
                                    <li><b>MODEL ADI	:</b>KENT_LED 1.83INDOOR			</li>
                                    <li><b>MODÜL ADI	:</b>  D1.83				</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM		</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>1.83 MM		</li>
                                    <li><b>TARAMA MODU	:</b>	44 S		</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>  174 X 87 Dots		</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480		</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  348 X 261 PİKSEL		</li>
                                    <li><b>PARLAKLIK	:</b> 400-450 CD/M²		</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>458g		</li>
                                    <li><b>LAMBA TİPİ	:</b> 	SMD1515		</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE		</li>
                                    <li><b>GRAY SCALE	:</b>13-14		</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS		</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                </ul>
              </div>

             
              
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
{/* 1.83MM INDOOR LED EKRAN Bitiş*/}

          {/* 1.86MM INDOOR LED EKRAN Başlangıc*/}
          <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
    <div className="team-item position-relative rounded overflow-hidden equal-card">
        <div className="overflow-hidden">
            <img className="img-fluid" src="img/indoor2.png" alt="1.86MM Indoor Led Ekran" />
        </div>
        <div className="team-text bg-light text-center p-4">
            <h5>1.86MM INDOOR LED EKRAN</h5>
            <div className="team-social text-center">
                {/* Butonun hedefi, modalın benzersiz ID'si olacak */}
                <a 
                    href="#indoorLed186mmModal" // href ve data-bs-target aynı, modalı işaret ediyor
                    className="btn" 
                    data-bs-toggle="modal" 
                    data-bs-target="#indoorLed186mmModal" 
                >
                    Detaylar
                </a>
            </div>
        </div>
    </div>
</div>

{/* Modal Tanımı - 1.86MM INDOOR LED EKRAN için Benzersiz ID'ler */}
<div className="modal fade" id="indoorLed186mmModal" tabIndex="-1" aria-labelledby="indoorLed186mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed186mmModalLabel">1.86MM INDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          <div className="col-md-4 text-center">
            <div style={{ position: "relative", display: "inline-block", width: "100%" }}>
              <img
                id="zoomableImage"
                src="img/indoor2.png"
                className="img-fluid mb-3"
                alt="1.86MM INDOOR LED EKRAN"
                style={{ borderRadius: "12px" }}
              />
              
            </div>
          </div>
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor186" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="productInfoTab-186"
                  data-bs-toggle="tab"
                  data-bs-target="#productInfoContent-186"
                  type="button"
                  role="tab"
                  aria-controls="productInfoContent-186"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-186"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-186"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-186"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
             
            </ul>
            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor186">
              {/* Ürün Bilgisi */}
              <div
                className="tab-pane fade show active"
                id="productInfoContent-186"
                role="tabpanel"
                aria-labelledby="productInfoTab-186"
              >
                <ul>
                  <li><b>MODEL ADI	:</b>KENT_LED 1.86INDOOR						</li>
                                    <li><b>MODÜL ADI	:</b> D1.86					</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM						</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>1.86 MM					</li>
                                    <li><b>TARAMA MODU	:</b>43S						</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>  172  X 86 Dots				</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480				</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  344 X 258 PİKSEL						</li>
                                    <li><b>PARLAKLIK	:</b> 400 - 450 CD/M²						</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>450 g						</li>
                                    <li><b>LAMBA TİPİ	:</b> 	SMD1515				</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE				</li>
                                    <li><b>GRAY SCALE	:</b>Ara.14				</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS			</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                </ul>
              </div>
             {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-186"
                role="tabpanel"
                aria-labelledby="projectsTab-186"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/yatas.jpg"
                        alt="yatas"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Yataş</h5>
                        <p className="text-primary">Cevahir AVM</p>
                      </div>
                    </div>
                  </div>

                 
                </div>
              </div>
              {/* PROJELER SONU */}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


          {/* 1.86MM INDOOR LED EKRAN Bitiş*/}

           {/* 2.00MM INDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/indoor3.png" alt="2.00MM Indoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>2.00MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed200mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed200mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı */}
<div className="modal fade" id="indoorLed200mmModal" tabIndex="-1" aria-labelledby="indoorLed200mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed200mmModalLabel">2.00MM INDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          
          {/* Görsel ve Projeyi Gör butonu */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor3.png"
              className="img-fluid mb-3"
              alt="2.00MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
            
          </div>

          {/* Parametre sekmesi */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor200" role="tablist">
             
              
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="parametersTab-200"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-200"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-200"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-200"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-200"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-200"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor200">
              <div
                className="tab-pane fade show active"
                id="parametersContent-200"
                role="tabpanel"
                aria-labelledby="parametersTab-200"
              >
                <ul>
                                    <li><b>MODEL ADI	:</b>KENT_LED 2.00INDOOR								</li>
                                    <li><b>MODÜL ADI	:</b> D2.00						</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM						</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>2 MM				</li>
                                    <li><b>TARAMA MODU	:</b>40 S		</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>  160 X 80 Dots						</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480						</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  320 X 240 PİKSEL					</li>
                                    <li><b>PARLAKLIK	:</b> 450-500 CD/M²						</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>400 g 				</li>
                                    <li><b>LAMBA TİPİ	:</b>SMD1515						</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE				</li>
                                    <li><b>GRAY SCALE	:</b>Ara.14				</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS			</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                                    
                </ul>
              </div>
               {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-200"
                role="tabpanel"
                aria-labelledby="projectsTab-200"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/karsılamasalonu.jpg"
                        alt="karsılamasalonu"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Karşılama Salonu</h5>
                        <p className="text-primary">Zeytinburnu Belediyesi</p>
                      </div>
                    </div>
                  </div>

                 
                </div>
              </div>
              {/* PROJELER SONU */}
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>
{/* 2.00MM INDOOR LED EKRAN Bitiş */}


          {/* 2.5MM INDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/indoor4.png" alt="2.5MM Indoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>2.5MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed25mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed25mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı */}
<div className="modal fade" id="indoorLed25mmModal" tabIndex="-1" aria-labelledby="indoorLed25mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed25mmModalLabel">2.5MM INDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          
          {/* Görsel ve Projeyi Gör butonu */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor4.png"
              className="img-fluid mb-3"
              alt="2.5MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
            
          </div>

          {/* Parametre sekmesi */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor25" role="tablist">
             
              
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="parametersTab-25"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-25"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-25"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-25"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-25"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-25"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor25">
              <div
                className="tab-pane fade show active"
                id="parametersContent-25"
                role="tabpanel"
                aria-labelledby="parametersTab-25"
              >
                <ul>
                  <li><b>MODEL ADI	:</b>KENT_LED 2.50INDOOR						</li>
                                    <li><b>MODÜL ADI	:</b>  D2.50					</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM						</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>2.5 MM				</li>
                                    <li><b>TARAMA MODU	:</b>32 / 64 S		</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>  128 X 64 Dots						</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480						</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  256 X 192 PİKSEL					</li>
                                    <li><b>PARLAKLIK	:</b> 350-550 CD/M²						</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>450g /380g					</li>
                                    <li><b>LAMBA TİPİ	:</b>SMD1515 / SMD2121						</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE				</li>
                                    <li><b>GRAY SCALE	:</b>Ara.14				</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS			</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                                    
                </ul>
              </div>
               {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-25"
                role="tabpanel"
                aria-labelledby="projectsTab-25"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/watsons.jpg"
                        alt="watsons"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Watsons</h5>
                        <p className="text-primary">Zorlu AVM</p>
                      </div>
                    </div>
                  </div>
                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/satisofisi.jpg"
                        alt="satisofisi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Satış Ofisi</h5>
                        <p className="text-primary">Emlak Konut</p>
                      </div>
                    </div>
                  </div>
                  {/* Proje 3 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/konferansfatih.jpg"
                        alt="konferansfatih"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Konferans Salonu</h5>
                        <p className="text-primary">Fatih Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 4 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/konferans.jpg"
                        alt="konferans"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Konferans Salonu</h5>
                        <p className="text-primary">Başakşehir Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 5 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/colinslike1.jpg"
                        alt="colins"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Colin's</h5>
                        <p className="text-primary">Forum İstanbul</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 6 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/guess.jpg"
                        alt="Guess"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Guess</h5>
                        <p className="text-primary">Akasya AVM</p>
                      </div>
                    </div>
                  </div>

                   {/* Proje 7 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/performance.jpg"
                        alt="Performance"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Perfromance Spor</h5>
                        <p className="text-primary">Marmara Forum</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 8 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/sirkecigar.jpg"
                        alt="sirkecigar"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Sirkeci Gar</h5>
                        <p className="text-primary">TCDD</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              {/* PROJELER SONU */}
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>
{/* 2.5MM INDOOR LED EKRAN Bitiş */}


          {/* 3.07MM INDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/indoor5.png" alt="3.07MM Indoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>3.07MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed307mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed307mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı - 3.07MM INDOOR LED EKRAN */}
<div className="modal fade" id="indoorLed307mmModal" tabIndex="-1" aria-labelledby="indoorLed307mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed307mmModalLabel">3.07MM INDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          {/* Sol taraf */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor5.png"
              className="img-fluid mb-3"
              alt="3.07MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
          </div>

          {/* Sağ taraf: Parametre ve PROJELER sekmeleri */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor307" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="parametersTab-307"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-307"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-307"
                  aria-selected="true"
                >
                 Ürün Bilgisi
                </button>
              </li>
             {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-307"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-307"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-307"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            {/* Tab İçerikleri */}
            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor307">
              {/* Parametreler */}
              <div
                className="tab-pane fade show active"
                id="parametersContent-307"
                role="tabpanel"
                aria-labelledby="parametersTab-307"
              >
                <ul>
                  <li><b>MODEL ADI:</b> KENT_LED 3.07INDOOR		</li>
                  <li><b>MODÜL ADI:</b> D3.07		</li>
                  <li><b>MODÜL ÖLÇÜSÜ:</b> 320MM X 160MM		</li>
                  <li><b>PİKSEL ARALIĞI:</b> 3.076 MM		</li>
                  <li><b>TARAMA MODU:</b> 26S/52S		</li>
                  <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ:</b> 104 X 52 Dots		</li>
                  <li><b>KABİN ÖLÇÜSÜ:</b>640 X 480		</li>
                  <li><b>KABİN ÇÖZÜNÜRLÜĞÜ:</b> 208 X 156 PİKSEL		</li>
                  <li><b>PARLAKLIK:</b> 350-550  CD/M²		</li>
                  <li><b>MODÜL ARALIĞI:</b> 400 g		</li>
                  <li><b>LAMBA TİPİ:</b> SMD2121		</li>
                  <li><b>DRIVER IC:</b> CONSTANT CURRRENT DRIVE		</li>
                  <li><b>GRAY SCALE:</b> Ara.14		</li>
                  <li><b>MTTF:</b> 10,000 HOURS		</li>
                  <li><b>BLIND SPOT RATE:</b> 0.00001		</li>
                  
                </ul>
              </div>

              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-307"
                role="tabpanel"
                aria-labelledby="projectsTab-307"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/karsilamaisbak.jpg"
                        alt="karsilamaisbak"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Karşılama Salonu</h5>
                        <p className="text-primary">İsbak</p>
                      </div>
                    </div>
                  </div>
                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/interia.jpg"
                        alt="interia"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>İnteria</h5>
                        <p className="text-primary">Home Design center</p>
                      </div>
                    </div>
                  </div>
                  {/* Proje 3 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/konferanssalonu.jpg"
                        alt="konferanssalonu"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Konferans Salonu</h5>
                        <p className="text-primary">Arnavutköy Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 4 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/konferansbeyoglu.jpg"
                        alt="konferansbeyoglu"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Konferans Salonu</h5>
                        <p className="text-primary">Beyoğlu Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  

                </div>
              </div>
              {/* PROJELER SONU */}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
{/* 3.0MM INDOOR LED EKRAN Bitiş */}



          {/* 4MM INDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/indoor6.png" alt="4MM Indoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>4MM INDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#indoorLed4mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#indoorLed4mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı - 4MM INDOOR LED EKRAN */}
<div className="modal fade" id="indoorLed4mmModal" tabIndex="-1" aria-labelledby="indoorLed4mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="indoorLed4mmModalLabel">4MM INDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          
          {/* Sol taraf: Görsel + Projeyi Gör Butonu */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/indoor6.png"
              className="img-fluid mb-3"
              alt="4MM INDOOR LED EKRAN"
              style={{ borderRadius: "12px" }}
            />
            
          </div>

          {/* Sağ taraf: Parametreler */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-indoor4" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="parametersTab-4"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-4"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-4"
                  aria-selected="true"
                >
                 Ürün Bilgisi
                </button>
              </li>
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-4"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-4"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-4"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-indoor4">
              <div
                className="tab-pane fade show active"
                id="parametersContent-4"
                role="tabpanel"
                aria-labelledby="parametersTab-4"
              >
                <ul>
                  <li><b>MODEL ADI	:</b>KENT_LED 4INDOOR								</li>
                                    <li><b>MODÜL ADI	:</b>  D3.07							</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM								</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>4 MM					</li>
                                    <li><b>TARAMA MODU	:</b>20 S				</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b> 80 X 40 Dots								</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>640 X 480								</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  160 X 120 PİKSEL						</li>
                                    <li><b>PARLAKLIK	:</b> 500-550  CD/M²								</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>400 g						</li>
                                    <li><b>LAMBA TİPİ	:</b>SMD2121								</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE				</li>
                                    <li><b>GRAY SCALE	:</b>Ara.14				</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS			</li>
                                    <li><b>BLIND SPOT RATE	:</b>0.00001		</li>
                </ul>
              </div>
              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-4"
                role="tabpanel"
                aria-labelledby="projectsTab-4"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/hizmetbinasi.jpg"
                        alt="hizmetbinasi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Hizmet Binası</h5>
                        <p className="text-primary">Başakşehir Belediyesi</p>
                      </div>
                    </div>
                  </div>
                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/buzpisti.jpg"
                        alt="buzpisti"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Buz Pisti</h5>
                        <p className="text-primary">Zeytinburnu Belediyesi</p>
                      </div>
                    </div>
                  </div>
                 
                  

                </div>
              </div>
              {/* PROJELER SONU */}
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>
{/* 4MM INDOOR LED EKRAN Bitiş */}


        </div>
      </div>
    </div>
    {/* Feature End */}
    {/* Footer Start */}
    <Footer/>
    {/* Footer End */}
    {/* Back to Top */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"><i className="bi bi-arrow-up" /></a>
    {/* JavaScript Libraries */}
    {/* Template Javascript */}
  </div>
  );
}export default ProductIndoor;