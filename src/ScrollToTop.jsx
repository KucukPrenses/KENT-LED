import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
// normalde react-router-dom linki ile baska bir sayfaya gidildiginde sayfa scroll konumunu korur.
// bunun onune gecmek icin scrolltotop jsx dosyasini ekledik.