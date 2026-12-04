import { ExamQuestion } from '../types/lab';

export const REVISION_QUESTIONS: ExamQuestion[] = [
  // Equipment Identification & Safety (with real-life photos!)
  {
    id: 'eq-1',
    topic: 'equipment',
    imagePath: '/equipment/burette.jpg',
    correctIndex: 1,
    en: {
      prompt: 'Identify the graduated glass apparatus shown above. What is its primary purpose in a high school chemistry lab?',
      options: [
        'Grinding solid crystals into a fine powder',
        'Dispensing exact, variable volumes of titrant down to 0.05 mL during titration',
        'Heating porcelain crucibles above 1000 °C',
        'Separating immiscible oil and water layers only',
      ],
      explanation:
        'This is a Burette. Its stopcock valve allows students to add titrant drop by drop and read the exact volume delivered from the etched scale.',
    },
    mn: {
      prompt: 'Дээрх зурагт харуулсан хуваарьтай шилэн багажийг нэрлэж, үндсэн зориулалтыг сонгоно уу.',
      options: [
        'Хатуу талст бодисыг нунтаглаж жижиглэх',
        'Титрлэлтийн үед уусмалыг 0.05 мл нарийвчлалтай дуслаар нэмэх (Бюрет)',
        'Шаазан тигелийг 1000 °C-аас дээш халаах',
        'Зөвхөн тос ба усыг ялгах',
      ],
      explanation:
        'Энэ бол Бюрет юм. Доод кран болон нарийн хуваарийн тусламжтай титрантын эзлэхүүнийг өндөр нарийвчлалтай дусаан хэмждэг.',
    },
  },
  {
    id: 'eq-2',
    topic: 'equipment',
    imagePath: '/equipment/erlenmeyer-flask.jpg',
    correctIndex: 0,
    en: {
      prompt: 'Which glassware is shown in this photograph, and why is its shape preferred during titrations?',
      options: [
        'Erlenmeyer (Conical) Flask — its narrow neck lets you swirl liquids without splashing',
        'Volumetric Flask — its single mark guarantees exact molarity dilution',
        'Graduated Cylinder — it has the highest volumetric precision',
        'Watch Glass — it covers beakers to prevent dust contamination',
      ],
      explanation:
        'An Erlenmeyer (Conical) Flask has a wide flat base and tapered neck, allowing vigorous swirling while minimizing splash loss.',
    },
    mn: {
      prompt: 'Зураг дээрх шилэн сав юу вэ, титрлэлтийн үед яагаад энэ хэлбэрийг сонгодог вэ?',
      options: [
        'Конус хэлбэрийн колбо (Эрленмейер) — нарийн хүзүүтэй тул сэгсрэхэд уусмал цацрахгүй',
        'Хэмжээст колбо — ганц зураасаар нарийн концентраци бэлдэнэ',
        'Хэмжээст цилиндр — эзлэхүүнийг хамгийн нарийн хэмжинэ',
        'Цагийн шил — стакан таглаж хамгаална',
      ],
      explanation:
        'Конус хэлбэрийн колбо буюу Эрленмейер нь өргөн суурь, нарийн амсартай тул титрлэлтийн үед уусмалыг асгалгүй хутгах боломжтой.',
    },
  },
  {
    id: 'eq-3',
    topic: 'equipment',
    imagePath: '/equipment/graduated-cylinder.jpg',
    correctIndex: 2,
    en: {
      prompt: 'When measuring 42 mL of water in the piece of equipment shown above, where should your eye be positioned?',
      options: [
        'Looking downward from above the rim at the top edge of the liquid',
        'Holding the cylinder tilted in the air at chest height',
        'On a flat bench, aligned horizontally with the bottom curve of the meniscus',
        'From below the liquid surface looking upward',
      ],
      explanation:
        'Aqueous solutions form a concave meniscus in glass graduated cylinders. Reading the bottom of the meniscus at eye level prevents parallax error.',
    },
    mn: {
      prompt: 'Зураг дээрх хэмжээст цилиндрээр 42 мл ус хэмжихдээ нүдээ аль түвшинд байрлуулах ёстой вэ?',
      options: [
        'Дээрээс нь доош шингэний дээд ирмэг рүү харах',
        'Цилиндрийг гартаа хазайлгаж цээжний түвшинд барих',
        'Тэгш ширээн дээр тавьж, менискийн доод хонхортой нэг хэвтээ түвшинд харах',
        'Шингэний гадаргуугийн доороос дээш харах',
      ],
      explanation:
        'Усан уусмал шилэн цилиндрт хотгор мениск үүсгэдэг. Параллаксийн алдаанаас зайлсхийхийн тулд менискийн доод цэгийг нүдний түвшинд уншина.',
    },
  },
  {
    id: 'eq-4',
    topic: 'equipment',
    imagePath: '/equipment/volumetric-flask.jpg',
    correctIndex: 3,
    en: {
      prompt: 'What is the primary role of the flask shown in this photograph?',
      options: [
        'Boiling acidic mixtures over an open Bunsen flame',
        'Evaporating salt solutions to dryness',
        'Grinding solid salts into fine powder',
        'Preparing a solution of exact known volume and molarity up to the etched neck mark',
      ],
      explanation:
        'A Volumetric Flask is calibrated "to contain" one exact volume at 20 °C using the etched ring on its narrow neck. It should never be heated.',
    },
    mn: {
      prompt: 'Энэхүү гэрэл зураг дахь колбоны үндсэн зориулалт юу вэ?',
      options: [
        'Ил Бунзены дөл дээр хүчлийн холимог буцалгах',
        'Давсны уусмалыг бүрэн ууршуулж хуурай болгох',
        'Хатуу давсыг нарийн нунтаг болгон бутлах',
        'Хүзүүн дээрх нарийн зураас хүртэл дүүргэж яг тодорхой эзлэхүүн, молярьтай уусмал бэлтгэх',
      ],
      explanation:
        'Хэмжээст колбо нь 20 °C-т хүзүүний зураасаар яг нэг тодорхой эзлэхүүн багтаахаар калибрлагдсан байдаг ба халаах хориотой.',
    },
  },
  {
    id: 'eq-5',
    topic: 'equipment',
    imagePath: '/equipment/bunsen-burner.jpg',
    correctIndex: 1,
    en: {
      prompt: 'On the Bunsen burner shown above, what happens when you open the rotating air collar at the base of the barrel?',
      options: [
        'The gas supply shuts off completely',
        'More air mixes with the gas, producing a hotter, non-luminous blue flame',
        'The flame turns bright yellow and produces heavy soot',
        'The burner cools down for safe storage',
      ],
      explanation:
        'Opening the air collar allows oxygen to premix with fuel gas for complete combustion, yielding a hotter blue roaring flame without soot.',
    },
    mn: {
      prompt: 'Зураг дээрх Бунзены шатаагчийн доод агаарын хүзүүвчийг нээхэд ямар өөрчлөлт гарах вэ?',
      options: [
        'Хийн хангамж бүрэн тасарна',
        'Хийтэй илүү их агаар холилдож, хөө тортоггүй халуун хөх дөл үүснэ',
        'Дөл тод шар болж их хэмжээний тортог гарна',
        'Шатаагч хөрж унтарна',
      ],
      explanation:
        'Агаарын хүзүүвчийг нээснээр хүчилтөрөгч хийтэй сайн холилдож бүрэн шаталт явагдан өндөр температуртай хөх дөл гардаг.',
    },
  },
  {
    id: 'eq-6',
    topic: 'equipment',
    imagePath: '/equipment/mortar-pestle.jpg',
    correctIndex: 0,
    en: {
      prompt: 'Why do chemistry students use a Mortar and Pestle before dissolving large solid crystals?',
      options: [
        'Crushing crystals into powder increases surface area so the solid dissolves faster',
        'It accurately weighs the solid to 0.0001 g',
        'It acts as a catalyst that changes the chemical formula',
        'It lowers the boiling point of water',
      ],
      explanation:
        'Grinding a solid with a Mortar and Pestle dramatically increases exposed surface area, speeding up both dissolution and reaction rates.',
    },
    mn: {
      prompt: 'Том талст хатуу бодисыг уусгахын өмнө яагаад уур ба нүдүүрээр нунтагладаг вэ?',
      options: [
        'Гадаргуугийн талбайг ихэсгэж, уусах болон урвалын хурдыг нэмэгдүүлдэг',
        'Бодисын массыг 0.0001 г нарийвчлалтай жинлэдэг',
        'Химийн томьёог өөрчилдөг катализатор болдог',
        'Усны буцлах температурыг бууруулдаг',
      ],
      explanation:
        'Уур ба нүдүүрээр нунтагласнаар хатуу бодисын уусгагчтай хүрэлцэх гадаргуугийн талбай эрс өсөж хурдан уусдаг.',
    },
  },

  // Chemistry Theory & Simulations
  {
    id: 'chem-1',
    topic: 'chemistry',
    correctIndex: 2,
    en: {
      prompt: 'When 25.0 mL of 0.10 M strong acid (HCl) is titrated with 0.10 M NaOH, what is the pH at the equivalence point (25.0 mL added)?',
      options: ['pH = 1.00', 'pH = 4.74', 'pH = 7.00', 'pH = 8.72'],
      explanation:
        'A strong acid neutralized by a strong base forms neutral NaCl and water, so the equivalence point sits squarely at pH 7.00.',
    },
    mn: {
      prompt: '25.0 мл 0.10 М хүчтэй хүчил (HCl)-ийг 0.10 М NaOH-аар титрлэхэд эквивалент цэг дээр (25.0 мл нэмэхэд) pH хэд байх вэ?',
      options: ['pH = 1.00', 'pH = 4.74', 'pH = 7.00', 'pH = 8.72'],
      explanation:
        'Хүчтэй хүчил ба хүчтэй шүлт саармагжихад саармаг давс (NaCl) ба ус үүсэх тул эквивалент цэгийн pH яг 7.00 байна.',
    },
  },
  {
    id: 'chem-2',
    topic: 'chemistry',
    correctIndex: 3,
    en: {
      prompt: 'Why is phenolphthalein (color change pH 8.2–10.0) an effective indicator for titrating weak acetic acid (CH₃COOH) with NaOH?',
      options: [
        'Acetic acid turns pink at pH 2.0',
        'The equivalence point of weak acid + strong base is acidic (pH 4.0)',
        'Phenolphthalein reacts with CO₂ to neutralize the acid',
        'The equivalence point is slightly basic (~pH 8.7), matching phenolphthalein’s transition',
      ],
      explanation:
        'At the equivalence point of a weak acid + strong base titration, the conjugate base CH₃COO⁻ hydrolyzes water, making the solution slightly basic (~pH 8.7).',
    },
    mn: {
      prompt: 'Сул цууны хүчлийг (CH₃COOH) NaOH-аар титрлэхэд фенолфталеин (pH 8.2–10.0-д өнгө хувирна) яагаад тохиромжтой индикатор болдог вэ?',
      options: [
        'Цууны хүчил pH 2.0 дээр ягаан болдог',
        'Сул хүчил ба хүчтэй шүлтийн эквивалент цэг хүчиллэг (pH 4.0) байдаг',
        'Фенолфталеин CO₂-той урвалд орж хүчлийг саармагжуулдаг',
        'Эквивалент цэг сул шүлтлэг (~pH 8.7) мужид таардаг тул өнгөний шилжилттэй давхацдаг',
      ],
      explanation:
        'Сул хүчлийн хосмог суурь (CH₃COO⁻) устай гидролизд ордог тул эквивалент цэгийн pH ~8.7 буюу фенолфталеины өнгө хувирах мужид оршдог.',
    },
  },
  {
    id: 'chem-3',
    topic: 'chemistry',
    correctIndex: 1,
    en: {
      prompt: 'In the Ideal Gas Law simulation (PV = nRT), if temperature T and moles n stay constant while volume V is halved from 8.0 L to 4.0 L, what happens to pressure P?',
      options: [
        'Pressure drops by half',
        'Pressure doubles (Boyle’s Law)',
        'Pressure stays unchanged',
        'Pressure increases by 4×',
      ],
      explanation:
        'By Boyle’s Law (P₁V₁ = P₂V₂ at constant T and n), halving the volume doubles molecular collision frequency with the walls, doubling pressure.',
    },
    mn: {
      prompt: 'Идеал хийн хуулиар (PV = nRT) температур T ба моль n тогтмол үед эзлэхүүнийг 8.0 л-ээс 4.0 л болтол хоёр дахин багасгавал даралт P яах вэ?',
      options: [
        'Даралт хоёр дахин буурна',
        'Даралт хоёр дахин өснө (Бойлийн хууль)',
        'Даралт өөрчлөгдөхгүй',
        'Даралт 4 дахин өснө',
      ],
      explanation:
        'Бойль-Мариоттын хуулиар (T, n тогтмол үед P₁V₁ = P₂V₂) эзлэхүүн 2 дахин багасахад молекулуудын ханатай мөргөлдөх давтамж 2 дахин өсөж даралт хоёр дахин ихэснэ.',
    },
  },
  {
    id: 'chem-4',
    topic: 'chemistry',
    correctIndex: 0,
    en: {
      prompt: 'According to kinetic molecular theory, what happens to the root-mean-square speed of gas molecules when absolute temperature T (in Kelvin) increases?',
      options: [
        'Average molecular speed increases proportional to √T',
        'Molecules slow down as volume expands',
        'Molecular mass increases',
        'Speed stays constant unless pressure drops',
      ],
      explanation:
        'Average kinetic energy is proportional to Kelvin temperature (KE_avg = 3/2 k_B T), so v_rms increases with √T.',
    },
    mn: {
      prompt: 'Хийн кинетик онолоор абсолют температур T (Кельвин) өсөхөд хийн молекулуудын дундаж хурд хэрхэн өөрчлөгдөх вэ?',
      options: [
        'Молекулын дундаж хурд √T-тэй шууд пропорционалаар өснө',
        'Эзлэхүүн тэлэхийн хэрээр молекулууд удааширна',
        'Молекулын масс нэмэгдэнэ',
        'Даралт буурахгүй бол хурд тогтмол байна',
      ],
      explanation:
        'Молекулын дундаж кинетик энерги Кельвиний температуртай шууд хамааралтай тул дулаан нэмэгдэхэд молекулын хурд √T-ээр өснө.',
    },
  },

  // Biology
  {
    id: 'bio-1',
    topic: 'biology',
    correctIndex: 2,
    en: {
      prompt: 'In the catalase enzyme experiment (2 H₂O₂ → 2 H₂O + O₂), why does oxygen production drop sharply to zero above ~60 °C?',
      options: [
        'Hydrogen peroxide freezes at 60 °C',
        'Oxygen gas dissolves completely in hot water',
        'High thermal energy breaks hydrogen bonds, denaturing the enzyme’s 3D active site',
        'Catalase is permanently consumed as a reactant',
      ],
      explanation:
        'Enzymes are proteins. Excessive heat disrupts weak stabilizing bonds, unfolding the active site (denaturation) so H₂O₂ can no longer bind.',
    },
    mn: {
      prompt: 'Каталаза ферментийн туршилтад (2 H₂O₂ → 2 H₂O + O₂) температур ~60 °C-аас дээш гарахад хүчилтөрөгч ялгарах хурд яагаад тэг болж унадаг вэ?',
      options: [
        'Устөрөгчийн хэт исэл 60 °C-т хөлддөг',
        'Хүчилтөрөгчийн хий халуун усанд бүрэн уусдаг',
        'Өндөр дулаан устөрөгчийн холбоог тасалж ферментийн орон зайн бүтцийг эвддэг (денатураци)',
        'Каталаза урвалд ороод дуусдаг',
      ],
      explanation:
        'Фермент нь уураг учраас хэт халалтаас орон зайн идэвхтэй төв нь задарч (денатураци), субстраттай холбогдох чадвараа алддаг.',
    },
  },
  {
    id: 'bio-2',
    topic: 'biology',
    correctIndex: 1,
    en: {
      prompt: 'Under which light filter does aquatic Elodea pondweed produce the fewest oxygen bubbles per minute?',
      options: [
        'Blue (450 nm)',
        'Green (530 nm)',
        'Red (660 nm)',
        'White (full spectrum)',
      ],
      explanation:
        'Chlorophyll a and b absorb strongly in blue and red wavelengths while reflecting green light (~530 nm), resulting in minimal photosynthesis under green light.',
    },
    mn: {
      prompt: 'Усны ургамал Элодей нь аль гэрлийн шүүлтүүрийн доор минутад хамгийн цөөн хүчилтөрөгчийн бөмбөлөг ялгаруулах вэ?',
      options: [
        'Хөх (450 нм)',
        'Ногоон (530 нм)',
        'Улаан (660 нм)',
        'Цагаан (бүтэн спектр)',
      ],
      explanation:
        'Хлорофилл нь хөх болон улаан долгионыг сайн шингээдэг бол ногоон гэрлийг (530 нм) ойлгодог тул ногоон гэрэлд фотосинтез хамгийн сул явагдана.',
    },
  },
  {
    id: 'bio-3',
    topic: 'biology',
    correctIndex: 0,
    en: {
      prompt: 'In the Elodea photosynthesis lab, why is sodium bicarbonate (NaHCO₃) added to the water beaker?',
      options: [
        'To supply dissolved CO₂ needed for the Calvin cycle',
        'To sterilize the plant leaves',
        'To block green light wavelengths',
        'To raise the water temperature automatically',
      ],
      explanation:
        'Sodium bicarbonate dissociates to provide dissolved carbon dioxide (CO₂ / HCO₃⁻), preventing CO₂ from limiting photosynthesis when light is bright.',
    },
    mn: {
      prompt: 'Элодей ургамлын фотосинтезийн туршилтад усанд яагаад натрийн гидрокарбонат (NaHCO₃) нэмдэг вэ?',
      options: [
        'Фотосинтезэд шаардлагатай ууссан нүүрсхүчлийн хий (CO₂)-ээр хангахын тулд',
        'Ургамлын навчийг ариутгахын тулд',
        'Ногоон гэрлийг хаахын тулд',
        'Усны температурыг автоматаар өсгөхийн тулд',
      ],
      explanation:
        'NaHCO₃ нь усанд уусаж CO₂-ийн эх үүсвэр болсноор гэрэл хангалттай үед CO₂ дутагдлаас урвал саатахаас сэргийлдэг.',
    },
  },
  {
    id: 'bio-4',
    topic: 'biology',
    correctIndex: 3,
    en: {
      prompt: 'When moving the lamp from 50 cm to 25 cm away from the Elodea plant, what happens to the relative light intensity (∝ 1/d²)?',
      options: [
        'It increases by 1.5×',
        'It doubles (2×)',
        'It decreases by half',
        'It quadruples (4×) due to the inverse-square law',
      ],
      explanation:
        'Halving the distance d makes 1/d² four times larger: (50/25)² = 4.',
    },
    mn: {
      prompt: 'Чийдэнг Элодей ургамлаас 50 см зайнаас 25 см болгон хоёр дахин ойртуулахад гэрлийн эрчим (∝ 1/d²) яах вэ?',
      options: [
        '1.5 дахин нэмэгдэнэ',
        '2 дахин нэмэгдэнэ',
        '2 дахин буурна',
        'Урвуу квадратын хуулиар 4 дахин нэмэгдэнэ',
      ],
      explanation:
        'Зайг 2 дахин багасгахад 1/d² томьёоны дагуу гэрлийн эрчим (50/25)² = 4 дахин өснө.',
    },
  },

  // Physics
  {
    id: 'phys-1',
    topic: 'physics',
    correctIndex: 1,
    en: {
      prompt: 'In the Simple Pendulum experiment, if you replace a 20 g wooden bob with a 100 g steel bob at the same 1.00 m length and 10° angle, what happens to the period T?',
      options: [
        'The period becomes 5 times shorter',
        'The period stays the same, because T = 2π√(L/g) is independent of mass',
        'The period increases by √5',
        'The pendulum stops oscillating',
      ],
      explanation:
        'Galileo’s isochronism & Newton’s 2nd law show mass cancels out in T = 2π√(L/g); period depends only on length L and gravity g.',
    },
    mn: {
      prompt: 'Энгийн дүүжингийн туршилтад утасны урт 1.00 м, өнцөг 10° хэвээр байхад 20 г модон туухайг 100 г ган туухайгаар соливол хэлбэлзлийн үе T яах вэ?',
      options: [
        'Үе 5 дахин богиносно',
        'Өөрчлөгдөхгүй, учир нь T = 2π√(L/g) томьёонд масс ордоггүй',
        'Үе √5 дахин уртасна',
        'Дүүжин савлахаа болино',
      ],
      explanation:
        'T = 2π√(L/g) томьёоноос харахад дүүжингийн үе зөвхөн утасны урт L болон хүндийн хүчний хурдатгал g-ээс хамаарах ба масснаас хамаарахгүй.',
    },
  },
  {
    id: 'phys-2',
    topic: 'physics',
    correctIndex: 2,
    en: {
      prompt: 'When plotting T² (y-axis) against string length L (x-axis) for a simple pendulum, how does the slope m relate to gravitational acceleration g?',
      options: [
        'g = m / 2π',
        'g = 2π · m',
        'g = 4π² / m',
        'g = m² · L',
      ],
      explanation:
        'Squaring T = 2π√(L/g) gives T² = (4π²/g)·L. Thus slope m = 4π²/g, so g = 4π²/m.',
    },
    mn: {
      prompt: 'Энгийн дүүжингийн туршилтаар T² (y тэнхлэг)-ийг утасны урт L (x тэнхлэг)-ээс хамааруулан шулуун график зурахад налалт m ба хүндийн хүчний хурдатгал g ямар холбоотой вэ?',
      options: [
        'g = m / 2π',
        'g = 2π · m',
        'g = 4π² / m',
        'g = m² · L',
      ],
      explanation:
        'T = 2π√(L/g) тэгшитгэлийг квадрат дэвшүүлбэл T² = (4π²/g)·L болох тул налалт m = 4π²/g буюу g = 4π²/m байна.',
    },
  },
  {
    id: 'phys-3',
    topic: 'physics',
    correctIndex: 0,
    en: {
      prompt: 'A DC power supply applies 12.0 V across two 47 Ω resistors connected in parallel. What is the equivalent resistance R_eq and total circuit current?',
      options: [
        'R_eq = 23.5 Ω, I ≈ 0.511 A',
        'R_eq = 94.0 Ω, I ≈ 0.128 A',
        'R_eq = 47.0 Ω, I ≈ 0.255 A',
        'R_eq = 11.8 Ω, I ≈ 1.020 A',
      ],
      explanation:
        'Two identical 47 Ω resistors in parallel yield R_eq = 47 / 2 = 23.5 Ω. By Ohm’s Law, I = V / R_eq = 12.0 / 23.5 ≈ 0.511 A.',
    },
    mn: {
      prompt: 'Хоёр ширхэг 47 Ом эсэргүүцлийг зэрэгцээ холбож 12.0 В хүчдэл өгөхөд эквивалент эсэргүүцэл ба нийт гүйдэл хэд байх вэ?',
      options: [
        'R_нийт = 23.5 Ом, I ≈ 0.511 А',
        'R_нийт = 94.0 Ом, I ≈ 0.128 А',
        'R_нийт = 47.0 Ом, I ≈ 0.255 А',
        'R_нийт = 11.8 Ом, I ≈ 1.020 А',
      ],
      explanation:
        'Ижил хоёр 47 Ом эсэргүүцлийг зэрэгцээ холбоход R_нийт = 47 / 2 = 23.5 Ом болно. Омын хуулиар I = 12.0 / 23.5 ≈ 0.511 А.',
    },
  },
  {
    id: 'phys-4',
    topic: 'physics',
    correctIndex: 3,
    en: {
      prompt: 'Why does the I–V curve of a tungsten filament lamp bend downward (flatter slope) at higher voltages instead of staying a straight line?',
      options: [
        'Voltage drops inside the ammeter',
        'The DC power supply loses energy',
        'Copper wires become superconductors',
        'The filament heats up, increasing lattice vibrations and raising resistance R',
      ],
      explanation:
        'A tungsten filament is non-ohmic: higher current heats the metal, increasing its electrical resistance (V/I) so current rises more slowly at high voltage.',
    },
    mn: {
      prompt: 'Улайсдаг чийдэнгийн вольт-амперын (I–V) график өндөр хүчдэл дээр яагаад шулуун биш доош муруйж налалт нь багасдаг вэ?',
      options: [
        'Амперметр дотор хүчдэл унадаг',
        'Тогтмол гүйдлийн үүсгүүр цэнэгээ алддаг',
        'Зэс утас хэт дамжуулагч болдог',
        'Чийдэнгийн утас халснаар эсэргүүцэл R нэмэгдэж гүйдлийн өсөлт удааширдаг',
      ],
      explanation:
        'Вольфрам утас нь шугаман бус (non-ohmic) элемент тул температур өсөхөд эсэргүүцэл нь нэмэгдэж, хүчдэл өссөн ч гүйдэл шугамаар өсөхгүй.',
    },
  },
];
