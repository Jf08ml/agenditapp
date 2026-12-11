// Clientes reales con un plan de pago activo que dieron permiso para aparecer
// en la web (datos de la app, diciembre 2026). Los logos son los que cada
// negocio subió a su branding en AgenditApp (ImageKit).
// Al dar de baja a un negocio, quitarlo de aquí y de CasosDeExito.

const IK = "https://ik.imagekit.io/6cx9tc1kx/galaxia/";

export type Cliente = { nombre: string; logo?: string };

export const CLIENTES: Cliente[] = [
  { nombre: "Estudio Rosa Jardín", logo: `${IK}1000667830_7GxR9La2v.png` },
  { nombre: "Galaxia Glamour", logo: `${IK}zoomed_rounded_image_zD4ZLGstl.png` },
  { nombre: "Espacio Mosaico", logo: `${IK}WhatsApp_Image_2026-02-11_at_3.07.37_PM_eGOnviCqq.jpeg` },
  { nombre: "Oriana Centro de Estética", logo: `${IK}622662_139fFBAVE.jpg` },
  { nombre: "Sináptica", logo: `${IK}Gemini_Generated_Image_cpy36rcpy36rcpy3_2kloltsG1.png` },
  { nombre: "Vivi Barrantes Studio", logo: `${IK}WhatsApp_Image_2026-10-19_at_4.52.44_PM_Plp7T6j4_.jpeg` },
  { nombre: "Cutz Barber", logo: `${IK}IMG_1496_wlO7W4Q2E.jpeg` },
  { nombre: "New York Barber Luxury", logo: `${IK}WhatsApp_Image_2026-11-12_at_11.55.04_AM_AgJb4WA6Y.jpeg` },
  { nombre: "Sermed Empresarial del Norte", logo: `${IK}Logo_SERMED.jpg_Y8rzrmAdi.jpeg` },
  { nombre: "Aruna Studio", logo: `${IK}WhatsApp_Image_2026-10-05_at_5.10.09_PM_0SRDMn8Q7.jpeg` },
  { nombre: "Casa de Belleza V y G", logo: `${IK}casavellezavyg_3qdCGT90X.png` },
  { nombre: "Camilash Studio", logo: `${IK}Untitled_design_b77QO21Y2.png` },
  { nombre: "Cata Cruz Nails", logo: `${IK}Gemini_Generated_Image_1rl1bg1rl1bg1rl1_PiOH1fScXr.png` },
  { nombre: "Centro de Belleza Angel's", logo: `${IK}732049c2-b7ea-443f-a22f-0be0538e0f2f_0ce2cs7g2.jpeg` },
  { nombre: "Demy Brows Studio", logo: `${IK}IMG_20240720_210931_689_AghpX2eUL.jpeg` },
  { nombre: "Diana Vargas Studio", logo: `${IK}imagen_2026-10-22_144734460_mHZ6M6FCq.png` },
  { nombre: "Dulce Maria Spa", logo: `${IK}ulcemaria_W3G0wdesb.png` },
  { nombre: "Exclusiva Estudio", logo: `${IK}142048_dmuFmlYy_.jpg` },
  { nombre: "Happy Feet Nails Spa", logo: `${IK}WhatsApp_Image_2026-10-31_at_9.16.42_PM_L3GUjoNhA.jpeg` },
  { nombre: "LZ Nails", logo: `${IK}4c07299e-d54c-466c-9690-7fc6b0241db0_k9amca3EMz.jpeg` },
  { nombre: "Mimos para Ti", logo: `${IK}WhatsApp_Image_2026-09-24_at_2.28.58_PM_7mAUSEZVY.jpeg` },
  { nombre: "NachicaStudio", logo: `${IK}B114C9BA-EDBC-4774-B71F-9AC7ABA3978B_eHBCTvzG_.png` },
  { nombre: "Nails Club", logo: `${IK}nailsclub_WrSn6tGPg.png` },
  { nombre: "Oasisnails by Andrea", logo: `${IK}oasis_FlIrwvLnS.png` },
  { nombre: "Patagonia Desarrollo Integral", logo: `${IK}Patagonia_desarrollo_integral_logo_color_fondo_blanco_tmPzQZxQL.png` },
  { nombre: "Soylashista", logo: `${IK}soylashista_3wLAVWAqC.png` },
  { nombre: "TECE", logo: `${IK}a181ec66-184d-4bf3-8183-5eaf80821571_ewC-jOym-.jpeg` },
  { nombre: "Vibra Equina", logo: `${IK}vibralogo_AFo-_2HnJ.webp` },
  { nombre: "Vitalidad & Bienestar", logo: `${IK}WhatsApp_Image_2026-09-13_at_6.26.22_PM_HmgOmoiOR.jpeg` },
  { nombre: "Harmony Beauty Studio" },
];

export const logoDe = (nombre: string) => CLIENTES.find((c) => c.nombre === nombre)?.logo;
