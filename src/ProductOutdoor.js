import Footer from "./Footer";
import Navbar from "./Navbar";
import Header from "./Header";
function ProductOutdoor() {

  return (
    <div>
        <Header/>
        <Navbar/>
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
           OUTDOOR ÜRÜNLERİMİZ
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
              OUTDOOR 
            </li>
          </ol>
        </nav>
      </div>
    </div>
        {/* Page Header End */}
        {/* Team Start */}
        <div className="container-xxl py-5">
          <div className="container">
            <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: '600px'}}>
            <p className="d-inline-block   border rounded-pill py-2 px-4" style={{ fontSize: '35px' }}>Ürünlerimiz</p>
              
            </div>
            <div className="row g-4">
           {/* 2.5MM OUTDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor1.png" alt="2.5MM Outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>2.5MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed25mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed25mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı */}
<div className="modal fade" id="outdoorLed25mmModal" tabIndex="-1" aria-labelledby="outdoorLed25mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed25mmModalLabel">2.5MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          
          {/* Sol taraf: Görsel ve Projeyi Gör butonu */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img
              id="zoomableImage"
              src="img/outdoor1.png"
              className="img-fluid mb-3"
              alt="2.5MM OUTDOOR LED EKRAN"
            />
            
          </div>

          {/* Sağ taraf: Sekmeli içerik */}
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
                <ul>
                                    <li><b>MODEL ADI	:</b>KENT_LED 2.5OUTDOOR									</li>
                                    <li><b>MODÜL ADI	:</b>  D2.5									</li>
                                    <li><b>MODÜL ÖLÇÜSÜ	:</b>320MM X 160MM										</li>
                                    <li><b>PİKSEL ARALIĞI	:</b>2.5 MM						</li>
                                    <li><b>TARAMA MODU	:</b>16 S					</li>
                                    <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b>128  X 64 Dots										</li>
                                    <li><b>KABİN ÖLÇÜSÜ	:</b>960 X 960									</li>
                                    <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b>  384 X 384 PİKSEL							</li>
                                    <li><b>PARLAKLIK	:</b> 3500-4000 CD/M²										</li>
                                    <li><b>MODÜL AĞIRLIĞI	:</b>460g								</li>
                                    <li><b>LAMBA TİPİ	:</b>SMD1415										</li>
                                    <li><b>DRIVER IC	:</b>CONSTANT CURRRENT DRIVE				</li>
                                    <li><b>GRAY SCALE	:</b>14--16						</li>
                                    <li><b>MTTF	:</b>  10,000 HOURS			</li>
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
{/* 2.5MM OUTDOOR LED EKRAN Bitiş */}
    

            {/* 3.076MM OUTDOOR LED EKRAN Başlangıcı */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor2.png" alt="3.076MM Outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>3.076MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed3076mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed3076mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı - 3.076MM OUTDOOR LED EKRAN */}
<div className="modal fade" id="outdoorLed3076mmModal" tabIndex="-1" aria-labelledby="outdoorLed3076mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed3076mmModalLabel">3.076MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">

          {/* Sol Kısım: Görsel ve Buton */}
          <div className="col-md-4 text-center" style={{ position: "relative" }}>
            <img id="zoomableImage-outdoor3076" src="img/outdoor2.png" className="img-fluid mb-4" alt="3.076MM OUTDOOR LED EKRAN" />
            
          </div>
{/* Sağ Kısım: Sekmeli Bilgiler */}
<div className="col-md-6">
  <ul
    className="nav nav-tabs ms-3"
    id="outdoor3076Tabs"
    role="tablist"
  >
    <li className="nav-item" role="presentation">
      <button
        className="nav-link active fs-5"
        id="productInfoTab-outdoor3076"
        data-bs-toggle="tab"
        data-bs-target="#productInfoContent-outdoor3076"
        type="button"
        role="tab"
        aria-controls="productInfoContent-outdoor3076"
        aria-selected="true"
      >
        Ürün Bilgisi
      </button>
    </li>

    {/* 🔴 PROJELER TAB */}
    <li className="nav-item" role="presentation">
      <button
        className="nav-link fs-5 "
        id="projectsTab-3076"
        data-bs-toggle="tab"
        data-bs-target="#projectsContent-3076"
        type="button"
        role="tab"
        aria-controls="projectsContent-3076"
        aria-selected="false"
      >
        PROJELER
      </button>
    </li>
  </ul>

            <div className="tab-content pt-4 fs-5" id="outdoor3076TabContent">
              <div
                className="tab-pane fade show active"
                id="productInfoContent-outdoor3076"
                role="tabpanel"
                aria-labelledby="productInfoTab-outdoor3076"
              >
                <ul>
                  <li><b>MODEL ADI :</b> KENT_LED 3.07OUTDOOR</li>
                  <li><b>MODÜL ADI :</b> D3.076</li>
                  <li><b>MODÜL ÖLÇÜSÜ :</b> 320MM X 160MM</li>
                  <li><b>PİKSEL ARALIĞI :</b> 3.076 MM</li>
                  <li><b>TARAMA MODU :</b> 13 S</li>
                  <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ :</b> 104 X 52 Dots</li>
                  <li><b>KABİN ÖLÇÜSÜ :</b> 960 X 960</li>
                  <li><b>KABİN ÇÖZÜNÜRLÜĞÜ :</b> 312 X 312 PİKSEL</li>
                  <li><b>PARLAKLIK :</b> 3500-4000 CD/M²</li>
                  <li><b>MODÜL AĞIRLIĞI :</b> 465g</li>
                  <li><b>LAMBA TİPİ :</b> SMD1415</li>
                  <li><b>DRIVER IC :</b> CONSTANT CURRRENT DRIVE</li>
                  <li><b>GRAY SCALE :</b> 14--16</li>
                  <li><b>MTTF :</b> 10,000 HOURS</li>
                  <li><b>BLIND SPOT RATE :</b> 0.00001</li>
                </ul>
              </div>
              {/* 🔴 PROJELER İÇERİĞİ */}
            <div
              className="tab-pane fade"
              id="projectsContent-3076"
              role="tabpanel"
              aria-labelledby="projectsTab-3076"
            >
              <div className="row g-4">
                {/* Proje 1*/}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/ramada.jpg"
                      alt="ramada"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Etkinlik Alanı</h5>
                      <p className="text-primary">Ramada Otel</p>
                    </div>
                  </div>
                </div>

                {/* Proje 2 */}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/beyoglu.jpg"
                      alt="beyoglu"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Ek Hizmet Binası</h5>
                      <p className="text-primary">Beyoğlu Belediyesi</p>
                    </div>
                  </div>
                </div>

                {/* Proje 3 */}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/cocukparki.jpg"
                      alt="cocukparki"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Çocuk Oyun Parkı</h5>
                      <p className="text-primary">Fatih Belediyesi</p>
                    </div>
                  </div>
                </div>

                {/* Proje 4 */}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/gizia.jpg"
                      alt="gizia"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Gizia</h5>
                      <p className="text-primary">Laleli</p>
                    </div>
                  </div>
                </div>

                {/* Proje 5 */}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/ciftyonlutotem.jpg"
                      alt="Totem"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Çift Yönlü Totem</h5>
                      <p className="text-primary">Bağcılar Belediyesi</p>
                    </div>
                  </div>
                </div>

                {/* Proje 6 */}
                <div className="col-lg-4 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/clp.jpg"
                      alt="clp"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>CLP Ekran</h5>
                      <p className="text-primary">Fatih Belediyesi</p>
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
{/* 3.076MM OUTDOOR LED EKRAN Bitişi */}

            
              
              
             {/* 4MM OUTDOOR LED EKRAN Başlangıcı */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor3.png" alt="4MM Outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>4MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed4mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed4mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı */}
<div className="modal fade" id="outdoorLed4mmModal" tabIndex="-1" aria-labelledby="outdoorLed4mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed4mmModalLabel">4MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">

          {/* Sol: Görsel + Buton */}
          <div className="col-md-4 text-center position-relative">
            <img id="zoomableImage-outdoor4" src="img/outdoor3.png" className="img-fluid mb-3" alt="4MM OUTDOOR LED EKRAN" />
            
          </div>

          {/* Sağ: Sekmeler */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="outdoor4Tabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="productInfoTab-outdoor4"
                  data-bs-toggle="tab"
                  data-bs-target="#productInfoContent-outdoor4"
                  type="button"
                  role="tab"
                  aria-controls="productInfoContent-outdoor4"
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

            <div className="tab-content pt-4 fs-5" id="outdoor4TabContent">
              {/* Ürün Bilgisi */}
              <div
                className="tab-pane fade show active"
                id="productInfoContent-outdoor4"
                role="tabpanel"
                aria-labelledby="productInfoTab-outdoor4"
              >
                <ul>
                  <li><b>MODEL ADI :</b> KENT_LED 4.0OUTDOOR</li>
<li><b>MODÜL ADI :</b> D4.00</li>
<li><b>MODÜL ÖLÇÜSÜ :</b> 320MM X 160MM</li>
<li><b>PİKSEL ARALIĞI :</b> 4 MM</li>
<li><b>TARAMA MODU :</b> 10 S</li>
<li><b>MODÜL ÇÖZÜNÜRLÜĞÜ :</b> 80 X 40 Dots</li>
<li><b>KABİN ÖLÇÜSÜ :</b> 960 X 960</li>
<li><b>KABİN ÇÖZÜNÜRLÜĞÜ :</b> 240 X 240 PİKSEL</li>
<li><b>PARLAKLIK :</b> 4500-5000 CD/M²</li>
<li><b>MODÜL AĞIRLIĞI :</b> 443g</li>
<li><b>LAMBA TİPİ :</b> SMD1921</li>
<li><b>DRIVER IC :</b> CONSTANT CURRRENT DRIVE</li>
<li><b>GRAY SCALE :</b> 12--14</li>
<li><b>MTTF :</b> 10,000 HOURS</li>
<li><b>BLIND SPOT RATE :</b> 0.00001</li>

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
                {/* Proje 1*/}
                <div className="col-lg-5 col-md-6 wow fadeInUp">
                  <div className="card h-100 text-center border-0">
                    <img
                      className="card-img-top img-fluid"
                      src="img/mobilledekran.jpg"
                      alt="mobilledekran"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5>Mobil Led Ekran</h5>
                      <p className="text-primary">Gaziosmanpaşa Belediyesi</p>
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
{/* 4MM OUTDOOR LED EKRAN Bitişi */}



               {/* 5MM OUTDOOR LED EKRAN Başlangıcı */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor4.png" alt="5MM Outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>5MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed5mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed5mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal Tanımı */}
<div className="modal fade" id="outdoorLed5mmModal" tabIndex="-1" aria-labelledby="outdoorLed5mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed5mmModalLabel">5MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">

          {/* Sol: Görsel + Buton */}
          <div className="col-md-4 text-center position-relative">
            <img id="zoomableImage-outdoor5" src="img/outdoor4.png" className="img-fluid mb-3" alt="5MM OUTDOOR LED EKRAN" />
            
          </div>

          {/* Sağ: Sekmeler */}
          <div className="col-md-6">
            <ul className="nav nav-tabs" id="outdoor5Tabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active fs-5"
                  id="productInfoTab-outdoor5"
                  data-bs-toggle="tab"
                  data-bs-target="#productInfoContent-outdoor5"
                  type="button"
                  role="tab"
                  aria-controls="productInfoContent-outdoor5"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-50"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-50"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-50"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>

            </ul>

            <div className="tab-content pt-4 fs-5" id="outdoor5TabContent">
              {/* Ürün Bilgisi */}
              <div
                className="tab-pane fade show active"
                id="productInfoContent-outdoor5"
                role="tabpanel"
                aria-labelledby="productInfoTab-outdoor5"
              >
                <ul>
                  <li><b>MODEL ADI :</b> KENT_LED 5.0OUTDOOR</li>
<li><b>MODÜL ADI :</b> D5.00</li>
<li><b>MODÜL ÖLÇÜSÜ :</b> 320MM X 160MM</li>
<li><b>PİKSEL ARALIĞI :</b> 5 MM</li>
<li><b>TARAMA MODU :</b> 8 S</li>
<li><b>MODÜL ÇÖZÜNÜRLÜĞÜ :</b> 64 X 32 Dots</li>
<li><b>KABİN ÖLÇÜSÜ :</b> 960 X 960</li>
<li><b>KABİN ÇÖZÜNÜRLÜĞÜ :</b> 192 X 192 PİKSEL</li>
<li><b>PARLAKLIK :</b> 4500-5000 CD/M²</li>
<li><b>MODÜL AĞIRLIĞI :</b> 452 g</li>
<li><b>LAMBA TİPİ :</b> SMD1921/SMD2727</li>
<li><b>DRIVER IC :</b> CONSTANT CURRRENT DRIVE</li>
<li><b>GRAY SCALE :</b> 12--14</li>
<li><b>MTTF :</b> 10,000 HOURS</li>
<li><b>BLIND SPOT RATE :</b> .00001</li>

                </ul>
              </div>

             
              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-50"
                role="tabpanel"
                aria-labelledby="projectsTab-50"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/cerrahpasa.jpg"
                        alt="cerrahpasa"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Cerrahpaşa Kütüphanesi</h5>
                        <p className="text-primary">Fatih Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/belediyebinasibahcelievler.jpg"
                        alt="belediyebinasibahcelievler"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Belediye Binası</h5>
                        <p className="text-primary">Bahçelievler Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 3 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/belediyebinasibeyoglu.jpg"
                        alt="belediyebinasibeyoglu"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Belediye Binası Önü</h5>
                        <p className="text-primary">Beyoğlu Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 4 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/belediyebinasifatih.jpg"
                        alt="fatihbinasi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Belediye Binası</h5>
                        <p className="text-primary">Fatih Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 5 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/sultangazi.jpg"
                        alt="sultangazi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Cephe Ekran</h5>
                        <p className="text-primary">Sultangazi Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 6 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/collesium.jpg"
                        alt="collesium"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Curve Ekran</h5>
                        <p className="text-primary">Collesium AVM</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 7 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/istwest.jpg"
                        alt="istwest"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>İSTWEST</h5>
                        <p className="text-primary">Bahçelievler Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 8 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/totemuskudar.jpg"
                        alt="totemuskudar"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Çift Yönlü Totem</h5>
                        <p className="text-primary">Üsküdar Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 9 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/sirinevlermeydan.jpg"
                        alt="sirinevlermeydan"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Şirinevler Meydanı</h5>
                        <p className="text-primary">Bahçelievler Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 10 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/milletbahcesi.jpg"
                        alt="milletbahcesi"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Millet Bahçesi</h5>
                        <p className="text-primary">Zeytinburnu Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 11 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/esenyurt.jpg"
                        alt="esenyurt"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Meydan Totem</h5>
                        <p className="text-primary">Esenyurt Belediyesi</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 12 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/bayrampasa.jpg"
                        alt="bayrampasa"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Çift Yönlü Totem</h5>
                        <p className="text-primary">Bayrampaşa Belediyesi</p>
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
{/* 5MM OUTDOOR LED EKRAN Bitişi */}


            

             {/* 6.67MM OUTDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor5.png" alt="6.67MM outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>6.67MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed667mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed667mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal */}
<div className="modal fade" id="outdoorLed667mmModal" tabIndex="-1" aria-labelledby="outdoorLed667mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed667mmModalLabel">6.67MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          <div className="col-md-4 text-center position-relative">
            <img id="zoomableImage" src="img/outdoor5.png" className="img-fluid mb-3" alt="6.67MM OUTDOOR LED EKRAN" />

            
          </div>

          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-outdoor667" role="tablist">
              <li className="nav-item" role="presentation">
               <button
                  className="nav-link active fs-5"
                  id="parametersTab-667"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-667"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-667"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
               {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-667"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-667"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-667"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
              
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-outdoor667">
              <div
                className="tab-pane fade show active"
                id="parametersContent-667"
                role="tabpanel"
                aria-labelledby="parametersTab-667"
              >
                <ul>
                  <li><b>MODEL ADI :</b> KENT_LED 6.6OUTDOOR		</li>
<li><b>MODÜL ADI :</b> D6.67		</li>
<li><b>MODÜL ÖLÇÜSÜ :</b> 320MM X 160MM		</li>
<li><b>PİKSEL ARALIĞI :</b> 6.667 MM		</li>
<li><b>TARAMA MODU :</b>6S		</li>
<li><b>MODÜL ÇÖZÜNÜRLÜĞÜ :</b> 48 X 24 Dots		</li>
<li><b>KABİN ÖLÇÜSÜ :</b> 960 X 960</li>
<li><b>KABİN ÇÖZÜNÜRLÜĞÜ :</b> 144 X 144 PİKSEL		</li>
<li><b>PARLAKLIK :</b> 4000-4500 CD/M²		</li>
<li><b>MODÜL AĞIRLIĞI :</b> 436g		</li>
<li><b>LAMBA TİPİ :</b> SMD2727		</li>
<li><b>DRIVER IC :</b> CONSTANT CURRRENT DRIVE</li>
<li><b>GRAY SCALE :</b> 12--14</li>
<li><b>MTTF :</b> 10,000 HOURS</li>
<li><b>BLIND SPOT RATE :</b> .00001</li>
                </ul>
              </div>

              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-667"
                role="tabpanel"
                aria-labelledby="projectsTab-667"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/papara.jpg"
                        alt="papara"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Score Board</h5>
                        <p className="text-primary">Papara Park</p>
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
{/* 6.67MM OUTDOOR LED EKRAN Bitişi */}


              {/* 8.00MM OUTDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor6.png" alt="8.00MM outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>8.00MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed8mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed8mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal */}
<div className="modal fade" id="outdoorLed8mmModal" tabIndex="-1" aria-labelledby="outdoorLed8mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed8mmModalLabel">8.00MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          <div className="col-md-4 text-center position-relative">
            <img id="zoomableImage" src="img/outdoor6.png" className="img-fluid mb-3" alt="8.00MM OUTDOOR LED EKRAN" />

            
          </div>

          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-outdoor8" role="tablist">
              <li className="nav-item" role="presentation">
               <button
                  className="nav-link active fs-5"
                  id="parametersTab-8"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-8"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-8"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
              {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-8"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-8"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-8"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
              
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-outdoor8">
              <div
                className="tab-pane fade show active"
                id="parametersContent-8"
                role="tabpanel"
                aria-labelledby="parametersTab-8"
              >
                <ul>
                  <li><b>MODEL ADI :</b> KENT_LED 6.6OUTDOOR		</li>
<li><b>MODÜL ADI :</b> D6.67		</li>
<li><b>MODÜL ÖLÇÜSÜ :</b> 320MM X 160MM		</li>
<li><b>PİKSEL ARALIĞI :</b> 6.667 MM		</li>
<li><b>TARAMA MODU :</b>6S		</li>
<li><b>MODÜL ÇÖZÜNÜRLÜĞÜ :</b> 48 X 24 Dots		</li>
<li><b>KABİN ÖLÇÜSÜ :</b> 960 X 960</li>
<li><b>KABİN ÇÖZÜNÜRLÜĞÜ :</b> 144 X 144 PİKSEL		</li>
<li><b>PARLAKLIK :</b> 4000-4500 CD/M²		</li>
<li><b>MODÜL AĞIRLIĞI :</b> 436g		</li>
<li><b>LAMBA TİPİ :</b> SMD2727		</li>
<li><b>DRIVER IC :</b> CONSTANT CURRRENT DRIVE</li>
<li><b>GRAY SCALE :</b> 12--14</li>
<li><b>MTTF :</b> 10,000 HOURS</li>
<li><b>BLIND SPOT RATE :</b> .00001</li>
                </ul>
              </div>
              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-8"
                role="tabpanel"
                aria-labelledby="projectsTab-8"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/arena.jpg"
                        alt="arena"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Curve Ekran</h5>
                        <p className="text-primary">Star Arena AVM</p>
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
{/* 8.00MM OUTDOOR LED EKRAN Bitişi */}

              {/* 10.00MM OUTDOOR LED EKRAN Başlangıc */}
<div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
  <div className="team-item position-relative rounded overflow-hidden equal-card">
    <div className="overflow-hidden">
      <img className="img-fluid" src="img/outdoor7.png" alt="10.00MM outdoor Led Ekran" />
    </div>
    <div className="team-text bg-light text-center p-4">
      <h5>10.00MM OUTDOOR LED EKRAN</h5>
      <div className="team-social text-center">
        <a
          href="#outdoorLed10mmModal"
          className="btn"
          data-bs-toggle="modal"
          data-bs-target="#outdoorLed10mmModal"
        >
          Detaylar
        </a>
      </div>
    </div>
  </div>
</div>

{/* Modal */}
<div className="modal fade" id="outdoorLed10mmModal" tabIndex="-1" aria-labelledby="outdoorLed10mmModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="outdoorLed10mmModalLabel">10.00MM OUTDOOR LED EKRAN</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
      </div>
      <div className="modal-body">
        <div className="row align-items-center">
          <div className="col-md-4 text-center position-relative">
            <img id="zoomableImage" src="img/outdoor7.png" className="img-fluid mb-3" alt="10.00MM OUTDOOR LED EKRAN" />

            
          </div>

          <div className="col-md-6">
            <ul className="nav nav-tabs" id="myTabs-outdoor10" role="tablist">
              <li className="nav-item" role="presentation">
               <button
                  className="nav-link active fs-5"
                  id="parametersTab-10"
                  data-bs-toggle="tab"
                  data-bs-target="#parametersContent-10"
                  type="button"
                  role="tab"
                  aria-controls="parametersContent-10"
                  aria-selected="true"
                >
                  Ürün Bilgisi
                </button>
              </li>
               {/* 🔴 PROJELER TAB */}
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link fs-5 "
                  id="projectsTab-10"
                  data-bs-toggle="tab"
                  data-bs-target="#projectsContent-10"
                  type="button"
                  role="tab"
                  aria-controls="projectsContent-10"
                  aria-selected="false"
                >
                  PROJELER
                </button>
              </li>
            </ul>

            <div className="tab-content pt-4 fs-5" id="myTabContents-outdoor16">
              <div
                className="tab-pane fade show active"
                id="parametersContent-10"
                role="tabpanel"
                aria-labelledby="parametersTab-10"
              >
                <ul>
                  <li><b>MODEL ADI	:</b> KENT_LED 10.0OUTDOOR		</li>
                  <li><b>MODÜL ADI	:</b> D10.00		</li>
                  <li><b>MODÜL ÖLÇÜSÜ	:</b> 320MM X 160MM		</li>
                  <li><b>PİKSEL ARALIĞI	:</b>10  MM		</li>
                  <li><b>TARAMA MODU	:</b> 2S		</li>
                  <li><b>MODÜL ÇÖZÜNÜRLÜĞÜ	:</b> 32 X 16 Dots		</li>
                  <li><b>KABİN ÖLÇÜSÜ:</b> 960 X 960		</li>
                  <li><b>KABİN ÇÖZÜNÜRLÜĞÜ	:</b> 96 X 96 PİKSEL		</li>
                  <li><b>PARLAKLIK	:</b> 5000-5500 CD/M²		</li>
                  <li><b>MODÜL AĞIRLIĞI	:</b> 462 g		</li>
                  <li><b>LAMBA TİPİ	:</b> SMD3535		</li>
                  <li><b>DRIVER IC	:</b> CONSTANT CURRRENT DRIVE		</li>
                  <li><b>GRAY SCALE	:</b> 12--14		</li>
                  <li><b>MTTF	:</b> 10,000 HOURS		</li>
                  <li><b>BLIND SPOT RATE	:</b> 0.00001		</li>
                  
                </ul>
              </div>
              {/* 🔴 PROJELER İÇERİĞİ */}
              <div
                className="tab-pane fade"
                id="projectsContent-10"
                role="tabpanel"
                aria-labelledby="projectsTab-10"
              >
                <div className="row g-4">
                  {/* Proje 1 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/cepheekran.jpg"
                        alt="tv24"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Cephe Ekran</h5>
                        <p className="text-primary">Bayrampaşa Axis İstanbul</p>
                      </div>
                    </div>
                  </div>

                  {/* Proje 2 */}
                  <div className="col-lg-4 col-md-6 wow fadeInUp">
                    <div className="card h-100 text-center border-0">
                      <img
                        className="card-img-top img-fluid"
                        src="img/metrogarden.jpg"
                        alt="metrogarden"
                        style={{ height: "150px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5>Cephe Ekran</h5>
                        <p className="text-primary">Metro Garden AVM</p>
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
{/* 10.00MM OUTDOOR LED EKRAN Bitişi */}




            </div>
          </div>
        </div>
        {/* Team End */}
        {/* Footer Start */}
    <Footer/>
    {/* Footer End */}
    {/* Back to Top */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"><i className="bi bi-arrow-up" /></a>
    {/* JavaScript Libraries */}
    {/* Template Javascript */}
      </div>

      );
}export default ProductOutdoor;