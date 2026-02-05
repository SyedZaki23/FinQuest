import { Unit, QuestionType, VocabTerm, NewsItem } from './types';

// Helper to create simple reading placeholder for advanced levels
const createPlaceholderChallenge = (id: string, title: string, content: string) => ({
  id,
  type: QuestionType.READING,
  title,
  text: content,
  conceptTag: 'General',
  titleUr: title,
  textUr: 'یہ مواد جلد آرہا ہے۔',
});

export const CURRICULUM: Unit[] = [
  // ==================== LEVEL 1: BEGINNER ====================
  {
    id: 'L1-T1',
    title: 'Introduction to PSX',
    titleUr: 'PSX کا تعارف',
    description: 'Understanding the Pakistan Stock Exchange ecosystem.',
    descriptionUr: 'پاکستان اسٹاک ایکسچینج کے نظام کو سمجھنا۔',
    category: 'Beginner',
    lessons: [
      {
        id: 'L1T1L1',
        title: 'What is PSX?',
        titleUr: 'PSX کیا ہے؟',
        description: 'History, function, and regulation.',
        difficulty: 'Beginner',
        xpReward: 150,
        order: 1,
        challenges: [
          {
            id: 'c1-1-read',
            type: QuestionType.READING,
            title: 'The Marketplace',
            titleUr: 'مارکیٹ پلیس',
            text: 'The Pakistan Stock Exchange (PSX) is the central marketplace where investors buy and sell shares of listed Pakistani companies. It connects people with money (investors) to companies that need money (businesses).',
            textUr: 'پاکستان اسٹاک ایکسچینج (PSX) وہ مرکزی بازار ہے جہاں سرمایہ کار پاکستانی کمپنیوں کے حصص خریدتے اور بیچتے ہیں۔ یہ پیسے والوں (سرمایہ کاروں) کو ان کمپنیوں سے جوڑتا ہے جنہیں پیسے کی ضرورت ہوتی ہے۔',
            conceptTag: 'PSX Definition'
          },
          {
            id: 'c1-2-read',
            type: QuestionType.READING,
            title: 'A Unified History',
            titleUr: 'ایک متحدہ تاریخ',
            text: 'Before 2016, Pakistan had three separate exchanges in Karachi, Lahore, and Islamabad. In January 2016, they merged to form the unified PSX to create a stronger, national platform.',
            textUr: '2016 سے پہلے، پاکستان میں کراچی، لاہور اور اسلام آباد میں تین الگ الگ ایکسچینجز تھیں۔ جنوری 2016 میں، وہ ضم ہو کر ایک مضبوط، قومی پلیٹ فارم بنانے کے لیے متحدہ PSX بن گئیں۔',
            conceptTag: 'PSX History'
          },
          {
            id: 'c1-3-quiz',
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'When was the unified PSX formed?',
            questionUr: 'متحدہ PSX کب قائم ہوئی؟',
            options: ['1947', '2000', '2016'],
            correctAnswer: '2016',
            explanation: 'The merger of the three city-based exchanges happened in January 2016.',
            conceptTag: 'PSX History'
          },
          {
            id: 'c1-4-fill',
            type: QuestionType.FILL_BLANK,
            question: 'The _______ protects investors from fraud and regulates the market.',
            questionUr: '_______ سرمایہ کاروں کو دھوکہ دہی سے بچاتا ہے اور مارکیٹ کو ریگولیٹ کرتا ہے۔',
            options: ['State Bank', 'SECP', 'FBR', 'Police'],
            optionsUr: ['اسٹیٹ بینک', 'SECP', 'FBR', 'پولیس'],
            correctAnswer: 'SECP',
            explanation: 'The SECP (Securities and Exchange Commission of Pakistan) is the main regulator.',
            conceptTag: 'Regulation'
          }
        ]
      },
      {
        id: 'L1T1L2',
        title: 'Understanding Indices',
        titleUr: 'انڈیکس کو سمجھنا',
        description: 'KSE-100, KSE-30 and KMI-30.',
        difficulty: 'Beginner',
        xpReward: 150,
        order: 2,
        challenges: [
          {
            id: 'c2-1-read',
            type: QuestionType.READING,
            title: 'The Benchmark: KSE-100',
            titleUr: 'بینچ مارک: KSE-100',
            text: 'The KSE-100 is the main scorecard of Pakistan\'s economy. It tracks the top 100 companies based on market capitalization. It covers about 85% of the total market value.',
            textUr: 'KSE-100 پاکستان کی معیشت کا اہم اسکور کارڈ ہے۔ یہ مارکیٹ کیپٹلائزیشن کی بنیاد پر سرفہرست 100 کمپنیوں کو ٹریک کرتا ہے۔ یہ پوری مارکیٹ کی قدر کا تقریباً 85٪ ہے۔',
            conceptTag: 'Indices'
          },
          {
            id: 'c2-match',
            type: QuestionType.MATCHING,
            question: 'Match the index to its description',
            questionUr: 'انڈیکس کو اس کی تفصیل سے ملائیں',
            pairs: [
                { id: 'p1', left: 'KSE-100', right: 'Top 100 Companies', leftUr: 'KSE-100', rightUr: 'سرفہرست 100 کمپنیاں' },
                { id: 'p2', left: 'KMI-30', right: 'Islamic Index', leftUr: 'KMI-30', rightUr: 'اسلامی انڈیکس' },
                { id: 'p3', left: 'KSE-30', right: 'Top 30 Liquid Stocks', leftUr: 'KSE-30', rightUr: 'سرفہرست 30 مائع اسٹاک' }
            ],
            explanation: 'KSE-100 is the benchmark, KMI-30 is for Shariah compliance, and KSE-30 focuses on liquidity.',
            conceptTag: 'Indices Types'
          },
          {
            id: 'c2-3-quiz',
            type: QuestionType.TRUE_FALSE,
            question: 'KSE-100 represents every single company in Pakistan.',
            questionUr: 'KSE-100 پاکستان کی ہر کمپنی کی نمائندگی کرتا ہے۔',
            correctAnswer: 'False',
            explanation: 'It only tracks the top 100. There are over 500 companies listed on the exchange.',
            conceptTag: 'Indices'
          }
        ]
      },
      {
        id: 'L1T1L3',
        title: 'Market Sectors',
        titleUr: 'مارکیٹ کے شعبے',
        description: 'Banks, Energy, and Cement.',
        difficulty: 'Beginner',
        xpReward: 150,
        order: 3,
        challenges: [
          {
            id: 'c3-1-read',
            type: QuestionType.READING,
            title: 'Not All Are Equal',
            titleUr: 'سب برابر نہیں ہیں',
            text: 'The PSX is dominated by a few heavy sectors: **Commercial Banks**, **Oil & Gas (E&P)**, and **Fertilizers**. These three sectors alone control a massive chunk of the index movement.',
            textUr: 'PSX پر چند بھاری شعبوں کا غلبہ ہے: **کمرشل بینکس**، **آئل اینڈ گیس (E&P)**، اور **فرٹیلائزرز**۔ صرف یہ تین شعبے ہی انڈیکس کی نقل و حرکت کے ایک بڑے حصے کو کنٹرول کرتے ہیں۔',
            conceptTag: 'Sectors'
          },
          {
            id: 'c3-2-read',
            type: QuestionType.READING,
            title: 'Cyclical Sectors',
            titleUr: 'سائیکلیکل سیکٹرز',
            text: 'Sectors like **Cement**, **Steel**, and **Autos** are "Cyclical". They boom when the economy is growing and construction is happening. They crash when the economy slows down.',
            textUr: '**سیمنٹ**، **اسٹیل**، اور **آٹوز** جیسے شعبے "سائیکلیکل" ہیں۔ جب معیشت بڑھ رہی ہوتی ہے اور تعمیرات ہو رہی ہوتی ہیں تو ان میں تیزی آتی ہے۔ جب معیشت سست ہوتی ہے تو وہ گر جاتے ہیں۔',
            conceptTag: 'Sector Types'
          },
          {
            id: 'c3-3-read',
            type: QuestionType.READING,
            title: 'Defensive Sectors',
            titleUr: 'ڈیفینسو سیکٹرز',
            text: 'Sectors like **Pharmaceuticals**, **Power**, and **Food** are "Defensive". People need medicine and electricity even in a recession. These stocks are generally more stable.',
            textUr: '**فارماسیوٹیکلز**، **پاور**، اور **فوڈ** جیسے شعبے "ڈیفینسو" ہیں۔ لوگوں کو کساد بازاری میں بھی دوا اور بجلی کی ضرورت ہوتی ہے۔ یہ اسٹاکس عام طور پر زیادہ مستحکم ہوتے ہیں۔',
            conceptTag: 'Sector Types'
          },
          {
            id: 'c3-4-quiz',
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'Which sector is considered "Defensive"?',
            questionUr: 'کون سا شعبہ "ڈیفینسو" سمجھا جاتا ہے؟',
            options: ['Cement', 'Pharmaceuticals', 'Luxury Cars'],
            correctAnswer: 'Pharmaceuticals',
            explanation: 'Medicine demand is constant regardless of economic conditions.',
            conceptTag: 'Sector Types'
          }
        ]
      }
    ]
  },
  {
    id: 'L1-T2',
    title: 'Basic Terminology',
    titleUr: 'بنیادی اصطلاحات',
    description: 'Speak the language of the market.',
    category: 'Beginner',
    lessons: [
      {
        id: 'L1T2L1',
        title: 'Stocks & IPOs',
        titleUr: 'اسٹاکس اور آئی پی او',
        description: 'How shares enter the market.',
        difficulty: 'Beginner',
        xpReward: 100,
        order: 1,
        challenges: [
          {
            id: 'c2-1-read',
            type: QuestionType.READING,
            title: 'What is a Share?',
            titleUr: 'شیئر کیا ہے؟',
            text: 'A Share represents partial ownership. If a pizza is a company, a "share" is one slice. The more slices you have, the more pizza (profits) you get.',
            textUr: 'شیئر جزوی ملکیت کی نمائندگی کرتا ہے۔ اگر پیزا ایک کمپنی ہے، تو "شیئر" ایک ٹکڑا ہے۔ آپ کے پاس جتنے زیادہ ٹکڑے ہوں گے، آپ کو اتنا ہی زیادہ پیزا (منافع) ملے گا۔',
            conceptTag: 'Stocks'
          },
          {
            id: 'c2-2-read',
            type: QuestionType.READING,
            title: 'Primary Market (IPO)',
            titleUr: 'پرائمری مارکیٹ (IPO)',
            text: 'An **IPO (Initial Public Offering)** is when a company sells shares to the public for the first time. The money goes directly to the company to help it grow.',
            textUr: '**IPO (ابتدائی عوامی پیشکش)** تب ہوتی ہے جب کوئی کمپنی پہلی بار عوام کو شیئرز فروخت کرتی ہے۔ پیسہ براہ راست کمپنی کو جاتا ہے تاکہ اسے بڑھنے میں مدد ملے۔',
            conceptTag: 'IPO'
          },
          {
            id: 'c2-3-read',
            type: QuestionType.READING,
            title: 'Secondary Market',
            titleUr: 'سیکنڈری مارکیٹ',
            text: 'Once the IPO is over, shares trade on the **PSX (Secondary Market)**. Here, investors buy and sell from *each other*. The company doesn\'t get this money anymore.',
            textUr: 'IPO ختم ہونے کے بعد، شیئرز **PSX (سیکنڈری مارکیٹ)** پر ٹریڈ ہوتے ہیں۔ یہاں، سرمایہ کار *ایک دوسرے* سے خرید و فروخت کرتے ہیں۔ کمپنی کو اب یہ پیسہ نہیں ملتا۔',
            conceptTag: 'Market Structure'
          },
          {
             id: 'c2-4-quiz',
             type: QuestionType.TRUE_FALSE,
             question: 'In the Secondary Market, you buy shares directly from the company.',
             questionUr: 'سیکنڈری مارکیٹ میں، آپ کمپنی سے براہ راست حصص خریدتے ہیں۔',
             correctAnswer: 'False',
             explanation: 'No, in the secondary market (PSX), you buy from other investors. Direct buying happens only in IPOs.',
             conceptTag: 'Market Structure'
          }
        ]
      },
      {
        id: 'L1T2L2',
        title: 'Market Capitalization',
        titleUr: 'مارکیٹ کیپٹلائزیشن',
        description: 'Valuing a company.',
        difficulty: 'Beginner',
        xpReward: 100,
        order: 2,
        challenges: [
          {
            id: 'c2-2-read',
            type: QuestionType.READING,
            title: 'The Price Illusion',
            titleUr: 'قیمت کا وہم',
            text: 'A stock priced at Rs. 500 is NOT necessarily "expensive", and one at Rs. 10 is NOT "cheap". The price alone tells you nothing about the company\'s total value.',
            textUr: '500 روپے کی قیمت والا اسٹاک ضروری نہیں کہ "مہنگا" ہو، اور 10 روپے والا "سستا" نہیں ہے۔ اکیلی قیمت آپ کو کمپنی کی کل مالیت کے بارے میں کچھ نہیں بتاتی۔',
            conceptTag: 'Valuation'
          },
          {
            id: 'c2-3-read',
            type: QuestionType.READING,
            title: 'Market Cap Formula',
            titleUr: 'مارکیٹ کیپ کا فارمولا',
            text: 'To find the true size, use Market Cap:\n\n**Market Cap = Current Share Price × Total Number of Shares**',
            textUr: 'حقیقی سائز معلوم کرنے کے لیے، مارکیٹ کیپ کا استعمال کریں:\n\n**مارکیٹ کیپ = موجودہ شیئر کی قیمت × کل شیئرز کی تعداد**',
            conceptTag: 'Market Cap'
          },
          {
            id: 'c2-4-ex',
            type: QuestionType.READING,
            title: 'Small vs Large Cap',
            titleUr: 'اسمال بمقابلہ لارج کیپ',
            text: '**Large Cap**: Huge, stable companies (OGDCL, Lucky Cement).\n**Small Cap**: Smaller, riskier companies with potential for fast growth but higher chance of failure.',
            textUr: '**لارج کیپ**: بڑی، مستحکم کمپنیاں (OGDCL، لکی سیمنٹ)۔\n**اسمال کیپ**: چھوٹی، زیادہ خطرے والی کمپنیاں جن میں تیز ترقی کی صلاحیت ہے لیکن ناکامی کا زیادہ امکان ہے۔',
            conceptTag: 'Market Cap'
          },
          {
            id: 'c2-5-quiz',
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'Which metric tells you the total value of a company?',
            questionUr: 'کون سا پیمانہ آپ کو کمپنی کی کل مالیت بتاتا ہے؟',
            options: ['Share Price', 'Market Capitalization', 'Office Size'],
            correctAnswer: 'Market Capitalization',
            explanation: 'Market Cap accounts for both price and the volume of shares.',
            conceptTag: 'Market Cap'
          }
        ]
      },
      {
        id: 'L1T2L3',
        title: 'Bull vs Bear',
        titleUr: 'تیزی بمقابلہ مندی',
        description: 'Market sentiments.',
        difficulty: 'Beginner',
        xpReward: 100,
        order: 3,
        challenges: [
           {
            id: 'c2-6-read',
            type: QuestionType.READING,
            title: 'The Bull Market',
            titleUr: 'بل مارکیٹ',
            text: 'Optimism! Prices are rising. Investors are greedy and confident. The economy is usually doing well. "Bulls" attack by thrusting their horns UP.',
            textUr: 'امید! قیمتیں بڑھ رہی ہیں۔ سرمایہ کار لالچی اور پر اعتماد ہیں۔ معیشت عام طور پر اچھا کر رہی ہوتی ہے۔ "بیل" اپنے سینگوں کو اوپر کی طرف دھکیل کر حملہ کرتے ہیں۔',
            conceptTag: 'Sentiment'
           },
           {
            id: 'c2-7-read',
            type: QuestionType.READING,
            title: 'The Bear Market',
            titleUr: 'بیئر مارکیٹ',
            text: 'Pessimism! Prices are falling (usually >20%). Investors are fearful. "Bears" attack by swiping their paws DOWN.',
            textUr: 'مایوسی! قیمتیں گر رہی ہیں (عام طور پر 20٪ سے زیادہ)۔ سرمایہ کار خوفزدہ ہیں۔ "ریچھ" اپنے پنجوں کو نیچے کی طرف مار کر حملہ کرتے ہیں۔',
            conceptTag: 'Sentiment'
           },
           {
             id: 'c2-8-read',
             type: QuestionType.READING,
             title: 'Correction',
             titleUr: 'تصحیح (Correction)',
             text: 'A "Correction" is a smaller drop (around 10%). It is healthy for the market to cool down after rising too fast. It is not as bad as a full Bear Market.',
             textUr: '"کریکشن" ایک چھوٹی گراوٹ (تقریباً 10٪) ہے۔ مارکیٹ کا بہت تیزی سے بڑھنے کے بعد ٹھنڈا ہونا صحت مند ہے۔ یہ مکمل بیئر مارکیٹ کی طرح برا نہیں ہے۔',
             conceptTag: 'Sentiment'
           },
           {
            id: 'c2-9-quiz',
            type: QuestionType.TRUE_FALSE,
            question: 'A 10% drop to cool down the market is called a Bear Market.',
            questionUr: 'مارکیٹ کو ٹھنڈا کرنے کے لیے 10% کی گراوٹ کو بیئر مارکیٹ کہا جاتا ہے۔',
            correctAnswer: 'False',
            explanation: 'A 10% drop is typically called a "Correction". A Bear market is usually defined as a drop of 20% or more.',
            conceptTag: 'Sentiment'
           }
        ]
      }
    ]
  },
  {
    id: 'L1-T3',
    title: 'Trading Mechanics',
    titleUr: 'ٹریڈنگ کا طریقہ کار',
    description: 'How to execute trades.',
    category: 'Beginner',
    lessons: [
       {
        id: 'L1T3L1',
        title: 'Buy & Sell',
        titleUr: 'خرید و فروخت',
        description: 'Bid and Ask prices.',
        difficulty: 'Beginner',
        xpReward: 100,
        order: 1,
        challenges: [
            {
              id: 'c3-1-read',
              type: QuestionType.READING,
              title: 'The Order Book',
              titleUr: 'آرڈر بک',
              text: 'The market is a negotiation. For every trade, there must be a Buyer and a Seller who agree on a price.',
              textUr: 'مارکیٹ ایک مذاکرات ہے۔ ہر ٹریڈ کے لیے، ایک خریدار اور ایک بیچنے والا ہونا ضروری ہے جو قیمت پر متفق ہوں۔',
              conceptTag: 'Trading Basics'
            },
            {
              id: 'c3-2-read',
              type: QuestionType.READING,
              title: 'Bid vs Ask',
              titleUr: 'بِڈ بمقابلہ آسک',
              text: '**Bid (Buyer)**: The highest price someone is willing to PAY.\n**Ask (Seller)**: The lowest price someone is willing to ACCEPT.',
              textUr: '**بِڈ (خریدار)**: وہ زیادہ سے زیادہ قیمت جو کوئی ادا کرنے کو تیار ہے۔\n**آسک (بیچنے والا)**: وہ کم از کم قیمت جو کوئی قبول کرنے کو تیار ہے۔',
              conceptTag: 'Trading Basics'
            },
            {
              id: 'c3-3-quiz',
              type: QuestionType.MULTIPLE_CHOICE,
              question: 'If you want to buy NOW, which price do you look at?',
              questionUr: 'اگر آپ ابھی خریدنا چاہتے ہیں، تو آپ کون سی قیمت دیکھیں گے؟',
              options: ['Bid Price', 'Ask Price'],
              correctAnswer: 'Ask Price',
              explanation: 'You must pay what the seller is Asking to buy immediately.',
              conceptTag: 'Trading Basics'
            }
        ]
       },
       {
        id: 'L1T3L2',
        title: 'Settlement (T+2)',
        titleUr: 'سیٹلمنٹ (T+2)',
        description: 'When do you get your shares?',
        difficulty: 'Beginner',
        xpReward: 100,
        order: 2,
        challenges: [
            {
                id: 'c3-4-read',
                type: QuestionType.READING,
                title: 'It is not Instant',
                titleUr: 'یہ فوری نہیں ہے',
                text: 'When you click "Buy" on your app, the shares don\'t arrive instantly. The PSX operates on a **T+2** settlement cycle.',
                textUr: 'جب آپ اپنی ایپ پر "Buy" پر کلک کرتے ہیں، تو حصص فوری طور پر نہیں آتے۔ PSX **T+2** سیٹلمنٹ سائیکل پر کام کرتا ہے۔',
                conceptTag: 'Settlement'
            },
            {
                id: 'c3-5-read',
                type: QuestionType.READING,
                title: 'T+2 Explained',
                titleUr: 'T+2 کی وضاحت',
                text: '**T (Transaction Day)**: You buy the share (e.g., Monday).\n**T+2**: Two working days later (Wednesday), shares enter your CDC account and cash leaves your bank.',
                textUr: '**T (ٹرانزیکشن کا دن)**: آپ شیئر خریدتے ہیں (مثال کے طور پر، پیر)۔\n**T+2**: دو کام کے دنوں کے بعد (بدھ)، حصص آپ کے CDC اکاؤنٹ میں داخل ہوتے ہیں اور نقد رقم آپ کے بینک سے نکل جاتی ہے۔',
                conceptTag: 'Settlement'
            }
        ]
       }
    ]
  },
  {
    id: 'L1-T4',
    title: 'Accounts & Platforms',
    titleUr: 'اکاؤنٹس اور پلیٹ فارمز',
    description: 'Getting started practically.',
    category: 'Beginner',
    lessons: [
       {
        id: 'L1T4L1',
        title: 'CDC Explained',
        titleUr: 'CDC کی وضاحت',
        description: 'The bank for your shares.',
        difficulty: 'Beginner',
        xpReward: 50,
        order: 1,
        challenges: [
            {
                id: 'c4-1',
                type: QuestionType.READING,
                title: 'No More Paper',
                titleUr: 'اب کوئی کاغذ نہیں',
                text: 'In the old days, shares were physical paper certificates. Now, the **CDC (Central Depository Company)** holds them electronically.',
                textUr: 'پرانے دنوں میں، حصص کاغذی سرٹیفکیٹس ہوتے تھے۔ اب، **CDC (سینٹرل ڈیپازٹری کمپنی)** انہیں الیکٹرانک طور پر رکھتی ہے۔',
                conceptTag: 'CDC'
            },
            {
                id: 'c4-2-read',
                type: QuestionType.READING,
                title: 'The Digital Locker',
                titleUr: 'ڈیجیٹل لاکر',
                text: 'Think of CDC as a bank, but for shares instead of cash. When you buy, shares go to your CDC account. It makes trading fast and safe.',
                textUr: 'CDC کو ایک بینک سمجھیں، لیکن نقد رقم کے بجائے حصص کے لیے۔ جب آپ خریدتے ہیں، تو حصص آپ کے CDC اکاؤنٹ میں جاتے ہیں۔ یہ ٹریڈنگ کو تیز اور محفوظ بناتا ہے۔',
                conceptTag: 'CDC'
            }
        ]
       }
    ]
  },

  // ==================== LEVEL 2: INTERMEDIATE ====================
  {
    id: 'L2-T1',
    title: 'Financial Statements',
    titleUr: 'مالیاتی بیانات',
    description: 'Reading company reports.',
    category: 'Intermediate',
    lessons: [
      { 
        id: 'L2T1L1', 
        title: 'Balance Sheet', 
        titleUr: 'بیلنس شیٹ',
        description: 'The snapshot of financial health.', 
        difficulty: 'Intermediate', 
        xpReward: 150, 
        order: 1, 
        challenges: [
          {
            id: 'c-l2-1-read',
            type: QuestionType.READING,
            title: 'The Snapshot',
            titleUr: 'سنیپ شاٹ',
            text: 'A Balance Sheet shows you what a company owns and owes at a specific *single moment in time* (like a photo).',
            textUr: 'بیلنس شیٹ آپ کو دکھاتی ہے کہ کمپنی کے پاس کیا ہے اور اس پر کیا واجب الادا ہے ایک مخصوص *واحد لمحے* پر (جیسے ایک تصویر)۔',
            conceptTag: 'Balance Sheet'
          },
          {
            id: 'c-l2-2-read',
            type: QuestionType.READING,
            title: 'The Golden Equation',
            titleUr: 'سنہری مساوات',
            text: '**Assets = Liabilities + Equity**\n\nThis must ALWAYS balance. If a company buys a truck (Asset), it either paid cash (Asset down) or took a loan (Liability up).',
            textUr: '**اثاثے = ذمہ داریاں + ایکویٹی**\n\nاسے ہمیشہ متوازن ہونا چاہیے۔ اگر کوئی کمپنی ٹرک خریدتی ہے (اثاثہ)، تو اس نے یا تو نقد رقم ادا کی (اثاثہ کم ہوا) یا قرض لیا (ذمہ داری بڑھی)۔',
            conceptTag: 'Accounting Equation'
          },
          {
            id: 'c-l2-3-quiz',
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'Which of these is an "Asset"?',
            questionUr: 'ان میں سے کون سا "اثاثہ" ہے؟',
            options: ['Bank Loan', 'Factory Machinery', 'Unpaid Bills'],
            correctAnswer: 'Factory Machinery',
            explanation: 'Machinery is something the company OWNS that provides value. Loans and bills are Liabilities (what it OWES).',
            conceptTag: 'Assets'
          }
        ] 
      },
      { 
        id: 'L2T1L2', 
        title: 'Income Statement', 
        titleUr: 'آمدنی کا بیان',
        description: 'Profit and Loss explained.', 
        difficulty: 'Intermediate', 
        xpReward: 150, 
        order: 2, 
        challenges: [
          {
            id: 'c-l2-4-read',
            type: QuestionType.READING,
            title: 'The Video',
            titleUr: 'ویڈیو',
            text: 'Unlike the Balance Sheet (photo), the Income Statement is a video. It shows performance over a *period of time* (e.g., Jan 1 to Mar 31).',
            textUr: 'بیلنس شیٹ (تصویر) کے برعکس، انکم اسٹیٹمنٹ ایک ویڈیو ہے۔ یہ ایک *مدت* کے دوران کارکردگی دکھاتا ہے (مثال کے طور پر، 1 جنوری سے 31 مارچ)۔',
            conceptTag: 'Income Statement'
          },
          {
            id: 'c-l2-5-read',
            type: QuestionType.READING,
            title: 'Top vs Bottom Line',
            titleUr: 'ٹاپ بمقابلہ باٹم لائن',
            text: '**Top Line (Revenue)**: Total sales made.\n**Bottom Line (Net Income)**: What is left after paying ALL costs (wages, tax, electricity). This is the true profit.',
            textUr: '**ٹاپ لائن (ریونیو)**: کی گئی کل فروخت۔\n**باٹم لائن (خالص آمدنی)**: تمام اخراجات (اجرت، ٹیکس، بجلی) ادا کرنے کے بعد جو بچتا ہے۔ یہ حقیقی منافع ہے۔',
            conceptTag: 'Revenue vs Profit'
          },
          {
            id: 'c-l2-6-quiz',
            type: QuestionType.TRUE_FALSE,
            question: 'If Revenue goes up, Profit always goes up.',
            questionUr: 'اگر ریونیو بڑھتا ہے، تو منافع ہمیشہ بڑھتا ہے۔',
            correctAnswer: 'False',
            explanation: 'Not necessarily! If costs increase faster than sales, profit can actually go down even if revenue is record-breaking.',
            conceptTag: 'Revenue vs Profit'
          }
        ] 
      },
      { 
        id: 'L2T1L3', 
        title: 'Cash Flow', 
        titleUr: 'کیش فلو',
        description: 'Where cash goes.', 
        difficulty: 'Intermediate', 
        xpReward: 150, 
        order: 3, 
        challenges: [
            {
              id: 'c-l2-7-read',
              type: QuestionType.READING,
              title: 'Profit is Opinion, Cash is Fact',
              titleUr: 'منافع رائے ہے، کیش حقیقت ہے',
              text: 'A company can show "Profit" on paper even if it hasn\'t collected the money yet. Cash Flow tracks the actual dollar bills entering and leaving the bank account.',
              textUr: 'کوئی کمپنی کاغذ پر "منافع" دکھا سکتی ہے یہاں تک کہ اگر اس نے ابھی تک رقم جمع نہیں کی ہے۔ کیش فلو بینک اکاؤنٹ میں آنے اور جانے والے حقیقی نوٹوں کو ٹریک کرتا ہے۔',
              conceptTag: 'Cash Flow'
            },
            {
              id: 'c-l2-8-quiz',
              type: QuestionType.MULTIPLE_CHOICE,
              question: 'Why is Cash Flow important?',
              questionUr: 'کیش فلو کیوں اہم ہے؟',
              options: ['To pay salaries and bills', 'To look good on paper', 'It is not important'],
              correctAnswer: 'To pay salaries and bills',
              explanation: 'A company can be profitable but go bankrupt if it runs out of cash to pay its immediate bills.',
              conceptTag: 'Cash Flow'
            }
        ] 
      }
    ]
  },
  {
    id: 'L2-T2',
    title: 'Key Ratios',
    titleUr: 'اہم تناسب',
    description: 'Quick analysis tools.',
    category: 'Intermediate',
    lessons: [
      { 
        id: 'L2T2L1', 
        title: 'EPS', 
        titleUr: 'ای پی ایس (EPS)',
        description: 'Earnings Per Share', 
        difficulty: 'Intermediate', 
        xpReward: 100, 
        order: 1, 
        challenges: [
           {
            id: 'c-l2-eps-1',
            type: QuestionType.READING,
            title: 'EPS Definition',
            titleUr: 'EPS کی تعریف',
            text: 'EPS stands for **Earnings Per Share**. It takes the total profit and divides it by the number of shares. It tells you how much profit belongs to YOUR single share.',
            textUr: 'EPS کا مطلب ہے **فی شیئر آمدنی**۔ یہ کل منافع لیتا ہے اور اسے حصص کی تعداد پر تقسیم کرتا ہے۔ یہ آپ کو بتاتا ہے کہ آپ کے ایک شیئر کا کتنا منافع ہے۔',
            conceptTag: 'EPS'
           },
           {
             id: 'c-l2-eps-2',
             type: QuestionType.READING,
             title: 'Calculation',
             titleUr: 'حساب کتاب',
             text: 'Net Income: Rs 1,000\nTotal Shares: 100\n\nEPS = 1000 / 100 = **Rs 10** per share.',
             textUr: 'خالص آمدنی: 1,000 روپے\nکل حصص: 100\n\nEPS = 1000 / 100 = **10 روپے** فی شیئر۔',
             conceptTag: 'EPS'
           }
        ] 
      },
      { id: 'L2T2L2', title: 'PE Ratio', description: 'Price to Earnings', difficulty: 'Intermediate', xpReward: 100, order: 2, challenges: [createPlaceholderChallenge('c-l2-5', 'PE Ratio', 'Share Price divided by EPS. Tells you how much you are paying for every rupee of earnings.')] },
      { id: 'L2T2L3', title: 'ROE', description: 'Return on Equity', difficulty: 'Intermediate', xpReward: 100, order: 3, challenges: [createPlaceholderChallenge('c-l2-6', 'ROE', 'Measures how effectively management is using shareholders\' capital.')] }
    ]
  },
  {
    id: 'L2-T3',
    title: 'Dividends',
    titleUr: 'منافع جات',
    description: 'Earning passive income.',
    category: 'Intermediate',
    lessons: [
       { id: 'L2T3L1', title: 'Dividend Yield', description: 'Return on investment.', difficulty: 'Intermediate', xpReward: 100, order: 1, challenges: [createPlaceholderChallenge('c-l2-7', 'Yield', 'Annual Dividend / Share Price. Higher yield means more cash return.')] }
    ]
  },

  // ==================== LEVEL 3: ADVANCED ====================
  {
    id: 'L3-T1',
    title: 'Stock Valuation',
    titleUr: 'اسٹاک ویلیویشن',
    description: 'Finding the true price.',
    category: 'Advanced',
    lessons: [
       { id: 'L3T1L1', title: 'Relative Valuation', description: 'Comparing peers.', difficulty: 'Advanced', xpReward: 150, order: 1, challenges: [createPlaceholderChallenge('c-l3-1', 'Relative Valuation', 'Using ratios like PE and PB to compare a company against its competitors.')] },
       { id: 'L3T1L2', title: 'DCF Overview', description: 'Intrinsic value.', difficulty: 'Advanced', xpReward: 150, order: 2, challenges: [createPlaceholderChallenge('c-l3-2', 'DCF', 'Discounted Cash Flow analysis estimates the value of an investment based on its expected future cash flows.')] }
    ]
  },
  {
    id: 'L3-T4',
    title: 'Shariah Compliance',
    titleUr: 'شریعہ کمپلائنس',
    description: 'Halal Investing principles.',
    category: 'Advanced',
    lessons: [
       { id: 'L3T4L1', title: 'Halal Stocks', description: 'Screening criteria.', difficulty: 'Advanced', xpReward: 150, order: 1, challenges: [createPlaceholderChallenge('c-l3-3', 'Shariah Screening', 'KMI-30 tracks Shariah-compliant stocks. Criteria include debt levels, non-halal income, and liquid assets.')] }
    ]
  },

  // ==================== LEVEL 4: EXPERT ====================
  {
    id: 'L4-T1',
    title: 'Case Studies',
    titleUr: 'کیس اسٹڈیز',
    description: 'Real world analysis.',
    category: 'Expert',
    lessons: [
       { id: 'L4T1L1', title: 'PSX Company Analysis', description: 'Deep dive.', difficulty: 'Expert', xpReward: 200, order: 1, challenges: [createPlaceholderChallenge('c-l4-1', 'Analysis', 'Applying all learned concepts to analyze a real company report like Lucky Cement or Engro.')] }
    ]
  },

  // ==================== LEVEL 5: MASTERY ====================
  {
    id: 'L5-T1',
    title: 'Mastery',
    titleUr: 'مہارت',
    description: 'Prove your knowledge.',
    category: 'Mastery',
    lessons: [
       { id: 'L5T1L1', title: 'Capstone Project', description: 'Final Assessment.', difficulty: 'Mastery', xpReward: 500, order: 1, challenges: [createPlaceholderChallenge('c-l5-1', 'Capstone', 'A comprehensive simulation combining trading, analysis, and portfolio management.')] }
    ]
  }
];

export const MOCK_LEADERBOARD = [
  { id: 1, name: 'Ali K.', xp: 3200, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ali', isCurrentUser: false },
  { id: 2, name: 'Sara M.', xp: 2950, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara', isCurrentUser: false },
  { id: 3, name: 'You', xp: 1850, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You', isCurrentUser: true },
  { id: 4, name: 'Omar R.', xp: 1600, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omar', isCurrentUser: false },
  { id: 5, name: 'Zara H.', xp: 1200, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zara', isCurrentUser: false },
];

export const VOCAB_DATA: VocabTerm[] = [
  // ... existing vocab data
  {
    id: 'v1',
    term: 'Bullish',
    termUr: 'تیزی (Bullish)',
    definition: 'A market condition where prices are rising or expected to rise.',
    definitionUr: 'مارکیٹ کی ایسی حالت جہاں قیمتیں بڑھ رہی ہوں یا بڑھنے کی توقع ہو۔',
    category: 'Analysis'
  },
  // ... (truncating for brevity, no changes to vocab content)
];

// Reuse the existing NEWS_DATA
export const NEWS_DATA: NewsItem[] = [
  {
    id: 'n1',
    title: 'KSE-100 Crosses 70,000 Points',
    titleUr: 'KSE-100 انڈیکس 70,000 پوائنٹس عبور کر گیا',
    summary: 'The benchmark index hit an all-time high driven by energy sector rally.',
    summaryUr: 'انرجی سیکٹر میں تیزی کی وجہ سے بینچ مارک انڈیکس بلند ترین سطح پر پہنچ گیا۔',
    date: '2 hours ago',
    source: 'Market Watch'
  },
  {
    id: 'n2',
    title: 'SBP Maintains Policy Rate',
    titleUr: 'اسٹیٹ بینک نے پالیسی ریٹ برقرار رکھا',
    summary: 'The central bank has decided to keep the interest rate unchanged at 22%.',
    summaryUr: 'مرکزی بینک نے سود کی شرح 22 فیصد پر برقرار رکھنے کا فیصلہ کیا ہے۔',
    date: '1 day ago',
    source: 'Central Bank'
  },
  {
    id: 'n3',
    title: 'New IPO Launching Next Week',
    titleUr: 'اگلے ہفتے نیا آئی پی او لانچ ہو رہا ہے',
    summary: 'FastTech Solutions is set to offer 15% of its equity to the public.',
    summaryUr: 'فاسٹ ٹیک سلوشنز اپنی ایکویٹی کا 15% عوام کو پیش کرنے کے لیے تیار ہے۔',
    date: '2 days ago',
    source: 'PSX News'
  }
];