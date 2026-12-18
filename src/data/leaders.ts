import abioyeJoyImg from "../assets/leaders/Joy Abioye.jpeg";
import adedayoAdeyemiImg from "../assets/leaders/Adedayo Adeyemi.png";
import agboolaZainabImg from "../assets/leaders/agboola zainab.jpg";
import ajalaOmoladeImg from "../assets/leaders/Omolade Ajala.jpeg";
import ajayiPaulImg from "../assets/leaders/paul Ajayi.jpg";
import alliAbdulQuayumImg from "../assets/leaders/Abdul Quayum Alli.jpg";
import ashiruRidwanullahImg from "../assets/leaders/Ridwanullah Ashiru (Xcellent).png";
import ayelagbeTimothyImg from "../assets/leaders/Ayelagbe Timothy.jpg";
import dadaSuccessImg from "../assets/leaders/Success Dada.jpg";
import ebosetaOmonzejieImg from "../assets/leaders/Eboseta Omonzejie.png";
import eguagieWealthImg from "../assets/leaders/Wealth O. Eguagie.jpg";
import falolaOluwaseyiImg from "../assets/leaders/Oluwaseyi Falola.jpg";
import fasasiFaheezahImg from "../assets/leaders/Versace Faheezah.jpg";
import kehindeAdigunImg from "../assets/leaders/Kehinde Adigun.png";
import latinwoOyinkansolaImg from "../assets/leaders/Latinwo Oyinkansola.jpeg";
import margaretBellaImg from "../assets/leaders/Margaret Bella-Omunagbe.jpg";
import muizAdisaImg from "../assets/leaders/Muiz Adisa.jpg";
import mujahidahTogundeImg from "../assets/leaders/Mujahidah Togunde.jpeg";
import ogundimuShakiratImg from "../assets/leaders/Ogundimu Shakirat.jpg";
import ogungbayiImranImg from "../assets/leaders/Imran Ogungbayi.jpg";
import olamideLawalImg from "../assets/leaders/Olamide Lawal.jpg";
import oluwasanmiOmoleyeImg from "../assets/leaders/Oluwasanmi Omoleye.jpg";
import orebiyiEmmanuelImg from "../assets/leaders/Emmanuel Orebiyi.jpg";
import suruTimileyinImg from "../assets/leaders/Suru Cornelius.jpg";
import yesufuJohnpraiseImg from "../assets/leaders/Yesufu Adegbayi.jpeg";

export type LeaderCategory =
  | "Executive Committee"
  | "Society Chairs"
  | "Specialized Leads";

export type LeaderSocials = {
  linkedin?: string;
  email?: string;
  x?: string;
};

export type Leader = {
  name: string;
  role: string;
  image: string;
  categories: LeaderCategory[];
  socials?: LeaderSocials;
  index: number;
};

const leaderEntries: Omit<Leader, "index">[] = [
  {
    name: "Timothy Adejare Ayelagbe",
    role: "Student Branch Chair",
    image: ayelagbeTimothyImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Olamide Lawal",
    role: "Student Branch Vice Chair",
    image: olamideLawalImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Falola Oluwaseyi",
    role: "General Secretary",
    image: falolaOluwaseyiImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Omozejie Eboseta Patricia",
    role: "Assistant General Secretary",
    image: ebosetaOmonzejieImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Omoyele Oluwasanmi Joshua",
    role: "Membership Development Officer",
    image: oluwasanmiOmoleyeImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Fasasi Fehaeezh Funmilola",
    role: "Treasurer",
    image: fasasiFaheezahImg,
    categories: ["Executive Committee"],
  },
  {
    name: "Margaret Efomhe Bella Omunage",
    role: "Community Manager",
    image: margaretBellaImg,
    categories: ["Executive Committee", "Specialized Leads"],
  },
  {
    name: "Shakirat Adetutu Ogundimu",
    role: "Media Team Lead",
    image: ogundimuShakiratImg,
    categories: ["Executive Committee", "Specialized Leads"],
  },
  {
    name: "Ajala Lord's Refuge Omolade",
    role: "Assistant to Media Lead",
    image: ajalaOmoladeImg,
    categories: ["Executive Committee", "Specialized Leads"],
  },
  {
    name: "Kehinde Adigun",
    role: "Webmaster",
    image: kehindeAdigunImg,
    categories: ["Executive Committee", "Specialized Leads"],
  },
  {
    name: "Timileyin Suru",
    role: "CAS Chair",
    image: suruTimileyinImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Alli Abdul Quayum Olamide",
    role: "CAS Vice Chair",
    image: alliAbdulQuayumImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Ogungbayi Imran",
    role: "CAS Vice Chair",
    image: ogungbayiImranImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Johnpraise Yesufu",
    role: "ComSoc Chair",
    image: yesufuJohnpraiseImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Mujahidah Dasola Togunde",
    role: "ComSoc Vice Chair",
    image: mujahidahTogundeImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Ajayi Paul Oluwatimilehin",
    role: "CIS Chair",
    image: ajayiPaulImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Agboola Zainab",
    role: "CIS Vice Chair",
    image: agboolaZainabImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Abioye Oluwadamilola Joy",
    role: "Computer Society Co-Chair",
    image: abioyeJoyImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Dada Success",
    role: "Computer Society Co-Chair",
    image: dadaSuccessImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Ashiru Ridwanullah",
    role: "IAS Chair",
    image: ashiruRidwanullahImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Adisa Muiz Opeyemi",
    role: "RAS Chair",
    image: muizAdisaImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Adeyemi Ibrahim Adedayo",
    role: "RAS Vice Chair",
    image: adedayoAdeyemiImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Orebiyi Emmanuel Oluwatimileyin",
    role: "RAS Vice Chair",
    image: orebiyiEmmanuelImg,
    categories: ["Society Chairs"],
  },
  {
    name: "Oyinkansola Latinwo",
    role: "WIE Chair / Lead",
    image: latinwoOyinkansolaImg,
    categories: ["Society Chairs", "Specialized Leads"],
  },
  {
    name: "Wealth Osazumamwen Eguagie",
    role: "WIE Vice Chair",
    image: eguagieWealthImg,
    categories: ["Society Chairs", "Specialized Leads"],
  },
];

export const leaders: Leader[] = leaderEntries.map((leader, index) => ({
  ...leader,
  index,
}));
