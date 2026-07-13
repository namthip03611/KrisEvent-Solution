import { ServiceItem, ProcessStep, Language } from './types';

export const TRANSLATIONS = {
  th: {
    brandName: 'KRIS Event Solutions',
    brandTagline: 'เราคือผู้เชี่ยวชาญด้านการจัดการอีเวนต์และการจัดหาบุคลากรที่ได้รับความไว้วางใจจากแบรนด์ชั้นนำระดับสากล',
    nav: {
      home: 'หน้าแรก',
      about: 'เกี่ยวกับเรา',
      services: 'บริการของเรา',
      portfolio: 'ผลงาน',
      contact: 'ติดต่อเรา',
      requestQuotation: 'ขอใบเสนอราคา',
    },
    hero: {
      badge: 'Professional Services',
      title1: 'ยกระดับงานกิจกรรมด้วย',
      title2: 'มาตรฐานระดับสากล',
      description: 'เราให้บริการจัดการอีเวนต์แบบครบวงจร ตั้งแต่การจัดหาบุคลากรไปจนถึงการบริหารจัดการภาคสนาม เพื่อให้แน่ใจว่าแบรนด์ของคุณจะโดดเด่นและน่าประทับใจที่สุด',
    },
    process: {
      sectionTitle: 'มาตรฐานการทำงานของเรา',
      sectionSubtitle: 'เราให้ความสำคัญกับทุกรายละเอียดเพื่อให้ได้ผลลัพธ์ที่ดีที่สุดสำหรับลูกค้า',
    },
    cta: {
      title: 'พร้อมสร้างประสบการณ์ที่น่าจดจำแล้วหรือยัง?',
      subtitle: 'ปรึกษาเราวันนี้เพื่อรับแผนการจัดการอีเวนต์ที่ออกแบบมาเพื่อแบรนด์ของคุณโดยเฉพาะ',
      contactBtn: 'ติดต่อเราทันที',
      portfolioBtn: 'ดูผลงานที่ผ่านมา',
    },
    footer: {
      description: 'เราคือผู้เชี่ยวชาญด้านการจัดการอีเวนต์และการจัดหาบุคลากรที่ได้รับความไว้วางใจจากแบรนด์ชั้นนำระดับสากล',
      servicesTitle: 'บริการ',
      companyTitle: 'บริษัท',
      legalTitle: 'กฎหมาย',
      rights: '© 2026 KRIS Event Solutions. สงวนลิขสิทธิ์ทั้งหมด',
      privacyPolicy: 'นโยบายความเป็นส่วนตัว',
      termsOfService: 'ข้อตกลงการให้บริการ',
      links: {
        aboutUs: 'เกี่ยวกับเรา',
        portfolio: 'ผลงานของเรา',
        careers: 'ร่วมงานกับเรา',
        contact: 'ติดต่อเรา',
      }
    },
    serviceModal: {
      viewDetails: 'ดูรายละเอียดเพิ่มเติม',
      subServicesTitle: 'บริการย่อยเฉพาะทาง',
      close: 'ปิดหน้าต่าง',
      requestQuotationForThis: 'ขอใบเสนอราคาสำหรับบริการนี้',
    },
    quotationModal: {
      title: 'ขอใบเสนอราคาอีเวนต์',
      subtitle: 'กรอกรายละเอียดเบื้องต้นเพื่อให้ทีมงานของเราติดต่อกลับพร้อมประเมินราคาที่เหมาะสมที่สุด',
      step1: 'ข้อมูลติดต่อ',
      step2: 'รายละเอียดอีเวนต์',
      step3: 'ความต้องการเพิ่มเติม',
      fields: {
        fullName: 'ชื่อ-นามสกุล',
        fullNamePlaceholder: 'เช่น สมชาย ดีใจ',
        companyName: 'ชื่อบริษัท / หน่วยงาน',
        companyNamePlaceholder: 'เช่น บริษัท คริส จำกัด (มหาชน)',
        email: 'อีเมลติดต่อ',
        emailPlaceholder: 'เช่น contact@example.com',
        phoneNumber: 'เบอร์โทรศัพท์',
        phoneNumberPlaceholder: 'เช่น 081-234-5678',
        selectServices: 'เลือกบริการที่สนใจ (เลือกได้มากกว่า 1)',
        eventDate: 'วันที่จัดงาน',
        duration: 'ระยะเวลาจัดงาน (วัน)',
        budget: 'งบประมาณที่ตั้งไว้ (บาท)',
        budgetOptions: {
          placeholder: 'กรุณาเลือกงบประมาณ',
          under50k: 'น้อยกว่า 50,000 บาท',
          between50k200k: '50,000 - 200,000 บาท',
          between200k500k: '200,000 - 500,000 บาท',
          over500k: 'มากกว่า 500,000 บาท',
        },
        additional: 'รายละเอียดหรือความต้องการเพิ่มเติม',
        additionalPlaceholder: 'โปรดระบุรายละเอียด เช่น สถานที่จัดงาน จำนวนสตาฟที่ต้องการ หรือความต้องการพิเศษอื่นๆ',
      },
      buttons: {
        next: 'ขั้นตอนถัดไป',
        back: 'ย้อนกลับ',
        submit: 'ส่งคำขอใบเสนอราคา',
        submitting: 'กำลังบันทึก...',
        successClose: 'ปิดหน้าต่าง',
      },
      success: {
        title: 'ส่งคำขอสำเร็จแล้ว!',
        message: 'ทีมงานผู้เชี่ยวชาญของเราได้รับข้อมูลความต้องการของคุณแล้ว และจะติดต่อกลับพร้อมใบเสนอราคาเบื้องต้นภายใน 24 ชั่วโมง',
        refNo: 'เลขที่อ้างอิงคำขอ',
        summaryTitle: 'สรุปข้อมูลคำขอ',
        contactPerson: 'ผู้ติดต่อ',
        servicesRequested: 'บริการที่สนใจ',
      },
      validation: {
        required: 'กรุณากรอกข้อมูลในช่องนี้',
        emailInvalid: 'รูปแบบอีเมลไม่ถูกต้อง',
        phoneInvalid: 'เบอร์โทรศัพท์ควรมี 9-10 หลัก',
        serviceRequired: 'โปรดเลือกบริการที่สนใจอย่างน้อย 1 รายการ',
      }
    }
  },
  en: {
    brandName: 'KRIS Event Solutions',
    brandTagline: 'We are event management and staffing experts trusted by leading global brands.',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      requestQuotation: 'Request Quotation',
    },
    hero: {
      badge: 'Professional Services',
      title1: 'Elevating Events with',
      title2: 'International Standards',
      description: 'We provide end-to-end event management, from sourcing premium talent to hands-on ground management, ensuring your brand stands out with the highest impact.',
    },
    process: {
      sectionTitle: 'Our Standards & Work Process',
      sectionSubtitle: 'We pay close attention to every detail to ensure the absolute best outcomes for our clients.',
    },
    cta: {
      title: 'Ready to Create an Unforgettable Experience?',
      subtitle: 'Consult with us today to receive an event management plan designed specifically for your brand.',
      contactBtn: 'Contact Us Now',
      portfolioBtn: 'View Past Portfolio',
    },
    footer: {
      description: 'We are event management and staffing experts trusted by leading global brands to execute flawless campaigns.',
      servicesTitle: 'Services',
      companyTitle: 'Company',
      legalTitle: 'Legal',
      rights: '© 2026 KRIS Event Solutions. All rights reserved.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      links: {
        aboutUs: 'About Us',
        portfolio: 'Our Portfolio',
        careers: 'Join Us (Careers)',
        contact: 'Contact Us',
      }
    },
    serviceModal: {
      viewDetails: 'Learn More',
      subServicesTitle: 'Specialized Sub-Services',
      close: 'Close Window',
      requestQuotationForThis: 'Request Quote for This Service',
    },
    quotationModal: {
      title: 'Request Event Quotation',
      subtitle: 'Fill out the preliminary details below so our expert team can reach out with a tailored quotation.',
      step1: 'Contact Info',
      step2: 'Event Details',
      step3: 'Additional Requirements',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g., John Doe',
        companyName: 'Company Name',
        companyNamePlaceholder: 'e.g., KRIS Global Corp',
        email: 'Contact Email',
        emailPlaceholder: 'e.g., contact@example.com',
        phoneNumber: 'Phone Number',
        phoneNumberPlaceholder: 'e.g., 081-234-5678',
        selectServices: 'Select Services of Interest (Multiple Allowed)',
        eventDate: 'Target Event Date',
        duration: 'Duration (Days)',
        budget: 'Estimated Budget (THB)',
        budgetOptions: {
          placeholder: 'Please select budget range',
          under50k: 'Less than 50,000 THB',
          between50k200k: '50,000 - 200,000 THB',
          between200k500k: '200,000 - 500,000 THB',
          over500k: 'More than 500,000 THB',
        },
        additional: 'Additional Requirements or Details',
        additionalPlaceholder: 'Please describe the venue location, number of staff needed, or other special requests.',
      },
      buttons: {
        next: 'Next Step',
        back: 'Go Back',
        submit: 'Submit Quotation Request',
        submitting: 'Saving...',
        successClose: 'Close Window',
      },
      success: {
        title: 'Request Submitted Successfully!',
        message: 'Our expert event coordinators have received your request and will get in touch with an initial quotation within 24 hours.',
        refNo: 'Request Reference Number',
        summaryTitle: 'Request Summary',
        contactPerson: 'Contact Person',
        servicesRequested: 'Requested Services',
      },
      validation: {
        required: 'This field is required',
        emailInvalid: 'Invalid email address format',
        phoneInvalid: 'Phone number should be 9-10 digits',
        serviceRequired: 'Please select at least one service',
      }
    }
  }
};

export const SERVICES_DATA: Record<Language, ServiceItem[]> = {
  th: [
    {
      id: 'event-staffing',
      icon: 'groups',
      title: 'Event Staffing',
      description: 'บริการจัดหาบุคลากรคุณภาพสูงสำหรับงานอีเวนต์ทุกรูปแบบ ไม่ว่าจะเป็นพิธีกร (MC), พริตตี้ (Pretty), โมเดล หรือทีมสต๊าฟผู้เชี่ยวชาญ ที่ผ่านการคัดเลือกและอบรมมาอย่างดี',
      bullets: [
        'พิธีกรและผู้นำเสนอสินค้ามืออาชีพ (Pretty & MC)',
        'ทีมงานลงทะเบียนและต้อนรับ (Reception)',
      ],
      longDescription: 'เราจัดหาและคัดสรรบุคลากรที่มีความสามารถ ตรงตามคาแรกเตอร์และภาพลักษณ์ของแบรนด์คุณ เพื่อให้มั่นใจว่าลูกค้าทุกคนจะได้รับการต้อนรับและการดูแลเป็นอย่างดี พร้อมสร้างความประทับใจระดับพรีเมียมให้กับผู้เข้าร่วมงาน',
      subServices: [
        {
          title: 'Pretty & MC (พริตตี้และเอ็มซี)',
          description: 'พริตตี้ที่โดดเด่นและพิธีกรที่มีไหวพริบยอดเยี่ยม มีทักษะการดึงดูดผู้คนและการสื่อสารข้อความของแบรนด์อย่างมีประสิทธิภาพ'
        },
        {
          title: 'Reception & Registry Staff',
          description: 'ทีมต้อนรับและลงทะเบียนหน้างานที่สุภาพ อบอุ่น มีความคุ้นเคยกับการใช้แอปพลิเคชันระบบคิวหรือแพลตฟอร์มการต้อนรับที่ทันสมัย'
        },
        {
          title: 'Models & Presenters',
          description: 'นายแบบและนางแบบมืออาชีพสำหรับแสดงแฟชั่นโชว์ เปิดตัวสินค้าใหม่ หรือถ่ายภาพประชาสัมพันธ์องค์กร'
        }
      ],
      accentColor: 'bg-primary-container/10 text-primary'
    },
    {
      id: 'retail-support',
      icon: 'storefront',
      title: 'Retail Support',
      description: 'เพิ่มยอดขายและประสิทธิภาพการจัดการ ณ จุดขาย ด้วยทีมงาน Retail Support ที่เข้าใจพฤติกรรมผู้บริโภค พร้อมดูแลเรื่องการเติมสินค้าและการบริการลูกค้าอย่างมืออาชีพ',
      bullets: [
        'พนักงานแนะนำสินค้า (PC/BA)',
        'การบริหารจัดการสต็อกและพื้นที่ขาย',
      ],
      longDescription: 'ยกระดับยอดขายของคุณที่หน้าร้านหรือห้างสรรพสินค้าด้วยทีมงานขาย (PC/BA) ที่มีทักษะการเจรจา มีระเบียบวินัย พร้อมส่งข้อมูลสถิติยอดขายและสต็อกรายวันให้คุณติดตามผลได้อย่างโปร่งใส',
      subServices: [
        {
          title: 'PC & Brand Ambassador',
          description: 'พนักงานแนะนำสินค้าที่ผ่านการอบรม Product Knowledge อย่างเข้มข้น มีความกระตือรือร้นในการขายและบริการ'
        },
        {
          title: 'Merchandiser & Stock Management',
          description: 'ทีมผู้เชี่ยวชาญการจัดเรียงสินค้าบนเชลฟ์ คอยดูแลความถูกต้องของราคา ป้ายโปรโมชัน และการตรวจสอบสินค้าใกล้หมดอายุ'
        },
        {
          title: 'Mystery Shoppers & Audit',
          description: 'บริการตรวจสอบคุณภาพการทำงานของหน้าร้านและสำรวจความพึงพอใจของลูกค้าเพื่อปรับปรุงแบรนด์อย่างสม่ำเสมอ'
        }
      ],
      accentColor: 'bg-secondary-container/30 text-secondary'
    },
    {
      id: 'roadshows',
      icon: 'local_shipping',
      title: 'Roadshows',
      description: 'การจัดกิจกรรมส่งเสริมการตลาดเคลื่อนที่เพื่อเข้าถึงกลุ่มเป้าหมายในวงกว้าง เราดูแลตั้งแต่การวางแผนเส้นทาง การออกแบบบูธ ไปจนถึงการดำเนินงานในทุกพื้นที่',
      bullets: [
        'การวางแผนเส้นทางและประสานงานสถานที่',
        'กิจกรรม Troop และการกระจายตัวอย่างสินค้า',
      ],
      longDescription: 'เปิดโอกาสให้ลูกค้าได้สัมผัสและทดลองใช้ผลิตภัณฑ์ในท้องถิ่นที่ใกล้ตัว ด้วยรถคาราวาน บูธสัญจรเคลื่อนที่ หรือกิจกรรม Troop แจกสินค้าตัวอย่าง ที่สร้างความตื่นเต้นและสร้างการจดจำสูงสุด',
      subServices: [
        {
          title: 'Troop & Sampling Activities',
          description: 'ทีมรณรงค์เดินสายประชาสัมพันธ์และแจกผลิตภัณฑ์ตัวอย่างให้กลุ่มเป้าหมายในจุดที่มีความหนาแน่นสูง'
        },
        {
          title: 'Caravan Route Planning',
          description: 'การวิเคราะห์พฤติกรรมคนในแต่ละพื้นที่เพื่อกำหนดพิกัดจัดบูธ และการประสานงานขอใบอนุญาตใช้เสียงและใช้พื้นที่อย่างถูกต้อง'
        },
        {
          title: 'Mobile Booth Structure',
          description: 'ทีมจัดตั้งและออกแบบโครงสร้างบูธพับได้ บูธเคลื่อนที่ หรือยานพาหนะติดสติ๊กเกอร์แร็พแบรนด์ (Wrap Vehicle) ที่โดดเด่น'
        }
      ],
      accentColor: 'bg-primary-container/10 text-primary'
    },
    {
      id: 'on-site-management',
      icon: 'precision_manufacturing',
      title: 'On-site Management',
      description: 'การบริหารจัดการหน้างานอย่างไร้ที่ติ ด้วยทีม Operation ที่มีความเชี่ยวชาญ แก้ไขปัญหาเฉพาะหน้าได้รวดเร็ว เพื่อให้งานของคุณราบรื่นและเป็นไปตามแผนที่วางไว้',
      bullets: [
        'การควบคุมรันคิวงาน (Stage Manager)',
        'การจัดการด้านเทคนิคและโครงสร้างหน้างาน',
      ],
      longDescription: 'ทีมรันคิวและวิศวกรแสงสีเสียงที่ประสานงานทุกอย่างอย่างเป็นระบบ หมดกังวลเรื่องเหตุการณ์ฉุกเฉินหรือความไม่ลงตัวด้านเทคนิค ด้วยแผนประเมินความเสี่ยงและทีมงานระดับแนวหน้า',
      subServices: [
        {
          title: 'Stage Manager & Director',
          description: 'ผู้กำกับเวทีและคุมคิวสคริปต์ ดนตรี ลำดับพิธีการ ให้ทุกส่วนดำเนินงานอย่างราบรื่น วินาทีต่อวินาที'
        },
        {
          title: 'AV & Lighting Technical Crew',
          description: 'ช่างควบคุมระบบเครื่องเสียง ไฟ เวที ตลอดจนเทคนิคพิเศษ (Special Effects) ที่มีประสบการณ์สูง'
        },
        {
          title: 'Safety & Security Operation',
          description: 'มาตรการรักษาความปลอดภัย จัดการจราจร และการประสานงานหน่วยงานแพทย์ฉุกเฉินกรณีเกิดเหตุการณ์สำคัญ'
        }
      ],
      accentColor: 'bg-secondary-container/30 text-secondary'
    }
  ],
  en: [
    {
      id: 'event-staffing',
      icon: 'groups',
      title: 'Event Staffing',
      description: 'High-quality staffing solutions for all types of events, including professional emcees (MC), pretties, models, and specialized crew who are meticulously selected and trained.',
      bullets: [
        'Professional Emcees & Product Presenters (Pretty & MC)',
        'Reception & Registration Crews',
      ],
      longDescription: 'We provide top-tier event hosts and personnel tailored to represent your brand identity. We ensure that every guest experiences premium hospitality, creating outstanding first impressions and building brand affinity.',
      subServices: [
        {
          title: 'Pretty & MC Sourcing',
          description: 'Highly engaging brand representatives and articulate hosts skilled at capturing attention and delivering core marketing messages.'
        },
        {
          title: 'Registration & Queue Management',
          description: 'Polite, tech-savvy registration teams equipped to handle fast-paced queues, dynamic ticketing systems, and guest-list checks.'
        },
        {
          title: 'Models & Promotional Presenters',
          description: 'Professional modeling talent for runway presentations, product launches, corporate photoshoot activations, and media events.'
        }
      ],
      accentColor: 'bg-primary-container/10 text-primary'
    },
    {
      id: 'retail-support',
      icon: 'storefront',
      title: 'Retail Support',
      description: 'Maximize sales and optimize storefront performance with retail support teams who understand consumer behaviors, inventory handling, and professional customer service.',
      bullets: [
        'Product Advisors (PC/BA)',
        'Stock & Storefront Shelf Management',
      ],
      longDescription: 'Boost retail sales and presence in leading retail outlets with disciplined Product Advisors (PC) and Brand Ambassadors (BA). Our service includes daily digital progress reports tracking active sales targets, shelf presence, and competitor metrics.',
      subServices: [
        {
          title: 'PC & Brand Ambassadors',
          description: 'Extensively briefed sales personnel with deep product knowledge, high energy, and persuasive customer conversion techniques.'
        },
        {
          title: 'Visual Merchandising & Stock Control',
          description: 'Dedicated merchandisers ensuring perfect shelf layouts, price display correctness, stock replenishments, and rotation standards.'
        },
        {
          title: 'Mystery Shopping & Store Audits',
          description: 'Objective store performance reviews, compliance checks, and customer service reviews conducted by undercover experts.'
        }
      ],
      accentColor: 'bg-secondary-container/30 text-secondary'
    },
    {
      id: 'roadshows',
      icon: 'local_shipping',
      title: 'Roadshows',
      description: 'Mobile marketing campaigns designed to reach broad audience pools. We handle route mapping, custom booth designs, permissions, and ground operations in all provinces.',
      bullets: [
        'Route Planning & Venue Coordination',
        'Troop Activations & Product Sampling',
      ],
      longDescription: 'Bring your products directly into high-traffic neighborhood hubs with mobile caravan trucks, interactive pop-up booths, and energetic troop activities that ignite massive local buzz.',
      subServices: [
        {
          title: 'Troop & Product Sampling',
          description: 'Energetic promotional parades and direct product trial delivery crews in crowded shopping districts or community spaces.'
        },
        {
          title: 'Route Planning & Legal Permits',
          description: 'Strategic geographic research to match target demographics, coordinate parkings, and secure sound, municipality, and space permits.'
        },
        {
          title: 'Custom Mobile Vehicle & Booths',
          description: 'Fitted out display vehicles, premium wraps, and quick-setup pop-up structures built to withstand outdoors and look spectacular.'
        }
      ],
      accentColor: 'bg-primary-container/10 text-primary'
    },
    {
      id: 'on-site-management',
      icon: 'precision_manufacturing',
      title: 'On-site Management',
      description: 'Flawless execution by expert operation managers. Rapid problem-solvers who coordinate schedules, audio-visual techs, and staging to keep events on track and within script.',
      bullets: [
        'Stage Management & Queue Controllers',
        'Technical & Structural Oversight',
      ],
      longDescription: 'Ensure your event runs smoothly with seasoned operation directors and stage managers who synchronize light, sound, video, and human elements flawlessly. We maintain tight schedules and manage contingencies proactively.',
      subServices: [
        {
          title: 'Stage Management & Directing',
          description: 'Second-by-second show controllers who cue speakers, adjust multimedia, and coordinate live ceremonies securely.'
        },
        {
          title: 'Audio Visual & Technical Crew',
          description: 'Expert sound engineers, lighting technicians, LED display managers, and special-effects controllers overseeing safety and quality.'
        },
        {
          title: 'Safety & Crowd Management',
          description: 'Safety audits, hazard mitigation planning, venue security cordons, and emergency medical service arrangements.'
        }
      ],
      accentColor: 'bg-secondary-container/30 text-secondary'
    }
  ]
};

export const PROCESS_STEPS_DATA: Record<Language, ProcessStep[]> = {
  th: [
    {
      stepNumber: '01',
      title: 'Strategy',
      description: 'วิเคราะห์ความต้องการเชิงลึก กลุ่มเป้าหมาย และเป้าหมายธุรกิจเพื่อวางกลยุทธ์จัดหาบุคลากรและกิจกรรมให้บรรลุ KPI สูงสุด'
    },
    {
      stepNumber: '02',
      title: 'Execution',
      description: 'ลงมือดำเนินงานด้วยทีมบุคลากรมืออาชีพที่ผ่านการซักซ้อม ประสานงานผู้มีส่วนเกี่ยวข้อง และจัดแจงความปลอดภัยอย่างเข้มงวด'
    },
    {
      stepNumber: '03',
      title: 'Quality Control',
      description: 'ประเมินผลอย่างต่อเนื่องหน้างาน วัดผลด้วยระบบดิจิทัล ตรวจสอบและรายงานสรุปหลังจบงานพร้อมสถิติตัวเลขที่มีประโยชน์'
    }
  ],
  en: [
    {
      stepNumber: '01',
      title: 'Strategy',
      description: 'Perform deep-dive analysis of your target demographic and business objectives to formulate the best staffing and roadshow KPIs.'
    },
    {
      stepNumber: '02',
      title: 'Execution',
      description: 'Execute campaigns with meticulously briefed teams, synchronized timelines, and secure event-ground coordination.'
    },
    {
      stepNumber: '03',
      title: 'Quality Control',
      description: 'Continuous on-site auditing, real-time digital check-ins, and a detailed post-event summary report with valuable consumer insights.'
    }
  ]
};
