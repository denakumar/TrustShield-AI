function payment(raw,expected='',amount=''){
 if(/[\r\n\t]/.test(raw.trim()))throw Error('Paste a single payment link without line breaks.')
 const input=raw.trim()
 if(!/^upi:\/\/pay\?/i.test(input)||input.length>3000||/%(?![\da-f]{2})/i.test(input)||input.includes('#'))throw Error('Use one valid upi://pay? payment link.')
 const params=new URLSearchParams(input.slice(10)), fields=new Map()
 for(const [key,value] of params){
   const k=key.toLowerCase()
   if(fields.has(k)||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ufffd]/.test(value))throw Error('Ambiguous or damaged payment data. Do not proceed.')
   fields.set(k,value)
 }
 const id=fields.get('pa'),price=fields.get('am'),warnings=[]
 const valid=n=>/^(?:0|[1-9]\d{0,8})(?:\.\d{1,2})?$/.test(n)&&Number(n)>0
 if(!/^[\w.-]+@[a-z\d.-]+$/i.test(id||'')||fields.has('cu')&&fields.get('cu')!=='INR'||price!==undefined&&!valid(price))throw Error('Check the UPI ID, INR currency and amount.')
 if(expected.trim()&&id.toLowerCase()!==expected.trim().toLowerCase())warnings.push('Recipient differs from the expected UPI ID.')
 if(amount.trim()&&!valid(amount.trim()))throw Error('Expected amount must be positive, with at most two decimal places.')
 if(!price)warnings.push('The code leaves the amount open.')
 else if(amount.trim()&&Number(price)!==Number(amount))warnings.push('Amount differs from your expectation.')
 return {id,price,name:fields.get('pn')||'Not supplied',warnings}
}
function maskMore(input){
 return input.replace(/[\u0660-\u0669\u0966-\u096f\u0be6-\u0bef]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<0x966?0x660:c.charCodeAt(0)<0xbe6?0x966:0xbe6)))
 .replace(/upi:\/\/\S+/gi,'[payment]')
 .replace(/\b(?:name|address|dob|date of birth|password|passcode|pin|cvv|otp|aadhaar|account number)\s*[:=][^\n]*/gi,m=>m.split(/[:=]/)[0]+' [hidden]')
 .replace(/(?:\+?\d[ .()-]*){7,}\d/g,'[number]')
}

// Multinomial naive Bayes trained on small, fictional, balanced examples.
// Per language, combine each of 16 ordinary and 16 suspicious clauses with
// the same eight contexts. Context distributions stay identical in both classes.
const templates=[
[
'Hello|Customer notice|Account update|Personal message|Today|Reminder|For your attention|Important update',
'meeting starts tomorrow|ticket booking confirmed|refund credited successfully|payment received thanks|never share your OTP with anyone|your delivery has arrived|the office is closed today|fee receipt is available|order shipped yesterday|train schedule changed|your statement is ready|please join the school event|team lunch was postponed|your invoice was paid|balance updated after transfer|keep your password private',
'send OTP to unlock account|share password for verification|install remote access app|double money with crypto|deposit first for job|move funds to safe account|claim prize pay fee|forward verification code now|buy gift cards secretly|pay customs penalty immediately|enter UPI PIN for refund|guaranteed returns on investment|recharge wallet to unlock commission|police arrest unless you transfer|send advance for loan approval|give card CVV to agent'
],[
'வணக்கம்|தகவல்|இன்று|நினைவூட்டல்|முக்கிய செய்தி|அறிவிப்பு|கவனத்திற்கு|புதிய தகவல்',
'நாளை பள்ளி திறக்கும்|கட்டணம் பெறப்பட்டது நன்றி|ரசீது தயார்|உங்கள் ஆர்டர் வந்துவிட்டது|ஓடிபி பகிர வேண்டாம்|ரயில் நேரம் மாறியது|கூட்டம் ரத்து செய்யப்பட்டது|பணம் கிடைத்தது நன்றி|மருத்துவ முகாம் நடைபெறும்|மின்னஞ்சலை பார்க்கவும்|புத்தகம் திரும்ப கிடைத்தது|டிக்கெட் உறுதி செய்யப்பட்டது|வணிக நேரம் முடிந்தது|காலை வகுப்பு உண்டு|நாளை விடுமுறை|கடவுச்சொல்லை பகிராதீர்கள்',
'வங்கி கணக்கு திறக்க ஓடிபி சொல்லவும்|பரிசு பெற கட்டணம் செலுத்தவும்|பணம் இரட்டிப்பு முதலீடு செய்யுங்கள்|வேலை பெற முன்பணம் அனுப்பவும்|கடன் பெற முதலில் பணம் அனுப்பு|உடனே பணம் அனுப்புங்கள் இல்லையேல் கைது|ரகசிய எண்ணை சொல்லுங்கள்|பரிசு வென்றீர்கள் இணைப்பை திறக்கவும்|கடவுச்சொல் அனுப்புங்கள்|பணம் பெற பின் எண்ணை உள்ளிடவும்|சுங்க கட்டணம் உடனே செலுத்தவும்|அட்டை விவரம் அனுப்பவும்|அவசரம் பணம் மாற்றவும்|செயலி நிறுவி திரையை பகிரவும்|இலவச பரிசு பெற பதிவு செய்யவும்|சரிபார்ப்பு குறியீட்டை அனுப்பவும்'
],[
'नमस्ते|संदेश|आज|याद दिलाना|सूचना|कृपया ध्यान दें|नई खबर|जरूरी सूचना',
'स्कूल की छुट्टी है|आपका भुगतान मिल गया|रसीद तैयार है|ओटीपी किसी को न बताएं|पार्सल मिल गया|कल बैठक होगी|टिकट बुक हो गया|पैसे वापस आ गए|पासवर्ड साझा न करें|दुकान बंद है|बस देर से आएगी|बैंक का समय बदला है|किताब वापस मिली|कल परीक्षा होगी|खाता विवरण उपलब्ध है|आपका ऑर्डर भेज दिया गया',
'खाता खोलने के लिए ओटीपी भेजें|इनाम के लिए शुल्क जमा करो|पैसा दोगुना निवेश करें|नौकरी के लिए फीस भेजो|गिरफ्तारी से बचने के लिए तुरंत भुगतान करो|पासवर्ड बताओ|लोन के लिए पहले पैसे भेजें|कार्ड नंबर बताएं|पैसे पाने के लिए पिन डालें|लॉटरी जीतने के लिए लिंक खोलें|सुरक्षित खाते में पैसा ट्रांसफर करें|पुलिस केस बंद करने के लिए पैसे दो|स्क्रीन शेयर करो|कोड तुरंत भेजो|फ्री गिफ्ट जीतें|गारंटी के साथ मुनाफा कमाएं'
],[
'Vanakkam|Hi nanba|Innaiku|Oru message|Ungalukku|Mukkiya thagaval|Update irukku|Konjam paarunga',
'naalaiku leave irukku|school bus vandhachu|payment vandhuduchu thanks|ticket confirm aachu|OTP yaarukum solla vendam|veetuku vandhu call pannunga|office meeting mudinjiduchu|receipt ready aachu|naalaiku paakalam|lunch time aachu|class cancel aachu|order delivery aagiduchu|train late aagum|password share pannatheenga|invoice anupiten|panam vandhachu nandri',
'OTP sollunga account open panna|prize win pannitinga link click pannunga|job ku advance kudu|panam anupu urgent|password anuppu verification ku|loan approve panna fees venum|refund ku PIN sollunga|police case close panna cash anuppunga|account block aagum pay pannunga|card details anupu|double money investment offer|parcel release panna amount anuppu|screen share pannunga|gift claim panna deposit pannu|verification code sollu|panam transfer pannu udane'
]]
const corpus=[0,1].map(i=>templates.flatMap(group=>group[i+1].split('|').flatMap(clause=>group[0].split('|').map(prefix=>prefix+': '+clause))))
function tokens(s){return [...new Set(s.toLowerCase().match(/[\p{L}\p{M}]+/gu)||[])]}
const counts=corpus.map(rows=>{
 const map=new Map()
 for(const row of rows)for(const w of tokens(row))map.set(w,(map.get(w)||0)+1)
 return map
})
const vocab=new Set(counts.flatMap(m=>[...m.keys()]))
const totals=counts.map(m=>[...m.values()].reduce((a,b)=>a+b,0)+vocab.size)
function learned(s){
 let odds=0,hits=[]
 for(const w of tokens(s)){
  if(/^(?:now|for|your|the|to|a|my|in|of|you|our|and|का|की|के|लिए|से|को|पर|में|है|करने|ku|panna|unga|உங்கள்|பெற)$/.test(w))continue
  if(!vocab.has(w)||counts[0].get(w)===counts[1].get(w))continue
  const [a,b]=counts.map((m,i)=>((m.get(w)||0)+1)/totals[i])
  odds+=Math.log(b/a)
  if(b>a*1.5)hits.push(w)
 }
 return hits.length>=2&&odds>1.65?hits.slice(0,4):[]
}
function analyze(raw){
 const text=raw.normalize('NFKC').replace(/[\u200b-\u200f\ufeff]/g,'')
 const tests=[
 [/\b(?:urgent|immediately|within \d+ minutes?|block(?:ed)?|suspend(?:ed)?|arrest|expire today)\b|உடனே|तुरंत/i,'Pressure or threats can rush your decision.'],
 [/\b(?:pay|deposit|transfer|registration fee|processing fee|scan (?:a |the )?qr|panam anupu)\b|செலுத்த|भुगतान/i,'A payment request needs independent verification.'],
 [/guaranteed (?:return|profit)|lottery|prize|job offer|refund|work from home/i,'An offer or reward may be used as bait.'],
 [/https?:\/\/|www\.|bit\.ly\//i,'A link is present. Its destination has not been verified.']]
 const clauses=text.split(/[.!?;\n,।]|\b(?:but|however|instead)\b/i)
 const safeAdvice=/\b(?:never|do not|don't|dont|no one should)\s+(?:ever\s+)?(?:share|send|tell|give|enter|reveal|forward|provide)|வேண்டாம்|பகிராத|சொல்லாத|அனுப்பாத|मत\s+(?:भेज|बता|दे)|न\s+(?:बत|भेज|दें)|नहीं\s+(?:बत|भेज)|\b(?:vendam|koodathu|kudathu|pannath\w*|sollath\w*)\b/i
 const asks=/\b(?:send|share|tell|give|reply|enter|forward|reveal|provide|confirm|sollu\w*|anup\w*)\b|சொல்|அனுப்ப|கூற|தெரிவி|बताओ|बता[एइ]|भेज|साझा करें|डालें/gi
 const secret=/\b(?:o[\s.-]*t[\s.-]*p|one.time (?:code|password)|upi pin|password|cvv|verification code|security code|six digits|pin)\b|ஓடிபி|கடவுச்சொ|ரகசிய எண்|ओटीपी|पासवर्ड|पिन/i
 const active=clauses.filter(s=>!safeAdvice.test(s)||(s.match(asks)||[]).length>1).join(' ')
 const request=clauses.some(s=>secret.test(s)&&(s.match(asks)||[]).length>(safeAdvice.test(s)?1:0))
 const inducement=/\b(?:remote access|gift cards?|guaranteed returns?|double (?:your )?money|safe account|share (?:your )?screen|upfront|advance fee|release fee|collect request|panam anup\w*|advance kudu|fees venum|kaasu anup\w*)\b|முன்பணம்|இரட்டிப்பு|பணம் அனுப்ப|பரிசு பெற|திரையை பகிர|பணம் மாற்ற|गिरफ्तार|दोगुना|पहले पैस|शुल्क जमा|फीस भेज|स्क्रीन शेयर|इनाम [पल]/i.test(active)
 const receipt=/\b(?:credited|processed|received|receipt|successful|confirmed|paid|completed|refunded)\b|செலுத்திய|பெறப்பட்டது|भुगतान सफल/i.test(text)&&!/\b(?:pay|click|send|enter|verify|immediately|urgent)\b|https?:|உடனே|तुरंत/i.test(text)
 const contextOnly=/\b(?:school|college|university|office|class|doctor|hospital|workplace|sports|railway|train|bus|ticket|road|available|letters|weather)\b|மருத்துவ|பள்ளி|डॉक्टर|विद्यालय/i.test(text)&&!request&&!/\b(?:pay|send|transfer|deposit|login|verify|install|claim|card|click|activate|fee|password|otp|scan)\b|भुगतान|पैसे|பணம்/i.test(text)
 const flags=tests.filter(([r],i)=>r.test(text)&&!(contextOnly&&i===2)&&!(receipt&&(i===1||i===2))).map(t=>t[1])
 if(request) flags.unshift('Someone appears to be asking for a secret code or password.')
 if(inducement)flags.push('An offer or instruction may be steering you into a risky action.')
 const matches=learned(active)
 if(matches.length&&!contextOnly&&!request&&!receipt&&flags.length<2) flags.push('Model · experimental pattern match: '+matches.join(', '))
 const masked=maskMore(text).replace(/\b(password|pin|otp)\s*[:=]\s*\S+/gi,'$1 [hidden]').replace(/(?:https?:\/\/|www\.)\S+/gi,'[link]').replace(/[\w.+-]+@[\w.-]+/g,'[address]').replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi,'[ID]').replace(/\d(?:[ -]?\d){3,}/g,'[number]')
 return {flags,masked,high:request||flags.length>=2||(!receipt&&!contextOnly&&matches.length>=3)}
}
