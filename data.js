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
