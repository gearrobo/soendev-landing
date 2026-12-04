const translations = {
  id: {
    nav_solutions:"Solusi",nav_work:"Proyek",nav_about:"Tentang",nav_contact:"Kontak",nav_cta:"Mulai diskusi",
    hero_eyebrow:"INDEPENDENT TECHNOLOGY & ENGINEERING",hero_title:"Teknologi yang bekerja.<br><em>Solusi yang berdampak.</em>",
    hero_lead:"Kami merancang dan membangun solusi digital, IoT, dan sistem cerdas yang membantu bisnis memahami kondisi, mengotomatisasi proses, dan mengambil keputusan lebih baik.",
    hero_primary:"Jelajahi solusi",hero_secondary:"Lihat area keahlian",hero_note:"FROM HARDWARE TO INTELLIGENT SOFTWARE",visual_status:"SYSTEMS THINKING",scroll:"GULIR UNTUK MENJELAJAHI",
    solutions_eyebrow:"APA YANG KAMI KERJAKAN",solutions_title:"Dari ide menjadi<br><em>sistem yang nyata.</em>",solutions_intro:"Menghubungkan perangkat, data, dan aplikasi dalam satu ekosistem yang dirancang sesuai kebutuhan operasional.",
    s1_title:"IoT & Monitoring",s1_desc:"Pemantauan sensor, telemetri, konektivitas, dan perangkat lapangan secara terukur.",
    s2_title:"AI & Computer Vision",s2_desc:"Analisis video dan pengenalan objek untuk membantu memahami aktivitas di area operasional.",
    s3_title:"Software & Platforms",s3_desc:"Dashboard, aplikasi web, API, dan sistem informasi yang menyatukan alur kerja.",
    s4_title:"Embedded Engineering",s4_desc:"Perancangan perangkat elektronik, firmware, integrasi sensor, dan sistem berdaya rendah.",
    approach_eyebrow:"CARA KAMI BERPIKIR",approach_title:"Bukan sekadar teknologi.<br><em>Teknologi yang tepat guna.</em>",approach_desc:"Setiap proyek dimulai dari masalah nyata. Kami memilih pendekatan yang masuk akal, membangun secara bertahap, lalu menghubungkan hasilnya dengan kebutuhan pengguna.",approach_link:"Kenali pendekatan kami",
    p1_title:"Understand",p1_desc:"Memahami kebutuhan, lingkungan, dan batasan.",p2_title:"Engineer",p2_desc:"Merancang arsitektur hardware dan software.",p3_title:"Integrate",p3_desc:"Menghubungkan perangkat, data, dan platform.",p4_title:"Improve",p4_desc:"Menguji, mengevaluasi, dan menyempurnakan.",
    work_eyebrow:"AREA PENERAPAN",work_title:"Teknologi untuk<br><em>tantangan sehari-hari.</em>",work_intro:"Beberapa area solusi yang dapat dikembangkan dan disesuaikan dengan kebutuhan bisnis maupun lingkungan.",
    w1_label:"LINGKUNGAN TERHUBUNG",w1_title:"Environmental monitoring",w1_desc:"Data sensor dan status perangkat dalam satu dashboard.",w2_label:"RUANG CERDAS",w2_title:"Video analytics",w2_desc:"Deteksi objek dan penghitungan aktivitas berbasis kamera.",w3_label:"EDGE & EMBEDDED",w3_title:"Smart devices",w3_desc:"Perangkat sensor dan kontrol yang dirancang sesuai kebutuhan.",
    about_eyebrow:"TENTANG SOENDEV",about_title:"Membangun jembatan<br>antara <em>dunia fisik</em><br>dan digital.",about_desc:"SoenDev adalah identitas engineering dan pengembangan teknologi yang berfokus pada integrasi perangkat, perangkat lunak, dan data. Kami percaya solusi terbaik bukan yang paling rumit, tetapi yang paling relevan dan dapat diandalkan.",
    contact_eyebrow:"PUNYA TANTANGAN?",contact_title:"Mari bangun sesuatu<br><em>yang berarti.</em>",contact_desc:"Punya ide, kebutuhan sistem, atau tantangan operasional? Mari mulai dengan percakapan.",contact_note:"INFORMASI KONTAK AKAN DITAMBAHKAN DI SINI",
    footer_text:"Merancang teknologi untuk kebutuhan nyata.",back_top:"Kembali ke atas ↑"
  },
  en: {
    nav_solutions:"Solutions",nav_work:"Work",nav_about:"About",nav_contact:"Contact",nav_cta:"Let's talk",
    hero_eyebrow:"INDEPENDENT TECHNOLOGY & ENGINEERING",hero_title:"Technology that works.<br><em>Solutions that matter.</em>",
    hero_lead:"We design and build digital, IoT, and intelligent system solutions that help businesses understand their operations, automate processes, and make better decisions.",
    hero_primary:"Explore solutions",hero_secondary:"Explore our expertise",hero_note:"FROM HARDWARE TO INTELLIGENT SOFTWARE",visual_status:"SYSTEMS THINKING",scroll:"SCROLL TO EXPLORE",
    solutions_eyebrow:"WHAT WE DO",solutions_title:"From ideas to<br><em>working systems.</em>",solutions_intro:"Connecting devices, data, and applications into an ecosystem designed around real operational needs.",
    s1_title:"IoT & Monitoring",s1_desc:"Measurable monitoring for sensors, telemetry, connectivity, and field devices.",
    s2_title:"AI & Computer Vision",s2_desc:"Video analytics and object recognition to understand activity in operational spaces.",
    s3_title:"Software & Platforms",s3_desc:"Dashboards, web applications, APIs, and information systems that bring workflows together.",
    s4_title:"Embedded Engineering",s4_desc:"Electronics, firmware, sensor integration, and low-power system design.",
    approach_eyebrow:"HOW WE THINK",approach_title:"More than technology.<br><em>Technology with purpose.</em>",approach_desc:"Every project starts with a real problem. We choose a practical approach, build iteratively, and connect the result to the people who use it.",approach_link:"Discover our approach",
    p1_title:"Understand",p1_desc:"Understand the needs, environment, and constraints.",p2_title:"Engineer",p2_desc:"Design the hardware and software architecture.",p3_title:"Integrate",p3_desc:"Connect devices, data, and platforms.",p4_title:"Improve",p4_desc:"Test, evaluate, and continuously refine.",
    work_eyebrow:"AREAS OF APPLICATION",work_title:"Technology for<br><em>everyday challenges.</em>",work_intro:"Solution areas that can be developed and tailored to business and environmental needs.",
    w1_label:"CONNECTED ENVIRONMENTS",w1_title:"Environmental monitoring",w1_desc:"Sensor data and device status in one dashboard.",w2_label:"INTELLIGENT SPACES",w2_title:"Video analytics",w2_desc:"Camera-based object detection and activity counting.",w3_label:"EDGE & EMBEDDED",w3_title:"Smart devices",w3_desc:"Sensor and control devices designed around specific needs.",
    about_eyebrow:"ABOUT SOENDEV",about_title:"Bridging the gap<br>between the <em>physical</em><br>and digital worlds.",about_desc:"SoenDev is an engineering and technology development practice focused on connecting devices, software, and data. We believe the best solution is not the most complicated one, but the one that is relevant and dependable.",
    contact_eyebrow:"HAVE A CHALLENGE?",contact_title:"Let's build something<br><em>that matters.</em>",contact_desc:"Have an idea, a system requirement, or an operational challenge? Let's start with a conversation.",contact_note:"CONTACT DETAILS WILL BE ADDED HERE",
    footer_text:"Engineering technology for real-world needs.",back_top:"Back to top ↑"
  }
};

let currentLang = "id";
const langToggle = document.getElementById("langToggle");
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langToggle.textContent = lang === "id" ? "EN" : "ID";
  langToggle.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "id" ? "en" : "id"));

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}
