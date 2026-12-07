// Self-contained airport role-play. Intent-based practice, not a pronunciation exam.
(function(root) {
  'use strict';
  const STAGES = [
    {id:'checkin',scene:'airport',name:'צ׳ק־אין',en:'CHECK-IN',icon:'suitcase',desc:'מוסרים מזוודה ובוחרים מקום.'},
    {id:'security',scene:'security',name:'בידוק',en:'SECURITY',icon:'shield',desc:'מסבירים מה יש בתיק.'},
    {id:'passport',scene:'passport-control',practice:'airport',name:'ביקורת דרכונים',en:'PASSPORT',icon:'book',desc:'מסבירים את מטרת הנסיעה.'},
    {id:'boarding',scene:'boarding-gate',practice:'airport',name:'שער העלייה',en:'BOARDING',icon:'plane',desc:'מוצאים את השער ומציגים כרטיס.'}
  ];
  const FLIGHTS = [{flight:'TE 204',gate:'C17',seat:'12A'},{flight:'TE 318',gate:'A09',seat:'8F'},{flight:'TE 502',gate:'D24',seat:'16A'}];
  const norm = t => String(t || '').toLowerCase().replace(/[’‘]/g,"'").replace(/\b(i'm|i’ve|i've|i’d|i'd|don't|doesn't|can't|won't|it's|that's|there's)\b/g,m=>({"i'm":"i am","i've":"i have","i’d":"i would","i'd":"i would","don't":"do not","doesn't":"does not","can't":"can not","won't":"will not","it's":"it is","that's":"that is","there's":"there is"}[m]||m)).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  const negative = /\b(no|not|never|none|without|cannot)\b/;
  const oneOf = (t, rows) => { const matches = rows.filter(x=>x[1].test(t));return matches.length===1?matches[0][0]:null; };
  const yesNo = (t, noun) => {
    if (/\b(not sure|do not know|maybe|i think|probably|yes no|no yes)\b/.test(t)) return null;
    if (/^(no|none)$/.test(t)||/\b(no|not|without)\b/.test(t)&&noun.test(t)) {
      if (/\byes\b/.test(t)||(/^no\b/.test(t)&&/\b(i have|i am carrying|i got)\b/.test(t)&&!/\b(i have no|i have not|i am not|i do not|i got no)\b/.test(t)))return null;
      return 'no';
    }
    if (/^yes\b/.test(t)&&!negative.test(t)) return 'yes';
    if (!negative.test(t)&&noun.test(t)&&/\b(have|carrying|got|with|there is)\b/.test(t))return 'yes';
    return null;
  };
  const question = (stage,id,ask,meaning,hint,examples,match,reply,feedback) => ({stage,id,ask,meaning,hint,examples,match,reply,feedback});
  function questions(s) {
    const gate = s.flight.gate, gatePattern = new RegExp('(?:^|\\b)'+gate[0].toLowerCase()+'\\s*'+gate.slice(1).replace(/^0/,'0?')+'(?:\\b|$)');
    const bag = s.context.bag, seat = s.context.seat, purpose = s.context.purpose;
    return [
      question(0,'bag','Good morning! How many bags are you checking in?','בוקר טוב! כמה מזוודות אתם שולחים לבטן המטוס?','נסו לציין מספר מזוודות או שאין לכם מזוודה.',['Just one suitcase, please.','Two bags.','No checked bags.'],t=>{
        if (/\b(not sure|do not know|maybe)\b/.test(t))return null;
        if (/^(no|none|zero|0)$/.test(t)||/\b(no|zero|0|none|not have|without)\b/.test(t)&&/\b(bags?|suitcases?|luggage|baggage|checking)\b/.test(t)&&!/\b(one|two|1|2)\b/.test(t))return 'zero';
        if (negative.test(t)||!(/^(one|two|1|2)( please)?$/.test(t)||/\b(bags?|suitcases?|luggage|baggage|checking)\b/.test(t)))return null;
        return oneOf(t,[['one',/\b(one|1|a single|a suitcase|a bag)\b/],['two',/\b(two|2|a couple)\b/]]);
      },v=>({zero:'Hand luggage only, then.',one:'One bag. Great, place it on the scale.',two:'Two bags, understood. Let me check your allowance.'}[v]),'פקיד הצ׳ק־אין צריך להבין כמה מזוודות אתם שולחים.'),
      question(0,'seat',(bag==='zero'?'No checked luggage today. ':bag==='two'?'Both bags are noted. ':'Your bag is checked in. ')+'Would you prefer a window or an aisle seat?','האם אתם מעדיפים מושב ליד החלון או המעבר?','בחרו window או aisle; אפשר גם לומר שאין העדפה.',['A window seat, please.','I would like an aisle seat.','Either is fine.'],t=>{
        if (/\b(no preference|either|any seat|does not matter|anything is fine|any is fine)\b/.test(t))return 'either';
        if (negative.test(t)||/\b(hate|dislike|avoid|instead of)\b/.test(t))return null;
        return oneOf(t,[['window',/\b(window)\b/],['aisle',/\b(aisle|isle)\b/]]);
      },v=>({window:'A window seat it is. Here is your boarding pass.',aisle:'Of course, an aisle seat. Here is your boarding pass.',either:'No problem. I have assigned you a seat.'}[v]),'המטרה היא להביע העדפת מושב ברורה.'),
      question(1,'liquids','Do you have any liquids in your hand luggage?','האם יש לכם נוזלים בתיק היד?','אפשר לענות כן או לא, ולציין מה יש בתיק.',['No, I have no liquids.','Yes, I have a small bottle of water.'],t=>yesNo(t,/\b(liquid|liquids|water|shampoo|bottle|drink)\b/),v=>v==='yes'?'Thanks for telling me. Please follow the screening instructions.':'All right, thank you.','כאן נדרשת תשובה ברורה לשאלה האם יש נוזלים.'),
      question(1,'laptop',(s.context.liquids==='yes'?'Thank you. ':'')+'Could you take your laptop out of your bag, please?','אפשר להוציא את המחשב הנייד מהתיק, בבקשה?','הראו שאתם מבינים את הבקשה, או הסבירו שאין לכם מחשב.',['Of course, here it is.','Sure, I will take it out.','I do not have a laptop.'],t=>{
        if (/\b(no laptop|do not have (a |any |my )?laptop|without a laptop)\b/.test(t))return 'none';
        if (negative.test(t))return null;
        return /\b(sure|of course|certainly|okay|ok|yes|here it is|here you go|take (it|the laptop|my laptop) out|remove (it|the laptop|my laptop))\b/.test(t)?'comply':null;
      },v=>v==='none'?'Understood. Please continue.':'Thank you. You can continue.','אפשר לאשר את הבקשה או לומר שאין מחשב נייד.'),
      question(2,'purpose','Hello. What is the purpose of your trip?','שלום. מה מטרת הנסיעה שלכם?','נסו להסביר אם זו חופשה, נסיעת עסקים או ביקור משפחה/חברים.',['I am here on vacation.','I am travelling for business.','I am visiting family.'],t=>{
        if (negative.test(t))return null;
        return oneOf(t,[['holiday',/\b(vacation|holiday|tourism|tourist|sightseeing|leisure)\b/],['business',/\b(business|conference|work meeting|work trip|for work)\b/],['visit',/\b(family|friends|relatives|parents|brother|sister)\b/]]);
      },v=>({holiday:'Enjoy your holiday.',business:'A business trip, understood.',visit:'Visiting family or friends, understood.'}[v]),'פקיד הגבול שואל למה אתם נוסעים, לא לאן.'),
      question(2,'duration',(purpose==='business'?'How long will you be here for business?':purpose==='visit'?'How long will you be visiting?':'How long are you staying?'),'כמה זמן תישארו?','ציינו מספר ימים, לילות, שבועות או חודשים.',['For seven days.','About two weeks.','One month.'],t=>!negative.test(t)&&/\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fourteen|a|an|few|several|couple of)\s+(day|days|night|nights|week|weeks|month|months)\b/.test(t)?'duration':null,()=> 'Thank you. Have a pleasant trip.','כאן צריך לציין משך זמן ברור, למשל מספר ימים.'),
      question(3,'gate','Attention: your gate has changed to '+gate+'. Do you know where to go?','שימו לב: השער השתנה ל־'+gate+'. האם אתם יודעים לאן ללכת?','אפשר לחזור על מספר השער החדש או לבקש הכוונה אליו.',['I need to go to gate '+gate+'.','Could you tell me where gate '+gate+' is?','Where is the new gate?'],t=>{
        const wrongGate = [...t.matchAll(/\b([a-z])\s*(\d{1,2})\b/g)].some(m=>m[1].toUpperCase()+m[2].padStart(2,'0')!==gate);
        if (wrongGate)return null;
        if (/\b(where|how (do|can) i get|directions|show me|tell me how to get|help me find)\b/.test(t))return 'directions';
        return gatePattern.test(t)&&!negative.test(t)?'confirm':null;
      },v=>v==='directions'?'Follow the signs toward the new gate '+gate+'.':'Exactly, gate '+gate+'. You are at the right place.','שימו לב למספר השער בהודעה. אפשר לאשר אותו או לבקש הכוונה.'),
      question(3,'pass',(seat==='aisle'?'Your aisle seat is ready. ':seat==='window'?'Your window seat is ready. ':'')+'May I see your boarding pass, please?','אפשר לראות את כרטיס העלייה למטוס?','הגיבו בנימוס כאילו אתם מוסרים לפקיד את הכרטיס.',['Here you go.','Of course, here is my boarding pass.','Sure, here it is.'],t=>{
        if (negative.test(t))return null;
        return /\b(here (you go|it is|is (my|the) (boarding )?pass)|there you go|certainly|of course|sure|yes|this is my boarding pass)\b/.test(t)?'pass':null;
      },()=> 'Thank you. Welcome aboard, and have a great flight!','הפקיד מבקש את כרטיס העלייה למטוס; הגיבו באופן שמתאים לכך.')
    ];
  }
  function start(seed=0) {
    return {flight:FLIGHTS[Math.abs(Math.floor(Number(seed)||0))%FLIGHTS.length],index:0,attempts:0,help:false,context:{},results:[],feedback:null};
  }
  const current = s => questions(s)[s.index] || null;
  const finished = s => s.index>=8;
  const resolved = s => s.feedback?.kind==='accepted'||s.feedback?.kind==='revealed';
  function answer(s,text) {
    if (finished(s)||resolved(s)||!String(text||'').trim())return s;
    const q=current(s), t=norm(text), v=q.match(t), attempts=s.attempts+1;
    if (!v) return {...s,attempts,feedback:{kind:'retry',note:q.feedback}};
    const outcome=attempts===1&&!s.help?'independent':'guided';
    return {...s,attempts,context:{...s.context,[q.id]:v},results:[...s.results,{id:q.id,stage:q.stage,outcome}],feedback:{kind:'accepted',reply:q.reply(v),note:outcome==='independent'?'התגובה מתאימה לסיטואציה.':'מצאתם תשובה מתאימה בעזרת תרגול.'}};
  }
  function hint(s) {return finished(s)||resolved(s)?s:{...s,help:true};}
  function reveal(s) {
    if (finished(s)||resolved(s))return s;
    const q=current(s);
    // The officer can provide an example, but never count it as an independent answer.
    const v=q.match(norm(q.examples[0]));
    return {...s,help:true,context:{...s.context,[q.id]:v},results:[...s.results,{id:q.id,stage:q.stage,outcome:'revealed'}],feedback:{kind:'revealed',reply:q.examples[0],note:'זהו משפט אפשרי. אמרו אותו בקול והמשיכו.'}};
  }
  const next = s => !resolved(s)||finished(s)?s:{...s,index:s.index+1,attempts:0,help:false,feedback:null};
  function summary(s) {
    const independent=s.results.filter(r=>r.outcome==='independent').length;
    const guided=s.results.filter(r=>r.outcome==='guided').length;
    const revealed=s.results.filter(r=>r.outcome==='revealed').length;
    return {independent,guided,revealed,total:s.results.length,stages:STAGES.map((stage,i)=>({id:stage.id,independent:s.results.filter(r=>r.stage===i&&r.outcome==='independent').length,completed:s.results.filter(r=>r.stage===i).length})),complete:finished(s)};
  }
  const api={STAGES,FLIGHTS,start,current,finished,resolved,answer,hint,reveal,next,summary};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AirportMission=api;
})(typeof window==='object'?window:globalThis);
