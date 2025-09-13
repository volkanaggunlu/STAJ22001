import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section, ShortVideo, Overlay, Topic, Lesson } from "./_types";

// Modularized imports - each category in its own file (2025 version)
export {
  overview,
  halkaBaslangici,
  tigVeIpTutmak,
  zincir,
  ikinciZincir,
  sikIgne,
  halkaninKalani
} from './sections/basic-techniques-2025';

export {
  altiliHalkaninKalani,
  altiliSira2,
  altiliTarifOkuma,
  altiliParantezliTarifOkuma,
  altiliSira3,
  artirmaliAltiliDorduncuSira,
  altiliTemeller2025
} from './sections/altili-techniques-2025';

export {
  sekizliHalkaninKalani,
  sekizliSira2,
  sekizliTarifOkuma,
  sekizliParantezliTarifOkuma,
  sekizliSira3,
  artirmaliSekizliDorduncuSira,
  sekizliTemeller2025
} from './sections/sekizli-techniques-2025';

export {
  artirma,
  belirtecTasima,
  sira2,
  sikIgneDorduncuSira,
  fullSikIgne,
  dogruTarafYanlisTaraf,
  eksiltme,
  elyafDoldur,
  hizliZincirHalka,
  govdeKapat,
  ikiliTirabzan,
  kaydirma,
  ikiliTirabzanArtirması
} from './sections/advanced-techniques-2025';

// Note: This is the 2025 version of the shared content file
// Successfully modularized from 1,300 lines to ~40 lines (97% reduction)
// All sections are now organized in specialized modules:
// - basic-techniques-2025.tsx: Foundation techniques
// - altili-techniques-2025.tsx: 6-stitch specific techniques  
// - sekizli-techniques-2025.tsx: 8-stitch specific techniques
// - advanced-techniques-2025.tsx: Advanced techniques and special operations