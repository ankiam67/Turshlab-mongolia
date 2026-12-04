import { EquipmentItem } from '../types/lab';

export const CHEMISTRY_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'beaker',
    category: 'glassware',
    imagePath: '/equipment/beaker.jpg',
    en: {
      name: 'Beaker',
      shortRole: 'Mixing & Heating Vessel',
      description:
        'A flat-bottomed borosilicate glass cylinder with a pouring spout used to hold, mix, stir, and gently heat liquid reagents.',
      typicalSizes: '50 mL, 100 mL, 250 mL, 500 mL, 1000 mL',
      safetyTip: 'Graduations are approximate (±5%); use a graduated cylinder for accurate volume measurements.',
    },
    mn: {
      name: 'Химийн стакан',
      shortRole: 'Уусмал холих, халаах сав',
      description:
        'Ширүүн халуунд тэсвэртэй боросиликат шилээр хийсэн, цорготой цилиндр сав. Урвалж холих, уусгах, халаахад өргөн хэрэглэнэ.',
      typicalSizes: '50 мл, 100 мл, 250 мл, 500 мл, 1000 мл',
      safetyTip: 'Ханан дээрх хуваарь нь ойролцоо (±5%) тул нарийн хэмжилтэд хэмжээст цилиндр ашиглана уу.',
    },
  },
  {
    id: 'erlenmeyer-flask',
    category: 'glassware',
    imagePath: '/equipment/erlenmeyer-flask.jpg',
    en: {
      name: 'Erlenmeyer (Conical) Flask',
      shortRole: 'Titration & Swirling Flask',
      description:
        'Conical body with a narrow cylindrical neck that lets students swirl solutions vigorously during titration without spilling.',
      typicalSizes: '100 mL, 250 mL, 500 mL',
      safetyTip: 'Never seal a conical flask tightly while heating or evolving gas; pressure buildup can shatter glass.',
    },
    mn: {
      name: 'Конус хэлбэрийн колбо (Эрленмейер)',
      shortRole: 'Титрлэлт ба сэгсрэх колбо',
      description:
        'Өргөн суурьтай, нарийн хүзүүтэй тул титрлэлтийн үед уусмалыг асгалгүйгээр эрчимтэй сэгсэрч холиход тохиромжтой.',
      typicalSizes: '100 мл, 250 мл, 500 мл',
      safetyTip: 'Халаах эсвэл хий ялгарах үед амсрыг бөглөөгөөр битүү таглаж болохгүй.',
    },
  },
  {
    id: 'graduated-cylinder',
    category: 'measuring',
    imagePath: '/equipment/graduated-cylinder.jpg',
    en: {
      name: 'Graduated Cylinder',
      shortRole: 'Volumetric Liquid Measurement',
      description:
        'Tall narrow cylinder with fine calibration lines for measuring liquid volumes accurately by reading the bottom of the meniscus at eye level.',
      typicalSizes: '10 mL, 25 mL, 50 mL, 100 mL, 250 mL',
      safetyTip: 'Always read the lowest curve of the meniscus at eye level on a flat bench.',
    },
    mn: {
      name: 'Хэмжээст цилиндр',
      shortRole: 'Шингэний эзлэхүүн хэмжигч',
      description:
        'Нарийн хуваарьтай өндөр шилэн цилиндр. Шингэний менискийн доод хонхрыг нүдний түвшинд харж эзлэхүүнийг нарийн хэмжинэ.',
      typicalSizes: '10 мл, 25 мл, 50 мл, 100 мл, 250 мл',
      safetyTip: 'Хэмжилтийг заавал тэгш ширээн дээр тавьж, нүдний түвшинд уншина уу.',
    },
  },
  {
    id: 'burette',
    category: 'measuring',
    imagePath: '/equipment/burette.jpg',
    en: {
      name: 'Burette',
      shortRole: 'Precision Dropwise Dispensing',
      description:
        'Long graduated glass tube fitted with a stopcock valve at the bottom to dispense exact titrant volumes down to 0.05 mL.',
      typicalSizes: '25 mL, 50 mL (±0.05 mL)',
      safetyTip: 'Rinse the burette with a small amount of titrant before filling, and remove air bubbles from the tip.',
    },
    mn: {
      name: 'Бюрет',
      shortRole: 'Титрлэлтийн нарийн дусаагуур',
      description:
        'Доод хэсэгтээ крантай, нарийн хуваарь бүхий урт шилэн хоолой. Титрант уусмалыг 0.05 мл нарийвчлалтай дусаахад ашиглана.',
      typicalSizes: '25 мл, 50 мл (±0.05 мл)',
      safetyTip: 'Дүүргэхийн өмнө титрантаар зайлж, хошууны агаарын хөөсийг гаргаарай.',
    },
  },
  {
    id: 'volumetric-flask',
    category: 'measuring',
    imagePath: '/equipment/volumetric-flask.jpg',
    en: {
      name: 'Volumetric Flask',
      shortRole: 'Standard Solution Preparation',
      description:
        'Pear-shaped flask with a single etched calibration ring on a narrow neck, engineered to prepare solutions of exact molarity.',
      typicalSizes: '50 mL, 100 mL, 250 mL, 500 mL',
      safetyTip: 'Do not heat volumetric flasks or store hot liquids inside—thermal expansion alters calibration.',
    },
    mn: {
      name: 'Хэмжээст колбо',
      shortRole: 'Стандарт уусмал бэлтгэх колбо',
      description:
        'Нарийн хүзүүн дээрээ ганц нарийн зураастай колбо. Тодорхой молийн концентрацитай стандарт уусмал бэлтгэхэд зориулагдсан.',
      typicalSizes: '50 мл, 100 мл, 250 мл, 500 мл',
      safetyTip: 'Хэмжээст колбыг халаах эсвэл халуун уусмал хийж болохгүй; нарийвчлал алдагдана.',
    },
  },
  {
    id: 'test-tubes',
    category: 'glassware',
    imagePath: '/equipment/test-tubes.jpg',
    en: {
      name: 'Test Tubes & Rack',
      shortRole: 'Small-Scale Reactions',
      description:
        'Cylindrical U-bottomed glass tubes held upright in a rack for qualitative tests, precipitation reactions, and heating small samples.',
      typicalSizes: '13 × 100 mm, 16 × 150 mm',
      safetyTip: 'When heating a test tube, point the open mouth away from yourself and classmates.',
    },
    mn: {
      name: 'Хуруу шил ба тавиур',
      shortRole: 'Жижиг хэмжээний урвал явуулах',
      description:
        'Чанарын урвал, тунадасжилт ажиглах болон бага хэмжээний дээж халаахад ашигладаг бөөрөнхий ёроолтой шилэн хоолой ба тавиур.',
      typicalSizes: '13 × 100 мм, 16 × 150 мм',
      safetyTip: 'Хуруу шилийг халаахдаа амсрыг нь өөр рүүгээ болон бусад руу чиглүүлэхгүй байх.',
    },
  },
  {
    id: 'pipette',
    category: 'measuring',
    imagePath: '/equipment/pipette.jpg',
    en: {
      name: 'Glass Pipette & Dropper',
      shortRole: 'Small-Volume Liquid Transfer',
      description:
        'Slender glass tube with a tapered tip used with a rubber bulb or filler to transfer drops or exact mL aliquots safely.',
      typicalSizes: '1 mL, 5 mL, 10 mL, 25 mL',
      safetyTip: 'Never pipette by mouth—always use a rubber bulb or mechanical pipette pump.',
    },
    mn: {
      name: 'Шилэн пипетк ба дусаагуур',
      shortRole: 'Бага эзлэхүүн шилжүүлэх багаж',
      description:
        'Нарийн үзүүртэй шилэн хоолой. Резин грушийн тусламжтайгаар уусмалыг дуслаар болон тодорхой эзлэхүүнээр соруулж шилжүүлнэ.',
      typicalSizes: '1 мл, 5 мл, 10 мл, 25 мл',
      safetyTip: 'Шингэнийг хэзээ ч амаар соруулж болохгүй; заавал соруулагч резин бөмбөлөг ашиглана.',
    },
  },
  {
    id: 'funnel',
    category: 'glassware',
    imagePath: '/equipment/funnel.jpg',
    en: {
      name: 'Filter Funnel',
      shortRole: 'Filtration & Safe Pouring',
      description:
        'Cone-shaped glass funnel that guides liquids into narrow-necked flasks and holds folded filter paper to separate precipitates.',
      typicalSizes: '50 mm, 75 mm, 100 mm cone diameter',
      safetyTip: 'Wet the filter paper slightly with distilled water so it sits snugly against the funnel wall.',
    },
    mn: {
      name: 'Шүүлтүүрийн юүлүүр',
      shortRole: 'Шүүх болон шингэн юүлэх',
      description:
        'Нарийн амсартай сав руу шингэн асгах, мөн шүүлтүүрийн цаас байрлуулан тунадасыг шингэнээс ялгаж шүүхэд хэрэглэнэ.',
      typicalSizes: '50 мм, 75 мм, 100 мм диаметр',
      safetyTip: 'Шүүлтүүрийн цаасыг нэрмэл усаар бага зэрэг норгож юүлүүрийн хананд наалдуулна.',
    },
  },
  {
    id: 'wash-bottle',
    category: 'glassware',
    imagePath: '/equipment/wash-bottle.jpg',
    en: {
      name: 'Wash Bottle',
      shortRole: 'Rinsing & Distilled Water Dispensing',
      description:
        'Squeezable bottle with an angled nozzle used to rinse glassware, wash precipitates, and top up volumetric flasks to the mark.',
      typicalSizes: '250 mL, 500 mL LDPE',
      safetyTip: 'Label wash bottles clearly (e.g., Distilled Water, Ethanol) and keep nozzle tips clean.',
    },
    mn: {
      name: 'Угаагч сав (Нэрмэл усны сав)',
      shortRole: 'Зайлах болон нэрмэл ус нэмэх',
      description:
        'Зөөлөн шахагддаг хуванцар сав ба муруй хошуутай. Шилэн савыг нэрмэл усаар зайлах, тунадас угаахад ашиглана.',
      typicalSizes: '250 мл, 500 мл',
      safetyTip: 'Доторх шингэний нэрийг (жишээ нь Нэрмэл ус, Спирт) саван дээр тод бичсэн байна.',
    },
  },
  {
    id: 'bunsen-burner',
    category: 'heating',
    imagePath: '/equipment/bunsen-burner.jpg',
    en: {
      name: 'Bunsen Burner',
      shortRole: 'Controllable Gas Heat Source',
      description:
        'Laboratory gas burner with an adjustable air collar that switches between a luminous yellow safety flame and a hot blue roaring flame.',
      typicalSizes: 'Natural gas / LPG bench inlet',
      safetyTip: 'Tie back long hair, close the air collar before lighting, and never heat flammable solvents directly.',
    },
    mn: {
      name: 'Бунзены шатаагч',
      shortRole: 'Хийн дөлөөр халаагч',
      description:
        'Агаарын оролтыг тохируулах хүзүүвчтэй хийн шатаагч. Хүзүүвчийг хаавал шар дөл, нээвэл өндөр температурт хөх дөл гарна.',
      typicalSizes: 'Байгалийн хий / пропан холболт',
      safetyTip: 'Урт үсээ боож, асаахдаа агаарын хүзүүвчийг хаана. Шатамхай уусгагчийг шууд дөлөөр халааж болохгүй.',
    },
  },
  {
    id: 'crucible',
    category: 'heating',
    imagePath: '/equipment/crucible.jpg',
    en: {
      name: 'Porcelain Crucible',
      shortRole: 'High-Temperature Ignition',
      description:
        'Thick-walled glazed ceramic cup built to withstand direct Bunsen flame (over 1000 °C) for dehydrating hydrates and burning magnesium.',
      typicalSizes: '15 mL, 30 mL, 50 mL',
      safetyTip: 'Always handle hot crucibles with crucible tongs and cool on a ceramic wire gauze—not bare benchtops.',
    },
    mn: {
      name: 'Шаазан тигель',
      shortRole: 'Өндөр хэмд шатаах, улайсгах сав',
      description:
        '1000 °C-аас дээш шууд галын дөл тэсвэрлэх шаазан аяга. Магни шатаах, талст гидратын ус ууршуулахад ашиглана.',
      typicalSizes: '15 мл, 30 мл, 50 мл',
      safetyTip: 'Халуун тигелийг заавал тигелийн хавчуураар барьж, асбест тор эсвэл керамик хавтан дээр хөргөнө.',
    },
  },
  {
    id: 'evaporating-dish',
    category: 'heating',
    imagePath: '/equipment/evaporating-dish.jpg',
    en: {
      name: 'Evaporating Dish',
      shortRole: 'Solvent Evaporation & Crystallization',
      description:
        'Shallow wide-mouthed porcelain bowl with a lip that maximizes surface area for gently evaporating water to recover dissolved salts.',
      typicalSizes: '50 mL, 100 mL, 150 mL',
      safetyTip: 'Reduce flame heat near dryness to prevent hot salt crystals from splattering.',
    },
    mn: {
      name: 'Ууршуулах аяга',
      shortRole: 'Уусгагч ууршуулж давс ялгах',
      description:
        'Уурших гадаргуу ихтэй гүехэн шаазан аяга. Уусмалын усыг ууршуулан ууссан давсыг талстжуулж авахад хэрэглэнэ.',
      typicalSizes: '50 мл, 100 мл, 150 мл',
      safetyTip: 'Шингэн ширгэх үед давс үсрэхээс сэргийлж галыг багасгаарай.',
    },
  },
  {
    id: 'mortar-pestle',
    category: 'heating',
    imagePath: '/equipment/mortar-pestle.jpg',
    en: {
      name: 'Mortar & Pestle',
      shortRole: 'Grinding Solid Reagents',
      description:
        'Heavy unglazed-interior porcelain bowl and club-shaped grinder used to crush solid crystals into fine powder to speed up dissolution.',
      typicalSizes: '80 mm, 100 mm, 130 mm diameter',
      safetyTip: 'Grind one clean solid at a time; never grind oxidizers together with combustible powders.',
    },
    mn: {
      name: 'Уур ба нүдүүр',
      shortRole: 'Хатуу бодис нунтаглах',
      description:
        'Хатуу талст бодисыг нарийн нунтаг болгон жижиглэн бутлахад зориулсан зузаан шаазан уур ба нүдүүр.',
      typicalSizes: '80 мм, 100 мм, 130 мм диаметр',
      safetyTip: 'Исэлдүүлэгч болон шатамхай нунтаг бодисыг хэзээ ч хамтад нь нунтаглаж болохгүй.',
    },
  },
  {
    id: 'analytical-balance',
    category: 'measuring',
    imagePath: '/equipment/analytical-balance.jpg',
    en: {
      name: 'Digital / Analytical Balance',
      shortRole: 'Precision Mass Measurement',
      description:
        'Electronic laboratory scale with draft shield and tare button for measuring reagent masses accurately in grams or milligrams.',
      typicalSizes: '0.01 g (top-loader) or 0.0001 g (analytical)',
      safetyTip: 'Always use a weighing boat or watch glass—never place chemicals directly on the metal pan.',
    },
    mn: {
      name: 'Дижитал аналитик жин',
      shortRole: 'Бодисын масс нарийн хэмжигч',
      description:
        'Салхины хамгаалалт болон тэглэх (Tare) товчтой электрон жин. Урвалжийн массыг грамм болон миллиграммаар нарийн хэмжинэ.',
      typicalSizes: '0.01 г эсвэл 0.0001 г нарийвчлал',
      safetyTip: 'Химийн бодисыг жингийн таваг дээр шууд тавихгүйгээр заавал цагийн шил эсвэл цаасан дээр хэмжинэ.',
    },
  },
  {
    id: 'retort-stand',
    category: 'support',
    imagePath: '/equipment/retort-stand.jpg',
    en: {
      name: 'Retort Stand & Clamp',
      shortRole: 'Apparatus Support Frame',
      description:
        'Heavy cast-iron base with a vertical steel rod and adjustable jaws to hold burettes, flasks, condensers, and thermometers steady.',
      typicalSizes: '50–75 cm rod height',
      safetyTip: 'Position the clamped load directly over the heavy base so the stand cannot tip over.',
    },
    mn: {
      name: 'Лабораторийн штатив ба хавчаар',
      shortRole: 'Багаж тогтоох тулгуур',
      description:
        'Хүнд суурь, босоо төмөр саваа болон тохируулгатай хавчаараас бүтнэ. Бюрет, колбо, термометрийг хөдөлгөөнгүй бэхэлнэ.',
      typicalSizes: '50–75 см босоо саваа',
      safetyTip: 'Тогтоосон багажийн хүндийн төвийг суурь тавцангийн дээр байрлуулж унахаас сэргийлнэ.',
    },
  },
  {
    id: 'thermometer',
    category: 'measuring',
    imagePath: '/equipment/thermometer.jpg',
    en: {
      name: 'Laboratory Thermometer',
      shortRole: 'Temperature Measurement',
      description:
        'Calibrated alcohol or digital probe thermometer used to monitor reaction exotherms, boiling points, and water bath temperatures.',
      typicalSizes: '−10 °C to 110 °C or 260–380 K',
      safetyTip: 'Never use a glass thermometer as a stirring rod; suspend the bulb mid-liquid without touching the hot bottom.',
    },
    mn: {
      name: 'Лабораторийн термометр',
      shortRole: 'Температур хэмжигч',
      description:
        'Урвалын дулаан ялгарал, буцлах температур болон усан банны халууныг хэмжих зориулалттай спиртийн эсвэл дижитал термометр.',
      typicalSizes: '−10 °C-аас 110 °C хүртэл',
      safetyTip: 'Шилэн термометрийг хутгуур болгон ашиглаж болохгүй; савны халуун ёроолд хүргэлгүй барина.',
    },
  },
  {
    id: 'watch-glass',
    category: 'glassware',
    imagePath: '/equipment/watch-glass.jpg',
    en: {
      name: 'Watch Glass',
      shortRole: 'Weighing Surface & Beaker Cover',
      description:
        'Concave circular glass dish used to hold small solid samples during weighing, cover beakers to reduce evaporation, or observe crystals.',
      typicalSizes: '60 mm, 90 mm, 120 mm diameter',
      safetyTip: 'Watch glasses are thin annealed glass—do not heat them directly over an open flame.',
    },
    mn: {
      name: 'Цагийн шил',
      shortRole: 'Дээж жинлэх, стакан таглах',
      description:
        'Хатуу бодисыг жинлэх, уусмалыг тоос шорооноос хамгаалж стакан дээр тавих, мөн талст ургалт ажиглах хүнхэр шилэн таваг.',
      typicalSizes: '60 мм, 90 мм, 120 мм диаметр',
      safetyTip: 'Цагийн шил нимгэн тул ил гал дээр шууд халааж болохгүй.',
    },
  },
  {
    id: 'safety-goggles',
    category: 'support',
    imagePath: '/equipment/safety-goggles.jpg',
    en: {
      name: 'Chemical Safety Goggles',
      shortRole: 'Mandatory Eye Protection',
      description:
        'Impact- and splash-resistant wrap-around polycarbonate goggles with indirect vents that shield eyes from acid splashes and glass shards.',
      typicalSizes: 'ANSI Z87.1 splash-rated',
      safetyTip: 'Wear goggles continuously whenever any liquid reagent, glassware, or burner is active on the bench.',
    },
    mn: {
      name: 'Химийн хамгаалалтын шил',
      shortRole: 'Нүд хамгаалах хэрэгсэл',
      description:
        'Хүчил, шүлтийн цацалт болон шилний хэлтэрхийнээс нүдийг бүрэн халхалж хамгаалах агааржуулалттай поликарбонат шил.',
      typicalSizes: 'Нүүр бүтэн халхлах стандарт',
      safetyTip: 'Ширээн дээр шилэн сав, урвалж эсвэл шатаагч ашиглаж байгаа үед заавал зүүнэ үү.',
    },
  },
];
