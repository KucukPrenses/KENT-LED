import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
function SSS() {
  return (
    <div>
              {/* Spinner Start */}
               {/* <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center">
                <div className="spinner-grow text-primary" style={{width: '3rem', height: '3rem'}} role="status">
                  <span className="sr-only">Loading...</span>
                </div>
              </div>  */}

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
          SIKÇA SORULAN SORULAR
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
               ANASAYFA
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
              SSS
            </li>
          </ol>
        </nav>
      </div>
    </div>
              {/* Page Header End */}

              <div className="container-xxl py-5">
                <div className="container">
                  <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
                    <h1>Sıkça Sorulan Sorular</h1>
                  </div>

                 
                
 <div class="accordion" id="accordionPanelsStayOpenExample">
  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingOne">
      <button class="accordion-button" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseOne" aria-expanded="true"
        aria-controls="panelsStayOpen-collapseOne">
        LED ekran nedir ve neden tercih edilmelidir?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseOne" class="accordion-collapse collapse show"
      aria-labelledby="panelsStayOpen-headingOne">
      <div class="accordion-body">
        <strong>LED ekranlar, yüksek parlaklık ve canlı renkleriyle dikkat çeken dijital ekranlardır. 
          Geleneksel ekranlara göre daha uzun ömürlü, enerji verimli ve her türlü ortamda net görüntü sağlar.
          Reklam, bilgilendirme ve görsel şovlarda en etkili çözümdür.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingTwo">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseTwo" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseTwo">
        LED ekranların başlıca kullanım alanları nelerdir?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseTwo" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingTwo">
      <div class="accordion-body">
        <strong>Açık hava reklamcılığı, mağaza vitrinleri,
          AVM içi tanıtımlar, stadyumlar, konser ve fuarlar, kamu bilgilendirme sistemleri,
          oteller, ulaşım alanları (havaalanı, metro, otogar) gibi birçok alanda kullanılır.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingThree">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseThree" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseThree">
        LED ekranların iç mekân ve dış mekân modelleri arasındaki farklar nelerdir?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseThree" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingThree">
      <div class="accordion-body">
        <strong>İç mekân LED ekranları, genellikle daha düşük parlaklık seviyelerine sahipken, dış mekân LED ekranları yüksek parlaklık ve dayanıklılık için tasarlanmıştır. Dış mekân modelleri, hava koşullarına karşı daha dayanıklıdır ve genellikle IP65 veya daha yüksek koruma sınıfına sahiptir.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingFour">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseFour" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseFour">
        LED ekranlarda çözünürlük ne anlama gelir?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseFour" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingFour">
      <div class="accordion-body">
        <strong>Çözünürlük, piksel aralığı (Pixel Pitch) ile ifade edilir. Örneğin P2, P3, P5 gibi. Piksel aralığı küçüldükçe ekran daha net görüntü sunar. İç mekân için genellikle P2–P4, dış mekân için P6–P10 tercih edilir.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingFive">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseFive" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseFive">
        LED ekranların enerji tüketimi nasıldır?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseFive" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingFive">
      <div class="accordion-body">
        <strong>LED ekranlar yüksek parlaklıklarına rağmen enerji verimlidir. Ortalama tüketim ekran boyutu, çözünürlük ve parlaklık ayarına bağlıdır. İç mekân ekranlar daha az enerji harcarken, dış mekânlarda daha güçlü aydınlatma nedeniyle tüketim artar.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingSix">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseSix" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseSix">
        LED ekranların ömrü ne kadardır?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseSix" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingSix">
      <div class="accordion-body">
        <strong>Kaliteli LED ekranların ömrü 100.000 saate kadar çıkar. Bu, yaklaşık 10 yıl sürekli kullanım anlamına gelir. Doğru bakım ve ortam koşulları ömrü uzatır.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingSeven">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseSeven" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseSeven">
        LED ekranlar hangi içerikleri gösterebilir?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseSeven" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingSeven">
      <div class="accordion-body">
        <strong>Video, fotoğraf, animasyon, canlı yayın, duyuru yazıları, saat-tarih bilgisi, sosyal medya entegrasyonu ve reklam içerikleri gösterilebilir. Yazılım sayesinde içerikler kolayca yüklenip planlanabilir.</strong>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <h2 class="accordion-header" id="panelsStayOpen-headingEight">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
        data-bs-target="#panelsStayOpen-collapseEight" aria-expanded="false"
        aria-controls="panelsStayOpen-collapseEight">
        LED ekranları uzaktan yönetmek mümkün müdür?
      </button>
    </h2>
    <div id="panelsStayOpen-collapseEight" class="accordion-collapse collapse"
      aria-labelledby="panelsStayOpen-headingEight">
      <div class="accordion-body">
        <strong>Evet, LED ekranlar uzaktan yönetilebilir. Genellikle bir yazılım veya uygulama aracılığıyla içerikler uzaktan yüklenebilir, güncellenebilir ve planlanabilir. Bu, özellikle birden fazla ekranın bulunduğu durumlarda büyük kolaylık sağlar.</strong>
      </div>
    </div>
  </div>
</div>


                 </div>
                
           
            
              <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"><i className="bi bi-arrow-up" /></a>
              {/* JavaScript Libraries */}
              {/* Template Javascript */}
            </div>
            {/* Footer Start */}
              <Footer/>
              {/* Footer End */}
              {/* Back to Top */}
               
            </div>
  );
}   export default SSS;