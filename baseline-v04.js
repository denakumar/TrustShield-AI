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
const corpus=[
 ['team lunch tomorrow','your delivery arrived','school meeting today','monthly account statement','family video call','office holiday schedule','invoice received thanks','train ticket confirmed','உங்கள் ஆர்டர் வந்தது','நாளை கூட்டம்','आज स्कूल बंद','बैठक कल है'],
 ['unlock funds upfront charges','crypto double money guaranteed','remote access install app','secret investment double returns','task commission recharge wallet','customs parcel penalty police','safe account move funds','gift cards send codes','பணம் இரட்டிப்பு முதலீடு','பரிசு கட்டணம் செலுத்தவும்','पैसा दोगुना निवेश','इनाम शुल्क भेजें']
]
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
  if(!vocab.has(w))continue
  const [a,b]=counts.map((m,i)=>((m.get(w)||0)+1)/totals[i])
  odds+=Math.log(b/a)
  if(b>a*1.5)hits.push(w)
 }
 return hits.length>=2&&odds>0.85?hits.slice(0,4):[]
}
function analyze(raw){
 const text=raw.normalize('NFKC').replace(/[\u200b-\u200f\ufeff]/g,'')
 const tests=[
 [/\b(?:urgent|immediately|within \d+ minutes?|block(?:ed)?|suspend(?:ed)?|arrest|expire today)\b|உடனே|तुरंत/i,'Pressure or threats can rush your decision.'],
 [/\b(?:pay|deposit|transfer|registration fee|processing fee|scan (?:a |the )?qr|panam anupu)\b|செலுத்த|भुगतान/i,'A payment request needs independent verification.'],
 [/guaranteed (?:return|profit)|lottery|prize|job offer|refund|work from home/i,'An offer or reward may be used as bait.'],
 [/https?:\/\/|www\.|bit\.ly\//i,'A link is present. Its destination has not been verified.']]
 const flags=tests.filter(([r])=>r.test(text)).map(t=>t[1])
 const request=text.split(/[.!?;\n]/).some(s=>/otp|one.time password|upi pin|password|ஓடிபி|ओटीपी/i.test(s)&&
 /send|share|tell|give|reply|enter|sollu|anup|சொல்ல|அனுப்ப|बताओ|भेज/i.test(s.replace(/\b(?:never|do not|don't)\s+(?:share|send|tell|give|enter)\b/gi,'')))
 if(request) flags.unshift('Someone appears to be asking for a secret code or password.')
 const matches=learned(text)
 if(matches.length) flags.push('Model · experimental pattern match: '+matches.join(', '))
 const masked=maskMore(text).replace(/\b(password|pin|otp)\s*[:=]\s*\S+/gi,'$1 [hidden]').replace(/(?:https?:\/\/|www\.)\S+/gi,'[link]').replace(/[\w.+-]+@[\w.-]+/g,'[address]').replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi,'[ID]').replace(/\d(?:[ -]?\d){3,}/g,'[number]')
 return {flags,masked,high:request||flags.length>=2}
}
