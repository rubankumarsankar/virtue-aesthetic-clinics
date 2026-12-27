/** Keep the profile out of search until the clinic verifies credentials, scope and consent. */
export const DR_AKSHAYAA_APPROVED = false;
export const DR_AKSHAYAA_PATH = "/doctors/dr-akshayaa-jc";
/** Replace only with a clinic-approved portrait. */
export const DR_AKSHAYAA_PORTRAIT: string | undefined = undefined;

const name = "Dr. Akshayaa JC";
const college = "Asan Memorial Dental College & Hospital";

export const drAkshayaaListing = {
  name,
  role: "Clinical Cosmetologist & Aesthetic Trainer",
  image: DR_AKSHAYAA_PORTRAIT
    ? { src: DR_AKSHAYAA_PORTRAIT, alt: `${name}, clinical cosmetologist` }
    : { src: "/images/doctors/akshayaa-profile-illustration.webp", alt: "" },
  link: DR_AKSHAYAA_PATH,
  text: "Dr. Akshayaa works alongside our dermatologist to help with tanning, uneven skin tone and marks left after acne.",
};

export const drAkshayaa = {
  ...drAkshayaaListing,
  meta: {
    title: "Dr. Akshayaa JC | Clinical Cosmetologist in Ambattur",
    description: "View Dr. Akshayaa JC's qualifications, dental registration, cosmetology training and experience as a clinical cosmetologist in Ambattur.",
  },
  registration: "25513",
  college,
  qualifications: [
    ["BDS (Bachelor of Dental Surgery)", college],
    ["Certificate in Clinical Cosmetology", "NCVTE, India"],
    ["Certificate in Facial Aesthetics", "IEBDAC (International Education Board, Department of Aesthetics and Cosmetology)"],
    ["Master course in micropigmentation and semi-permanent make-up", "Aesthetics Accreditation International, Arizona, USA"],
  ],
  experience: [
    ["Virtue Aesthetic Clinic, Ambattur", "Clinical Cosmetologist & Aesthetic Trainer since September 2026"],
    ["VCare", "Cosmetologist and Clinical Trainer"],
    ["Selftune", "Clinical Cosmetology Consultant"],
  ],
  concerns: [
    { title: "Sun tan and uneven tone", treatments: ["Tan Removal"] },
    { title: "Dull, tired-looking skin", treatments: ["Facial Treatments"] },
    { title: "Skin care during acne treatment and marks left after acne", treatments: ["Acne Treatment", "Pigmentation Treatment"] },
    { title: "Early signs of sagging", treatments: ["Skin Tightening & Lifting"] },
  ],
  approach: [
    {
      title: "Your first visit",
      text: "Dr. Akshayaa asks about your history and examines your skin. She may also do a skin test or scalp check. She plans your treatment after this assessment.",
    },
    {
      title: "When she involves the dermatologist",
      text: "Dr. Akshayaa refers you to the dermatologist first for painful nodular or cystic acne, scalp infections such as tinea, psoriasis, red, itchy or irritated skin, lichenoid pigmentation, viral warts or any mole that looks unusual.",
    },
    {
      title: "Caring for brown skin",
      text: "Brown skin can darken after a treatment that is too strong. She chooses the strength of each treatment carefully and makes sun protection part of every plan.",
    },
  ],
  aftercare: [
    "Use sunscreen every day.",
    "Protect your skin barrier and avoid active ingredients unless advised to use them.",
    "Come back for reviews or check in online so she can adjust your plan.",
  ],
  languages: ["Tamil", "English", "Telugu"],
  hours: "10:30 am – 7:00 pm",
  bring: "Your current medicines, previous prescriptions and any recent test reports",
};
