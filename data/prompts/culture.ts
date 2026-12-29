import "server-only";
import { prompt } from "./build";

export const culture = [
  prompt("dramas", "culture", "Name a Pakistani TV drama", {
    gems: [
      ["Khuda Ki Basti|khuda ki basti", "PTV made it in 1969 and again in 1974, when the streets are said to have emptied whenever it aired."],
      ["Waris|warris", "Amjad Islam Amjad's 1979 feudal saga is still the one your parents compare every new drama to."],
    ],
    traps: [
      ["My family|my in-laws|family whatsapp group|saas bahu|sasural|susral", "Longest-running serial in the country. No ad breaks."],
      ["Politics|parliament|national assembly|news|geo news|ary news", "New episode every night at 9."],
      ["Turkish drama|ertugrul|diriliş|ertugrul ghazi|dirilis ertugrul", "PTV aired it, we adopted it, but the passport is Turkish."],
    ],
    chai: "Humsafar; Mere Paas Tum Ho|meray paas tum ho|mpth; Parizaad|parizad; Tere Bin|teray bin; Zindagi Gulzar Hai; Khuda Aur Mohabbat|khuda aur muhabbat; Kabhi Main Kabhi Tum|kabhi mein kabhi tum|kmkt",
    galli: "Ehd-e-Wafa|ehd e wafa; Alif; Suno Chanda; Bulbulay|bulbulay; Dhoop Kinare|dhoop kinaray; Tanhaiyaan|tanhaiyan; Ankahi|unkahi; Diyar-e-Dil|diyar e dil; Udaari|udari; Alpha Bravo Charlie; Ishq Murshid; Ranjha Ranjha Kardi; Yaqeen Ka Safar; Cheekh; Baaghi|baghi; Sang-e-Mah|sang e mah; Hum Tum; Chupke Chupke; Jama Taqseem|jamma taqseem; Meri Zaat Zarra-e-Benishan|meri zaat zarra e benishan",
    hidden: "Dastaan|dastan; Shehr-e-Zaat|shehr e zaat; Durr-e-Shehwar|durr e shehwar; Pyaray Afzal|pyare afzal; Sadqay Tumhare|sadqay tumharay; Do Bol; Raqeeb Se; Dil Na Umeed Toh Nahi|dil na umeed to nahi; Fairy Tale; Jhok Sarkar; Kuch Ankahi; Bin Roye; Mann Mayal; Aangan; Inkaar; Ruswai; Jhooti; Ishqiya; Muqaddar; Deewangi; Fitoor; Qayamat; Khaani|khani; Mera Dil Mera Dushman; Dobara; Sinf-e-Aahan|sinf e aahan; Kabli Pulao|kabuli pulao; Jaisay Aapki Marzi|jaise apki marzi; Mayi Ri; Zard Patton Ka Bunn|zard patton ka bun; Jaan Nisar; Akhara; Gentleman; Quddusi Sahab Ki Bewah|quddusi sahab ki bewa; Sona Chandi; Ainak Wala Jin; Family Front; Fifty Fifty|50 50; Guest House; Barzakh; Churails; Meem Se Mohabbat; Sher; Parwarish",
    summit: "Andhera Ujala; Aangan Terha|angan terha; Jangloos; Dhuwan|dhuan; Uncle Urfi; Shama; Parchaiyan; Dehleez; Samundar; Raat; Hawain|hawaen; Chand Grehan; Ba Adab Ba Mulahiza Hoshiar; Kiran Kahani; Zair Zabar Pesh; Alif Noon; Taleem-e-Balighan|taleem e balighan; Studio Dhai; Marvi; Laag; Nijaat; Aahat; Sitara Aur Mehrunissa|sitara aur mehrunnisa; Kohar; Landa Bazar; Boota from Toba Tek Singh; Malaal; Daam; Maat; Mata-e-Jaan Hai Tu|mata e jaan; Akbari Asghari; Aik Mohabbat Sau Afsanay; Gul-e-Rana|gul e rana; Digest Writer; Mor Mahal; Khaas; Laapata; O Rangreza; Sammi; Dar Si Jati Hai Sila|dar si jaati hai sila; Aakhri Station; Yeh Dil Mera; Pehli Si Muhabbat|pehli si mohabbat; Badshah Begum; Bakhtawar; Razia; Sar-e-Rah|sar e rah; Nauroz; Khaie; Jackson Heights; Annie Ki Ayegi Baraat|azar ki ayegi baraat; Dolly Ki Ayegi Baraat; Mere Humsafar; Mujhe Pyaar Hua Tha|mujhe pyar hua tha; Main Manto Nahi Hoon; Dil Wali Gali Mein; Do Qadam Door Thay; Sabaat; Mushk; Kashf; Bashar Momin; Daasi; Dil Mom Ka Diya; Dil Lagi|dillagi; Besharam; Balaa; Kankar; Karb; Daagh; Bay Khudi; Band Khirkiyan; Mera Naam Yousuf Hai; Mera Saaein|mera saeen; Mere Qatil Mere Dildar; Mirat Ul Uroos; Mohabbat Subh Ka Sitara Hai; Mol; Muqabil; Munafiq; Saat Pardon Mein; Saaya; Shanakht; Shehrnaz; Shehzori; Silsilay; Sitamgar; Surkh Chandni; Susraal Mera; Aunn Zara|aun zara; Adhoori Aurat; Ahmed Habib Ki Betiyan; Aik Nayee Cinderella; Aik Thi Misaal; Aisi Hai Tanhai; Aks; Ana; Baba Jani; Baityaan|betiyan; Belapur Ki Dayan; Bilqees Kaur; Challenger; Chup Raho; Coke Kahani; Daldal; Dil Ishq; Dil Muhallay Ki Haveli; Doraha; Dunk; Dushman-e-Jaan; Kafeel; Kathputli; Khaali Haath; Khasara; Khamoshi; Khuda Mera Bhi Hai; Khudparast; Khoya Khoya Chand; Kis Din Mera Viyah Howay Ga; Kitni Girhain Baqi Hain; Koi Chand Rakh; Main Abdul Qadir Hoon; Manto; Mann Jogi; Mastana Mahi; Mausam; Mehar Posh|meher posh; Mehmoodabad Ki Malkain; Meri Behan Maya; Mere Ban Jao; Mere Meherbaan; Noor Bano; Sangat; Sang-e-Mar Mar|sang e marmar; Shahrukh Ki Saliyan; Takkay Ki Ayegi Baraat; Duniyapur; Doctor Bahu; Meray Humnasheen; Muamma",
  }),
  prompt("singers", "culture", "Name a Pakistani singer, qawwal or band", {
    gems: [
      ["Reshma|reshman|reshmaan", "Discovered singing at Lal Shahbaz Qalandar's shrine as a girl. 'Lambi Judai' did the rest."],
      ["Mai Bhagi|mai bhaghi", "The voice of Thar. 'Khari Neem Ke Neeche' started in the desert and never left the country's ears."],
    ],
    traps: [
      ["Bathroom Singer|me|myself|me in the shower|my cousin", "2 million monthly listeners, all of them through one wall."],
      ["Rickshaw|rickshaw engine|pressure horn|loadshedding generator|generator", "Performs live, all night, right outside."],
      ["Arijit Singh|kishore kumar|lata mangeshkar|lata", "In every Pakistani playlist. On no Pakistani passport."],
    ],
    chai: "Atif Aslam|atif; Nusrat Fateh Ali Khan|nusrat|nfak; Rahat Fateh Ali Khan|rahat; Ali Zafar; Junoon; Noor Jehan|noor jahan|madam noor jehan; Hasan Raheem|hassan raheem",
    galli: "Abida Parveen; Vital Signs; Junaid Jamshed; Strings; Abrar-ul-Haq|abrar ul haq; Mehdi Hassan|mehdi hasan; Ghulam Ali; Nazia Hassan; Ali Sethi; Shafqat Amanat Ali; Young Stunners; Talha Anjum; Asim Azhar; Aima Baig; Hadiqa Kiani; Momina Mustehsan; Bilal Saeed; Sahir Ali Bagga; Quratulain Balouch|qb|qurat ul ain balouch; Abdul Hannan; Kaifi Khalil; Maanu; Shae Gill; Farhan Saeed; Jal|jal the band|jal band; Annural Khalid; Umair|umair khasara; Murtaza Qizilbash; Samar Jafri; Aur|aur band",
    hidden: "Noori; Entity Paradigm|ep; Sajjad Ali; Ali Azmat; Salman Ahmad; Alamgir; Sabri Brothers|amjad sabri|ghulam farid sabri; Attaullah Khan Esakhelvi|attaullah|attaullah khan|attaullah esakhelvi; Arooj Aftab; Fariha Pervez; Zoe Viccaji; Meesha Shafi; Goher Mumtaz|gohar mumtaz; Bayaan; Karakoram; Kashmir|kashmir band; Fuzon; Aaroh; Faakhir|fakhir; Haroon; Awaz; Shehzad Roy; Fakhar-e-Alam|fakhar e alam; Zeb and Haniya|zeb bangash|zeb & haniya; Ahmed Rushdi|ahmad rushdi; Talhah Yunus|talha yunus; Shamoon Ismail; Natasha Noorani; Uzair Jaswal; Umair Jaswal; Taher Shah; Naseebo Lal; Arif Lohar; Faris Shafi; Bohemia; Rozeo; Afusic; Abdullah Siddiqui; Risham Faiz Bhutta; Nehaal Naseem; Zain Zohaib|zain and zohaib|zain zohaib qawwal; Hamza Malik; Zeeshan Ali; Wahab Bugti; Mustafa Zahid",
    summit: "Iqbal Bano; Farida Khanum; Malika Pukhraj; Tahira Syed; Allan Fakir|alan faqir; Pathanay Khan; Masood Rana; Runa Laila; Nayyara Noor; Alam Lohar; Mala; Irene Parveen; Naheed Akhtar; Mehnaz|mehnaz begum; Zubaida Khanum; Akhlaq Ahmed; A Nayyar; Humaira Arshad; Humaira Channa; Munir Hussain; Saleem Raza; Inayat Hussain Bhatti; Tufail Niazi; Sain Zahoor|saieen zahoor|saeen zahoor; Zohaib Hassan; Mekaal Hasan Band|mekaal hasan; Overload; Call|call the band; Roxen; Poor Rich Boy; Aamir Zaki; Rushk; Khumariyaan; Badnaam; Sounds of Kolachi; Soch|soch band; Qayaas; Karavan; Laal; Aziz Mian; Munshi Raziuddin|fareed ayaz|farid ayaz|fareed ayaz abu muhammad; Badar Miandad; Sher Miandad; Mehr Ali Sher Ali|sher ali mehr ali; Ustad Amanat Ali Khan|amanat ali khan; Bade Fateh Ali Khan; Asad Amanat Ali Khan; Roshan Ara Begum; Zarsanga; Gulzar Alam; Sardar Ali Takkar; Shazia Khushk; Hamid Ali Bela; Eva B; Hassan Jahangir; Muhammad Ali Shehki|ali shehki; Rahim Shah; Waris Baig; Jawad Ahmad; Annie Khalid|annie; Bilal Maqsood; Faisal Kapadia; Bilal Khan; Adil Omar; Ali Haider; Abdullah Qureshi; Asrar; Ahmed Jahanzeb; JoSH; Jupiters; Sanam Marvi; Sara Haider; Shuja Haider; Shiraz Uppal; Sara Raza Khan; Suraiya Multanikar|surayya multanikar; Arieb Azhar; Benjamin Sisters; Ali Gul Pir; Shani Arshad; Ustad Juman|ustad muhammad juman; Bade Ghulam Ali Khan; Salamat Ali Khan; Salma Agha; Sohail Rana; Ustad Bundu Khan; Sajid Ghafoor; Salman Ali; Shaukat Ali; Alycia Dias; Rachel Viccaji; Quratulain; Haider Ali; Ali Noor; Ali Hamza; Hamza Akram; Komal Rizvi",
  }),
  prompt("clothing", "culture", "Name a piece of Pakistani clothing, footwear or jewellery", {
    gems: [
      ["Susi|sussi|susi lungi", "Sindh's striped handloom cloth was once traded far beyond the Indus."],
      ["Saleem Shahi Khussa|saleem shahi|salim shahi", "Said to be named after Prince Saleem, who became the emperor Jahangir."],
    ],
    traps: [
      ["Bata slippers|chappal|ammi's chappal|flying chappal|hawai chappal", "Footwear, discipline and guided missile."],
      ["Cousin's old clothes|hand me downs|bhai ke kapray|hand-me-downs", "Vintage. Pre-loved. Non-negotiable."],
      ["Towel|vest|baniyan|baniyaan", "Official summer uniform of the Pakistani dad."],
    ],
    chai: "Shalwar Kameez|shalwar qameez|kameez shalwar|shalwar; Kurta|kurti; Dupatta; Sherwani; Lehenga|lehnga; Bangles|churiyan|choori|chooriyan; Khussa|khussay",
    galli: "Kameez|qameez; Waistcoat|wasket|vest coat; Saree|sari; Gharara; Sharara; Shawl|chadar|chaddar; Peshawari Chappal|peshawari chappals; Dhoti|lungi|laacha; Ajrak; Pagri|turban|pag; Sindhi Topi|sindhi cap; Jhumka|jhumkay|jhumke; Anarkali|anarkali frock; Pajama|pyjama|churidar pajama; Lawn Suit|lawn|3 piece lawn|three piece; Frock; Trouser|cigarette pants",
    hidden: "Jinnah Cap|karakul cap|qaraqul|karakuli; Pakol|chitrali cap|chitrali topi; Angrakha; Churidar; Maang Tikka|tikka|teeka|bindiya|matha patti; Payal|pazeb; Nath|nathli|koka|nose pin|nose ring; Kohlapuri|kolhapuri chappal|kolhapuri; Peshwas|pishwas; Achkan; Burqa|burka|abaya; Hijab|niqab; Kara|kangan|karay; Patiala Shalwar|patiala; Pashmina|pashmina shawl; Capri|palazzo|plazo; Jhoomar|jhoomer; Prince Coat|prince suit; Farshi Shalwar|farshi gharara|farshi; Choli|blouse; Sandals|sandal|kheri|khairi; Rilli|ralli; Khaddar|khaddar suit; Choker|gulu band|guluband|necklace|haar; Rings|anguthi|ring",
    summit: "Balochi Chawat|balochi chappal|chawat; Tahmad|tehmat|tehband; Kulla|kullah; Parandi|paranda; Gajra|gajray; Balochi Dress|balochi frock|balochi doch|pashk; Khes; Loi; Phiran|pheran; Kafni; Choga|chugha|chogha; Hunza Cap|hunza topi|iraghi cap; Sehra; Chunri|chunari; Shisha Work|mirror work suit|sheesha work; Zari Dupatta|gota dupatta; Balian|bali|baliyan|tops; Hasli|hansli; Bazuband|baazuband|armlet; Tauq; Kundan Set|kundan; Swati Shawl; Rumala|parna|patka; Kalash Headdress|kupas|shushut; Azarband|naara|nara; Lacha; Mojari",
  }),
  prompt("wedding", "culture", "Name something you'd find at a Pakistani wedding", {
    open: true,
    gems: [
      ["Dried Dates|chuhare|chuharay|chuare|chuwaray|chhuaray", "They get tossed over the crowd after the nikah, and grown men dive for them."],
      ["Surma|surmedani|surma pawai|surmaydani", "At the surma pawai, the groom's bhabhi lines his eyes with kohl, and he pays for the privilege."],
    ],
    traps: [
      ["Punctuality|on time|starting on time|waqt ki pabandi", "Card says 7. Groom arrives 11. The drone operator has aged."],
      ["Phuppo drama|phuppo|phupho|naraaz phuppo|angry phuppo|angry phupho|taunts", "The main event. The nikah is the side quest."],
      ["Rishta hunting|rishta aunties|rishta aunty|rishtay|rishta", "Twelve active scans running at every table."],
    ],
    chai: "Bride|dulhan; Groom|dulha; Biryani; Food|khana; Mehndi|henna; Dhol|dholki; Dancing|dance|dancers; Flowers|phool",
    galli: "Stage; Photographer|photographers|cameraman|photography; Relatives|rishtedar|guests|mehman|family; Sherwani; Lehenga|lehnga|bridal dress; Salami|envelopes|lifafa|cash|money; Nikah; Molvi|maulvi|qazi|nikah khwan|imam; Lights|fairy lights|lighting; Joota Chupai|shoe stealing|joota chupayi|stolen shoes; Baraat|barat; Sweets|mithai|ladoo; Qorma|korma; Gulab Jamun; Gajray|gajra; Aunties|aunty; Songs|music|dj; Gold|jewellery|jewelry; Fireworks|patakhay|aatish bazi",
    hidden: "Sehra; Doodh Pilai|doodh pilayi|doodh pilaai; Rukhsati|crying|tears; Drone|drone camera; Dulha's Car|decorated car|car; Horse|ghora|ghori; Currency Garland|money garland|noton ka haar|haar|garland; Cold Drinks|pepsi|coke|cold drink; Mayun|ubtan|haldi; Kids Running|children|kids|bachay; Nikah Nama|nikahnama|haq mehr|contract; Tent|shamiana|shamiyana|marquee; Kheer|firni; Kashmiri Chai|pink tea|chai; Wedding Cards|wedding card|shaadi card|invitation; Best Man|shahbala|shah bala; Bridesmaids|bridal shower|friends; Bangles|churiyan; Bid Boxes|bid|favours|favors; Aerial Firing|hawai firing|firing; Chicken Tikka|bbq|karahi|roast; Makeup|parlour|parlor; Mirror|arsi mushaf|mirror ceremony",
    summit: "Quran over the bride|quran; Imam Zamin; Paan|pan|paan stall; Smoke Machine|dry ice|fog machine|cold fire; Uncles in Suits|uncle asleep|sleeping uncle|uncles|uncle; Khussa|khussay; Steel Trays|food trays|chafing dish|serving dishes; Waiters|waiter|bairay|baira; Valet Parking|parking|traffic jam|traffic; Brass Band|band baja|band|baja|band bajay|shehnai; Luddi|bhangra|choreography|choreographed dance; Mithai Tokri|tokri; Jahez|dowry|furniture; Chairs|chair covers|sofa; Tissue Paper|tissue|tissues; Shopping Bags|plastic bags|shopper|shoppers|packed food; Raita|salad|naan; Perfume|itr|attar; Generator|ups; Pagri|turban|qulla; Guest List Argument|seating|fight|argument|larai; Baby|crying baby; Teen Patti|cards; Video Montage|slideshow|same day edit|reel|reels|tiktok; Candles|diya|diyas|mehndi thaal|thaal",
  }),
  prompt("truck-art", "culture", "Name something painted on or decorating a Pakistani truck", {
    open: true,
    gems: [
      ["Chukar Partridge|chakor|chukar|partridge|chakwa", "The national bird, forever gazing at the moon in lovesick poetry and on tailgates."],
      ["Buraq|al buraq|burraq", "The winged steed is a favourite above the cab, watching over the driver's journey."],
    ],
    traps: [
      ["Dent|dents|scratches|rust|zang", "Hand-applied by a Karachi minibus. Limited edition."],
      ["Working indicators|indicators|indicator|brake lights|working brakes", "Purely ornamental. Never seen lit."],
      ["Overloading|too much load|bhoosa|overload|bhusa", "The bhoosa makes it four lanes wide."],
    ],
    chai: "Flowers|phool|roses|rose|flower; Peacock|mor|peacocks; Poetry|shayari|sher|shair|verses|poem; Eagle|falcon|shaheen|uqaab|baaz|hawk; Pakistani Flag|flag|jhanda; Eyes|eye|aankhen|ankhain",
    galli: "Lion|sher babbar|tiger|cheetah; Mountains|mountain|pahar; Chains|chain|zanjeer; Celebrities|actor|actress|film star|film stars|musarrat shaheen; Mirrors|mirror work|sheesha|mirror; Bells|bell|ghungroo; Horn|pressure horn; Ayub Khan|field marshal ayub khan; Imran Khan|politician|politicians; Lights|led lights|fairy lights; Birds|bird|parrot|tota|parrots; Fighter Jet|f16|f-16|jf17|jf-17|plane|airplane; Religious Verses|ayat|mashallah|kalma|bismillah|calligraphy|allah; Horse|horses|ghora; Lake|river|waterfall|scenery|landscape|jheel; Mosque|masjid|faisal mosque; Driver's Name|name|owner's name|names",
    hidden: "Stickers|sticker|reflectors|chamak patti|chamakpatti|reflective tape; Black Cloth|nazar cloth|kala kapra|parandi|black ribbon|shoe|joota|jooti; Heart|dil|hearts; Benazir Bhutto|benazir|bhutto|zulfikar ali bhutto; Missile|missiles|ghauri missile|shaheen missile|rocket; Soldier|army|fauji|nishan e haider|captain karnal sher khan; Cricketer|shahid afridi|afridi|cricketers|wasim akram; Horn Please|horn dho rasta lo|horn do rasta lo; Wood Carving|carved doors|carved wood|wooden doors|chamak; Tea Pot|samovar|teapot|chai; Fish|machli; Deer|markhor|hiran; Women's Portrait|woman|girl|larki|princess|lady; Steelwork|steel|metalwork|hammered metal|taj|crown; Quaid-e-Azam|jinnah|quaid|allama iqbal|iqbal; Village|gaon|hut|house|cottage",
    summit: "Number Plate|registration|number|phone number|mobile number; Tassels|tassel|fringe|pompom|pom poms; Snake|saanp|cobra|dragon; Stars|star|moon|chand|crescent; K2|nanga parbat|khyber pass|khyber gate|bab e khyber; Kaaba|khana kaba|madina|masjid nabawi|roza e rasool; Butterfly|butterflies|titli; Tree|trees|cypress|leaves|vines; Fruit Bowl|fruit|fruits|grapes|mango|vase|guldan; Taj Mahal|minar e pakistan; Princess Diana|diana|saddam|saddam hussain; Attaullah|attaullah esakhelvi|singer; Advice|joke|funny quote|quotes|warning|maa ki dua|maa ki dua jannat ki hawa; Geometric Patterns|geometric|pattern|patterns|borders; Lotus|sunflower|tulip; Hand|panja|hand of fatima; Swan|duck|swans; Ship|boat|train|car; Painter's Signature|signature|artist name|workshop name; Camel|oont|elephant|haathi; Dove|pigeon|kabootar",
  }),
  prompt("urdu-words", "culture", "Name an English word that came from South Asia or Persia", {
    gems: [
      ["Dungarees|dungaree", "From dungri, a coarse cotton cloth. Your jeans are practically from the bazaar."],
      ["Juggernaut", "From Jagannath, whose enormous temple chariot rolls through the streets of Puri."],
    ],
    traps: [
      ["Prepone|pre-pone", "Not a desi word, just a desi invention. The Oxford dictionary gave in eventually."],
      ["Bro|bruv", "That one's English, yaar."],
      ["Loadshedding|load shedding|load-shedding", "English words, but nobody else needed them this badly."],
    ],
    chai: "Pyjamas|pajamas|pajama|pyjama; Shampoo; Bungalow; Jungle; Guru; Chutney; Curry",
    galli: "Khaki; Loot; Thug; Bangle|bangles; Veranda|verandah; Bandana; Yoga; Bazaar|bazar; Avatar; Punch; Karma; Pundit; Naan; Cushy; Dinghy; Cot; Chit; Dacoit; Kebab|kabab; Samosa; Sari|saree",
    hidden: "Cheetah; Toddy; Jodhpurs; Cummerbund; Chai; Sahib; Nawab|nabob; Pashmina; Shawl; Paradise; Caravan; Kiosk; Candy; Sugar; Lilac; Orange; Rice; Lemon; Tiger; Chess; Checkmate; Magic; Scarlet; Divan; Raj; Rupee; Lacquer; Ginger; Mogul|mughal; Turban; Tandoori|tandoor; Basmati; Pilaf|pulao; Musk; Azure; Spinach; Peach; Serai; Sepoy; Nirvana; Mantra; Dhal|dal; Ghee; Masala; Biryani; Sitar",
    summit: "Gymkhana; Yaar|yar; Chintz; Calico; Cashmere; Dekko; Pukka|pucca; Blighty; Tom-tom|tom tom; Gunny|gunny sack; Jute; Teak; Palanquin; Howdah; Mahout; Chukker|chukka; Polo; Lathi; Doolally; Mulligatawny; Coolie; Dak; Tiffin; Kedgeree; Puttee; Purdah; Zenana; Seersucker; Taffeta; Pariah; Mongoose; Myna|mynah; Bhangra; Crore; Lakh; Godown; Swastika; Sandalwood; Pepper; Copra; Catamaran; Jackal; Julep; Rook; Baksheesh|bakhshish; Dervish; Houri; Peri; Pistachio; Aubergine; Jasmine; Tulip; Talc; Zircon; Tambourine; Tiara; Satrap; Shikar|shikari; Roti; Ganja; Charpoy; Almirah; Bhang; Tamasha; Goonda; Crimson; Patchouli; Carom; Ayah; Tabla; Budgerow; Nilgai; Sambar; Kabaddi; Parcheesi|pachisi",
  }),
  prompt("languages-pak", "culture", "Name a language spoken in Pakistan", {
    gems: [
      ["Burushaski|brushaski", "Spoken in Hunza and Nagar, and linguists still can't find it a single living relative."],
      ["Brahui|brahvi", "A Dravidian language in Balochistan, some 1,500 km from its nearest cousins in the south of India."],
    ],
    traps: [
      ["Galiyan|gaaliyan|gaalian|gali|swearing|cursing", "The true lingua franca, fluent from age nine behind any wheel."],
      ["Minglish|roman urdu|wtsapp urdu|whatsapp urdu", "'G ap kon', 'hmm', 'acha g'. A dialect with no vowels and a lot of feeling."],
      ["Side Eye|ammi's eyes|aankhen|the look|ishara", "Ammi's most powerful language. No words, full comprehension."],
    ],
    chai: "Urdu; Punjabi; Sindhi; Pashto|pushto|pakhto; Balochi|baluchi; English",
    galli: "Saraiki|seraiki|siraiki; Hindko; Kashmiri; Balti; Pahari|pothwari|pothohari|pahari pothwari; Shina; Arabic; Gujarati; Memoni; Persian|farsi",
    hidden: "Khowar|chitrali; Wakhi; Dari; Marwari; Gojri|gujari|gojari; Kohistani|indus kohistani; Bengali|bangla; Kalasha|kalash; Kutchi|kachhi|kachchi; Hindi; Hazaragi; Haryanvi|rangri|ranghri; Jatki; Turkmen; Uzbek; Chinese|mandarin",
    summit: "Torwali; Gawri|kalami|bashkarik; Dhatki|thari; Ormuri; Yidgha; Domaaki|domaki; Dameli; Palula|phalura; Khetrani; Jadgali; Wanetsi|waneci|tarino; Gawar-Bati|gawar bati; Bateri; Chilisso; Gowro; Ushojo; Badeshi; Kundal Shahi; Parkari Koli|parkari; Wadiyara Koli|kachi koli; Lasi; Dehwari; Od|oadki; Kati|bashgali|kamviri; Mewati; Uyghur; Vaghri|bagri; Jogi; Loarki; Sansi; Goaria; Kyrgyz; Dogri",
  }),
  prompt("writers", "culture", "Name a Pakistani or Urdu poet or writer", {
    gems: [
      ["Sara Shagufta", "Her raw, fearless poems were mostly published after her death at 29. Amrita Pritam wrote her life story."],
      ["Shafiq-ur-Rehman|shafiq ur rehman|shafeeq ur rehman", "An army doctor who became one of Urdu's funniest writers. 'Himaqatain' is still dangerous on a bus."],
    ],
    traps: [
      ["Truck driver|rickshaw wala|truck wala|back of a truck", "Published nationwide, on tailgates."],
      ["My ex|ex|my x|shair in my dms", "Two broken hearts and suddenly it's all Jaun Elia captions."],
      ["ChatGPT|gemini|ai", "Wrote half the country's assignments and one very emotional rishta bio."],
    ],
    chai: "Allama Iqbal|iqbal|muhammad iqbal; Faiz Ahmed Faiz|faiz; Mirza Ghalib|ghalib; Ahmed Faraz|ahmad faraz|faraz; Parveen Shakir; Jaun Elia|john elia; Umera Ahmed|umaira ahmed|umera ahmad",
    galli: "Saadat Hasan Manto|manto; Habib Jalib|jalib; Bulleh Shah|bulle shah|baba bulleh shah; Ashfaq Ahmed|ashfaq ahmad; Bano Qudsia; Mir Taqi Mir|meer taqi meer|mir; Mohsin Naqvi; Waris Shah; Nimra Ahmed|nemrah ahmed; Mohsin Hamid; Wasi Shah; Munir Niazi; Ismat Chughtai; Amjad Islam Amjad; Shah Abdul Latif Bhittai|shah abdul latif|bhittai; Sultan Bahu; Mumtaz Mufti; Nasir Kazmi; Patras Bokhari|patras bukhari; Ibn-e-Insha|ibn e insha|ibne insha; Hashim Nadeem; Tehzeeb Hafi",
    hidden: "Fatima Bhutto; Kamila Shamsie; Khalil-ur-Rehman Qamar|khalil ur rehman qamar; Qudratullah Shahab; Mushtaq Ahmad Yusufi|mushtaq yusufi|mushtaq ahmed yusufi; Fahmida Riaz; Kishwar Naheed; Bapsi Sidhwa; Mohammed Hanif|muhammad hanif; Qateel Shifai; Hafeez Jalandhari|hafeez jullundhri; Josh Malihabadi|josh; Anwar Maqsood; Haseena Moin; Khwaja Ghulam Farid|khawaja ghulam farid; Rahman Baba; Khushal Khan Khattak; Baba Farid|baba fareed; Mian Muhammad Bakhsh; Ali Zaryoun; Umair Najmi; Anwar Masood; Ahmad Nadeem Qasmi|ahmed nadeem qasmi; Ibn-e-Safi|ibn e safi|ibne safi; Mustansar Hussain Tarar|tarar; Naseem Hijazi|nasim hijazi; Quratulain Hyder|qurratulain hyder; Munshi Premchand|premchand; Bahadur Shah Zafar|zafar; Momin Khan Momin|momin; Dagh Dehlvi|daagh; Altaf Hussain Hali|hali; Akbar Allahabadi; Saghar Siddiqui; Farhat Ishtiaq; Sumaira Hameed",
    summit: "Abdullah Hussain|abdullah hussein; Intizar Hussain|intezar hussain; N M Rashid|noon meem rashid|n.m. rashid; Majeed Amjad; Miraji|meeraji; Ada Jafri|ada jafarey; Zehra Nigah; Shaikh Ayaz|sheikh ayaz; Sachal Sarmast; Shah Hussain|madho lal hussain; Ghani Khan; Gul Khan Nasir; Atta Shad|ata shad; Ustad Daman; Zafar Iqbal; Iftikhar Arif; Shakeb Jalali; Mustafa Zaidi; Obaidullah Aleem|ubaidullah aleem; Pirzada Qasim; Himayat Ali Shair; Mir Dard|khwaja mir dard; Sauda|mirza sauda; Mir Anis|meer anees; Mirza Dabeer; Ibrahim Zauq|zauq; Firaq Gorakhpuri; Jigar Moradabadi; Sahir Ludhianvi; Daniyal Mueenuddin; Uzma Aslam Khan; Nadeem Aslam; Hanif Kureishi; Tariq Ali; Zulfikar Ghose; Sara Suleri; Razia Butt; A Hameed; Ishtiaq Ahmed|ishtiaq ahmad; Mazhar Kaleem; Khadija Mastoor; Hajra Masroor; Shaukat Thanvi; Zameer Jafri|syed zameer jafri; Colonel Muhammad Khan|colonel mohammad khan|col muhammad khan; Mukhtar Masood; Ghulam Abbas; Ali Akbar Natiq; Mirza Athar Baig; Shaukat Siddiqui; Azra Abbas; Omar Shahid Hamid; Jamiluddin Aali",
  }),
  prompt("famous-women", "culture", "Name a famous Pakistani woman", {
    gems: [
      ["Samina Baig", "In 2013 the climber from Shimshal became the first Pakistani woman to summit Everest."],
      ["Ruth Pfau|dr ruth pfau|dr. ruth pfau", "The German-born doctor-nun led the fight that brought leprosy under control in Pakistan, and was given citizenship."],
    ],
    traps: [
      ["My mother|ammi|mama|my mom|maa|my ammi", "Correct in every way that matters. Now call her."],
      ["Rishta Aunty|mrs khan|rishta wali aunty", "Bigger database than NADRA."],
      ["Meera's English|meera ji english", "A national treasure, and she knows it."],
    ],
    chai: "Malala Yousafzai|malala; Benazir Bhutto|benazir|bb; Fatima Jinnah|madar e millat; Mahira Khan|mahira; Noor Jehan|noor jahan; Hania Aamir|hania amir|hania; Maryam Nawaz",
    galli: "Asma Jahangir; Sana Mir; Abida Parveen; Nazia Hassan; Saba Qamar; Sajal Aly|sajal ali; Mawra Hocane|mawra hussain; Arfa Karim; Bilquis Edhi|bilqees edhi; Sharmeen Obaid-Chinoy|sharmeen obaid|sharmeen obaid chinoy; Ayeza Khan|aiza khan; Yumna Zaidi; Hina Rabbani Khar; Atiqa Odho; Mehwish Hayat; Hadiqa Kiani; Aima Baig; Meera; Iqra Aziz; Fatima Sana; Nadia Khan; Maya Ali; Reema Khan|reema; Bushra Ansari; Jemima Khan; Kubra Khan; Momina Mustehsan",
    hidden: "Bismah Maroof; Naseem Hameed; Shazia Marri; Sherry Rehman|sherry rahman; Perween Rahman|parveen rahman; Sabeen Mahmud; Mukhtaran Mai|mukhtar mai; Bapsi Sidhwa; Kamila Shamsie; Parveen Shakir; Fahmida Riaz; Bano Qudsia; Marina Khan; Shehnaz Sheikh; Samina Peerzada; Hina Altaf; Hina Dilpazeer; Nadia Hussain; Zara Noor Abbas; Ramsha Khan; Durefishan Saleem|dur e fishan; Sana Javed; Hareem Farooq; Hareem Shah; Shaista Lodhi; Resham; Babra Sharif; Shabnam; Shamim Ara; Naila Kiani; Ayesha Farooq; Mariam Mukhtar|marium mukhtiar; Aseefa Bhutto|aseefa bhutto zardari; Fatima Bhutto; Meesha Shafi; Maria Toorpakai|maria toorpakay; Fatima Surayya Bajia; Haseena Moin; Nida Dar; Bushra Bibi; Kulsoom Nawaz; Nusrat Bhutto; Umera Ahmed; Arooj Aftab; Zeba Bakhtiar; Iman Vellani; Dananeer Mobeen|dananeer; Jannat Mirza; Shae Gill; Kinza Hashmi; Sehar Khan; Aina Asif",
    summit: "Begum Ra'ana Liaquat Ali|raana liaquat ali khan|begum raana liaquat|rana liaquat ali; Fehmida Mirza; Nergis Mavalvala; Tasneem Zehra Husain; Nigar Johar; Ayesha Malik|justice ayesha malik; Hina Jilani; Shukria Khanum; Zubeida Agha; Laila Shahzada; Yasmeen Lari; Nayyara Noor; Roshan Ara Begum; Iqbal Bano; Sheema Kermani; Nahid Siddiqui|naheed siddiqui; Zaib-un-Nissa Hamidullah|zaibunnissa hamidullah; Viqar-un-Nisa Noon; Jahanara Shahnawaz|begum shahnawaz; Shaista Ikramullah|shaista suhrawardy ikramullah; Kiran Baluch; Shaiza Khan; Rubab Raza; Kiran Khan; Sidra Sadaf; Palwasha Bashir; Mahoor Shahzad; Zenith Irfan; Ghulam Fatima; Salima Hashmi; Khawar Mumtaz; Muniba Mazari; Sania Nishtar; Maleeha Lodhi; Jugnu Mohsin; Zubeida Tariq|zubaida apa|zubaida tariq; Krishna Kumari Kohli|krishna kumari; Tahira Qazi; Uzma Gillani|uzma gilani; Khalida Riyasat; Roohi Bano; Tahira Syed; Mumtaz Shirin",
  }),
  prompt("leaders", "culture", "Name someone who has been Pakistan's president or prime minister", {
    gems: [
      ["I. I. Chundrigar|chundrigar|ii chundrigar|ibrahim ismail chundrigar", "Prime minister for about two months in 1957. Karachi gave him a much longer-lasting road."],
      ["Moeenuddin Ahmad Qureshi|moeen qureshi|moin qureshi|moeenuddin qureshi", "The former World Bank vice president was flown in as caretaker PM in 1993."],
    ],
    traps: [
      ["Establishment|the establishment|khalai makhlooq|aliens", "We didn't hear that. You didn't type that."],
      ["Quaid-e-Azam|jinnah|muhammad ali jinnah|quaid", "Governor-General, actually. The whole country will forgive you."],
      ["My chacha|every uncle|chacha|my dad|abbu", "Has solved the economy at every dinner since 1998."],
    ],
    chai: "Imran Khan|imran; Nawaz Sharif|nawaz|mian nawaz sharif; Shehbaz Sharif|shahbaz sharif|shehbaz; Benazir Bhutto|benazir|bb; Asif Ali Zardari|zardari|asif zardari; Zulfikar Ali Bhutto|bhutto|zulfiqar ali bhutto|zab; Pervez Musharraf|musharraf|general musharraf",
    galli: "Liaquat Ali Khan|liaqat ali khan|liaquat; Ayub Khan|general ayub|field marshal ayub khan; Zia-ul-Haq|zia|general zia|zia ul haq; Yahya Khan|general yahya; Yousaf Raza Gillani|gillani|yousuf raza gilani|gilani; Shahid Khaqan Abbasi|khaqan abbasi; Arif Alvi; Mamnoon Hussain; Raja Pervaiz Ashraf|raja pervez ashraf|raja rental; Anwaar-ul-Haq Kakar|anwar ul haq kakar|kakar",
    hidden: "Shaukat Aziz; Zafarullah Khan Jamali|zafarullah jamali|jamali; Chaudhry Shujaat Hussain|chaudhry shujaat|ch shujaat; Muhammad Khan Junejo|junejo; Ghulam Ishaq Khan; Farooq Leghari|farooq ahmed leghari|leghari; Iskander Mirza|iskandar mirza; Khawaja Nazimuddin|khwaja nazimuddin|nazimuddin; Huseyn Shaheed Suhrawardy|suhrawardy|hussain shaheed suhrawardy; Rafiq Tarar|muhammad rafiq tarar; Feroz Khan Noon|firoz khan noon",
    summit: "Muhammad Ali Bogra|bogra|mohammad ali bogra; Chaudhry Muhammad Ali|chaudhri muhammad ali; Nurul Amin|noorul amin; Fazal Ilahi Chaudhry|fazal elahi chaudhry; Balakh Sher Mazari|balkh sher mazari; Ghulam Mustafa Jatoi; Malik Meraj Khalid|meraj khalid; Muhammad Mian Soomro|mian soomro; Mir Hazar Khan Khoso|hazar khan khoso; Nasirul Mulk|nasir ul mulk; Wasim Sajjad",
  }),
  prompt("eid", "culture", "Name something Pakistanis do on Eid", {
    open: true,
    gems: [
      ["Egg fighting|egg fight|egg jang|anday larana|tokhm jangi|haggay", "In parts of KP and Balochistan, people knock dyed boiled eggs together. Last shell standing wins."],
      ["Visit the graveyard|graveyard|qabristan|graves|cemetery", "Many families go straight from Eid prayers to say salaam to those who aren't at the table."],
    ],
    traps: [
      ["Argue about the moon|moon sighting|ruet e hilal|chand|popalzai|two eids", "Peshawar finished celebrating yesterday."],
      ["Diet|exercise|gym|lose weight", "Bold of you to write this next to the sheer khurma."],
      ["Work|office|study|homework", "Straight to the group chat with this one."],
    ],
    chai: "Eid Prayer|namaz|prayer|pray|eid namaz; Eat|eating|food; Eidi|give eidi|collect eidi|money; New Clothes|wear new clothes|dress up|kapray; Meet Family|relatives|visit relatives|family|visit family; Sheer Khurma|seviyan|sewaiyan|sheer khorma; Sacrifice|qurbani|slaughter|bakra|goat",
    galli: "Mehndi|henna; Sleep|sleeping|nap; Hug|hugging|gale milna|three hugs|gale; Say Eid Mubarak|eid mubarak|greet|greetings; Bangles|churiyan|choori; BBQ|barbecue|bar b q|bbq party; Selfies|photos|pictures|take photos; Give Meat|distribute meat|gosht distribute|share meat|meat; Chaand Raat Shopping|shopping|chaand raat|chand raat; WhatsApp Forwards|whatsapp|send messages|text|forward messages; Give Charity|fitrana|zakat|charity|fitra|sadqa; Watch TV|movies|movie|eid shows|cinema; Eat Mithai|mithai|sweets|dessert|cake; Shower|ghusl|bath|nahana",
    hidden: "Go to the Park|park|jhoola|jhoolay|mela|funland|sea view|zoo; Iron Clothes|ironing|istri; Call Relatives Abroad|call|video call|phone calls; Clean the House|cleaning|clean; Host Guests|guests|mehman|mehmaan|dawat; Cook|cooking; Perfume|itr|attar; Takbeer|takbeerat|takbir; Chase the Butcher|qasai|butcher|kasai; Go Out with Friends|friends|hang out|dosto; Miss Family Abroad|video call home|miss home; Kaleji|eat kaleji|liver; Eat Out|restaurant|dinner out|ice cream; Kids Buy Toys|toys|toy gun|toy guns; Travel to the Village|gaon|village|travel|go home; Visit In-laws|in laws|susral|sasural|maika",
    summit: "Take the Animal for a Walk|walk the goat|walk the cow|decorate the cow|decorate goat; Store Meat in the Freezer|freezer|fridge; Haircut|salon|parlour|parlor|facial|barber; Tailor Fight|tailor|darzi; Count Eidi|count money|counting money; Send Trays to Neighbours|neighbours|neighbors|trays|plates; Aerial Firing|fireworks|firecrackers|patakhay; Wake Up Early|wake up|fajr; Make Dua|dua|forgive|forgiveness|ask forgiveness; Dates Before Prayer|dates|khajoor|eat dates; Paya Cleaning|paye|siri paye; Joyride|bike ride|wheelie|one wheeling|drive; Camel Rides|camel|horse ride|oont; Watch Animals Escape|cow runs away|cow escapes|cow; Board Games|ludo|cards|cricket; Post on Instagram|instagram|status|reels|stories; Collect Hides|hide|khaal|khal|donate hides; Polish Shoes|shoes|new shoes; Stomach Ache|eno|overeat|digestive",
  }),
  prompt("films-pak", "culture", "Name a Pakistani film", {
    gems: [
      ["Jago Hua Savera|jago hua savera", "Faiz wrote it, East Pakistan's fishermen star in it, and Cannes screened the restored print in 2016."],
      ["International Gorillay|international guerillas|international gorilay", "The 1990 action film was first refused a certificate in Britain. Rushdie himself opposed the ban."],
    ],
    traps: [
      ["My cousin's wedding video|wedding video|shaadi ki movie|shadi ki movie", "Four hours, 31 songs, one aunty eating in slow motion."],
      ["Titanic|sholay|ddlj|avengers", "The door had space. The script had a khala who said no."],
      ["CCTV footage|cctv|dashcam", "Critically acclaimed on every WhatsApp group."],
    ],
    chai: "The Legend of Maula Jatt|legend of maula jatt|maula jatt; Punjab Nahi Jaungi|pnj; Jawani Phir Nahi Ani|jpna; Bol; Khuda Kay Liye|khuda ke liye|khuda k liye; Waar; Teefa in Trouble; Joyland",
    galli: "Actor in Law; Na Maloom Afraad|namaloom afraad; Ho Mann Jahaan|ho man jahan; Cake; Load Wedding; Donkey King|the donkey king; Parwaaz Hai Junoon|parwaz hai junoon; Bin Roye; Baaji|baji; London Nahi Jaunga; Quaid-e-Azam Zindabad|quaid e azam zindabad; Superstar; Laal Kabootar|lal kabootar; Janaan; Wrong No.|wrong number|wrong no; Karachi Se Lahore; 3 Bahadur|teen bahadur|3 bahadur; Zindagi Tamasha; Dukhtar; Chupan Chupai; Verna; Love Guru",
    hidden: "Moor; Manto; Aina; Armaan; Heer Ranjha; Choorian|churiyan; Jeeva; Khamosh Pani|silent waters; Ramchand Pakistani; Zinda Bhaag; Main Hoon Shahid Afridi; Chambaili; Shah; Jalaibee|jalaibi; Mah e Mir|mah-e-mir; Halla Gulla; Bachaana; Dobara Phir Se; Mehrunisa V Lub U|mehrunisa v lub you; Kamli; In Flames; Allahyar and the Legend of Markhor|allahyar; Tick Tock; The Glassworker|glassworker; Kahay Dil Jidhar; Ghabrana Nahi Hai; Parde Mein Rehne Do; Parey Hut Love; Heer Maan Ja; Ready Steady No; Motorcycle Girl; Umro Ayyar|umro ayyar a new beginning; Na Baligh Afraad; Abhi; Deemak; Yeh Dil Aap Ka Huwa|yeh dil aapka hua; Khulay Aasman Ke Neechay; Larki Panjaban; Nikah; Sangam; Inteha; Dehleez; Majajan; Bhai Log; Operation 021; Saya e Khuda e Zuljalal; Project Ghazi; Sherdil; Azaadi; Rangreza; Arth 2; Balu Mahi; Lahore Se Aagey; Yalghaar",
    summit: "Teri Yaad; Dosti; Koel; Intezar; Anarkali; Chakori; Yakke Wali; Dulla Bhatti; Kartar Singh; Saheli; Shaheed; Gulnar; Neend; Chandni; Bandish; Naila; Lakhon Mein Aik|lakhon mein ek; Zarqa; Umrao Jaan Ada; Neela Parbat; Mera Naam Hai Mohabbat; Zinda Laash; Wehshi Jatt; Sher Khan; Chan Wariyam; Yeh Aman; Clerk; Aag Ka Darya; Banarsi Thug; Bobby; Insaniyat; Dil Lagi; Shama; Quatil; Saathi Hai Kahan; Mian Biwi Razi; Hero; Munda Bigra Jaye; Sargam; Deewane Tere Pyar Ke; Ghar Kab Aao Gay; Mujhe Chand Chahiye; Tere Pyar Mein; Salakhain; Slackistan; Good Morning Karachi; Hijrat; Devar Bhabhi|dewar bhabi; Hamraz|hamraaz; Tehzeeb; Talash; Sharafat; Subah Ka Tara; Bagh-e-Jinnah; The Blood of Hussain|blood of hussain; Aag Lagay Basti Mein; Money Back Guarantee; Neelofar; Chhalawa; Jawani Phir Nahi Ani 2; Na Maloom Afraad 2; Wrong No. 2|wrong number 2; Gol Gappay; Babylicious; Daadal; Zarrar; Taxali Gate; Nayab; Wakhri; Kattar Karachi; Chakkar; Sorry A Love Story; Rehbra; Kaaf Kangana; Sacch; Durj; Baaghi",
  }),
  prompt("srk-films", "culture", "Name a film starring Shah Rukh Khan", {
    gems: [
      ["Maya Memsaab|maya memsahab", "A dreamy Bollywood take on Madame Bovary from the early, chaos-era SRK."],
      ["Kabhi Haan Kabhi Naa|kabhi haan kabhi na", "He plays a lovable loser, and has called it one of his favourite films."],
    ],
    traps: [
      ["Bajrangi Bhaijaan|partner|dangal|3 idiots", "Wrong Khan, or not even a Khan. The cable-wala is disappointed."],
      ["My shaadi video|my wedding|my wedding video", "You did the arms-open pose. We all saw it."],
      ["Every train scene|train|palat|arms open pose", "Palat. Palat. Palat. Fine, take the points."],
    ],
    chai: "Dilwale Dulhania Le Jayenge|ddlj|dilwale dulhania; Kuch Kuch Hota Hai|kkhh; Kabhi Khushi Kabhie Gham|k3g|kabhi khushi kabhi gham; Devdas; Kal Ho Naa Ho|kal ho na ho|khnh; Om Shanti Om; Pathaan|pathan; Jawan; Chennai Express; King",
    galli: "Don|don 2; Main Hoon Na; Veer-Zaara|veer zaara|veer zara; My Name Is Khan; Chak De India|chak de; Baazigar|bazigar; Darr; Dil To Pagal Hai; Raees; Happy New Year; Jab Tak Hai Jaan; Rab Ne Bana Di Jodi; Swades; Mohabbatein; Dear Zindagi; Dilwale; Karan Arjun; Dunki; Ra.One|ra one|raone; Pardes",
    hidden: "Dil Se; Josh; Baadshah|badshah; Fan; Zero; Jab Harry Met Sejal; Chalte Chalte; Kabhi Alvida Naa Kehna|kabhi alvida na kehna|kank; Yes Boss; Koyla; Deewana; Phir Bhi Dil Hai Hindustani; Duplicate; Raju Ban Gaya Gentleman; Hum Tumhare Hain Sanam; Billu|billu barber; Asoka|ashoka",
    summit: "Anjaam; Paheli; Chamatkar; Trimurti; Guddu; Ram Jaane; One 2 Ka 4; Oh Darling Yeh Hai India|oh darling yeh hai india; English Babu Desi Mem; Zamana Deewana; Army; Dil Aashna Hai; King Uncle; Chaahat|chahat; Hey Ram; Shakti|shakti the power; Yeh Lamhe Judaai Ke; In Which Annie Gives It Those Ones; Idiot|ahamaq; Gudgudee; Har Dil Jo Pyar Karega; Bhoothnath; Ae Dil Hai Mushkil; Luck by Chance; Tubelight; Laal Singh Chaddha; Brahmastra; Tiger 3; Kuch Meetha Ho Jaye; Silsilay; Heyy Babyy; Shaurya; Dulha Mil Gaya; Bombay Talkies; Krazzy 4",
  }),
  prompt("brands-pak", "culture", "Name a Pakistani brand or company", {
    gems: [
      ["Servis|service|service shoes|servis shoes", "Three young graduates started it in a small Gowalmandi flat, making mosquito nets before shoes."],
      ["Naurus|nauras", "If you grew up in the 80s or 90s, this was the other red sherbet on the iftar table."],
    ],
    traps: [
      ["Adidas from Landa|landa bazaar|landa|first copy|abibas|master copy", "Four stripes. Better value."],
      ["Unilever|nestle|nestlé|coca cola|pepsi", "Feels local. Pays foreign shareholders."],
      ["Uncle's construction business|property dealer|uncle's business", "Registered in 1994, office is a Corolla."],
    ],
    chai: "Khaadi|khadi; Shan|shan foods|shan masala; National|national foods; Jazz|mobilink; HBL|habib bank; PIA|pakistan international airlines; Tapal|tapal danedar; J.|j dot|junaid jamshed|j",
    galli: "Gul Ahmed; Easypaisa; JazzCash|jazz cash; Borjan; Engro; Outfitters; Sapphire; Alkaram|al karam; Bonanza Satrangi|bonanza; Nishat|nishat linen; PSO|pakistan state oil; Olpers|olper's; Ufone; Meezan Bank|meezan; UBL|united bank; MCB; K-Electric|k electric|ke; Hamdard|rooh afza; EBM|english biscuit manufacturers|peek freans; PTCL; Dalda; Maria B; Edenrobe|eden robe; Limelight; Breakout; Bank Alfalah|alfalah; Zong; Lucky Cement; Cheezious; Savour Foods|savour; Bykea; Daraz",
    hidden: "Interwood; Ideas; Packages|packages limited; Fauji Fertilizer|ffc|fauji; Mitchell's|mitchells; Ahmed Foods; Shezan; Pakola; Dawlance; PEL; Orient; Waves; Atlas Honda; Millat Tractors|millat; Super Asia; Bareeze|bareezé; Generation; Ethnic|outfitters ethnic|ethnic by outfitters; Sana Safinaz; Asim Jofa; HSY; Stylo; Ndure; Metro Shoes; Insignia; Imtiaz|imtiaz super market; Al-Fatah|al fatah; Naheed; Gourmet|gourmet foods|gourmet bakery; Tehzeeb Bakers|tehzeeb; Layers; Rahat Bakers|rahat bakery; Nirala|nirala sweets; Vital Tea|vital; Mezan|mezan oil; Sufi|sufi oil; Habib Oil|habib cooking oil; Bisconni; LU Continental|continental biscuits; Candyland; Hilal|hilal foods; Ding Dong|ding dong bubble gum; Kolson; Shoop; Tullo; Adam's|adams|adams milk; Nurpur; Dairy Omung|omung; Askari Bank|askari; Faysal Bank|faysal; Bank Al Habib; Sadapay; Nayapay; Airblue; SereneAir|serene air; AirSial; Fly Jinnah; TCS; Leopards|leopards courier; M&P; Airlift; Bahria Town; Geo|geo tv; ARY; Hum TV|hum",
    summit: "Descon; Nishat Mills; Crescent|crescent textile; Kohinoor|kohinoor mills; Systems Limited|systems ltd; NetSol; TRG; 10Pearls; Arbisoft; Ferozsons; Getz|getz pharma; Searle Pakistan|searle; Sami Pharma|sami; Martin Dow; Hilton Pharma; Qarshi|johar joshanda|qarshi johar joshanda; Treet; Dewan|dewan motors; Ghandhara; Master|master molty foam|molty foam|moltyfoam; Diamond Foam|diamond supreme foam; Royal Fan|royal fans; Pak Fan|pakfan; GFC|gfc fan|gfc fans; Khurshid Fans|khurshid fan; Sonex; Boss|boss furniture; Habitt; Master Tiles|shabbir tiles; Dollar Stationery|dollar; Piano Pens|piano; Deer Pencils|deer; Picasso Pens|picasso; Forward Sports; CA Sports|ca; Malik Sports|mb malik|malik; Ihsan; Bestway Cement|bestway; DG Khan Cement|dg cement; Fecto; Maple Leaf Cement; Sui Northern|sngpl|sui gas|ssgc; OGDCL; Hascol; Attock Petroleum|attock; Cakes and Bakes|cakes & bakes; Bundu Khan; Student Biryani; Kababjees; Optp|o p t p|one potato two potato; Howdy; Johnny & Jugnu|johnny and jugnu|j&j; Ranchers; Butt Karahi; Peshawari Ice Cream; Igloo; Hico; Saeed Ghani; Medicam; Golden Pearl; Hemani; Chen One|chenone; Kayseria; Charcoal; Cougar; Oxford|oxford knitwear; Bonanza Garments; Zellbury; Beechtree; So Kamal; Warda; Cross Stitch; Zeen; Mausummery; Almirah; Amir Adnan; Republic",
  }),
  prompt("instruments", "culture", "Name a musical instrument", {
    gems: [
      ["Rubab|rabab|robab", "The lute of the Pashtun hujra, carved from a single block of mulberry wood."],
      ["Alghoza|algoza|alghozay", "Sindh's double flute: the player breathes in a circle so the melody and drone never stop."],
    ],
    traps: [
      ["Ghara and spoon|spoon|spoons|desk|school desk|bench", "Every backbencher's first drum kit."],
      ["Rickshaw horn|horn|pressure horn|musical horn", "La Cucaracha at 2am. Virtuoso."],
      ["My nerves|nerves|patience", "Played daily by toddlers and customer support."],
    ],
    chai: "Guitar|electric guitar; Piano; Drums|drum|drum kit; Tabla; Violin; Flute|bansuri; Dhol|dholak|dholki",
    galli: "Sitar; Harmonium; Saxophone; Trumpet; Keyboard; Cello; Bass Guitar|bass; Harp; Shehnai|shehnayi; Clarinet; Ukulele; Harmonica|mouth organ; Accordion; Tambourine|daf|duff; Trombone; Triangle; Xylophone; Bagpipes|bagpipe; Synthesizer|synth; Cymbals|cymbal; Recorder",
    hidden: "Banjo; Mandolin; Sarangi; Sarod; Santoor; Oud; Ektara|iktara|tumbi; Matka|ghatam|ghara; Oboe; Tuba; French Horn; Bongo|bongos; Congas|conga; Viola; Double Bass; Piccolo; Organ|pipe organ; Maracas; Chimta; Bassoon; Tanpura|tambura; Been|pungi|snake charmer flute; Ghungroo; Djembe; Castanets; Kazoo; Lute; Didgeridoo; Timpani; Snare Drum|snare; Bugle",
    summit: "Benju|bulbul tarang; Yaktaro; Suroz|sorud; Chitrali Sitar; Dilruba; Esraj; Naqqara|nagara; Damaru; Mridangam; Veena; Surbahar; Jaltarang|jal tarang; Khartal|kartal; Manjeera; Dafli; Zither; Balalaika; Bouzouki; Lyre; Theremin; Glockenspiel; Marimba; Vibraphone; Celesta; Harpsichord; Clavichord; Koto; Shamisen; Erhu; Pipa; Guzheng; Kalimba|mbira|thumb piano; Kora; Balafon; Steelpan|steel drum; Cajon; Concertina; Cor Anglais|english horn; Euphonium; Flugelhorn; Cornet; Sousaphone; Ocarina; Pan Pipes|pan flute; Ney|nay; Qanun; Saz|baglama; Santur; Darbuka|darbouka; Hang|handpan; Cowbell; Gong; Melodica; Vuvuzela; Hurdy-gurdy|hurdy gurdy; Dulcimer; Sarinda; Tutari; Surna|zurna; Dambura|dutar|dotara; Baritone Horn",
  }),
];
