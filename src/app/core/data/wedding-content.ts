export interface WeddingContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    couple: string;
    invitation: string;
    nikkah: string;
    countdown: string;
    venue: string;
    tamilCard: string;
    dua: string;
  };
  opening: {
    bismillah: string;
    bismillahEn: string;
    nikahInvitation: string;
    groomShort: string;
    brideShort: string;
    openButton: string;
    dateBadge: string;
    hint: string;
  };
  hero: {
    sectionNum: string;
    bismillahArabic: string;
    blessingText: string;
    groomName: string;
    brideName: string;
    ceremonyTitle: string;
    date: string;
    venueShort: string;
    scrollHint: string;
  };
  invitationMessage: {
    sectionNum: string;
    title: string;
    subtitle: string;
    bismillahTrans: string;
    greetingArabic: string;
    greetingMeaning: string;
    hostsIntro: string;
    hosts: string;
    cordiallyInvite: string;
    groomTitle: string;
    brideTitle: string;
    closingBlessing: string;
  };
  couple: {
    sectionNum: string;
    title: string;
    subtitle: string;
    groom: {
      role: string;
      fullName: string;
      degree: string;
      profession: string;
      company: string;
      parentsPrefix: string;
      parents: string;
      residence: string;
    };
    bride: {
      role: string;
      fullName: string;
      degree: string;
      profession: string;
      company: string;
      parentsPrefix: string;
      parents: string;
      residence: string;
    };
  };
  eventDetails: {
    sectionNum: string;
    title: string;
    subtitle: string;
    ceremony: string;
    dayDate: string;
    time: string;
    timeNote: string;
    venueName: string;
    venueAddress: string[];
    addToCalendarBtn: string;
    getDirectionsBtn: string;
  };
  countdown: {
    sectionNum: string;
    title: string;
    subtitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    completedMessage: string;
    completedSub: string;
  };
  venue: {
    sectionNum: string;
    title: string;
    subtitle: string;
    hallName: string;
    addressLines: string[];
    landmark: string;
    getDirections: string;
    openInMaps: string;
    copyAddress: string;
    addressCopied: string;
  };
  tamilInvitation: {
    sectionNum: string;
    badge: string;
    title: string;
    bismillah: string;
    greeting: string;
    announcement: string;
    groomLabel: string;
    groomName: string;
    groomDetails: string;
    groomParents: string;
    brideLabel: string;
    brideName: string;
    brideDetails: string;
    brideParents: string;
    eventTimeLabel: string;
    eventTimeValue: string;
    eventVenueLabel: string;
    eventVenueValue: string[];
    invitationClosing: string;
    complimentsFrom: string;
  };
  dua: {
    sectionNum: string;
    title: string;
    arabicDua: string;
    arabicTransliteration: string;
    translation: string;
    ameen: string;
  };
  family: {
    sectionNum: string;
    title: string;
    subtitle: string;
    leadHost: string;
    complimentsText: string;
    membersNote: string;
  };
  footer: {
    withLove: string;
    coupleNames: string;
    dateCity: string;
    shareBtn: string;
    backToTop: string;
  };
  bottomBar: {
    directions: string;
    calendar: string;
    share: string;
    language: string;
  };
}

export const WEDDING_DATA: { en: WeddingContent; ta: WeddingContent } = {
  en: {
    meta: {
      title: 'Er. I. Mohamed Aslam Bava & Er. A. Sumaiya Munavara | Nikah Invitation',
      description: 'With the blessings of Allah, we cordially invite you to the Nikah of Er. I. Mohamed Aslam Bava & Er. A. Sumaiya Munavara on Sunday, 29 November 2026 at Raja Prabha Mahal, Madurai.'
    },
    nav: {
      home: 'Home',
      couple: 'The Couple',
      invitation: 'Invitation',
      nikkah: 'The Nikah',
      countdown: 'Countdown',
      venue: 'Venue',
      tamilCard: 'தமிழ் அழைப்பிதழ்',
      dua: 'Dua'
    },
    opening: {
      bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      bismillahEn: 'In the name of Allah, The Most Beneficent, The Most Merciful',
      nikahInvitation: 'Nikah Ceremony Invitation',
      groomShort: 'I. Mohamed Aslam Bava',
      brideShort: 'A. Sumaiya Munavara',
      openButton: 'Open Invitation',
      dateBadge: '29 • 11 • 2026 | Madurai',
      hint: 'Click to unfold the royal invitation'
    },
    hero: {
      sectionNum: '01 / 10',
      bismillahArabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      blessingText: 'With the blessings of Allah, The Most Gracious, The Most Merciful',
      groomName: 'I. Mohamed Aslam Bava',
      brideName: 'A. Sumaiya Munavara',
      ceremonyTitle: 'THE NIKAH CEREMONY',
      date: 'Sunday, 29 November 2026',
      venueShort: 'Raja Prabha Mahal • Madurai',
      scrollHint: 'Scroll to explore the invitation'
    },
    invitationMessage: {
      sectionNum: '02 / 10',
      title: 'The Solemn Union',
      subtitle: 'In the Name of Allah, The Most Beneficent & Merciful',
      bismillahTrans: 'In the name of Allah, The Most Gracious and The Most Merciful',
      greetingArabic: 'Assalamu Alaikum Wa Rahmatullahi Wa Barakatuhu',
      greetingMeaning: 'May the peace, mercy, and blessings of Allah be upon you',
      hostsIntro: 'Janab',
      hosts: 'Mr. B. Imathudeen & I. Pownitha',
      cordiallyInvite: 'cordially invite your esteemed presence with family & friends to grace the auspicious occasion of the Nikah of their beloved son',
      groomTitle: 'Er. I. Mohamed Aslam Bava',
      brideTitle: 'Er. A. Sumaiya Munavara',
      closingBlessing: 'Your gracious presence and prayers on this blessed day will be our greatest honor and joy.'
    },
    couple: {
      sectionNum: '03 / 10',
      title: 'Two Souls, One Beautiful Journey',
      subtitle: 'Celebrating Love, Faith & Destined Union',
      groom: {
        role: 'The Groom',
        fullName: 'Er. I. Mohamed Aslam Bava',
        degree: 'B.E. (EIE)',
        profession: 'Senior Software Engineer',
        company: 'Accenture, Chennai',
        parentsPrefix: 'Son of',
        parents: 'Janab. Mr. B. Imathudeen & Mrs. I. Pownitha',
        residence: 'Madurai'
      },
      bride: {
        role: 'The Bride',
        fullName: 'Er. A. Sumaiya Munavara',
        degree: 'B.E. (ECE), Aalim(a)',
        profession: 'Associate Software Engineer',
        company: 'Accenture, Chennai',
        parentsPrefix: 'Daughter of',
        parents: 'Janab. Mr. S. Abdul Hameed Khan & Mrs. A. Vahitha Banu',
        residence: 'Madurai'
      }
    },
    eventDetails: {
      sectionNum: '04 / 10',
      title: 'Ceremony & Timing',
      subtitle: 'The Sacred Vows of Nikah',
      ceremony: 'Nikah Ceremony',
      dayDate: 'Sunday, 29 November 2026',
      time: '10:30 AM Onwards',
      timeNote: 'Followed by Wedding Feast (Dawat)',
      venueName: 'Raja Prabha Mahal',
      venueAddress: [
        'Gomathipuram, 5th Main Road',
        'Melamadai, Madurai – 625 020',
        'Tamil Nadu, India'
      ],
      addToCalendarBtn: 'Add to Calendar',
      getDirectionsBtn: 'Get Directions'
    },
    countdown: {
      sectionNum: '05 / 10',
      title: 'Until We Say "Qubool"',
      subtitle: 'Counting Down to the Sacred Moment (Asia/Kolkata)',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      completedMessage: 'Alhamdulillah! The Nikah Day Has Arrived',
      completedSub: 'The sacred celebration is underway. May Allah shower His infinite blessings.'
    },
    venue: {
      sectionNum: '06 / 10',
      title: 'Where We Meet',
      subtitle: 'Raja Prabha Mahal, Gomathipuram, Madurai',
      hallName: 'Raja Prabha Mahal',
      addressLines: [
        'Gomathipuram, 5th Main Road',
        'Melamadai',
        'Madurai – 625 020'
      ],
      landmark: 'Near Melamadai, Madurai East',
      getDirections: 'Get Directions on Google Maps',
      openInMaps: 'Open Navigation App',
      copyAddress: 'Copy Address',
      addressCopied: 'Address copied to clipboard!'
    },
    tamilInvitation: {
      sectionNum: '07 / 10',
      badge: 'மரபுசார் அழைப்பிதழ்',
      title: 'திருமண அழைப்பிதழ்',
      bismillah: 'பிஸ்மில்லாஹிர் ரஹ்மானிர் ரஹீம்',
      greeting: 'அன்புடையீர்! அஸ்ஸலாமு அலைக்கும் (வரஹ்...)',
      announcement: 'எல்லாம் வல்ல அல்லாஹ்வின் பேரருளால் எங்கள் இல்லத் திருமண நன்மங்கல நிகழ்ச்சிக்கு தங்களை அன்புடன் அழைக்கின்றோம்.',
      groomLabel: 'மணமகன்',
      groomName: 'Er. I. முஹம்மது அஸ்லம் பாவா, B.E. (EIE)',
      groomDetails: 'முதுநிலை மென்பொருள் பொறியாளர் (Senior Software Engineer) - Accenture, சென்னை',
      groomParents: 'ஜனாப். B. இமாதுத்தீன் – திருமதி. I. பவுனிதா ஆகியோரின் தவப்புதல்வர்',
      brideLabel: 'மணமகள்',
      brideName: 'Er. A. சுமையா முனவரா, B.E. (ECE), ஆலிமா',
      brideDetails: 'இணை மென்பொருள் பொறியாளர் (Associate Software Engineer) - Accenture, சென்னை',
      brideParents: 'ஜனாப். S. அப்துல் ஹமீது கான் – திருமதி. A. வாஹிதா பானு ஆகியோரின் தவப்புதல்வி',
      eventTimeLabel: 'நிக்காஹ் நல்நேரம்',
      eventTimeValue: '2026 நவம்பர் 29, ஞாயிற்றுக்கிழமை, காலை 10:30 மணி முதல்',
      eventVenueLabel: 'திருமண நல்நிகழ்விடம்',
      eventVenueValue: [
        'ராஜபிரபா மஹால்',
        'கோமதிபுரம், 5-வது மெயின் ரோடு, மேலமடை',
        'மதுரை – 625 020'
      ],
      invitationClosing: 'தங்கள் வருகை தந்து தம்பதியினரை வாழ்த்தி, இருகரமேந்தி துஆ செய்ய அன்புடன் அழைக்கின்றோம்.',
      complimentsFrom: 'இமாதுத்தீன் குடும்பத்தினர் மற்றும் நல்விரும்பிகள்'
    },
    dua: {
      sectionNum: '08 / 10',
      title: 'Dua For The Couple',
      arabicDua: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      arabicTransliteration: 'Bārakallāhu laka wa bāraka ‘alayka wa jama‘a baynakumā fī khayr',
      translation: 'May Allah bless you, shower His blessings upon you, and join you both together in goodness, love, peace, and prosperity.',
      ameen: 'Ameen Ya Rabbal Alameen'
    },
    family: {
      sectionNum: '09 / 10',
      title: 'With Warm Wishes & Duas',
      subtitle: 'Welcoming You with Open Hearts',
      leadHost: 'Janab. Mr. B. Imathudeen & Family',
      complimentsText: 'With Best Compliments From Imathudeen’s Family, Relatives & Friends',
      membersNote: 'May your presence and prayers illuminate our special celebration.'
    },
    footer: {
      withLove: 'With Love & Duas',
      coupleNames: 'Mohamed Aslam Bava & Sumaiya Munavara',
      dateCity: '29 • 11 • 2026  |  Madurai, Tamil Nadu',
      shareBtn: 'Share Invitation',
      backToTop: 'Back to Top'
    },
    bottomBar: {
      directions: 'Directions',
      calendar: 'Calendar',
      share: 'Share',
      language: 'தமிழ்'
    }
  },
  ta: {
    meta: {
      title: 'Er. I. முஹம்மது அஸ்லம் பாவா & Er. A. சுமையா முனவரா | நிக்காஹ் அழைப்பிதழ்',
      description: 'எல்லாம் வல்ல அல்லாஹ்வின் நற்கிருபையால் நடைபெறும் Er. I. முஹம்மது அஸ்லம் பாவா & Er. A. சுமையா முனவரா ஆகியோரின் நிக்காஹ் திருமண அழைப்பிதழ். நாள்: 2026 நவம்பர் 29 ஞாயிறு, ராஜபிரபா மஹால், மதுரை.'
    },
    nav: {
      home: 'முகப்பு',
      couple: 'மணமக்கள்',
      invitation: 'அழைப்பிதழ்',
      nikkah: 'நிக்காஹ் விவரம்',
      countdown: 'நல்நேரக் கணிப்பு',
      venue: 'திருமண அரங்கம்',
      tamilCard: 'திருமணப் பத்திரம்',
      dua: 'வாழ்த்து துஆ'
    },
    opening: {
      bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      bismillahEn: 'அளவற்ற அருளாளனும், நிகரற்ற அன்புடையோனுமாகிய அல்லாஹ்வின் திருப்பெயரால்...',
      nikahInvitation: 'திருமண நன்மங்கல அழைப்பிதழ்',
      groomShort: 'Er. I. முஹம்மது அஸ்லம் பாவா',
      brideShort: 'Er. A. சுமையா முனவரா',
      openButton: 'அழைப்பிதழைத் திறக்க',
      dateBadge: '29 • 11 • 2026 | மதுரை',
      hint: 'அழைப்பிதழைத் திறந்து பார்க்க இங்கே தொடவும்'
    },
    hero: {
      sectionNum: '01 / 10',
      bismillahArabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      blessingText: 'அளவற்ற அருளாளனும் நிகரற்ற அன்புடையோனுமாகிய அல்லாஹ்வின் நற்கிருபையுடன்',
      groomName: 'I. முஹம்மது அஸ்லம் பாவா',
      brideName: 'A. சுமையா முனவரா',
      ceremonyTitle: 'புனித நிக்காஹ் வைபவம்',
      date: '2026 நவம்பர் 29, ஞாயிற்றுக்கிழமை',
      venueShort: 'ராஜபிரபா மஹால் • மதுரை',
      scrollHint: 'அழைப்பிதழை முழுமையாகக் காண கீழே உருட்டவும்'
    },
    invitationMessage: {
      sectionNum: '02 / 10',
      title: 'திருமண நன்மங்கல அழைப்பு',
      subtitle: 'இறைவனின் பேரருளோடு இணைந்திடும் புனித பந்தம்',
      bismillahTrans: 'அளவற்ற அருளாளனும் நிகரற்ற அன்புடையோனுமாகிய அல்லாஹ்வின் திருப்பெயரால்...',
      greetingArabic: 'அஸ்ஸலாமு அலைக்கும் வரஹ்மத்துல்லாஹி வபரகாத்துஹு',
      greetingMeaning: 'உங்கள் மீது சாந்தியும் சமாதானமும் அல்லாஹ்வின் நல்லருளும் உண்டாவதாக',
      hostsIntro: 'ஜனாப்',
      hosts: 'Mr. B. இமாதுத்தீன் & I. பவுனிதா',
      cordiallyInvite: 'ஆகிய நாங்கள் எங்கள் அன்பு மகன் மணமகன் முஹம்மது அஸ்லம் பாவாவுக்கும், மணமகள் சுமையா முனவராவுக்கும் நடைபெறும் புனித நிக்காஹ் திருமண நன்மங்கல நிகழ்விற்கு தங்களை குடும்ப சமேதராக அன்புடன் அழைக்கின்றோம்.',
      groomTitle: 'Er. I. முஹம்மது அஸ்லம் பாவா',
      brideTitle: 'Er. A. சுமையா முனவரா',
      closingBlessing: 'தங்களின் மேலான வருகையும், நல்வாழ்த்துகளும், இருகரமேந்திய துஆக்களும் மணமக்களுக்கு பெரும் ஆசீர்வாதமாகும்.'
    },
    couple: {
      sectionNum: '03 / 10',
      title: 'இணைந்திடும் இரு நல் இதயங்கள்',
      subtitle: 'ஈமானோடும் அன்போடும் தொடங்கும் புதிய வாழ்க்கை',
      groom: {
        role: 'மணமகன்',
        fullName: 'Er. I. முஹம்மது அஸ்லம் பாவா',
        degree: 'B.E. (EIE)',
        profession: 'முதுநிலை மென்பொருள் பொறியாளர்',
        company: 'Accenture, சென்னை',
        parentsPrefix: 'பெற்றோர்',
        parents: 'ஜனாப். B. இமாதுத்தீன் & திருமதி. I. பவுனிதா',
        residence: 'மதுரை'
      },
      bride: {
        role: 'மணமகள்',
        fullName: 'Er. A. சுமையா முனவரா',
        degree: 'B.E. (ECE), ஆலிமா',
        profession: 'இணை மென்பொருள் பொறியாளர்',
        company: 'Accenture, சென்னை',
        parentsPrefix: 'பெற்றோர்',
        parents: 'ஜனாப். S. அப்துல் ஹமீது கான் & திருமதி. A. வாஹிதா பானு',
        residence: 'மதுரை'
      }
    },
    eventDetails: {
      sectionNum: '04 / 10',
      title: 'நிகழ்ச்சி & நல்நேரம்',
      subtitle: 'புனித நிக்காஹ் நிகழ்வு விவரங்கள்',
      ceremony: 'நிக்காஹ் வைபவம்',
      dayDate: '2026 நவம்பர் 29, ஞாயிற்றுக்கிழமை',
      time: 'காலை 10:30 மணி முதல்',
      timeNote: 'தொடர்ந்து மதிய விருந்துபசாரமும் நடைபெறும்',
      venueName: 'ராஜபிரபா மஹால்',
      venueAddress: [
        'கோமதிபுரம், 5-வது மெயின் ரோடு',
        'மேலமடை, மதுரை – 625 020',
        'தமிழ்நாடு'
      ],
      addToCalendarBtn: 'காலண்டரில் சேர்க்க',
      getDirectionsBtn: 'வழித்தடம் அறிய'
    },
    countdown: {
      sectionNum: '05 / 10',
      title: 'நல்நேரக் கணிப்பு',
      subtitle: 'புனித நிக்காஹ் நாளுக்கான தருணங்கள் (Asia/Kolkata)',
      days: 'நாட்கள்',
      hours: 'மணிகள்',
      minutes: 'நிமிடங்கள்',
      seconds: 'நொடிகள்',
      completedMessage: 'அல்ஹம்துலில்லாஹ்! திருமண நன்நாள் இனிதே துவங்கியது',
      completedSub: 'புனித நிக்காஹ் வைபவம் இனிதே நடைபெறுகின்றது. மணமக்களுக்கு தங்களின் மேலான துஆக்களை வேண்டுகிறோம்.'
    },
    venue: {
      sectionNum: '06 / 10',
      title: 'திருமண அரங்கம்',
      subtitle: 'ராஜபிரபா மஹால், கோமதிபுரம், மதுரை',
      hallName: 'ராஜபிரபா மஹால்',
      addressLines: [
        'கோமதிபுரம், 5-வது மெயின் ரோடு',
        'மேலமடை',
        'மதுரை – 625 020'
      ],
      landmark: 'மேலமடை அருகில், மதுரை கிழக்கு',
      getDirections: 'கூகுள் மேப் வழித்தடம்',
      openInMaps: 'மேப் செயலியில் திறக்க',
      copyAddress: 'முகவரியை நகலெடுக்க',
      addressCopied: 'முகவரி நகலெடுக்கப்பட்டது!'
    },
    tamilInvitation: {
      sectionNum: '07 / 10',
      badge: 'பாரம்பரிய திருமணப் பத்திரம்',
      title: 'திருமண அழைப்பிதழ்',
      bismillah: 'பிஸ்மில்லாஹிர் ரஹ்மானிர் ரஹீம்',
      greeting: 'அன்புடையீர்! அஸ்ஸலாமு அலைக்கும் (வரஹ்...)',
      announcement: 'எல்லாம் வல்ல அல்லாஹ்வின் பேரருளால் நிகழும் எங்கள் இல்லத் திருமண நன்மங்கல விழாவிற்கு தங்களை அன்போடு அழைக்கின்றோம்.',
      groomLabel: 'மணமகன்',
      groomName: 'Er. I. முஹம்மது அஸ்லம் பாவா, B.E. (EIE)',
      groomDetails: 'Senior Software Engineer, Accenture - சென்னை',
      groomParents: 'ஜனாப். B. இமாதுத்தீன் – திருமதி. I. பவுனிதா ஆகியோரின் தவப்புதல்வர்',
      brideLabel: 'மணமகள்',
      brideName: 'Er. A. சுமையா முனவரா, B.E. (ECE), ஆலிமா',
      brideDetails: 'Associate Software Engineer, Accenture - சென்னை',
      brideParents: 'ஜனாப். S. அப்துல் ஹமீது கான் – திருமதி. A. வாஹிதா பானு ஆகியோரின் தவப்புதல்வி',
      eventTimeLabel: 'நிக்காஹ் நல்நேரம்',
      eventTimeValue: '2026 நவம்பர் 29, ஞாயிற்றுக்கிழமை, காலை 10:30 மணி முதல்',
      eventVenueLabel: 'நடைபெறும் இடம்',
      eventVenueValue: [
        'ராஜபிரபா மஹால்',
        'கோமதிபுரம், 5-வது மெயின் ரோடு, மேலமடை',
        'மதுரை – 625 020'
      ],
      invitationClosing: 'தாங்கள் குடும்ப சமேதராக வருகை தந்து, மணமக்களை வாழ்த்தி, இருகரமேந்தி துஆ செய்யுமாறு அன்புடன் வேண்டுகிறோம்.',
      complimentsFrom: 'இமாதுத்தீன் குடும்பத்தினர் & நல்விரும்பிகள்'
    },
    dua: {
      sectionNum: '08 / 10',
      title: 'மணமக்களுக்கான நல் துஆ',
      arabicDua: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      arabicTransliteration: 'பாரக்கல்லாஹு லக வபாரக அலைக வஜமஅ பைனகுமா ஃபீ கைர்',
      translation: 'அல்லாஹ் உங்கள் மீது பரக்கத் செய்வானாக! உங்கள் மீது அவனது பேரருளைப் பொழிவானாக! உங்கள் இருவரையும் நன்மையிலும் அன்பிலும் ஒன்றிணைப்பானாக!',
      ameen: 'ஆமீன் யாரப்பல் ஆலமீன்'
    },
    family: {
      sectionNum: '09 / 10',
      title: 'அனைவரையும் அன்புடன் வரவேற்கும்',
      subtitle: 'நல்வரவை நாடும் குடும்பத்தினர்',
      leadHost: 'ஜனாப். B. இமாதுத்தீன் குடும்பத்தினர்',
      complimentsText: 'இமாதுத்தீன் குடும்பத்தினர், உற்றார், உறவினர் மற்றும் நண்பர்கள்',
      membersNote: 'தங்களின் வருகையும் பிரார்த்தனைகளும் எங்கள் இல்ல விழாவைச் சிறப்பிக்கட்டும்.'
    },
    footer: {
      withLove: 'அன்போடும் துஆவோடும்',
      coupleNames: 'முஹம்மது அஸ்லம் பாவா & சுமையா முனவரா',
      dateCity: '29 • 11 • 2026  |  மதுரை, தமிழ்நாடு',
      shareBtn: 'அழைப்பிதழைப் பகிர்க',
      backToTop: 'மேலே செல்ல'
    },
    bottomBar: {
      directions: 'வழித்தடம்',
      calendar: 'காலண்டர்',
      share: 'பகிர்க',
      language: 'English'
    }
  }
};
