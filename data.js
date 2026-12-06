// תוכן הלימוד: תרחישים, ביטויים (לפי רמה 1-3), דיאלוגים ומבחן מיון.
// כדי להוסיף תרחיש: מוסיפים אובייקט חדש למערך SCENARIOS באותו מבנה.
window.SCENARIOS = [
  {
    id: 'airport', icon: 'plane', he: 'שדה תעופה וטיסה', en: 'Airport & flight',
    role: 'a passport control officer and, later, an airline check-in agent at an international airport',
    phrases: [
      [1, "I'd like a window seat, please.", 'אשמח למושב ליד החלון, בבקשה.'],
      [1, 'Where is gate 22?', 'איפה שער 22?'],
      [1, 'How many bags can I check in?', 'כמה מזוודות אפשר לשלוח?'],
      [1, 'Is the flight on time?', 'הטיסה בזמן?'],
      [2, "I'm here on vacation for two weeks.", 'אני כאן בחופשה לשבועיים.'],
      [2, "My luggage didn't arrive. Where can I report it?", 'המזוודה שלי לא הגיעה. איפה אפשר לדווח?'],
      [2, "I'm afraid I missed my connecting flight.", 'נראה לי שפספסתי את טיסת ההמשך.'],
      [3, 'Would it be possible to rebook me on the next available flight?', 'אפשר להעביר אותי לטיסה הפנויה הבאה?'],
      [3, 'My bag is slightly overweight. Is there any way around the fee?', 'התיק שלי קצת חורג במשקל. יש דרך להימנע מהתשלום?'],
      [3, "Could you seat us together? We're travelling as a family.", 'אפשר להושיב אותנו יחד? אנחנו טסים כמשפחה.']
    ],
    dialogue: { title: 'ביקורת דרכונים', lines: [
      ['them', 'Good morning. Passport, please.', 'בוקר טוב. דרכון, בבקשה.'],
      ['you', 'Here you go.', 'בבקשה.'],
      ['them', "What's the purpose of your visit?", 'מה מטרת הביקור?'],
      ['you', "Tourism. I'm here on vacation.", 'תיירות. אני כאן בחופשה.'],
      ['them', 'How long are you staying?', 'כמה זמן אתה נשאר?'],
      ['you', 'Ten days.', 'עשרה ימים.'],
      ['them', 'Where will you be staying?', 'איפה תשהה?'],
      ['you', 'At a hotel in the city center.', 'במלון במרכז העיר.'],
      ['them', 'Enjoy your stay.', 'תיהנה מהשהייה.'],
      ['you', 'Thank you very much.', 'תודה רבה.']
    ]}
  },
  {
    id: 'hotel', icon: 'bed', he: 'מלון ולינה', en: 'Hotel',
    role: 'a hotel receptionist at the front desk',
    phrases: [
      [1, 'I have a reservation under the name Cohen.', 'יש לי הזמנה על השם כהן.'],
      [1, 'What time is check-out?', 'באיזו שעה הצ׳ק-אאוט?'],
      [1, 'Is breakfast included?', 'ארוחת הבוקר כלולה?'],
      [1, "What's the Wi-Fi password?", 'מה הסיסמה של הוויי-פיי?'],
      [2, 'Could I leave my bags here after check-out?', 'אפשר להשאיר פה את התיקים אחרי הצ׳ק-אאוט?'],
      [2, "The air conditioning in my room isn't working.", 'המזגן בחדר שלי לא עובד.'],
      [2, 'Could we get some extra towels, please?', 'אפשר לקבל עוד מגבות, בבקשה?'],
      [3, 'Would it be possible to get a late check-out?', 'יש אפשרות לצ׳ק-אאוט מאוחר?'],
      [3, 'The room is quite noisy. Is there anything quieter available?', 'החדר די רועש. יש משהו שקט יותר?'],
      [3, 'I was charged twice for the same night.', 'חייבו אותי פעמיים על אותו לילה.']
    ],
    dialogue: { title: 'צ׳ק-אין במלון', lines: [
      ['them', 'Hi, welcome! Checking in?', 'היי, ברוכים הבאים! צ׳ק-אין?'],
      ['you', 'Yes, I have a reservation under the name Levi.', 'כן, יש לי הזמנה על השם לוי.'],
      ['them', 'Great. Can I see your passport and a credit card?', 'מצוין. אפשר לראות דרכון וכרטיס אשראי?'],
      ['you', 'Sure. Is breakfast included?', 'בטח. ארוחת הבוקר כלולה?'],
      ['them', "Yes, it's served from seven to ten on the first floor.", 'כן, היא מוגשת משבע עד עשר בקומה הראשונה.'],
      ['you', 'Perfect. And what time is check-out?', 'מעולה. ובאיזו שעה הצ׳ק-אאוט?'],
      ['them', "Eleven a.m. Here's your key, room 304.", 'באחת-עשרה בבוקר. הנה המפתח, חדר 304.'],
      ['you', 'Thanks a lot!', 'תודה רבה!']
    ]}
  },
  {
    id: 'restaurant', icon: 'fork', he: 'מסעדות ובתי קפה', en: 'Restaurants & cafés',
    role: 'a friendly waiter in a busy restaurant',
    phrases: [
      [1, 'A table for two, please.', 'שולחן לשניים, בבקשה.'],
      [1, 'Can I see the menu?', 'אפשר לראות את התפריט?'],
      [1, 'Could we get the check, please?', 'אפשר את החשבון, בבקשה?'],
      [1, "I'll have the chicken, please.", 'אני אקח את העוף, בבקשה.'],
      [2, 'What do you recommend?', 'מה אתה ממליץ?'],
      [2, "I'm allergic to nuts. Does this dish contain any?", 'אני אלרגי לאגוזים. יש במנה הזאת?'],
      [2, 'Can I pay by card?', 'אפשר לשלם בכרטיס?'],
      [3, 'Could I have the dressing on the side?', 'אפשר את הרוטב בצד?'],
      [3, 'Is service included, or should I leave a tip?', 'השירות כלול, או שצריך להשאיר טיפ?'],
      [3, "Excuse me, I think there's a mistake on the bill.", 'סליחה, נראה לי שיש טעות בחשבון.']
    ],
    dialogue: { title: 'הזמנה במסעדה', lines: [
      ['them', 'Hi there! Are you ready to order?', 'היי! מוכנים להזמין?'],
      ['you', 'Almost. What do you recommend?', 'כמעט. מה אתה ממליץ?'],
      ['them', 'The grilled salmon is really popular today.', 'הסלמון על הגריל מאוד פופולרי היום.'],
      ['you', "Sounds good. I'll have the salmon, please.", 'נשמע טוב. אני אקח את הסלמון, בבקשה.'],
      ['them', 'Anything to drink?', 'משהו לשתות?'],
      ['you', 'Just a bottle of water, please.', 'רק בקבוק מים, בבקשה.'],
      ['them', 'Sparkling or still?', 'מוגזים או רגילים?'],
      ['you', 'Still, thanks.', 'רגילים, תודה.']
    ]}
  },
  {
    id: 'transport', icon: 'car', he: 'תחבורה ומוניות', en: 'Getting around',
    role: 'a taxi driver, or a ticket clerk at a train station',
    phrases: [
      [1, 'How much is a ticket to the city center?', 'כמה עולה כרטיס למרכז העיר?'],
      [1, 'Please take me to this address.', 'תיקח אותי לכתובת הזאת, בבקשה.'],
      [1, 'Does this bus go to the airport?', 'האוטובוס הזה נוסע לשדה התעופה?'],
      [1, 'Can you stop here, please?', 'אפשר לעצור פה, בבקשה?'],
      [2, 'How long does it take to get there?', 'כמה זמן לוקח להגיע לשם?'],
      [2, 'Which platform does the train to Rome leave from?', 'מאיזה רציף יוצאת הרכבת לרומא?'],
      [2, 'Do I need to change trains?', 'אני צריך להחליף רכבת?'],
      [3, 'Could you turn on the meter, please?', 'אתה יכול להפעיל את המונה, בבקשה?'],
      [3, 'Is there a day pass that covers buses and the metro?', 'יש כרטיס יומי שמכסה אוטובוסים ומטרו?'],
      [3, "I'm in a bit of a hurry. Is there a faster route?", 'אני קצת ממהר. יש דרך מהירה יותר?']
    ],
    dialogue: { title: 'נסיעה במונית', lines: [
      ['them', 'Hi, where to?', 'היי, לאן?'],
      ['you', 'To the Grand Hotel, please.', 'למלון גרנד, בבקשה.'],
      ['them', 'Sure. Is this your first time here?', 'בטח. זו הפעם הראשונה שלך פה?'],
      ['you', 'Yes, it is. How long does it take to get there?', 'כן. כמה זמן לוקח להגיע?'],
      ['them', 'About twenty minutes, depending on traffic.', 'בערך עשרים דקות, תלוי בתנועה.'],
      ['you', 'Okay. Can I pay by card?', 'בסדר. אפשר לשלם בכרטיס?'],
      ['them', 'Of course, no problem.', 'כמובן, אין בעיה.']
    ]}
  },
  {
    id: 'directions', icon: 'compass', he: 'שאלת דרך והתמצאות', en: 'Directions',
    role: 'a helpful local on the street',
    phrases: [
      [1, 'Excuse me, where is the train station?', 'סליחה, איפה תחנת הרכבת?'],
      [1, 'Is it far from here?', 'זה רחוק מפה?'],
      [1, 'Can I walk there?', 'אפשר ללכת לשם ברגל?'],
      [1, 'Go straight, then turn left.', 'ללכת ישר ואז לפנות שמאלה.'],
      [2, 'Could you show me on the map?', 'אתה יכול להראות לי על המפה?'],
      [2, 'Is there a pharmacy near here?', 'יש בית מרקחת קרוב?'],
      [2, 'Sorry, could you say that again more slowly?', 'סליחה, אפשר לחזור על זה לאט יותר?'],
      [3, "I think I'm lost. I'm trying to get to the old town.", 'נראה לי שהלכתי לאיבוד. אני מנסה להגיע לעיר העתיקה.'],
      [3, 'Is it safe to walk around this area at night?', 'בטוח להסתובב באזור הזה בלילה?'],
      [3, 'Are there any places locals love that tourists usually miss?', 'יש מקומות שהמקומיים אוהבים ותיירים בדרך כלל מפספסים?']
    ],
    dialogue: { title: 'איך מגיעים למוזיאון', lines: [
      ['you', "Excuse me, can you help me? I'm looking for the museum.", 'סליחה, אתה יכול לעזור לי? אני מחפש את המוזיאון.'],
      ['them', 'Sure! Go straight for two blocks, then turn right.', 'בטח! ללכת ישר שני רחובות ואז ימינה.'],
      ['you', 'Sorry, could you say that again more slowly?', 'סליחה, אפשר לחזור על זה לאט יותר?'],
      ['them', 'No problem. Straight, two blocks, then right.', 'אין בעיה. ישר, שני רחובות, ואז ימינה.'],
      ['you', 'Is it far from here?', 'זה רחוק מפה?'],
      ['them', 'No, about five minutes on foot.', 'לא, בערך חמש דקות ברגל.'],
      ['you', 'Great, thank you so much!', 'מעולה, תודה רבה!']
    ]}
  },
  {
    id: 'shopping', icon: 'bag', he: 'קניות ושווקים', en: 'Shopping',
    role: 'a market vendor who enjoys bargaining, or a shop assistant in a clothing store',
    phrases: [
      [1, 'How much is this?', 'כמה זה עולה?'],
      [1, 'Do you have this in a bigger size?', 'יש את זה במידה יותר גדולה?'],
      [1, "I'm just looking, thanks.", 'אני רק מסתכל, תודה.'],
      [1, 'Can I try it on?', 'אפשר למדוד?'],
      [2, 'Do you have it in another color?', 'יש את זה בצבע אחר?'],
      [2, "That's a bit expensive. Can you do a better price?", 'זה קצת יקר. אפשר מחיר יותר טוב?'],
      [2, 'Can I get a tax refund on this?', 'אפשר לקבל על זה החזר מע״מ?'],
      [3, 'If I buy two, would you give me a discount?', 'אם אקנה שניים, תיתן לי הנחה?'],
      [3, 'Could you wrap it as a gift?', 'אפשר לעטוף את זה כמתנה?'],
      [3, "What's your return policy if it doesn't fit?", 'מה מדיניות ההחזרות אם זה לא מתאים?']
    ],
    dialogue: { title: 'מיקוח בשוק', lines: [
      ['you', 'Hi! How much is this bag?', 'היי! כמה עולה התיק הזה?'],
      ['them', "Forty euros. It's real leather.", 'ארבעים יורו. זה עור אמיתי.'],
      ['you', "That's a bit expensive. Can you do thirty?", 'זה קצת יקר. אפשר שלושים?'],
      ['them', "Thirty-five, and that's my best price.", 'שלושים וחמש, וזה המחיר הכי טוב שלי.'],
      ['you', 'Okay, deal. Can I pay by card?', 'בסדר, סגרנו. אפשר לשלם בכרטיס?'],
      ['them', 'Cash only, sorry.', 'רק מזומן, מצטער.'],
      ['you', 'No problem, here you go.', 'אין בעיה, בבקשה.']
    ]}
  },
  {
    id: 'emergency', icon: 'cross', he: 'בעיות ומצבי חירום', en: 'Problems & emergencies',
    role: 'a calm pharmacist, or a police officer taking a report from a tourist',
    phrases: [
      [1, 'I need help.', 'אני צריך עזרה.'],
      [1, 'Please call an ambulance.', 'תזמינו אמבולנס, בבקשה.'],
      [1, 'I lost my passport.', 'איבדתי את הדרכון.'],
      [1, 'Where is the nearest hospital?', 'איפה בית החולים הקרוב?'],
      [2, 'My wallet was stolen.', 'גנבו לי את הארנק.'],
      [2, 'I have a bad headache. Do you have something for it?', 'יש לי כאב ראש חזק. יש לך משהו נגד זה?'],
      [2, 'I need to contact the Israeli embassy.', 'אני צריך ליצור קשר עם שגרירות ישראל.'],
      [3, "I've had a fever since yesterday and it's getting worse.", 'יש לי חום מאתמול והוא מחמיר.'],
      [3, 'Do I need a prescription for this?', 'צריך מרשם בשביל זה?'],
      [3, 'I need a police report for my insurance company.', 'אני צריך אישור משטרה בשביל חברת הביטוח.']
    ],
    dialogue: { title: 'בבית המרקחת', lines: [
      ['you', 'Hi, I have a sore throat and a bit of a fever.', 'היי, כואב לי הגרון ויש לי קצת חום.'],
      ['them', 'How long have you had these symptoms?', 'כמה זמן יש לך את התסמינים?'],
      ['you', 'Since yesterday morning.', 'מאתמול בבוקר.'],
      ['them', 'Are you allergic to any medication?', 'אתה אלרגי לתרופה כלשהי?'],
      ['you', "No, I'm not.", 'לא.'],
      ['them', 'Take these twice a day. If it gets worse, see a doctor.', 'קח את אלה פעמיים ביום. אם זה מחמיר, לך לרופא.'],
      ['you', 'Thank you. Do I need a prescription?', 'תודה. צריך מרשם?'],
      ['them', "No, they're over the counter.", 'לא, הן ללא מרשם.']
    ]}
  },
  {
    id: 'smalltalk', icon: 'chat', he: 'שיחת חולין והכרויות', en: 'Small talk',
    role: 'a friendly fellow traveler in a hostel common room',
    phrases: [
      [1, 'Where are you from?', 'מאיפה אתה?'],
      [1, "I'm from Israel.", 'אני מישראל.'],
      [1, 'Nice to meet you!', 'נעים להכיר!'],
      [1, 'What do you do?', 'במה אתה עובד?'],
      [2, 'Is this your first time here?', 'זו הפעם הראשונה שלך פה?'],
      [2, 'How long have you been travelling?', 'כמה זמן אתה כבר מטייל?'],
      [2, 'Do you have any recommendations for tonight?', 'יש לך המלצות להערב?'],
      [3, "I've been meaning to visit this place for years.", 'כבר שנים שאני מתכנן לבקר פה.'],
      [3, "We should keep in touch. Are you on WhatsApp?", 'בוא נשמור על קשר. יש לך וואטסאפ?'],
      [3, 'It was really great chatting with you!', 'היה ממש כיף לדבר איתך!']
    ],
    dialogue: { title: 'היכרות בהוסטל', lines: [
      ['them', 'Hey! Mind if I sit here?', 'היי! אכפת לך שאשב פה?'],
      ['you', 'Not at all. Where are you from?', 'בכלל לא. מאיפה אתה?'],
      ['them', "I'm from Canada. How about you?", 'אני מקנדה. ואתה?'],
      ['you', "I'm from Israel. Is this your first time here?", 'אני מישראל. זו הפעם הראשונה שלך פה?'],
      ['them', 'Yeah, I just got here yesterday. You?', 'כן, הגעתי רק אתמול. ואתה?'],
      ['you', 'Same. Do you have any plans for tonight?', 'גם אני. יש לך תוכניות להערב?'],
      ['them', "There's a food market nearby. Want to come?", 'יש שוק אוכל פה קרוב. רוצה לבוא?'],
      ['you', "Sounds great, let's go!", 'נשמע מעולה, בוא נלך!']
    ]}
  }
];

// מבחן מיון: [שאלה, תשובות, אינדקס התשובה הנכונה]. השאלות עולות ברמת הקושי.
window.PLACEMENT = [
  ['Where ___ the bathroom?', ['is', 'are', 'am'], 0],
  ['איך אומרים ״כמה זה עולה?״', ['How much is it?', 'How many is it?', 'What it cost?'], 0],
  ['I ___ from Israel.', ['is', 'am', 'are'], 1],
  ['המלצר שואל: "Are you ready to order?" — מה התשובה הטובה ביותר?', ["Yes, I'd like the soup, please.", 'Yes, I ready.', 'Yes, order me.'], 0],
  ['We ___ to Paris last year.', ['go', 'gone', 'went'], 2],
  ['Could you tell me ___ the station is?', ['what', 'where', 'who'], 1],
  ['My flight was ___ because of the storm.', ['cancel', 'cancelled', 'cancelling'], 1],
  ['מה פירוש "I\'m just looking" בחנות?', ['אני מחפש משהו מסוים', 'אני רק מסתכל', 'אני ממהר'], 1],
  ['If the hotel ___ full, we\'ll find another one.', ['is', 'will be', 'was being'], 0],
  ["I've been waiting here ___ two hours.", ['since', 'during', 'for'], 2],
  ['איזה ניסוח הכי מנומס?', ['Open the window.', 'Would you mind opening the window?', 'You open the window?'], 1],
  ['The receptionist told us that breakfast ___ from seven.', ['was served', 'serves', 'is serve'], 0]
];

// ---------- תרחישים נוספים ----------
window.SCENARIOS.push(
  {
    id: 'carrental', icon: 'key', he: 'השכרת רכב ודלק', en: 'Car rental & gas',
    role: 'a car rental agent at the airport counter',
    phrases: [
      [1, 'I have a car reservation.', 'יש לי הזמנה של רכב.'],
      [1, 'Is insurance included?', 'הביטוח כלול?'],
      [1, 'Where can I return the car?', 'איפה אפשר להחזיר את הרכב?'],
      [1, 'Fill it up, please.', 'תמלא עד הסוף, בבקשה.'],
      [2, 'Is it manual or automatic?', 'זה ידני או אוטומטי?'],
      [2, 'Do I need to return it with a full tank?', 'צריך להחזיר אותו עם מיכל מלא?'],
      [2, 'Is there a charge for an additional driver?', 'יש תשלום על נהג נוסף?'],
      [3, "What's the excess if the car gets damaged?", 'מה ההשתתפות העצמית אם הרכב ניזוק?'],
      [3, 'Could you note these scratches before I leave?', 'אתה יכול לרשום את השריטות האלה לפני שאני יוצא?'],
      [3, 'Are there any toll roads on the way?', 'יש כבישי אגרה בדרך?']
    ],
    dialogue: { title: 'איסוף רכב', lines: [
      ['them', 'Hi! Do you have a reservation?', 'היי! יש לך הזמנה?'],
      ['you', 'Yes, under the name Levi. Is insurance included?', 'כן, על השם לוי. הביטוח כלול?'],
      ['them', 'Basic insurance is included. Would you like full coverage?', 'ביטוח בסיסי כלול. תרצה כיסוי מלא?'],
      ['you', 'How much is it per day?', 'כמה זה עולה ליום?'],
      ['them', 'Twelve euros a day.', 'שתים-עשרה יורו ליום.'],
      ['you', "Okay, I'll take it. Do I need to return it with a full tank?", 'בסדר, אקח. צריך להחזיר עם מיכל מלא?'],
      ['them', 'Yes, full to full. Here are your keys.', 'כן, מלא תמורת מלא. הנה המפתחות.'],
      ['you', 'Great, thanks!', 'מעולה, תודה!']
    ]}
  },
  {
    id: 'sightseeing', icon: 'camera', he: 'אטרקציות ומוזיאונים', en: 'Sightseeing',
    role: 'a ticket seller at a museum, or a local tour guide',
    phrases: [
      [1, 'Two tickets, please.', 'שני כרטיסים, בבקשה.'],
      [1, 'What time do you close?', 'באיזו שעה אתם סוגרים?'],
      [1, 'Can I take photos?', 'מותר לצלם?'],
      [1, 'Is there a student discount?', 'יש הנחה לסטודנטים?'],
      [2, 'Do you have an audio guide in Hebrew?', 'יש מדריך קולי בעברית?'],
      [2, 'How long does the tour take?', 'כמה זמן נמשך הסיור?'],
      [2, 'Where does the tour start?', 'מאיפה יוצא הסיור?'],
      [3, 'Is it worth booking tickets in advance?', 'כדאי להזמין כרטיסים מראש?'],
      [3, "Could you recommend something that isn't too touristy?", 'אתה יכול להמליץ על משהו שלא תיירותי מדי?'],
      [3, 'Is the museum accessible by wheelchair?', 'המוזיאון נגיש לכיסא גלגלים?']
    ],
    dialogue: { title: 'בקופה של המוזיאון', lines: [
      ['them', 'Hello! How can I help?', 'שלום! איך אפשר לעזור?'],
      ['you', 'Hi, two adult tickets, please.', 'היי, שני כרטיסים למבוגרים, בבקשה.'],
      ['them', "That's thirty euros. Would you like an audio guide?", 'זה שלושים יורו. תרצו מדריך קולי?'],
      ['you', 'Yes, please. Do you have one in Hebrew?', 'כן, בבקשה. יש בעברית?'],
      ['them', 'Sorry, only English, French and Spanish.', 'מצטער, רק אנגלית, צרפתית וספרדית.'],
      ['you', 'English is fine. What time do you close?', 'אנגלית בסדר. באיזו שעה אתם סוגרים?'],
      ['them', 'At six. The last entry is at five.', 'בשש. הכניסה האחרונה בחמש.'],
      ['you', 'Perfect, thank you.', 'מעולה, תודה.']
    ]}
  },
  {
    id: 'money', icon: 'card', he: 'כסף, בנק וכספומט', en: 'Money & banks',
    role: 'a bank teller or a currency exchange clerk',
    phrases: [
      [1, 'Where is the nearest ATM?', 'איפה הכספומט הקרוב?'],
      [1, 'Do you accept credit cards?', 'אתם מקבלים כרטיסי אשראי?'],
      [1, 'Can I pay in cash?', 'אפשר לשלם במזומן?'],
      [1, "I'd like to change money.", 'אני רוצה להחליף כסף.'],
      [2, "What's the exchange rate today?", 'מה שער החליפין היום?'],
      [2, 'Is there a commission?', 'יש עמלה?'],
      [2, 'The ATM kept my card.', 'הכספומט בלע לי את הכרטיס.'],
      [3, 'Could I have some smaller bills, please?', 'אפשר לקבל שטרות קטנים יותר, בבקשה?'],
      [3, 'I think I was charged in the wrong currency.', 'נראה לי שחייבו אותי במטבע הלא נכון.'],
      [3, 'I need to block my card. It was stolen.', 'אני צריך לחסום את הכרטיס. הוא נגנב.']
    ],
    dialogue: { title: 'החלפת כסף', lines: [
      ['you', "Hi, I'd like to change some money.", 'היי, אני רוצה להחליף כסף.'],
      ['them', 'Sure. Which currency do you have?', 'בטח. איזה מטבע יש לך?'],
      ['you', "Dollars. What's the exchange rate today?", 'דולרים. מה שער החליפין היום?'],
      ['them', 'One dollar is zero point nine two euros.', 'דולר אחד שווה אפס נקודה תשעים ושתיים יורו.'],
      ['you', 'Is there a commission?', 'יש עמלה?'],
      ['them', 'Yes, three percent.', 'כן, שלושה אחוזים.'],
      ['you', 'Okay. Could I have some smaller bills, please?', 'בסדר. אפשר שטרות קטנים, בבקשה?'],
      ['them', 'Of course. Here you go.', 'כמובן. בבקשה.']
    ]}
  },
  {
    id: 'connect', icon: 'phone', he: 'טלפון, סים ואינטרנט', en: 'Phone & internet',
    role: 'a salesperson in a mobile phone shop',
    phrases: [
      [1, 'I need a SIM card.', 'אני צריך כרטיס סים.'],
      [1, 'How much data is included?', 'כמה גלישה כלולה?'],
      [1, 'Is there free Wi-Fi here?', 'יש פה וויי-פיי חינמי?'],
      [1, 'Can I charge my phone here?', 'אפשר להטעין פה את הטלפון?'],
      [2, 'Do you have an eSIM for tourists?', 'יש לכם eSIM לתיירים?'],
      [2, 'My phone has no signal.', 'אין לי קליטה בטלפון.'],
      [2, 'Can you help me set it up?', 'אתה יכול לעזור לי להגדיר את זה?'],
      [3, 'Does this plan include calls to Israel?', 'החבילה הזאת כוללת שיחות לישראל?'],
      [3, 'What happens if I use up all my data?', 'מה קורה אם נגמרת לי הגלישה?'],
      [3, 'Do I need to show my passport to buy a SIM?', 'צריך להציג דרכון כדי לקנות סים?']
    ],
    dialogue: { title: 'קניית סים', lines: [
      ['you', 'Hi, I need a SIM card for two weeks.', 'היי, אני צריך סים לשבועיים.'],
      ['them', 'We have a tourist plan with twenty gigabytes.', 'יש לנו חבילת תיירים עם עשרים ג׳יגה.'],
      ['you', 'How much is it?', 'כמה היא עולה?'],
      ['them', 'Twenty-five euros. Can I see your passport?', 'עשרים וחמישה יורו. אפשר לראות את הדרכון?'],
      ['you', 'Here you go. Does it include calls to Israel?', 'בבקשה. היא כוללת שיחות לישראל?'],
      ['them', 'No, only local calls. But you can use WhatsApp.', 'לא, רק שיחות מקומיות. אבל אפשר להשתמש בוואטסאפ.'],
      ['you', "That's fine. Can you help me set it up?", 'זה בסדר. אתה יכול לעזור לי להגדיר?'],
      ['them', 'Sure, give me your phone.', 'בטח, תן לי את הטלפון.']
    ]}
  },
  {
    id: 'activities', icon: 'sun', he: 'טיולים ופעילויות', en: 'Tours & activities',
    role: 'a tour desk agent selling day trips and activities',
    phrases: [
      [1, "I'd like to book a tour.", 'אני רוצה להזמין סיור.'],
      [1, 'What time does it start?', 'באיזו שעה זה מתחיל?'],
      [1, 'How much is it per person?', 'כמה זה עולה לאדם?'],
      [1, 'Is lunch included?', 'ארוחת צהריים כלולה?'],
      [2, 'Do you pick us up from the hotel?', 'אתם אוספים אותנו מהמלון?'],
      [2, 'What should we bring?', 'מה כדאי להביא?'],
      [2, 'Is it suitable for children?', 'זה מתאים לילדים?'],
      [3, "What happens if it's cancelled because of the weather?", 'מה קורה אם זה מתבטל בגלל מזג האוויר?'],
      [3, 'Is it possible to book a private tour instead?', 'אפשר במקום זה להזמין סיור פרטי?'],
      [3, "How difficult is the hike? We're not very experienced.", 'כמה קשה המסלול? אין לנו הרבה ניסיון.']
    ],
    dialogue: { title: 'הזמנת טיול יום', lines: [
      ['them', 'Hi! Looking for a day trip?', 'היי! מחפשים טיול יום?'],
      ['you', "Yes. We'd like to see the waterfalls tomorrow.", 'כן. נרצה לראות מחר את המפלים.'],
      ['them', 'Great choice. The tour leaves at eight a.m.', 'בחירה מצוינת. הסיור יוצא בשמונה בבוקר.'],
      ['you', 'Do you pick us up from the hotel?', 'אתם אוספים אותנו מהמלון?'],
      ['them', "Yes, pickup is included. It's sixty euros per person.", 'כן, האיסוף כלול. זה שישים יורו לאדם.'],
      ['you', 'Is lunch included?', 'ארוחת צהריים כלולה?'],
      ['them', 'Yes, and you should bring good shoes and a swimsuit.', 'כן, וכדאי להביא נעליים טובות ובגד ים.'],
      ['you', 'Perfect, two tickets, please.', 'מעולה, שני כרטיסים, בבקשה.']
    ]}
  }
);

// ---------- דיאלוג שני לתרחישים ----------
const MORE_DIALOGUES = {
  airport: { title: 'דלפק צ׳ק-אין', lines: [
    ['them', 'Good morning. Where are you flying today?', 'בוקר טוב. לאן אתם טסים היום?'],
    ['you', "To London. Here's my passport.", 'ללונדון. הנה הדרכון שלי.'],
    ['them', 'Thank you. Are you checking in any bags?', 'תודה. אתם שולחים מזוודות?'],
    ['you', 'Just one. Can I have a window seat, please?', 'רק אחת. אפשר מושב ליד החלון, בבקשה?'],
    ['them', 'Sure. Your bag is two kilos over the limit.', 'בטח. המזוודה שלך חורגת בשני קילו.'],
    ['you', 'Oh, can I move some things to my carry-on?', 'אה, אפשר להעביר כמה דברים לתיק היד?'],
    ['them', 'Yes, go ahead. Boarding starts at gate twelve at ten.', 'כן, בבקשה. העלייה למטוס מתחילה בשער 12 בעשר.'],
    ['you', 'Thank you very much.', 'תודה רבה.']
  ]},
  hotel: { title: 'תקלה בחדר', lines: [
    ['you', "Hi, I'm in room 304. The air conditioning isn't working.", 'היי, אני בחדר 304. המזגן לא עובד.'],
    ['them', "I'm sorry about that. I'll send someone up right away.", 'מצטערת על זה. אשלח מישהו מיד.'],
    ['you', 'Thanks. Also, could we get some extra towels?', 'תודה. ואפשר לקבל עוד מגבות?'],
    ['them', 'Of course. Anything else?', 'כמובן. עוד משהו?'],
    ['you', 'Would it be possible to get a late check-out tomorrow?', 'אפשר לקבל צ׳ק-אאוט מאוחר מחר?'],
    ['them', 'We can do one p.m. at no extra charge.', 'אנחנו יכולים עד אחת בצהריים בלי תוספת תשלום.'],
    ['you', 'That would be great, thank you.', 'זה יהיה מעולה, תודה.']
  ]},
  restaurant: { title: 'בעיה בחשבון', lines: [
    ['you', 'Excuse me, could we get the check, please?', 'סליחה, אפשר את החשבון, בבקשה?'],
    ['them', 'Sure, here you go.', 'בטח, בבקשה.'],
    ['you', "I think there's a mistake. We only had two drinks.", 'נראה לי שיש טעות. שתינו רק שני משקאות.'],
    ['them', "Let me check. You're right, I'm so sorry.", 'רגע, אבדוק. אתה צודק, ממש מצטער.'],
    ['you', 'No problem. Is service included?', 'אין בעיה. השירות כלול?'],
    ['them', "No, it isn't. Tips are up to you.", 'לא. הטיפ לשיקולכם.'],
    ['you', 'Okay. Can I pay by card?', 'בסדר. אפשר לשלם בכרטיס?'],
    ['them', "Of course. I'll bring the machine.", 'כמובן. אביא את המכשיר.']
  ]},
  transport: { title: 'כרטיס לרכבת', lines: [
    ['you', 'Hi, one ticket to Florence, please.', 'היי, כרטיס אחד לפירנצה, בבקשה.'],
    ['them', 'One way or return?', 'הלוך או הלוך-חזור?'],
    ['you', 'Return, please. When is the next train?', 'הלוך-חזור, בבקשה. מתי הרכבת הבאה?'],
    ['them', "There's one at ten fifteen from platform four.", 'יש אחת ב-10:15 מרציף ארבע.'],
    ['you', 'Do I need to change trains?', 'אני צריך להחליף רכבת?'],
    ['them', "No, it's a direct train.", 'לא, זו רכבת ישירה.'],
    ['you', 'Great. Do I need to validate the ticket?', 'מעולה. צריך לתקף את הכרטיס?'],
    ['them', 'Yes, use the green machine before you get on.', 'כן, במכונה הירוקה לפני שעולים.']
  ]},
  directions: { title: 'מחפשים בית מרקחת', lines: [
    ['you', 'Excuse me, is there a pharmacy near here?', 'סליחה, יש בית מרקחת קרוב?'],
    ['them', "Yes, there's one on Main Street.", 'כן, יש אחד ברחוב הראשי.'],
    ['you', 'Could you show me on the map?', 'אתה יכול להראות לי על המפה?'],
    ['them', "Sure. We're here. Walk to the square and turn left.", 'בטח. אנחנו פה. תלך עד הכיכר ותפנה שמאלה.'],
    ['you', 'Is it far?', 'זה רחוק?'],
    ['them', 'About ten minutes. You can also take bus number five.', 'בערך עשר דקות. אפשר גם לקחת את אוטובוס חמש.'],
    ['you', "I'll walk. Thanks a lot!", 'אלך ברגל. תודה רבה!']
  ]},
  shopping: { title: 'בחנות בגדים', lines: [
    ['them', 'Hi! Can I help you find anything?', 'היי! אפשר לעזור למצוא משהו?'],
    ['you', "I'm just looking, thanks.", 'אני רק מסתכל, תודה.'],
    ['them', 'Sure, let me know if you need anything.', 'בטח, תגיד אם תצטרך משהו.'],
    ['you', 'Actually, do you have this in a bigger size?', 'בעצם, יש את זה במידה יותר גדולה?'],
    ['them', "Yes, here's a large. The fitting rooms are over there.", 'כן, הנה לארג׳. תאי המדידה שם.'],
    ['you', 'Thanks. It fits! Can I get a tax refund on this?', 'תודה. זה מתאים! אפשר לקבל על זה החזר מע״מ?'],
    ['them', "Yes, I'll give you the form at the register.", 'כן, אתן לך את הטופס בקופה.']
  ]},
  emergency: { title: 'דיווח על גניבה', lines: [
    ['you', 'Hi, I need to report a theft. My wallet was stolen.', 'היי, אני צריך לדווח על גניבה. גנבו לי את הארנק.'],
    ['them', "I'm sorry to hear that. Where did it happen?", 'מצטער לשמוע. איפה זה קרה?'],
    ['you', 'On the metro, about an hour ago.', 'במטרו, לפני בערך שעה.'],
    ['them', 'What was in the wallet?', 'מה היה בארנק?'],
    ['you', 'Some cash and two credit cards.', 'קצת מזומן ושני כרטיסי אשראי.'],
    ['them', 'Please fill out this form. Have you blocked your cards?', 'מלא בבקשה את הטופס הזה. חסמת את הכרטיסים?'],
    ['you', 'Yes, I did. I need a police report for my insurance.', 'כן. אני צריך אישור משטרה בשביל הביטוח.'],
    ['them', "No problem. You'll get a copy when you're done.", 'אין בעיה. תקבל עותק כשתסיים.']
  ]},
  smalltalk: { title: 'שיחה בבר', lines: [
    ['them', 'Hi! Are you here on vacation?', 'היי! אתה פה בחופשה?'],
    ['you', "Yes, I'm from Israel. And you?", 'כן, אני מישראל. ואתה?'],
    ['them', 'I live here. How do you like the city so far?', 'אני גר פה. איך העיר עד עכשיו?'],
    ['you', 'I love it! The food is amazing.', 'אני מת עליה! האוכל מדהים.'],
    ['them', 'You should try the market on Sunday.', 'כדאי לך לנסות את השוק ביום ראשון.'],
    ['you', 'Thanks for the tip! What do you do?', 'תודה על הטיפ! במה אתה עובד?'],
    ['them', "I'm a teacher. It was nice talking to you!", 'אני מורה. היה נחמד לדבר איתך!'],
    ['you', 'You too. Have a great evening!', 'גם איתך. ערב מעולה!']
  ]}
};
window.SCENARIOS.forEach(s => { s.dialogues = [s.dialogue].concat(MORE_DIALOGUES[s.id] ? [MORE_DIALOGUES[s.id]] : []); });

// ---------- תחנות המסע החדשות ----------
window.SCENARIOS.push(
  {
    id: 'packing', icon: 'suitcase', he: 'לפני הטיסה: הזמנות ואריזה', en: 'Before you fly',
    role: 'a hotel reservations agent on the phone, or an airline customer service agent',
    phrases: [
      [1, "I'd like to book a room for three nights.", 'אני רוצה להזמין חדר לשלושה לילות.'],
      [1, 'How much luggage can I bring?', 'כמה מטען מותר לי להביא?'],
      [1, 'Can I bring this in my carry-on?', 'אפשר לקחת את זה בתיק היד?'],
      [1, 'Do you have a power adapter?', 'יש לכם מתאם לשקע?'],
      [2, "I'd like to confirm my reservation.", 'אני רוצה לאשר את ההזמנה שלי.'],
      [2, 'Is airport pickup available?', 'יש הסעה משדה התעופה?'],
      [2, 'Can I check in online?', 'אפשר לעשות צ׳ק-אין אונליין?'],
      [3, 'Is it possible to change the date of my flight?', 'אפשר לשנות את תאריך הטיסה?'],
      [3, "We'll be arriving late at night. Is that a problem?", 'נגיע מאוחר בלילה. זו בעיה?'],
      [3, "Could you add a note that we'd prefer a quiet room?", 'אפשר להוסיף הערה שאנחנו מעדיפים חדר שקט?']
    ],
    dialogue: { title: 'שיחה עם המלון לפני הנסיעה', lines: [
      ['them', 'Good morning, Grand Hotel. How can I help you?', 'בוקר טוב, מלון גרנד. איך אפשר לעזור?'],
      ['you', "Hi, I'd like to confirm my reservation.", 'היי, אני רוצה לאשר את ההזמנה שלי.'],
      ['them', "Of course. What's the name on the booking?", 'כמובן. על איזה שם ההזמנה?'],
      ['you', "Cohen. We're arriving on Friday.", 'כהן. אנחנו מגיעים ביום שישי.'],
      ['them', 'Yes, I see it. Three nights, a double room.', 'כן, אני רואה. שלושה לילות, חדר זוגי.'],
      ['you', "We'll be arriving late at night. Is that a problem?", 'נגיע מאוחר בלילה. זו בעיה?'],
      ['them', 'Not at all. The reception is open twenty-four hours.', 'בכלל לא. הקבלה פתוחה עשרים וארבע שעות.'],
      ['you', 'Great, thank you!', 'מעולה, תודה!']
    ]}
  },
  {
    id: 'security', icon: 'shield', he: 'בידוק ביטחוני ועלייה למטוס', en: 'Security & boarding',
    role: 'an airport security officer, and later a gate agent at boarding',
    phrases: [
      [1, 'Do I need to take off my shoes?', 'צריך להוריד את הנעליים?'],
      [1, 'Is this the line for security?', 'זה התור לבידוק?'],
      [1, 'Where is gate B12?', 'איפה שער B12?'],
      [1, 'Has boarding started?', 'העלייה למטוס כבר התחילה?'],
      [2, 'Should I take my laptop out of the bag?', 'להוציא את המחשב הנייד מהתיק?'],
      [2, 'I have a bottle of water. Should I throw it away?', 'יש לי בקבוק מים. לזרוק אותו?'],
      [2, 'My flight leaves in twenty minutes. Can I go ahead?', 'הטיסה שלי ממריאה בעוד עשרים דקות. אפשר לעבור לפני?'],
      [3, 'The gate was changed. Do you know where it moved to?', 'השער שונה. אתה יודע לאן הוא עבר?'],
      [3, "Is the flight delayed? The screen doesn't show anything.", 'הטיסה מתעכבת? המסך לא מראה כלום.'],
      [3, 'Is there any chance of an upgrade?', 'יש סיכוי לשדרוג?']
    ],
    dialogue: { title: 'בבידוק הביטחוני', lines: [
      ['them', 'Please put your bag and jacket in the tray.', 'שים בבקשה את התיק והמעיל במגש.'],
      ['you', 'Sure. Should I take my laptop out?', 'בטח. להוציא את המחשב הנייד?'],
      ['them', 'Yes, and any liquids too.', 'כן, וגם נוזלים.'],
      ['you', 'I have a bottle of water. Should I throw it away?', 'יש לי בקבוק מים. לזרוק אותו?'],
      ['them', 'Yes, please. You can refill it after security.', 'כן, בבקשה. אפשר למלא אותו שוב אחרי הבידוק.'],
      ['you', 'Okay. Do I need to take off my shoes?', 'בסדר. צריך להוריד נעליים?'],
      ['them', "No, that's fine. Please walk through.", 'לא, זה בסדר. עבור בבקשה.']
    ]}
  },
  {
    id: 'plane', icon: 'seat', he: 'בטיסה', en: 'On the plane',
    role: 'a friendly flight attendant',
    phrases: [
      [1, "Excuse me, I think you're in my seat.", 'סליחה, נראה לי שאתה יושב במקום שלי.'],
      [1, 'Could I have some water, please?', 'אפשר קצת מים, בבקשה?'],
      [1, "I'll have the chicken, please.", 'אני אקח את העוף, בבקשה.'],
      [1, 'Can I get a blanket?', 'אפשר לקבל שמיכה?'],
      [2, 'Could you help me put my bag up there?', 'אתה יכול לעזור לי להעלות את התיק למעלה?'],
      [2, 'Do you mind if I recline my seat?', 'אכפת לך אם אני מוריד את המשענת?'],
      [2, 'How long until we land?', 'כמה זמן עד הנחיתה?'],
      [3, 'Do I need to fill out a landing card?', 'צריך למלא טופס כניסה?'],
      [3, 'Would you mind switching seats so we can sit together?', 'אכפת לך להתחלף במקומות כדי שנוכל לשבת יחד?'],
      [3, "I'm feeling a bit sick. Do you have anything for that?", 'אני מרגיש קצת לא טוב. יש לכם משהו לזה?']
    ],
    dialogue: { title: 'עם הדיילת', lines: [
      ['them', 'Would you like something to drink?', 'תרצה משהו לשתות?'],
      ['you', 'Yes, could I have some water, please?', 'כן, אפשר קצת מים, בבקשה?'],
      ['them', 'Sure. And for dinner, chicken or pasta?', 'בטח. ולארוחת ערב, עוף או פסטה?'],
      ['you', 'Chicken, please. How long until we land?', 'עוף, בבקשה. כמה זמן עד הנחיתה?'],
      ['them', 'About two hours.', 'בערך שעתיים.'],
      ['you', 'Thanks. Can I get a blanket too?', 'תודה. אפשר לקבל גם שמיכה?'],
      ['them', "Of course, I'll bring one right away.", 'כמובן, אביא אחת מיד.']
    ]}
  },
  {
    id: 'arrival', icon: 'belt', he: 'נחיתה: מזוודות ויציאה', en: 'Arrival & baggage',
    role: 'a baggage services agent in the arrivals hall',
    phrases: [
      [1, 'Where is the baggage claim?', 'איפה איסוף המזוודות?'],
      [1, 'Which belt is for the flight from Tel Aviv?', 'איזה מסוע של הטיסה מתל אביב?'],
      [1, 'Where can I get a taxi?', 'איפה אפשר לתפוס מונית?'],
      [1, 'Where is the exit?', 'איפה היציאה?'],
      [2, 'My suitcase is damaged.', 'המזוודה שלי ניזוקה.'],
      [2, 'I have nothing to declare.', 'אין לי שום דבר להצהיר עליו.'],
      [2, 'Is there a bus to the city center?', 'יש אוטובוס למרכז העיר?'],
      [3, "My bag didn't arrive. Here's my baggage tag.", 'התיק שלי לא הגיע. הנה מדבקת המזוודה.'],
      [3, 'Could you deliver it to my hotel when you find it?', 'אפשר לשלוח אותו למלון שלי כשתמצאו אותו?'],
      [3, 'Is there a place to buy a local SIM card here?', 'יש פה מקום לקנות סים מקומי?']
    ],
    dialogue: { title: 'המזוודה לא הגיעה', lines: [
      ['you', "Excuse me, my bag didn't arrive.", 'סליחה, התיק שלי לא הגיע.'],
      ['them', "I'm sorry. Can I see your baggage tag?", 'מצטער. אפשר לראות את מדבקת המזוודה?'],
      ['you', "Here it is. It's a black suitcase.", 'הנה. זו מזוודה שחורה.'],
      ['them', "It looks like it's still in Rome. It will arrive tomorrow.", 'נראה שהיא עדיין ברומא. היא תגיע מחר.'],
      ['you', 'Could you deliver it to my hotel?', 'אפשר לשלוח אותה למלון שלי?'],
      ['them', 'Yes, just write the hotel address here.', 'כן, רק תכתוב כאן את כתובת המלון.'],
      ['you', 'Sure. Thank you for your help.', 'בטח. תודה על העזרה.']
    ]}
  },
  {
    id: 'departure', icon: 'home', he: 'חוזרים הביתה', en: 'Going home',
    role: 'a hotel receptionist at check-out, and later a tax refund officer at the airport',
    phrases: [
      [1, "I'd like to check out, please.", 'אני רוצה לעשות צ׳ק-אאוט, בבקשה.'],
      [1, 'Can you call me a taxi to the airport?', 'אתה יכול להזמין לי מונית לשדה?'],
      [1, 'Can I leave my bags here until noon?', 'אפשר להשאיר פה את התיקים עד הצהריים?'],
      [1, 'Where is the tax refund office?', 'איפה המשרד להחזר מע״מ?'],
      [2, "I didn't use the minibar.", 'לא השתמשתי במיני-בר.'],
      [2, 'Could I get a receipt, please?', 'אפשר לקבל קבלה, בבקשה?'],
      [2, 'How early should I get to the airport?', 'כמה זמן מראש כדאי להגיע לשדה?'],
      [3, "There's a charge on the bill I don't recognize.", 'יש בחשבון חיוב שאני לא מזהה.'],
      [3, 'Thank you for everything. We had a wonderful stay.', 'תודה על הכול. נהנינו מאוד מהשהייה.'],
      [3, 'Do I need to show the items I bought for the tax refund?', 'צריך להציג את מה שקניתי בשביל החזר המע״מ?']
    ],
    dialogue: { title: 'צ׳ק-אאוט', lines: [
      ['you', "Good morning. I'd like to check out, please.", 'בוקר טוב. אני רוצה לעשות צ׳ק-אאוט, בבקשה.'],
      ['them', 'Of course. How was your stay?', 'כמובן. איך הייתה השהייה?'],
      ['you', "Wonderful, thank you. I didn't use the minibar.", 'נהדרת, תודה. לא השתמשתי במיני-בר.'],
      ['them', "Great. Here's your bill. Everything is paid.", 'מעולה. הנה החשבון. הכול שולם.'],
      ['you', 'Could you call me a taxi to the airport?', 'אתה יכול להזמין לי מונית לשדה?'],
      ['them', 'Sure, it will be here in ten minutes.', 'בטח, היא תגיע בעוד עשר דקות.'],
      ['you', 'Thank you for everything!', 'תודה על הכול!']
    ]}
  }
);
window.SCENARIOS.forEach(s => { if (!s.dialogues) s.dialogues = [s.dialogue]; });

// ---------- מסלול המסע: התחנות לפי סדר הטיול ----------
window.JOURNEY = [
  { ch: 'לפני הטיסה', ids: ['packing'] },
  { ch: 'בשדה ובאוויר', ids: ['airport', 'security', 'plane'] },
  { ch: 'נחיתה', ids: ['arrival', 'transport'] },
  { ch: 'במלון', ids: ['hotel', 'connect'] },
  { ch: 'בעיר', ids: ['money', 'directions', 'restaurant', 'sightseeing', 'shopping'] },
  { ch: 'טיולים ומפגשים', ids: ['activities', 'carrental', 'smalltalk'] },
  { ch: 'חוזרים הביתה', ids: ['departure'] }
];
// תחנה צדדית שתמיד פתוחה
window.SIDE_STATIONS = ['emergency'];

window.STORIES = {
  packing: 'עוד שבוע טסים. מתקשרים למלון לוודא שההזמנה מסודרת, ובודקים כמה מטען מותר לקחת.',
  airport: 'הגעתם לשדה עם המזוודה. קודם דלפק הצ׳ק-אין, ובחוץ לארץ מחכה ביקורת הדרכונים.',
  security: 'המזוודה נשלחה. עכשיו הבידוק הביטחוני, ואחריו מחפשים את השער ועולים למטוס.',
  plane: 'התיישבתם. הדיילת עוברת עם עגלת השתייה, ומישהו כבר יושב במקום שלכם.',
  arrival: 'נחתתם! מחפשים את המסוע, מקווים שהמזוודה הגיעה, ויוצאים לאולם הנכנסים.',
  transport: 'יוצאים מהטרמינל. מונית, רכבת או אוטובוס? צריך להגיע למלון.',
  hotel: 'הגעתם למלון. צ׳ק-אין, מפתח לחדר, ומה עושים כשהמזגן לא עובד.',
  connect: 'הטלפון בלי קליטה. קונים סים מקומי ומתחברים לוויי-פיי.',
  money: 'צריך מזומן לשוק. מחפשים כספומט ובודקים את שער החליפין.',
  directions: 'יוצאים לטייל ברגל. המפה לא עוזרת, אז שואלים מקומיים.',
  restaurant: 'רעבים! מזמינים שולחן, שואלים את המלצר מה הוא ממליץ, ובודקים את החשבון.',
  sightseeing: 'מוזיאונים ואטרקציות: כרטיסים, מדריך קולי ושעות פתיחה.',
  shopping: 'שווקים וחנויות: מודדים, מתמקחים ומבקשים החזר מע״מ.',
  activities: 'יום טיול מאורגן: הזמנה, איסוף מהמלון ומה להביא.',
  carrental: 'שוכרים רכב לטיול מחוץ לעיר: ביטוח, דלק ושריטות.',
  smalltalk: 'פוגשים אנשים בהוסטל ובבר. מאיפה אתם, ומה עושים הערב?',
  departure: 'הטיול נגמר. צ׳ק-אאוט, מונית לשדה והחזר מע״מ, וחוזרים הביתה.',
  emergency: 'כשמשהו משתבש: רופא, בית מרקחת, משטרה או דרכון שאבד.'
};

// ---------- נוסח לפי מגדר ----------
// כל מה שנאמר בקול המשתמש/ת, או שנאמר אליו/ה. ברירת המחדל בקובץ היא לשון זכר; כאן הנוסח לנקבה.
window.FEM = {
  // ביטויים שהמשתמשת אומרת
  'אתה יכול לרשום את השריטות האלה לפני שאני יוצא?': 'אתה יכול לרשום את השריטות האלה לפני שאני יוצאת?',
  'אני צריך כרטיס סים.': 'אני צריכה כרטיס סים.',
  'אני צריך אישור משטרה בשביל חברת הביטוח.': 'אני צריכה אישור משטרה בשביל חברת הביטוח.',
  'אני צריך ליצור קשר עם שגרירות ישראל.': 'אני צריכה ליצור קשר עם שגרירות ישראל.',
  'אני צריך עזרה.': 'אני צריכה עזרה.',
  'אני צריך לחסום את הכרטיס. הוא נגנב.': 'אני צריכה לחסום את הכרטיס. הוא נגנב.',
  'אני מרגיש קצת לא טוב. יש לכם משהו לזה?': 'אני מרגישה קצת לא טוב. יש לכם משהו לזה?',
  'אני אלרגי לאגוזים. יש במנה הזאת?': 'אני אלרגית לאגוזים. יש במנה הזאת?',
  'אני רק מסתכל, תודה.': 'אני רק מסתכלת, תודה.',
  'כבר שנים שאני מתכנן לבקר פה.': 'כבר שנים שאני מתכננת לבקר פה.',
  'אני צריך להחליף רכבת?': 'אני צריכה להחליף רכבת?',
  'אני קצת ממהר. יש דרך מהירה יותר?': 'אני קצת ממהרת. יש דרך מהירה יותר?',
  'אכפת לך אם אני מוריד את המשענת?': 'אכפת לך אם אני מורידה את המשענת?',
  'אני לא מבין.': 'אני לא מבינה.',
  // שורות של המשתמשת בדיאלוגים
  'סליחה, אתה יכול לעזור לי? אני מחפש את המוזיאון.': 'סליחה, אתה יכול לעזור לי? אני מחפשת את המוזיאון.',
  'היי, אני צריך סים לשבועיים.': 'היי, אני צריכה סים לשבועיים.',
  'היי, אני צריך לדווח על גניבה. גנבו לי את הארנק.': 'היי, אני צריכה לדווח על גניבה. גנבו לי את הארנק.',
  'כן. אני צריך אישור משטרה בשביל הביטוח.': 'כן. אני צריכה אישור משטרה בשביל הביטוח.',
  'אני מת עליה! האוכל מדהים.': 'אני מתה עליה! האוכל מדהים.',
  // מה שהדמויות אומרות למשתמשת
  'איפה תשהה?': 'איפה תשהי?',
  'כמה זמן אתה נשאר?': 'כמה זמן את נשארת?',
  'תיהנה מהשהייה.': 'תיהני מהשהייה.',
  'כן, רק תכתוב כאן את כתובת המלון.': 'כן, רק תכתבי כאן את כתובת המלון.',
  'ביטוח בסיסי כלול. תרצה כיסוי מלא?': 'ביטוח בסיסי כלול. תרצי כיסוי מלא?',
  'בטח, תן לי את הטלפון.': 'בטח, תני לי את הטלפון.',
  'בטח. אנחנו פה. תלך עד הכיכר ותפנה שמאלה.': 'בטח. אנחנו פה. תלכי עד הכיכר ותפני שמאלה.',
  'אין בעיה. תקבל עותק כשתסיים.': 'אין בעיה. תקבלי עותק כשתסיימי.',
  'אתה אלרגי לתרופה כלשהי?': 'את אלרגית לתרופה כלשהי?',
  'מלא בבקשה את הטופס הזה. חסמת את הכרטיסים?': 'מלאי בבקשה את הטופס הזה. חסמת את הכרטיסים?',
  'קח את אלה פעמיים ביום. אם זה מחמיר, לך לרופא.': 'קחי את אלה פעמיים ביום. אם זה מחמיר, לכי לרופא.',
  'תרצה משהו לשתות?': 'תרצי משהו לשתות?',
  'רגע, אבדוק. אתה צודק, ממש מצטער.': 'רגע, אבדוק. את צודקת, ממש מצטער.',
  'לא, זה בסדר. עבור בבקשה.': 'לא, זה בסדר. עברי בבקשה.',
  'שים בבקשה את התיק והמעיל במגש.': 'שימי בבקשה את התיק והמעיל במגש.',
  'בטח, תגיד אם תצטרך משהו.': 'בטח, תגידי אם תצטרכי משהו.',
  'אני מקנדה. ואתה?': 'אני מקנדה. ואת?',
  'היי! אתה פה בחופשה?': 'היי! את פה בחופשה?',
  'כן, הגעתי רק אתמול. ואתה?': 'כן, הגעתי רק אתמול. ואת?',
  // מבחן המיון
  'אני מחפש משהו מסוים': 'אני מחפשת משהו מסוים',
  'אני רק מסתכל': 'אני רק מסתכלת',
  'אני ממהר': 'אני ממהרת'
};

// ---------- אוצר מילים: חבילה אחרי כל מסע, לפי פרקי המסע ----------
// VOCAB[רמה][פרק] = [מילה באנגלית, תרגום, משפט לדוגמה]
window.VOCAB = {
  1: [
    [['suitcase', 'מזוודה', 'I packed my suitcase.'], ['passport', 'דרכון', "Don't forget your passport."], ['ticket', 'כרטיס', 'I booked my ticket online.'], ['reservation', 'הזמנה', 'I have a reservation.'], ['charger', 'מטען (לטלפון)', 'Where is my phone charger?'], ['adapter', 'מתאם לשקע', 'I need a power adapter.']],
    [['gate', 'שער', 'Our gate is B12.'], ['seat', 'מושב', 'This is my seat.'], ['boarding pass', 'כרטיס עלייה למטוס', 'Here is my boarding pass.'], ['window seat', 'מושב ליד החלון', 'I want a window seat.'], ['aisle seat', 'מושב ליד המעבר', 'Can I have an aisle seat?'], ['flight attendant', 'דייל / דיילת', 'The flight attendant brought water.']],
    [['arrivals', 'אולם הנכנסים', 'Meet me at arrivals.'], ['exit', 'יציאה', 'Where is the exit?'], ['taxi', 'מונית', "Let's take a taxi."], ['bus stop', 'תחנת אוטובוס', 'The bus stop is outside.'], ['ticket machine', 'מכונת כרטיסים', 'Use the ticket machine.'], ['luggage', 'מזוודות, מטען', 'My luggage is heavy.']],
    [['room key', 'מפתח לחדר', 'Here is your room key.'], ['floor', 'קומה', 'Our room is on the third floor.'], ['elevator', 'מעלית', 'The elevator is on the left.'], ['towel', 'מגבת', 'I need a clean towel.'], ['breakfast', 'ארוחת בוקר', 'Breakfast starts at seven.'], ['reception', 'קבלה', 'Ask at the reception.']],
    [['map', 'מפה', 'Can you show me on the map?'], ['street', 'רחוב', "It's on this street."], ['menu', 'תפריט', 'Can I see the menu?'], ['bill', 'חשבון', 'The bill, please.'], ['cash', 'מזומן', 'I only have cash.'], ['price', 'מחיר', "What's the price?"]],
    [['tour', 'סיור', 'The tour starts at nine.'], ['beach', 'חוף', "Let's go to the beach."], ['guide', 'מדריך / מדריכה', 'Our guide speaks English.'], ['photo', 'תמונה', 'Can you take a photo of us?'], ['car', 'רכב', 'We rented a car.'], ['friend', 'חבר / חברה', 'This is my friend.']],
    [['check-out', 'צ׳ק-אאוט', 'Check-out is at eleven.'], ['receipt', 'קבלה (על תשלום)', 'Can I have a receipt?'], ['souvenir', 'מזכרת', 'I bought a souvenir.'], ['airport', 'שדה תעופה', 'Take me to the airport.'], ['flight home', 'טיסה הביתה', 'Our flight home is tonight.'], ['goodbye', 'להתראות', 'Goodbye, and thank you!']]
  ],
  2: [
    [['luggage allowance', 'משקל מטען מותר', "What's the luggage allowance?"], ['carry-on', 'תיק יד', 'Is this carry-on size OK?'], ['travel insurance', 'ביטוח נסיעות', 'Do I need travel insurance?'], ['confirmation', 'אישור', 'I got a confirmation email.'], ['itinerary', 'מסלול הטיול', "Here's our itinerary."], ['toiletries', 'מוצרי טיפוח', 'I packed my toiletries.']],
    [['departure', 'המראה, יציאה', 'Departure is at ten.'], ['delayed', 'מתעכב', 'The flight is delayed.'], ['security check', 'בידוק ביטחוני', 'The security check was quick.'], ['liquids', 'נוזלים', 'No liquids over 100 ml.'], ['overhead bin', 'תא מטען עילי', 'Put it in the overhead bin.'], ['seat belt', 'חגורת בטיחות', 'Fasten your seat belt.']],
    [['baggage claim', 'איסוף מזוודות', 'Baggage claim is downstairs.'], ['customs', 'מכס', 'We went through customs.'], ['connecting flight', 'טיסת המשך', 'I have a connecting flight.'], ['currency exchange', 'המרת מטבע', 'Is there a currency exchange here?'], ['one-way ticket', 'כרטיס בכיוון אחד', 'A one-way ticket, please.'], ['platform', 'רציף', 'The train leaves from platform four.']],
    [['double room', 'חדר זוגי', 'We booked a double room.'], ['front desk', 'דלפק הקבלה', 'Call the front desk.'], ['wake-up call', 'שיחת השכמה', "I'd like a wake-up call at seven."], ['minibar', 'מיני-בר', "I didn't use the minibar."], ['air conditioning', 'מיזוג אוויר', "The air conditioning isn't working."], ['late check-out', 'צ׳ק-אאוט מאוחר', 'Can we get a late check-out?']],
    [['crosswalk', 'מעבר חצייה', 'Cross at the crosswalk.'], ['intersection', 'צומת', 'Turn left at the intersection.'], ['recommendation', 'המלצה', 'Do you have any recommendations?'], ['tip', 'טיפ (לנותן שירות)', 'Is the tip included?'], ['discount', 'הנחה', 'Is there a student discount?'], ['opening hours', 'שעות פתיחה', 'What are the opening hours?']],
    [['day trip', 'טיול יום', 'We took a day trip to the lake.'], ['hiking trail', 'שביל הליכה', 'The hiking trail is easy.'], ['full coverage', 'כיסוי ביטוחי מלא', 'I want full coverage.'], ['gas station', 'תחנת דלק', 'Is there a gas station nearby?'], ['local', 'מקומי / תושב המקום', 'Ask a local.'], ['sightseeing', 'סיור באתרים', 'We spent the day sightseeing.']],
    [['tax refund', 'החזר מע״מ', 'Where can I get a tax refund?'], ['duty-free', 'דיוטי פרי', "Let's shop at duty-free."], ['invoice', 'חשבונית', 'Can I get an invoice?'], ['boarding time', 'שעת עלייה למטוס', 'Boarding time is nine thirty.'], ['departure lounge', 'אולם היוצאים', 'Wait in the departure lounge.'], ['review', 'ביקורת (חוות דעת)', 'We left a good review.']]
  ],
  3: [
    [['layover', 'עצירת ביניים', 'We have a long layover in Rome.'], ['non-refundable', 'ללא החזר כספי', 'This ticket is non-refundable.'], ['visa requirements', 'דרישות ויזה', 'Check the visa requirements first.'], ['reschedule', 'לשנות מועד', 'I need to reschedule my flight.'], ['cancellation policy', 'מדיניות ביטול', "What's the cancellation policy?"], ['excess baggage', 'מטען עודף', 'I paid for excess baggage.']],
    [['overbooked', 'בהזמנת יתר', 'The flight is overbooked.'], ['upgrade', 'שדרוג', 'Is an upgrade available?'], ['turbulence', 'מערבולות אוויר', 'Please stay seated during turbulence.'], ['jet lag', 'ג׳ט לג', 'I have terrible jet lag.'], ['compensation', 'פיצוי', 'Am I entitled to compensation?'], ['final call', 'קריאה אחרונה', 'This is the final call for flight 315.']],
    [['declare', 'להצהיר (במכס)', 'Do you have anything to declare?'], ['lost and found', 'אבדות ומציאות', 'Ask at lost and found.'], ['file a claim', 'להגיש תביעה', 'I want to file a claim.'], ['damaged', 'ניזוק, פגום', 'My suitcase is damaged.'], ['shuttle', 'הסעה', 'Is there a shuttle to the hotel?'], ['rush hour', 'שעת עומס', 'Avoid the metro at rush hour.']],
    [['complimentary', 'חינם, על חשבון הבית', 'Breakfast is complimentary.'], ['deposit', 'פיקדון', "There's a deposit for the room."], ['housekeeping', 'שירות ניקיון החדרים', 'Call housekeeping, please.'], ['noise complaint', 'תלונה על רעש', "I'd like to make a noise complaint."], ['refund', 'החזר כספי', "I'd like a refund."], ['spacious', 'מרווח', 'The room is very spacious.']],
    [['bargain', 'להתמקח', 'You can bargain at the market.'], ['off the beaten track', 'מחוץ למסלול התיירותי', 'We found a café off the beaten track.'], ['neighborhood', 'שכונה', "It's a lively neighborhood."], ['landmark', 'אתר מפורסם, ציון דרך', 'The tower is a famous landmark.'], ['dietary restrictions', 'הגבלות תזונתיות', 'Do you cater to dietary restrictions?'], ['overcharged', 'חויבתי ביתר', 'I think I was overcharged.']],
    [['breathtaking', 'עוצר נשימה', 'The view was breathtaking.'], ['guided tour', 'סיור מודרך', 'We joined a guided tour.'], ['get along', 'להסתדר (עם מישהו)', 'We got along really well.'], ['keep in touch', 'לשמור על קשר', "Let's keep in touch."], ['scratch', 'שריטה', "There's a scratch on the door."], ['toll road', 'כביש אגרה', 'Is this a toll road?']],
    [['settle the bill', 'לסגור את החשבון', "I'd like to settle the bill."], ['checked baggage', 'מטען רשום', 'How many checked bags do you have?'], ['boarding gate', 'שער העלייה', 'Go straight to the boarding gate.'], ['unforgettable', 'בלתי נשכח', 'It was an unforgettable trip.'], ['look forward to', 'לצפות ל-', 'I look forward to coming back.'], ['highlights', 'רגעי השיא', 'The highlights were the food and the people.']]
  ]
};
