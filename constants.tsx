import { 
  Smile, 
  Stethoscope, 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  Calendar,
  Phone
} from 'lucide-react';

export const DOCTOR_NAME = "Dr. João Alfredo Gonçalves Junior";
export const INSTAGRAM_HANDLE = "@drjoaoalfredo";
export const INSTAGRAM_FOLLOWERS = "3.5k";
export const WHATSAPP_NUMBER = "5511999999999"; 

export const CONTENT = {
  PT: {
    doctorTitle: "Cirurgião Dentista",
    doctorSubtitle: "Especialista em Ortodontia, Ortopedia Bioprogressiva & Invisalign",
    nav: [
      { label: 'Início', href: '#home' },
      { label: 'Sobre', href: '#about' },
      { label: 'Tratamentos', href: '#services' },
      { label: 'Resultados', href: '#gallery' },
      { label: 'Depoimentos', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contato', href: '#contact' },
    ],
    hero: {
      tag: "Aceitando novos pacientes",
      titleStart: "Transformando sorrisos,",
      titleEnd: "renovando a vida.",
      description: `Tecnologia de ponta e atendimento humanizado para você sorrir com confiança.`,
      cta: "Agendar Avaliação",
      secondaryCta: "Conhecer Tratamentos",
      badges: ["Invisalign Doctor", "Tecnologia 3D"],
      experienceCard: {
        label: "Experiência",
        value: "10+ Anos de Atuação"
      }
    },
    about: {
      followersLabel: "Seguidores no Instagram",
      stats: {
        exp: { value: "10+", label: "Anos de Exp." },
        smiles: { value: "5k+", label: "Sorrisos" }
      },
      sectionTitle: "Sobre o Especialista",
      headline: "Excelência e dedicação em cada detalhe do seu sorriso.",
      bio: [
        `Olá, sou o ${DOCTOR_NAME}. Minha missão é proporcionar saúde, função e estética através de uma odontologia moderna e humanizada.`,
        "Com especialização em Ortodontia e Ortopedia Bioprogressiva, dedico-me a corrigir a posição dos dentes e ossos maxilares, garantindo não apenas um sorriso bonito, mas uma face harmônica e funcional.",
        "Como Invisalign Doctor, ofereço o que há de mais moderno em alinhadores transparentes, proporcionando tratamentos mais rápidos, confortáveis e discretos. Além disso, atuo com excelência em Endodontia (tratamento de canal) e Traumatologia Bucomaxilofacial."
      ],
      credentials: [
        "Especialista em Ortodontia & Ortopedia Bioprogressiva",
        "Invisalign Provider",
        "Membro da Sociedade Brasileira de Ortodontia"
      ]
    },
    services: {
      sectionTitle: "Tratamentos",
      headline: "Cuidado completo para sua saúde bucal",
      description: "Utilizamos as mais recentes tecnologias para oferecer tratamentos precisos, confortáveis e duradouros.",
      items: [
        {
          id: 'ortho',
          title: 'Ortodontia & Aparelhos',
          description: 'Correção da posição dos dentes e dos ossos maxilares posicionados de forma inadequada.',
          icon: Smile,
        },
        {
          id: 'invisalign',
          title: 'Invisalign',
          description: 'Alinhadores transparentes feitos sob medida. A alternativa estética e confortável aos aparelhos metálicos.',
          icon: Sparkles,
        },
        {
          id: 'endo',
          title: 'Endodontia',
          description: 'Tratamento de canal com tecnologia de ponta para salvar dentes danificados ou infectados.',
          icon: Activity,
        },
        {
          id: 'bioprog',
          title: 'Ortopedia Bioprogressiva',
          description: 'Filosofia que busca o equilíbrio facial e funcional através do redirecionamento do crescimento.',
          icon: Stethoscope,
        },
        {
          id: 'trauma',
          title: 'Traumatologia Bucomaxilofacial',
          description: 'Diagnóstico e tratamento cirúrgico de doenças, traumatismos e anomalias.',
          icon: ShieldCheck,
        },
        {
          id: 'estetica',
          title: 'Estética Dental',
          description: 'Clareamento, facetas e procedimentos para harmonizar e iluminar o seu sorriso.',
          icon: Calendar,
        },
      ]
    },
    gallery: {
      sectionTitle: "Galeria",
      headline: "Transformações Reais",
      linkText: "Quero transformar meu sorriso",
      loadMore: "Ver Mais Casos",
      loading: "Carregando...",
      items: [
        { 
          id: 1, 
          imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80", 
          category: "Estética", 
          description: "Harmonização do sorriso natural" 
        },
        { 
          id: 2, 
          imageUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80", 
          category: "Ortodontia", 
          description: "Tratamento com aparelho estético" 
        },
        { 
          id: 3, 
          imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80", 
          category: "Clareamento", 
          description: "Resultado de clareamento a laser" 
        },
        { 
          id: 4, 
          imageUrl: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80", 
          category: "Invisalign", 
          description: "Alinhamento com Invisalign" 
        },
      ],
      extraImages: [
        {
          imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
          category: "Prevenção",
          description: "Check-up completo"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
          category: "Tecnologia",
          description: "Scanner intraoral"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80",
          category: "Estética",
          description: "Facetas de porcelana"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?auto=format&fit=crop&w=800&q=80", 
          category: "Clareamento",
          description: "Sorriso brilhante"
        }
      ]
    },
    testimonials: {
      sectionTitle: "Depoimentos",
      headline: "O que nossos pacientes dizem",
      items: [
        {
          id: 1,
          name: "Mariana Silva",
          text: "O Dr. João transformou meu sorriso com o Invisalign. O processo foi muito mais rápido do que eu imaginava e o atendimento é impecável.",
          role: "Paciente Invisalign",
        },
        {
          id: 2,
          name: "Carlos Eduardo",
          text: "Excelente profissional. Fiz um tratamento de canal sem dor nenhuma. A clínica é super moderna e aconchegante.",
          role: "Paciente Endodontia",
        },
        {
          id: 3,
          name: "Fernanda Costa",
          text: "Levei meu filho para colocar aparelho e o cuidado do Dr. João com crianças é fantástico. Recomendo de olhos fechados!",
          role: "Mãe de Paciente",
        },
        {
          id: 4,
          name: "Roberto Almeida",
          text: "Recuperei minha autoestima com os implantes. O resultado ficou incrivelmente natural. Profissionalismo nota 10!",
          role: "Paciente Implantes",
        },
      ]
    },
    faq: {
      sectionTitle: "Dúvidas Frequentes",
      headline: "Perguntas Comuns",
      items: [
        {
          question: "Vocês aceitam convênio odontológico?",
          answer: "Atendemos na modalidade particular para garantir a máxima qualidade e personalização em cada tratamento. No entanto, fornecemos toda a documentação necessária para que você possa solicitar o reembolso junto ao seu convênio, caso seu plano ofereça essa opção."
        },
        {
          question: "Quanto tempo dura o tratamento com Invisalign?",
          answer: "O tempo de tratamento varia de acordo com a complexidade de cada caso. Em média, tratamentos com Invisalign podem ser até 2x mais rápidos que aparelhos convencionais, variando geralmente entre 6 a 18 meses. Na sua avaliação inicial, faremos uma estimativa precisa."
        },
        {
          question: "O clareamento dental causa sensibilidade?",
          answer: "A sensibilidade é uma reação possível, mas temporária. Utilizamos técnicas modernas e produtos de alta qualidade que minimizam o desconforto. Além disso, personalizamos a concentração do gel clareador para o perfil de cada paciente."
        },
        {
          question: "De quanto em quanto tempo devo fazer uma limpeza?",
          answer: "Recomendamos a profilaxia (limpeza) a cada 6 meses para a maioria dos pacientes. Esse intervalo permite prevenir a formação de tártaro, cáries e doenças gengivais, mantendo sua saúde bucal sempre em dia."
        }
      ]
    },
    booking: {
      title: "Agende sua Consulta",
      description: "Estamos prontos para cuidar do seu sorriso. Preencha o formulário ou entre em contato direto pelo WhatsApp.",
      phoneLabel: "Telefone / WhatsApp",
      hoursLabel: "Horário de Atendimento",
      hoursWeek: "Seg - Sex: 08h às 19h",
      hoursSat: "Sáb: 08h às 13h",
      note: "* Retornaremos o contato o mais breve possível para confirmar o horário.",
      form: {
        nameLabel: "Nome Completo",
        namePlaceholder: "Seu nome",
        phoneLabel: "Telefone (WhatsApp)",
        phonePlaceholder: "(XX) 99999-9999",
        dateLabel: "Data Preferida",
        serviceLabel: "Tratamento de Interesse",
        submit: "Solicitar Agendamento",
        options: {
          general: "Avaliação Geral",
          ortho: "Ortodontia",
          invisalign: "Invisalign",
          endo: "Endodontia (Canal)",
          estetica: "Estética Dental",
          other: "Outros"
        }
      }
    },
    footer: {
      description: "Especialista em Ortodontia e Endodontia. Cuidando do seu sorriso com excelência e tecnologia.",
      quickLinks: "Links Rápidos",
      contact: "Contato",
      rights: "Desenvolvido com ❤️"
    }
  },
  EN: {
    doctorTitle: "Dental Surgeon",
    doctorSubtitle: "Specialist in Orthodontics, Bioprogressive Orthopedics & Invisalign",
    nav: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Treatments', href: '#services' },
      { label: 'Results', href: '#gallery' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      tag: "Accepting new patients",
      titleStart: "Transforming smiles,",
      titleEnd: "renewing lives.",
      description: `Cutting-edge technology and humanized care for you to smile with confidence.`,
      cta: "Book Consultation",
      secondaryCta: "Our Treatments",
      badges: ["Invisalign Doctor", "3D Technology"],
      experienceCard: {
        label: "Experience",
        value: "10+ Years Active"
      }
    },
    about: {
      followersLabel: "Instagram Followers",
      stats: {
        exp: { value: "10+", label: "Years Exp." },
        smiles: { value: "5k+", label: "Smiles" }
      },
      sectionTitle: "About the Specialist",
      headline: "Excellence and dedication in every detail of your smile.",
      bio: [
        `Hello, I am ${DOCTOR_NAME}. My mission is to provide health, function, and aesthetics through modern and humanized dentistry.`,
        "Specializing in Orthodontics and Bioprogressive Orthopedics, I dedicate myself to correcting the position of teeth and jaw bones, ensuring not only a beautiful smile but a harmonic and functional face.",
        "As an Invisalign Doctor, I offer the latest in clear aligners, providing faster, comfortable, and discreet treatments. Additionally, I excel in Endodontics (root canal treatment) and Maxillofacial Traumatology."
      ],
      credentials: [
        "Specialist in Orthodontics & Bioprogressive Orthopedics",
        "Invisalign Provider",
        "Member of the Brazilian Society of Orthodontics"
      ]
    },
    services: {
      sectionTitle: "Treatments",
      headline: "Complete care for your oral health",
      description: "We use the latest technologies to offer precise, comfortable, and long-lasting treatments.",
      items: [
        {
          id: 'ortho',
          title: 'Orthodontics & Braces',
          description: 'Correction of improperly positioned teeth and jaw bones.',
          icon: Smile,
        },
        {
          id: 'invisalign',
          title: 'Invisalign',
          description: 'Custom-made clear aligners. The aesthetic and comfortable alternative to metal braces.',
          icon: Sparkles,
        },
        {
          id: 'endo',
          title: 'Endodontics',
          description: 'State-of-the-art root canal treatment to save damaged or infected teeth.',
          icon: Activity,
        },
        {
          id: 'bioprog',
          title: 'Bioprogressive Orthopedics',
          description: 'Philosophy seeking facial and functional balance through growth redirection.',
          icon: Stethoscope,
        },
        {
          id: 'trauma',
          title: 'Maxillofacial Traumatology',
          description: 'Diagnosis and surgical treatment of diseases, injuries, and defects.',
          icon: ShieldCheck,
        },
        {
          id: 'estetica',
          title: 'Dental Aesthetics',
          description: 'Whitening, veneers, and procedures to harmonize and brighten your smile.',
          icon: Calendar,
        },
      ]
    },
    gallery: {
      sectionTitle: "Gallery",
      headline: "Real Transformations",
      linkText: "I want to transform my smile",
      loadMore: "View More Cases",
      loading: "Loading...",
      items: [
        { 
          id: 1, 
          imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80", 
          category: "Aesthetics", 
          description: "Natural smile harmonization" 
        },
        { 
          id: 2, 
          imageUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80", 
          category: "Orthodontics", 
          description: "Treatment with aesthetic braces" 
        },
        { 
          id: 3, 
          imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80", 
          category: "Whitening", 
          description: "Laser whitening result" 
        },
        { 
          id: 4, 
          imageUrl: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80", 
          category: "Invisalign", 
          description: "Alignment with Invisalign" 
        },
      ],
      extraImages: [
        {
          imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
          category: "Prevention",
          description: "Complete check-up"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
          category: "Technology",
          description: "Intraoral scanner"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80",
          category: "Aesthetics",
          description: "Porcelain veneers"
        },
        {
          imageUrl: "https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?auto=format&fit=crop&w=800&q=80", 
          category: "Whitening",
          description: "Bright smile"
        }
      ]
    },
    testimonials: {
      sectionTitle: "Testimonials",
      headline: "What our patients say",
      items: [
        {
          id: 1,
          name: "Mariana Silva",
          text: "Dr. João transformed my smile with Invisalign. The process was much faster than I imagined and the service is impeccable.",
          role: "Invisalign Patient",
        },
        {
          id: 2,
          name: "Carlos Eduardo",
          text: "Excellent professional. I had a root canal treatment with no pain at all. The clinic is super modern and cozy.",
          role: "Endodontics Patient",
        },
        {
          id: 3,
          name: "Fernanda Costa",
          text: "I took my son to get braces and Dr. João's care with children is fantastic. I recommend him with my eyes closed!",
          role: "Patient's Mother",
        },
        {
          id: 4,
          name: "Roberto Almeida",
          text: "I regained my self-esteem with implants. The result was incredibly natural. 10/10 professionalism!",
          role: "Implant Patient",
        },
      ]
    },
    faq: {
      sectionTitle: "FAQ",
      headline: "Common Questions",
      items: [
        {
          question: "Do you accept dental insurance?",
          answer: "We operate as a private practice to ensure the highest quality and personalization for every treatment. However, we provide all necessary documentation for you to request reimbursement from your insurance provider if your plan offers that option."
        },
        {
          question: "How long does Invisalign treatment take?",
          answer: "Treatment time varies based on the complexity of each case. On average, Invisalign treatments can be up to 2x faster than traditional braces, typically ranging from 6 to 18 months. We will provide a precise estimate during your initial evaluation."
        },
        {
          question: "Does teeth whitening cause sensitivity?",
          answer: "Sensitivity is a possible but temporary reaction. We use modern techniques and high-quality products to minimize discomfort. Additionally, we customize the concentration of the whitening gel to suit each patient's profile."
        },
        {
          question: "How often should I get a dental cleaning?",
          answer: "We recommend a prophylaxis (cleaning) every 6 months for most patients. This interval helps prevent tartar buildup, cavities, and gum disease, keeping your oral health on track."
        }
      ]
    },
    booking: {
      title: "Book Your Appointment",
      description: "We are ready to take care of your smile. Fill out the form or contact us directly via WhatsApp.",
      phoneLabel: "Phone / WhatsApp",
      hoursLabel: "Opening Hours",
      hoursWeek: "Mon - Fri: 08am to 07pm",
      hoursSat: "Sat: 08am to 01pm",
      note: "* We will return the contact as soon as possible to confirm the time.",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "Your name",
        phoneLabel: "Phone (WhatsApp)",
        phonePlaceholder: "(XX) 99999-9999",
        dateLabel: "Preferred Date",
        serviceLabel: "Treatment of Interest",
        submit: "Request Appointment",
        options: {
          general: "General Evaluation",
          ortho: "Orthodontics",
          invisalign: "Invisalign",
          endo: "Endodontics (Root Canal)",
          estetica: "Dental Aesthetics",
          other: "Others"
        }
      }
    },
    footer: {
      description: "Specialist in Orthodontics and Endodontics. Caring for your smile with excellence and technology.",
      quickLinks: "Quick Links",
      contact: "Contact",
      rights: "Made with ❤️"
    }
  }
};