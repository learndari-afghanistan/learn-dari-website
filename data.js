/* Learn Dari Website — Designed, developed, and completed by Mustafa Mehri (مصطفی مهری) */
const COURSE_DATA = {
 meta:{owner:"Mustafa Mehri (مصطفی مهری)",role:"Owner, Creator, Designer, Developer, Curriculum Compiler",copyright:"© 2026 Mustafa Mehri"},
 books:[
 {id:"book-0",title:"Book 0: Dari Literacy & Pre-A1 (Grade 1)",level:"Pre-A1",description:"Foundational Dari literacy based on the Grade 1 Dari textbook outline (1398 HS): alphabet, handwriting, sound awareness, early reading and Afghan culture.",culturalNotes:[{title:"National anthem · سرود ملی",en:"Afghanistan’s national anthem is in Pashto, one of the country’s official languages.",dari:"سرود ملی افغانستان به زبان پشتو است؛ پشتو یکی از زبان‌های رسمی کشور است."},{title:"Dari script · خط دری",en:"Dari is written from right to left. Letters can change shape depending on their position in a word.",dari:"زبان دری از راست به چپ نوشته می‌شود. شکل بعضی حروف با توجه به جایگاه‌شان در واژه تغییر می‌کند."},{title:"Buzkashi · بزکشی",en:"Buzkashi is a traditional equestrian sport played in Afghanistan and parts of Central Asia.",dari:"بزکشی یک ورزش سنتی سوارکاری در افغانستان و بخش‌هایی از آسیای میانه است."}],modules:[
  {id:"prep",title:"Module 0 · Preparation",lessons:["Daily routine and waking up","Wudu and cleanliness","Sports and the body","Family and meals","School and traffic safety"]},
  {id:"alphabet",title:"Module 1 · Alphabet groups",lessons:["Allah and the Dari alphabet","Illustrated alphabet","آ، ا، ب، پ، ت، ث","ج، چ، ح، خ","د، ذ، ر، ز، ژ","س، ش، ص، ض","ط، ظ، ع، غ","ف، ق، ک، گ","ل، م، ن، و","ه، ع، ی"]},
  {id:"letters",title:"Module 2 · Letter + keyword",lessons:["آ — آب","ا — انار","ب — بابا","پ — پدر","ت — توت","ث — ثواب","ج — جواری","چ — چاه","ح — حج","خ — خط","د — دندان","ذ — ذاکره","ر — راشد","ز — زردک","ژ — ژاله","س — سبب","ش — شب","ص — صابره","ض — ضیا","ط — طوطی","ظ — ظرف","ع — عسل","غ — غیاث","ف — فابریکه","ق — قلم","ک — کار","گ — گل","ل — لبلبو","م — مادر","ن — نماز","و — وطن","ه — هاشم","ی — یاسین"]},
  {id:"culture",title:"Module 3 · Thematic reading & culture",lessons:["Signs of God's power · نشانه‌های قدرت خداوند","Prophet Muhammad (PBUH) · حضرت محمد (ص)","Year and months · سال و ماه","The four seasons · چهار فصل","The week · هفته","Our flag · بیرق ما","A clean girl and boy · دختر و پسر با نظافت","The dove of peace · کبوتر صلح","Our school · مکتب ما","Buzkashi · بزکشی"]}
 ],samples:[
  {id:"prep-1",title:"Daily routine and waking up",dari:"صبح",translit:"sobh",meaning:"morning",sentences:[{dari:"من صبح بیدار می‌شوم.",latin:"Man sobh bedār meshawam.",en:"I wake up in the morning."},{dari:"من آب می‌نوشم.",latin:"Man āb menūsham.",en:"I drink water."}]},
  {id:"alpha-1",title:"Alphabet group · آ ا ب پ ت ث",letters:["آ","ا","ب","پ","ت","ث"],sentences:[{dari:"آ — آب",latin:"Ā — āb",en:"Ā as in water."},{dari:"ب — بابا",latin:"B — bābā",en:"B as in father."}]},
  {id:"letter-1",title:"آ — آب",dari:"آب",translit:"āb",meaning:"water",sentences:[{dari:"آب",latin:"Āb",en:"Water."},{dari:"من آب می‌نوشم.",latin:"Man āb menūsham.",en:"I drink water."}]}
 ]},
 {id:"book-1-a1",title:"Book 1: Dari A1",level:"A1",description:"A practical beginner course with vocabulary, sentence building, reading, writing, listening and speaking.",units:[
 {id:"unit-1",titleEn:"Greetings and basic vocabulary",titleDari:"سلام و واژه‌های اساسی",words:[
 ["خانه","Khāna","House","خانهٔ من بزرگ است.","Khāna-ye man bozorg ast.","My house is big."],
 ["کتاب","Ketāb","Book","این کتابِ من است.","In ketāb-e man ast.","This is my book."],
 ["قلم","Qalam","Pen","این قلم آبی است.","In qalam ābi ast.","This pen is blue."],
 ["آب","Āb","Water","من آب می‌نوشم.","Man āb menūsham.","I drink water."],
 ["نان","Nān","Bread","من نان می‌خورم.","Man nān mekhōram.","I eat bread."],
 ["غذا","Ghazā","Food","غذا آماده است.","Ghazā āmāda ast.","The food is ready."],
 ["چای","Chāy","Tea","من چای می‌نوشم.","Man chāy menūsham.","I drink tea."],
 ["دوست","Dust","Friend","او دوستِ من است.","U dust-e man ast.","He/She is my friend."],
 ["مادر","Mādar","Mother","مادرِ من مهربان است.","Mādar-e man mehrabān ast.","My mother is kind."],
 ["پدر","Pedar","Father","پدرِ من این‌جا است.","Pedar-e man injā ast.","My father is here."],
 ["برادر","Barādar","Brother","برادرِ من جوان است.","Barādar-e man jawān ast.","My brother is young."],
 ["خواهر","Khwāhar","Sister","خواهرِ من کتاب می‌خواند.","Khwāhar-e man ketāb mekhānad.","My sister reads a book."],
 ["استاد","Ostād","Teacher","استاد در مکتب است.","Ostād dar maktab ast.","The teacher is at school."],
 ["شاگرد","Shāgerd","Student","شاگرد کتاب دارد.","Shāgerd ketāb dārad.","The student has a book."],
 ["مکتب","Maktab","School","مکتبِ ما نزدیک است.","Maktab-e mā nazdik ast.","Our school is near."],
 ["شهر","Shahr","City","شهرِ ما زیبا است.","Shahr-e mā zebā ast.","Our city is beautiful."],
 ["روز","Roz","Day","امروز روزِ خوبی است.","Emroz roz-e khubi ast.","Today is a good day."],
 ["شب","Shab","Night","شب آرام است.","Shab ārām ast.","The night is quiet."],
 ["خوب","Khub","Good","این کتاب خوب است.","In ketāb khub ast.","This book is good."],
 ["کلان","Kalān","Big","این موتر کلان است.","In motor kalān ast.","This car is big."]
 ],readingPassage:[
 ["خانهٔ ما بزرگ است و موترِ پدر کلان است.","Khāna-ye mā bozorg ast wa motor-e pedar kalān ast.","Our house is big and my father’s car is big."],
 ["مادرِ من مهربان است و غذا آماده است.","Mādar-e man mehrabān ast wa ghazā āmāda ast.","My mother is kind and the food is ready."],
 ["برادرِ من جوان است و خواهرِ من کتاب می‌خواند.","Barādar-e man jawān ast wa khwāhar-e man ketāb mekhānad.","My brother is young and my sister reads a book."],
 ["دوستِ من شاگردِ خوب است و کتاب و قلمِ آبی دارد.","Dust-e man shāgerd-e khub ast wa ketāb wa qalam-e ābi dārad.","My friend is a good student and has a book and a blue pen."],
 ["مکتبِ ما نزدیک است و استاد در مکتب است.","Maktab-e mā nazdik ast wa ostād dar maktab ast.","Our school is near and the teacher is at school."],
 ["امروز روزِ خوبی است؛ من نان می‌خورم و آب و چای می‌نوشم.","Emroz roz-e khubi ast; man nān mekhōram wa āb wa chāy menūsham.","Today is a good day; I eat bread and drink water and tea."],
 ["شب آرام است و شهرِ ما زیبا است.","Shab ārām ast wa shahr-e mā zebā ast.","The night is quiet and our city is beautiful."]
 ],readingPractice:[{q:"Which word means “house”?",options:["خانه","کتاب","آب"],answer:0},{q:"What does «شب» mean?",options:["Day","Night","School"],answer:1}],writing:["Write خانهٔ من in Dari script.","Copy three Unit 1 words in Dari script."],listening:[{prompt:"Listen and identify the word.",text:"کتاب",latin:"Ketāb",en:"Book"}],speaking:[{prompt:"Say this sentence aloud.",dari:"من آب می‌نوشم.",latin:"Man āb menūsham.",en:"I drink water."}],practice:[{q:"Translate «نان».",options:["Bread","Tea","Pen"],answer:0},{q:"Choose the Dari word for teacher.",options:["استاد","شاگرد","دوست"],answer:0}],exam:[{q:"«آب» means…",options:["Water","Bread","Food"],answer:0},{q:"Which word means mother?",options:["مادر","پدر","خواهر"],answer:0},{q:"«شب» means…",options:["Day","Night","City"],answer:1},{q:"Choose the word for book.",options:["قلم","کتاب","نان"],answer:1},{q:"«خوب» means…",options:["Good","Big","Friend"],answer:0}]
 }
 ]}
 ]
};
