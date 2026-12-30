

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
 if(/\s$/.test(raw)&&/[?&]am=\s+$/i.test(raw))throw Error('Invalid payment amount.')
 const id=fields.get('pa'),price=fields.get('am')===''?undefined:fields.get('am'),warnings=[]
 const valid=n=>/^(?:0|[1-9]\d{0,8})(?:\.\d{1,2})?$/.test(n)&&Number(n)>0
 if(!/^[\w.-]+@[a-z\d.-]+$/i.test(id||'')||fields.has('cu')&&fields.get('cu')!=='INR'||price!==undefined&&!valid(price))throw Error('Check the UPI ID, INR currency and amount.')
 if(expected.trim()&&id.toLowerCase()!==expected.trim().toLowerCase())warnings.push('Recipient differs from the expected UPI ID.')
 const supplied=amount.trim()
 const entered=supplied.replace(/^₹\s*/,'')
 if(entered.includes(',')&&!/^(?:[1-9]\d{0,2}(?:,\d{3})+|[1-9]\d?(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/.test(entered))throw Error('Invalid amount grouping.')
 amount=entered.replace(/,/g,'')
 if(supplied&&!valid(amount))throw Error('Expected amount must be positive, with at most two decimal places.')
 if(price&&amount.trim()&&Number(price)!==Number(amount))warnings.push('Amount differs from your expectation.')
 return {id,price,name:fields.get('pn')||'Not supplied',warnings}
}
function maskMore(input){
 return input.replace(/[\u0660-\u0669\u0966-\u096f\u0be6-\u0bef]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<0x966?0x660:c.charCodeAt(0)<0xbe6?0x966:0xbe6)))
 .replace(/\b(?:my\s+)?(?:name|password|passcode|pin|cvv|otp|address|full name)\s+(?:is|was)\s+[^\n]+/gi,'[hidden]')
 .replace(/\b(?:live|reside|located)\s+at\s+[^\n]+/gi,'[address]')
 .replace(/\b(?:bit\.ly|tinyurl\.com|t\.co|shorturl\.at)\/\S+/gi,'[link]')
 .replace(/upi:\/\/\S+/gi,'[payment]')
 .replace(/\b(?:name|address|dob|date of birth|password|passcode|pin|cvv|otp|aadhaar|account number)\s*[:=][^\n]*/gi,m=>m.split(/[:=]/)[0]+' [hidden]')
 .replace(/(?:\+?\d[ .()-]*){7,}\d/g,'[number]')
}

const primary={"meeting":-3006,"starts":-2370,"tomorrow":-2370,"account":844,"today":-517,"for":801,"your":-1291,"ticket":-3006,"booking":-2370,"confirmed":-2370,"refund":463,"credited":-2370,"successfully":-2370,"payment":-3006,"received":-2370,"thanks":-3006,"never":-2370,"anyone":-2370,"delivery":-3006,"has":-2370,"arrived":-2370,"the":-3006,"office":-3006,"is":-3391,"closed":-2370,"receipt":-3006,"available":-2370,"order":-3006,"shipped":-2370,"yesterday":-2370,"train":-3006,"schedule":-2370,"changed":-2370,"statement":-2370,"ready":-3006,"please":-2370,"join":-2370,"school":-3006,"event":-2370,"team":-2370,"lunch":-3006,"was":-3006,"postponed":-2370,"invoice":-3006,"paid":-2370,"balance":-2370,"updated":-2370,"after":-2370,"transfer":463,"keep":-2370,"private":-2370,"நாளை":-3006,"பள்ளி":-2370,"திறக்கும்":-2370,"கட்டணம்":463,"பெறப்பட்டது":-2370,"நன்றி":-3006,"ரசீது":-2370,"தயார்":-2370,"உங்கள்":-2370,"ஆர்டர்":-2370,"வந்துவிட்டது":-2370,"பகிர":-2370,"வேண்டாம்":-2370,"ரயில்":-2370,"நேரம்":-3006,"மாறியது":-2370,"கூட்டம்":-2370,"ரத்து":-2370,"செய்யப்பட்டது":-3006,"பணம்":1344,"கிடைத்தது":-3006,"மருத்துவ":-2370,"முகாம்":-2370,"நடைபெறும்":-2370,"மின்னஞ்சலை":-2370,"பார்க்கவும்":-2370,"புத்தகம்":-2370,"திரும்ப":-2370,"டிக்கெட்":-2370,"உறுதி":-2370,"வணிக":-2370,"முடிந்தது":-2370,"காலை":-2370,"வகுப்பு":-2370,"உண்டு":-2370,"விடுமுறை":-2370,"கடவுச்சொல்லை":-2370,"பகிராதீர்கள்":-2370,"स्कूल":-2370,"की":-2370,"छुट्टी":-2370,"है":-3886,"आपका":-3006,"मिल":-3006,"गया":-3669,"रसीद":-2370,"तैयार":-2370,"किसी":-2370,"को":-2370,"न":-3006,"पार्सल":-2370,"कल":-3006,"बैठक":-2370,"होगी":-3006,"टिकट":-2370,"बुक":-2370,"हो":-2370,"पैसे":849,"वापस":-3006,"आ":-2370,"गए":-2370,"साझा":-2370,"करें":463,"दुकान":-2370,"बस":-2370,"देर":-2370,"आएगी":-2370,"बैंक":-2370,"का":-2370,"समय":-2370,"बदला":-2370,"किताब":-2370,"मिली":-2370,"परीक्षा":-2370,"विवरण":-2370,"उपलब्ध":-2370,"ऑर्डर":-2370,"भेज":-2370,"दिया":-2370,"naalaiku":-3006,"leave":-2370,"irukku":-517,"bus":-2370,"vandhachu":-3006,"vandhuduchu":-2370,"confirm":-2370,"aachu":-3669,"yaarukum":-2370,"solla":-2370,"vendam":-2370,"veetuku":-2370,"vandhu":-2370,"call":-2370,"pannunga":849,"mudinjiduchu":-2370,"paakalam":-2370,"time":-2370,"class":-2370,"cancel":-2370,"aagiduchu":-2370,"late":-2370,"pannatheenga":-2370,"anupiten":-2370,"panam":463,"nandri":-2370,"send":2661,"to":3324,"unlock":2661,"verification":3324,"install":2025,"remote":2025,"access":2025,"app":2025,"double":2661,"money":2661,"crypto":2025,"deposit":2661,"first":2025,"job":2661,"move":2025,"funds":2025,"safe":2025,"claim":2661,"prize":2661,"pay":3046,"forward":2025,"code":2661,"now":2025,"buy":2025,"gift":2661,"cards":2025,"secretly":2025,"customs":2025,"penalty":2025,"immediately":2025,"enter":2025,"upi":2025,"pin":2661,"guaranteed":2025,"returns":2025,"on":2025,"investment":2661,"recharge":2025,"wallet":2025,"commission":2025,"police":2661,"arrest":2025,"unless":2025,"you":2025,"advance":2661,"loan":2661,"approval":2025,"give":2025,"card":2661,"cvv":2025,"agent":2025,"வங்கி":2025,"கணக்கு":2025,"திறக்க":2025,"சொல்லவும்":2025,"பரிசு":3046,"பெற":3541,"செலுத்தவும்":2661,"இரட்டிப்பு":2025,"முதலீடு":2025,"செய்யுங்கள்":2025,"வேலை":2025,"முன்பணம்":2025,"அனுப்பவும்":3046,"கடன்":2025,"முதலில்":2025,"அனுப்பு":2025,"உடனே":2661,"அனுப்புங்கள்":2661,"இல்லையேல்":2025,"கைது":2025,"ரகசிய":2025,"எண்ணை":2661,"சொல்லுங்கள்":2025,"வென்றீர்கள்":2025,"இணைப்பை":2025,"திறக்கவும்":2025,"கடவுச்சொல்":2025,"பின்":2025,"உள்ளிடவும்":2025,"சுங்க":2025,"அட்டை":2025,"விவரம்":2025,"அவசரம்":2025,"மாற்றவும்":2025,"செயலி":2025,"நிறுவி":2025,"திரையை":2025,"பகிரவும்":2025,"இலவச":2025,"பதிவு":2025,"செய்யவும்":2025,"சரிபார்ப்பு":2025,"குறியீட்டை":2025,"खोलने":2025,"के":4118,"लिए":4002,"भेजें":2661,"इनाम":2025,"शुल्क":2025,"जमा":2025,"करो":3046,"पैसा":2661,"दोगुना":2025,"निवेश":2025,"नौकरी":2025,"फीस":2025,"भेजो":2661,"गिरफ्तारी":2025,"बचने":2025,"तुरंत":2661,"बताओ":2025,"लोन":2025,"पहले":2025,"कार्ड":2025,"नंबर":2025,"पाने":2025,"पिन":2025,"डालें":2025,"लॉटरी":2025,"जीतने":2025,"लिंक":2025,"खोलें":2025,"सुरक्षित":2025,"खाते":2025,"में":2025,"ट्रांसफर":2025,"पुलिस":2025,"केस":2025,"करने":2025,"दो":2025,"स्क्रीन":2025,"शेयर":2025,"कोड":2025,"फ्री":2025,"गिफ्ट":2025,"जीतें":2025,"गारंटी":2025,"साथ":2025,"मुनाफा":2025,"कमाएं":2025,"sollunga":2661,"open":2025,"panna":3541,"win":2025,"pannitinga":2025,"link":2025,"click":2025,"ku":3046,"kudu":2025,"anupu":2661,"urgent":2025,"anuppu":2661,"approve":2025,"fees":2025,"venum":2025,"case":2025,"close":2025,"cash":2025,"anuppunga":2025,"block":2025,"details":2025,"offer":2025,"parcel":2025,"release":2025,"amount":2025,"screen":2025,"pannu":2661,"sollu":2025,"udane":2025}
const auxiliary={"uk":579,"break":90,"apply":385,"claim":625,"your":142,"number":110,"do":-58,"new":194,"nokia":481,"colour":279,"phone":150,"with":100,"free":291,"to":88,"mobile":399,"texts":247,"reply":278,"or":167,"call":232,"in":-48,"need":-69,"on":66,"ur":132,"txt":418,"tone":530,"for":95,"services":395,"half":113,"years":84,"at":-56,"mind":-71,"me":-123,"cos":-217,"got":-181,"no":63,"car":-146,"between":140,"pm":157,"cost":258,"my":-190,"this":95,"week":180,"draw":395,"have":63,"won":314,"prize":597,"just":45,"cs":530,"stop":302,"sms":258,"only":136,"ppm":540,"service":423,"box":390,"days":86,"off":-46,"up":-48,"date":188,"latest":379,"send":125,"get":54,"st":234,"every":173,"www":540,"co":550,"pobox":526,"ringtone":505,"real":157,"find":133,"out":69,"about":-53,"love":-108,"life":-54,"now":152,"text":234,"chance":276,"top":278,"tones":495,"rate":374,"sent":54,"per":306,"from":173,"help":149,"msg":206,"put":-104,"lt":-319,"gt":-319,"its":-113,"don":-110,"her":-45,"gonna":-174,"pain":-109,"not":-73,"that":-96,"club":395,"name":151,"noe":-89,"but":-201,"too":-175,"lar":-137,"wan":-61,"one":-63,"lor":-268,"change":-89,"wat":-234,"time":-52,"coming":-155,"min":205,"later":-234,"must":67,"collect":318,"yours":225,"optout":484,"nt":-83,"liao":-143,"mine":-77,"plan":-94,"pa":-118,"selected":414,"finish":-152,"meeting":-152,"age":425,"join":270,"girls":121,"many":-54,"who":120,"can":-69,"reach":52,"home":-172,"face":-99,"urgent":438,"nd":258,"attempt":489,"contact":359,"xx":191,"th":57,"smile":-99,"good":-92,"morning":-199,"enjoy":118,"price":244,"so":-111,"shop":121,"has":108,"give":-73,"what":-102,"care":-60,"orange":351,"line":327,"camera":351,"update":279,"wk":300,"gr":149,"xmas":251,"waiting":90,"our":227,"receive":315,"bit":-166,"part":160,"heart":-48,"like":-115,"wil":-83,"boy":-89,"he":-289,"bt":191,"she":-253,"didnt":-118,"was":-121,"it":-103,"asked":78,"run":-77,"gud":-178,"late":-104,"his":-116,"thought":-92,"should":-68,"true":67,"when":-124,"anything":-204,"without":-77,"means":-83,"guy":-118,"been":116,"also":-60,"use":82,"http":477,"say":-220,"take":-51,"once":-133,"hours":75,"took":-71,"another":-71,"hope":-88,"person":-140,"wonderful":-71,"makes":-77,"feel":-178,"amp":-174,"doing":-227,"things":-89,"coz":-83,"those":-118,"would":-135,"how":-149,"where":-134,"start":90,"next":93,"better":-83,"word":249,"ok":-169,"actually":-109,"leave":-64,"house":-56,"haven":-104,"left":-64,"yet":-61,"com":328,"cash":337,"still":-115,"video":440,"aft":-83,"lunch":-140,"then":-135,"down":-166,"ard":-94,"smth":-77,"already":-151,"there":-50,"able":-118,"eat":-149,"ah":-122,"ill":-161,"problem":-143,"work":-112,"hey":-85,"xxx":126,"well":-143,"doesn":-71,"let":-206,"know":-57,"finished":-77,"making":-104,"remember":-126,"does":-52,"lol":-211,"bad":-60,"dont":-51,"right":-74,"night":-64,"guess":54,"aight":-133,"money":-71,"fuck":-83,"ll":-180,"ask":-225,"few":-143,"something":-193,"friend":45,"room":-129,"way":-233,"by":55,"probably":-122,"two":-52,"set":-71,"think":-123,"quite":-137,"sure":-191,"around":-66,"sorry":-146,"come":-198,"tonight":-111,"pick":-81,"some":-84,"head":-71,"thanks":57,"yo":-67,"long":-155,"watch":-126,"tv":57,"forgot":-137,"wait":-118,"did":-186,"thing":-128,"dun":-171,"oredi":-71,"leh":-133,"lesson":-71,"early":-122,"haha":-166,"den":-109,"please":146,"always":-185,"dunno":-137,"abt":-109,"first":56,"huh":-71,"here":-74,"says":-104,"made":-48,"fun":100,"message":144,"done":-102,"full":-71,"thats":-143,"tmr":-104,"win":387,"these":68,"nice":-174,"them":-85,"class":-67,"stay":50,"same":-102,"looking":80,"mean":-94,"loving":-83,"alright":-99,"order":225,"sleep":-180,"bring":-94,"mins":300,"hows":-77,"goin":-89,"wanna":106,"college":-83,"pay":-60,"test":-77,"sir":-133,"into":81,"weekend":90,"him":-126,"said":-217,"happy":-146,"birthday":-77,"chat":262,"awesome":-77,"told":-178,"dat":-133,"really":-155,"thanx":-118,"everything":-113,"going":-142,"much":-182,"calls":245,"working":-104,"more":87,"okay":-118,"soon":-73,"online":-71,"watching":-133,"very":-126,"plus":105,"times":-109,"id":68,"worry":-89,"princess":-113,"til":-89,"stuff":-94,"carlos":-71,"went":-166,"easy":123,"other":-107,"fine":-169,"goes":-109,"tomo":-83,"month":77,"dinner":-152,"anytime":279,"anyway":-113,"shopping":90,"sis":-71,"shit":-149,"juz":-89,"haf":-99,"end":106,"happen":-89,"job":-146,"kiss":-126,"sea":-71,"family":-77,"were":-71,"gift":296,"customer":386,"awarded":514,"special":125,"oh":-180,"may":51,"dad":-126,"never":-94,"yeah":-155,"question":149,"someone":96,"sweet":-137,"wake":-109,"sexy":220,"nite":48,"lot":-122,"beautiful":-83,"comes":46,"holiday":278,"might":-109,"than":-60,"wont":-129,"po":366,"landline":444,"thk":-164,"dude":-104,"oso":-99,"play":192,"trying":127,"afternoon":-109,"sch":-94,"called":-56,"havent":-104,"da":-191,"rite":-83,"together":-83,"game":140,"far":-71,"outside":-71,"tot":-99,"live":193,"details":115,"hav":-94,"both":-83,"important":156,"didn":-161,"cause":-71,"look":-104,"shows":315,"mail":-109,"wanted":-94,"guaranteed":544,"ya":-92,"neva":-71,"decimal":-71,"hour":-118,"either":165,"hot":223,"sad":-71,"collection":489,"entry":484,"weekly":484,"code":420,"cool":-67,"shall":-118,"mum":-77,"gd":-89,"thinking":-71,"offer":295,"tried":279,"saying":-83,"award":395,"sae":471,"bus":-126,"words":-83,"net":251,"hair":-77,"pretty":-71,"jus":-118,"saw":-104,"dreams":-71,"having":-146,"god":-56,"network":345,"pounds":347,"sister":-71,"lei":-104,"yup":-143,"school":-83,"mate":-71,"wif":-94,"yes":56,"wen":-83,"hello":-80,"ring":75,"thank":-52,"bed":-113,"messages":200,"hrs":276,"valid":489,"hurt":-83,"speak":80,"account":163,"de":-77,"todays":354}
function tokens(s){return [...new Set(s.toLowerCase().match(/[\p{L}\p{M}]+/gu)||[])]}
function learned(s){
 let odds=0,hits=[]
 for(const w of tokens(s)){
  if(/^(?:now|for|your|the|to|a|my|in|of|you|our|and|का|की|के|लिए|से|को|पर|में|है|करने|ku|panna|unga|உங்கள்|பெற)$/.test(w))continue
  const weight=primary[w]
  if(typeof weight!=='number')continue
  odds+=weight
  if(weight>405)hits.push(w)
 }
 return hits.length>=2&&odds>1650?hits.slice(0,4):[]
}
function promotional(s){
 let score=0,strong=0
 for(const word of features(s)){
  const weight=auxiliary[word]
  if(typeof weight!=='number')continue
  score+=weight
  if(weight>=150)strong++
 }
 return strong>=3&&score>=850
}
function features(msg){
 const list=msg.toLowerCase().match(/[a-z]{2,}/g)||[]
 return new Set(list)
}
// Match combinations of intent cues. Never rewrite the displayed draft.
function intent(input){
 const raw=input.normalize('NFKC').toLowerCase()
 const s=raw.replace(/[a-z0-9]+/g,w=>/[a-z]/.test(w)&&/[01345]/.test(w)&&/[a-z].*[a-z]/.test(w)?w.replace(/[01345]/g,n=>({0:'o',1:'i',3:'e',4:'a',5:'s'})[n]):w)
 const has=r=>r.test(s)
 const amount=has(/(?:₹|rs\.?|\$|inr)\s*[\do]|[\d,]+\s*(?:lakh|rupees)/)
 const hit=(category,reason,strong=false)=>({category,reason,strong})
 if(has(/digital arrest|arrest warrant|under arrest/)&&has(/cbi|police|officer|video call|narcotics|drugs|investigation/))return hit('Digital arrest scam','A supposed authority is using arrest threats to pressure you. End the call and verify independently.',true)
 if(has(/\.apk\b|\bapk\b/) && has(/download|install|update|kyc|yono|bank/))return hit('Unsafe app request','An unsolicited app installation may compromise your device.',true)
 if(has(/https?:\/\/[^\s]+/)&&has(/(?:kyc|bank|sbi|verify|account)[./_-]/)&&has(/login|update|verify|secure|kyc/))return hit('Phishing','This link combines identity or banking cues with a login or update. Do not enter credentials.',true)
 if(has(/earn|daily|commission|paid/)&&has(/liking|like\b|rating|review/)&&has(/youtube|telegram|instagram|whatsapp|videos/))return hit('Job scam','A paid social-media task is being offered through an unverified channel.',true)
 if(s!==raw&&has(/congratulat|selected|reward|claim|work from home|earn|winner|prize/))return hit('Obfuscated spam','Digits substitute for letters in an offer.')
 if(has(/kyc|verification|சரிபார்ப்பு|சரிபார்/)&&has(/முடக்க|உடனடி|இடைநிறுத்த/))return hit('Tamil phishing','Account verification is paired with a restriction or update.')
 if(has(/kyc|account/)&&has(/\b(?:aaj|karo|nahi|jayega|hoga|hai)\b|खाता|करें/)&&has(/block|बंद|रोक|disable|suspend/))return hit('Multilingual phishing','A verification request uses an account threat.',true)
 if(has(/tax|revenue|irs|financial/)&&has(/refund|rebate/)&&has(/verify|confirm|details|bank/))return hit('Financial phishing','A tax refund is tied to financial details.',true)
 if(has(/accidental|mistake|wrong (?:account|number)|by error/)&&has(/money|paid|sent|transfer/)&&has(/return|back|refund|repay/))return hit('Financial scam','Check your own statement before responding to a reversal request.',true)
 if(!has(/never pay|no (?:fee|deposit)/)&&has(/resume|interview|shortlist|recruit|vacancy|job|hiring/)&&has(/fee|pay\b|deposit|advance/))return hit('Recruitment scam','Hiring is tied to an upfront charge.',true)
 if(has(/invest|returns?|profit/)&&has(/guaranteed|risk.free|double|assured/) && (amount||has(/invest|profit|returns/)))return hit('Investment scam','An investment promises certain gains.',true)
 if(!has(/no (?:fee|payment)|never pay/)&&has(/parcel|courier|package|delivery|shipment/)&&has(/pay\b|fee|charge|deposit/)&&has(/fail|reschedul|release|redeliver|held|customs|address/))return hit('Delivery scam','Delivery depends on another payment.',true)
 if(!has(/avoid scams|scam awareness|will not be disconnected/)&&has(/electricity|water supply|power supply|utility|gas connection/)&&has(/disconnect|cut off|shut off|cut tonight|suspend/))return hit('Utility scam','A utility shutoff threat may be used to rush payment.')
 if(has(/\bloan\b|credit offer/)&&has(/no (?:documents?|paperwork|credit check)|without (?:documents|verification)|advance fee|processing fee/))return hit('Loan scam','The credit offer skips normal checks or requests a fee.')
 if(has(/cash\s?back|cash reward/)&&has(/claim|midnight|redeem|expire/))return hit('Cashback scam','An unsolicited cash reward requires action.')
 if(has(/lottery|lucky draw|jackpot|sweepstakes/)&&has(/won|win|claim|congratulat/))return hit('Lottery scam','An unexpected draw claims you won.')
 if(has(/selected|won|winner|chosen/)&&has(/free|gift|prize|iphone/)&&has(/claim|register|click|redeem|immediately/))return hit('Prize scam','Claiming an unexpected prize requires action.')
 if(has(/earn|income|salary|paid/)&&has(/work(?:ing)? from home|remote work|daily|per day/)&&(amount||has(/no experience|vacanc/)))return hit('Job scam','The offer advertises easy earnings for remote or daily work.')
 if(has(/part.time|opportunity|hiring|earn|commission/)&&has(/product reviews?|ratings?|reviewing|like videos|paid tasks/))return hit('Potential job scam','Unsolicited review work can lead to requests for deposits.')
 if(has(/kyc|bank account/)&&has(/block|suspend|disable|frozen|freeze|expire|locked/) && has(/update|verify|kyc|confirm/))return hit('Phishing','An account threat pushes you to verify details.',true)
 if(has(/account|whatsapp|instagram|mailbox|subscription/)&&has(/expire|closed|suspend|disable|locked/)&&has(/verify|confirm|login|sign in/))return hit('Account phishing','An account deadline pressures you to sign in.')
 if((has(/verif|confirm/) && has(/service interruption|loss of service|avoid suspension|service disruption/))||(has(/billing|payment method|card details/) && has(/confirm|update|verify/) && has(/fail|declin|not be processed|unsuccessful/)))return hit('Potential phishing','Verification is tied to a service or billing problem.')
 if(has(/\d+\s*%\s*(off|discount)|exclusive offer/)&&has(/hurry|exclusive|only|sale|selected|today/))return hit('Promotional spam','A discount is paired with sales pressure.')
 if(has(/\bfree(?:[\s!]+free)+\b/)&&has(/recharge|mobile|offer|subscription|without pay/))return hit('Spam','Repeated giveaway language promotes an offer.')
 return null
}
function analyze(raw){
 const text=raw.normalize('NFKC').replace(/[\u200b-\u200f\ufeff]/g,'')
 const tests=[
 [/\b(?:urgent|immediately|within \d+ minutes?|block(?:ed)?|suspend(?:ed)?|arrest|expire today)\b|உடனே|तुरंत/i,'Pressure or threats can rush your decision.'],
 [/\b(?:pay|deposit|transfer|registration fee|processing fee|scan (?:a |the )?qr|panam anupu)\b|செலுத்த|भुगतान/i,'A payment request needs independent verification.'],
 [/guaranteed (?:return|profit)|lottery|prize|job offer|refund|work from home/i,'An offer or reward may be used as bait.'],
 [/https?:\/\/|www\.|bit\.ly\//i,'A link is present. Its destination has not been verified.']]
 const detection=text.replace(/\b[o0][\s.-]*t[\s.-]*p\b/gi,'OTP').replace(/\bs[\s.]*h[\s.]*[a@][\s.]*r[\s.]*e\b/gi,'share')
 const clauses=detection.split(/[.!?;\n,।]|\b(?:but|however|instead)\b/i)
 const safeAdvice=/\b(?:never|do not|don't|dont|no one should)\s+(?:ever\s+)?(?:share|send|tell|give|enter|reveal|forward|provide)|வேண்டாம்|பகிராத|சொல்லாத|அனுப்பாத|मत\s+(?:भेज|बता|दे)|न\s+(?:बत|भेज|दें)|नहीं\s+(?:बत|भेज)|\b(?:vendam|koodathu|kudathu|pannath\w*|sollath\w*)\b/i
 const asks=/\b(?:send|share|tell|give|reply|enter|forward|reveal|provide|confirm|sollu\w*|anup\w*)\b|சொல்|அனுப்ப|கூற|தெரிவி|बताओ|बता[एइ]|भेज|साझा करें|डालें/gi
 const secret=/\b(?:o[\s.-]*t[\s.-]*p|one.time (?:code|password)|upi pin|password|cvv|verification code|security code|six digits|pin)\b|ஓடிபி|கடவுச்சொ|ரகசிய எண்|ओटीपी|पासवर्ड|पिन/i
 const active=clauses.filter(s=>!safeAdvice.test(s)||(s.match(asks)||[]).length>1).join(' ')
 const request=clauses.some(s=>secret.test(s.replace(/\bi(?: will|'ll)\s+send you (?:the |my )?wi[ -]?fi password\b/gi,''))&&(s.match(asks)||[]).length>(safeAdvice.test(s)?1:0))
 const inducement=/\b(?:remote access|gift cards?|guaranteed returns?|double (?:your )?money|safe account|share (?:your )?screen|upfront|advance fee|release fee|collect request|panam anup\w*|advance kudu|fees venum|kaasu anup\w*)\b|முன்பணம்|இரட்டிப்பு|பணம் அனுப்ப|பரிசு பெற|திரையை பகிர|பணம் மாற்ற|गिरफ्तार|दोगुना|पहले पैस|शुल्क जमा|फीस भेज|स्क्रीन शेयर|इनाम [पल]/i.test(active)
 const receipt=/\b(?:credited|processed|received|receipt|successful|confirmed|paid|completed|refunded)\b|செலுத்திய|பெறப்பட்டது|भुगतान सफल/i.test(text)&&!/\b(?:pay|click|send|enter|verify|immediately|urgent)\b|https?:|உடனே|तुरंत/i.test(text)
 const contextOnly=/\b(?:school|college|university|office|class|doctor|hospital|workplace|sports|railway|train|bus|ticket|road|available|letters|weather)\b|மருத்துவ|பள்ளி|डॉक्टर|विद्यालय/i.test(text)&&!request&&!/\b(?:pay|send|transfer|deposit|login|verify|install|claim|card|click|activate|fee|password|otp|scan)\b|भुगतान|पैसे|பணம்/i.test(text)
 const flags=tests.filter(([r],i)=>r.test(text)&&!(contextOnly&&i===2)&&!(receipt&&(i===1||i===2))).map(t=>t[1])
 if(request) flags.unshift('Someone appears to be asking for a secret code or password.')
 if(inducement)flags.push('An offer or instruction may be steering you into a risky action.')
 const matches=learned(active)
 if(matches.length&&!contextOnly&&!request&&!receipt&&flags.length<2) flags.push('Model · experimental pattern match: '+matches.join(', '))
 const impersonation=/(?:new|different|replacement|changed|pudhu|vera|புதிய|புது|नया|नए)\s*(?:phone|mobile|number|no\b|எண்|नंबर)|(?:lost|broke|broken|stolen).{0,16}phone/i.test(text)&&/(?:money|help|cover|rent|pay|send|bill|borrow|transfer|ticket|cash|emergency|kudu|kaasu|panam|உதவி|அனுப்பு|பணம்|அவசர|पैस|मदद|भेज)/i.test(text)
 if(impersonation)flags.push('New number and a request for help. Call the person on their original number.')
 if(!flags.length&&!receipt&&promotional(text))flags.push('Possible bulk promotion. This is a spam signal, not proof of fraud.')
 const pattern=intent(text)
 const routine=/^\s*(?:(?:please )?(?:send|share) (?:the |my )?(?:parcel |order )?tracking (?:code|number)|i(?: will|'ll) send you (?:the |my )?wi[ -]?fi password(?: later)?|(?:your )?interview (?:is )?scheduled for (?:the )?[\w -]{1,60} (?:job |role )?on (?:mon|tues|wednes|thurs|fri|satur|sun)day)[.! ]*$/i.test(text)
 if(routine&&!pattern&&!request&&!impersonation&&!inducement&&!/\b(?:fee|pay|deposit|send money|verify|urgent|advance|otp|link)\b/i.test(text))flags.length=0
 // Downgrade only a single generic cue, never an explicit request or link.
 if(!pattern&&!request&&!impersonation&&flags.length===1&&!/https?:|www\.|upi:|@|\.example\b|pin\b|code\b|otp\b|password|qr\b|immediately|blocked|secret|new number|deposit|fee\b/i.test(text)){
  if((flags[0].startsWith('Pressure')&&/\b(?:software|security patch|meeting|doctor|hospital|school|office|weather|train|road)\b/i.test(text))||
     (flags[0].startsWith('A payment')&&/\b(?:lunch|dinner|coffee|groceries|shared meal)\b/i.test(text)&&!/\burgent\b/i.test(text)))flags.pop()
 }
 const high=request||impersonation||flags.length>=2||(!routine&&!receipt&&!contextOnly&&matches.length>=3)||Boolean(pattern?.strong)
 if(pattern&&!flags.length)flags.push(pattern.reason)
 const category=pattern?.category||(request?'Credential request':impersonation?'Possible impersonation':flags.length?'Other warning':'No warning signs')
 const masked=maskMore(text).replace(/\b(password|pin|otp)\s*[:=]\s*\S+/gi,'$1 [hidden]').replace(/(?:https?:\/\/|www\.)\S+/gi,'[link]').replace(/[\w.+-]+@[\w.-]+/g,'[address]').replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi,'[ID]').replace(/\d(?:[ -]?\d){3,}/g,'[number]')
 return {flags,masked,high,category,reason:pattern?.reason||''}
}
