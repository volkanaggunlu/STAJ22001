import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section, ShortVideo, Overlay, Topic, Lesson } from "./_types";

// Modularized imports - each category in its own file
export {
  overview,
  halkaBaslangici,
  tigVeIpTutmak,
  zincir,
  sikIgne,
  halkaninKalani
} from './sections/basic-techniques';

export {
  altiliHalkaninKalani,
  altiliSira2,
  altiliTarifOkuma,
  altiliParantezliTarifOkuma,
  altiliSira3,
  altiliTemeller
} from './sections/altili-techniques';

export {
  sekizliHalkaninKalani,
  sekizliSira2,
  sekizliTarifOkuma,
  sekizliParantezliTarifOkuma,
  sekizliSira3,
  sekizliTemeller
} from './sections/sekizli-techniques';

export {
  artirma,
  belirtecTasima,
  eksiltme,
  elyafDoldur,
  hizliZincirHalka,
  govdeKapat,
  ikiliTirabzan,
  kaydirma,
  dogruTarafYanlisTaraf
} from './sections/advanced-techniques';

// Note: Additional sections that need to be modularized:
// - ikinciArtirma
// - sira2
// - artirmaliAltiliDorduncuSira
// - artirmaliSekizliDorduncuSira
// - sikIgneDorduncuSira
// - fullSikIgne
// - ikiliTirabzanArtirması
// 
// These sections are temporarily commented out until they are moved to appropriate files
// They can be found in the original 1,389 line file and should be distributed among the
// modular files above based on their functionality