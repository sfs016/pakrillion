import "server-only";
import { prompt } from "./build";

export const place = [
  prompt("gt-road", "place", "Name a city or town on the Grand Trunk Road", {
    gems: [
      ["Sonargaon|sonar gaon", "Sher Shah Suri's 16th-century road ran all the way to this old Bengali capital, now in Bangladesh."],
      ["Landi Kotal|landikotal|torkham", "The last stop before the Khyber Pass drops to the Afghan border at Torkham."],
    ],
    traps: [
      ["Traffic Jam|traffic|jam|trucks", "A permanent settlement with its own economy."],
      ["Karachi|khi", "Wrong highway. Karachi says it's the road's fault for not coming."],
      ["Truck Hotel|dhaba|truck adda|driver hotel", "Population: 40 drivers, one legendary daal."],
    ],
    chai: "Lahore|lhr; Rawalpindi|pindi; Peshawar; Islamabad; Gujranwala|gujranwalla",
    galli: "Jhelum; Gujrat; Delhi|new delhi; Amritsar; Attock; Nowshera; Wazirabad; Kharian; Kabul; Lala Musa|lalamusa; Muridke; Taxila; Dina; Gujar Khan|gujjar khan; Wah|wah cantt",
    hidden: "Kolkata|calcutta; Agra; Ludhiana; Jalandhar|jullundur; Ambala; Kanpur|cawnpore; Varanasi|banaras|benares; Allahabad|prayagraj; Hassan Abdal|hasanabdal|hasan abdal; Sohawa; Kamoke|kamoki; Mandra; Rawat; Sarai Alamgir; Jalalabad; Chittagong|chattogram; Dhaka; Panipat; Karnal; Aligarh; Wagah|wagha; Gakhar|ghakhar|ghakkar; Akora Khattak|akora; Pabbi; Patna",
    summit: "Jahangira; Sasaram; Aurangabad Bihar|aurangabad; Asansol; Durgapur; Bardhaman|burdwan; Dhanbad; Kurukshetra; Phagwara; Khanna; Sirhind; Rajpura; Etawah; Ghaziabad; Sonipat|sonepat; Howrah; Sadhoke; Eminabad|aimanabad; Rahwali; Khairabad|khairabad kund; Mathura; Firozabad; Khurja; Fatehpur; Kannauj; Jamrud; Mughalsarai; Gaya|bodh gaya; Comilla|cumilla; Domeli; Tarnol|tarnaul; Sangjani; Atari|attari; Beas; Shahdara; Burhan; Kala Shah Kaku",
  }),
  prompt("peaks-7000", "place", "Name a mountain over 7,000m in Gilgit-Baltistan", {
    gems: [
      ["Muztagh Tower|mustagh tower|muztagh", "A 1909 Sella photo made it look unclimbable. In 1956, two rival teams climbed it within days."],
      ["Link Sar", "It turned climbers back for decades, until a team finally reached the summit in 2019."],
    ],
    traps: [
      ["Tirich Mir|trich mir|terich mir", "Over 7,000m, yes. In Gilgit-Baltistan? Chitral would like a word."],
      ["My electricity bill|electricity bill|bijli ka bill|bill", "Higher than K2 and only going up."],
      ["Mount Everest|everest", "Tall enough. Wrong country, wrong range, wrong WhatsApp group."],
    ],
    chai: "K2|k 2|chogori|godwin austen|mount godwin austen; Nanga Parbat|killer mountain|nangaparbat; Rakaposhi; Broad Peak; Gasherbrum I|hidden peak|gasherbrum 1|g1|gasherbrum",
    galli: "Gasherbrum II|gasherbrum 2|g2; Masherbrum|k1; Gasherbrum IV|gasherbrum 4|g4; Gasherbrum III|gasherbrum 3|g3; Diran|diran peak; Ultar Sar|ultar|ultar peak; Passu Sar|passu|passu peak; Spantik|golden peak; Batura Sar|batura",
    hidden: "Distaghil Sar|disteghil sar|distaghil; Shispare|shispar|shispare sar; Haramosh|haramosh peak; Chogolisa|bride peak; Saltoro Kangri; Baltoro Kangri|golden throne; Malubiting; Khunyang Chhish|kunyang chhish|kunyang kish|khinyang chhish; Trivor|trivor sar; Kanjut Sar; Gasherbrum V|gasherbrum 5|g5",
    summit: "Momhil Sar; Skyang Kangri|staircase peak; Sia Kangri; Yukshin Gardan Sar|yukshin gardan; Pumari Chhish|pumari chhish south; Skil Brum|skilbrum; K12|k 12; Sherpi Kangri; Summa Ri; Savoia Kangri; Lupghar Sar; Yutmaru Sar; Bojohagur Duanasir|bojohagur; Ghent Kangri|mount ghent; Praqpa Kangri; Kampire Dior; Hachindar Chhish; Urdok|urdok i; Pamiri Sar",
  }),
  prompt("pak-cities", "place", "Name a city or town in Pakistan", {
    gems: [
      ["Khaplu|khaplo", "Baltistan's old royal seat, where the Raja's wooden palace is now a hotel you can sleep in."],
      ["Nagarparkar|nagar parkar", "Pink granite hills and centuries-old Jain temples at the far edge of the Thar desert."],
    ],
    traps: [
      ["London|bradford|birmingham", "Emotionally, yes. NADRA says no."],
      ["Dubai|sharjah", "Half your cousins live there, but it's still a visa."],
      ["Bahria Town|dha|defence", "Has its own Eiffel Tower and guards. Still not a city."],
    ],
    chai: "Karachi|khi; Lahore|lhr; Islamabad|isb; Rawalpindi|pindi; Peshawar; Quetta; Multan; Faisalabad|lyallpur",
    galli: "Hyderabad; Sialkot; Gujranwala; Murree; Abbottabad; Bahawalpur; Sargodha; Sukkur; Gilgit; Skardu; Gwadar; Larkana; Gujrat; Jhelum; Mardan; Sahiwal|montgomery; Swat|mingora|saidu sharif; Okara; Kasur|qasur; Rahim Yar Khan|ryk; Dera Ghazi Khan|dg khan|dgk; Dera Ismail Khan|di khan|dik; Muzaffarabad; Mirpur|new mirpur; Hunza|karimabad; Chitral; Jhang",
    hidden: "Nawabshah|shaheed benazirabad; Mirpur Khas|mirpurkhas; Sheikhupura|shekhupura; Chiniot; Wah|wah cantt; Taxila; Attock|campbellpur; Kohat; Bannu; Mianwali; Chakwal; Muridke; Khanewal; Vihari; Pakpattan|pakpattan sharif; Burewala; Hafizabad; Mandi Bahauddin; Jacobabad; Khairpur; Shikarpur; Thatta; Badin; Khuzdar; Turbat; Chaman; Ziarat; Mansehra; Haripur; Swabi; Nowshera; Charsadda; Muzaffargarh; Bahawalnagar; Kotli; Rawalakot|rawala kot; Bagh; Naran; Nathia Gali|nathiagali; Narowal; Toba Tek Singh|toba; Layyah; Bhakkar; Lodhran; Rajanpur; Dadu; Tando Adam; Tando Allahyar; Jamshoro; Kotri; Gojra; Daska; Wazirabad; Kharian; Lala Musa; Gujar Khan; Sadiqabad; Khanpur; Parachinar; Balakot; Nankana Sahib; Kamalia; Khushab; Raiwind",
    summit: "Jaranwala; Kot Addu; Chishtian; Ahmadpur East; Arifwala; Chichawatni; Hasilpur; Mian Channu|mian channun; Depalpur|dipalpur; Pattoki; Shakargarh; Sambrial; Kandhkot; Kashmore|kashmor; Ghotki; Moro; Sanghar; Umerkot|umarkot; Mithi; Hala; Sehwan|sehwan sharif; Rohri; Matli; Tando Muhammad Khan; Shahdadkot; Shahdadpur; Qambar|kambar; Pano Aqil; Sibi; Zhob; Loralai; Kalat; Mastung; Nushki; Pasni; Ormara; Jiwani; Panjgur; Dalbandin; Hub; Uthal; Bela|lasbela; Dera Bugti; Kohlu; Pishin; Kharan; Awaran; Gandava; Harnai; Barkhan; Taftan; Dera Murad Jamali; Dera Allahyar; Usta Muhammad; Hangu; Karak; Tank; Lakki Marwat; Batkhela; Timergara|timargara; Dir|upper dir; Alpuri; Daggar; Battagram|batagram; Dasu; Besham; Havelian; Topi; Pabbi; Landi Kotal; Miranshah|miran shah; Wana; Chilas; Astore; Gahkuch|gakuch; Khewra; Kallar Kahar; Pind Dadan Khan; Talagang; Bhera; Bhalwal; Kundian; Kalabagh; Isakhel; Jampur; Taunsa|taunsa sharif; Alipur; Uch Sharif|uch|uch shareef; Yazman; Fort Abbas; Haroonabad|harunabad; Minchinabad|minchianabad; Mailsi; Kabirwala; Shujabad|shujaabad; Jalalpur Pirwala; Kahror Pakka; Dunyapur; Renala Khurd; Haveli Lakha; Chunian; Phool Nagar|bhai pheru; Sangla Hill; Pasrur; Zafarwal; Chawinda; Kamoke|kamoki; Eminabad; Dinga; Phalia; Malakwal; Sarai Alamgir; Sohawa; Dina; Kahuta; Kotli Sattian; Fateh Jang; Hassan Abdal; Hazro; Jand; Pindi Gheb; Kamra; Risalpur; Takht Bhai|takht-i-bahi; Kalam; Bahrain; Madyan; Malam Jabba; Athmuqam; Sharda; Bhimbar; Dudyal|dadyal; Hattian Bala; Gambat; Ranipur; Mehrabpur; Naushahro Feroze; Sakrand; Bhit Shah; Matiari; Digri; Kunri; Diplo; Islamkot; Gharo; Keti Bandar; Ratodero; Garhi Khuda Bakhsh|garhi khuda baksh; Johi; Mehar; Thul; Daharki; Mirpur Mathelo; Ubauro; Tandlianwala; Samundri; Chak Jhumra; Shorkot; Ahmadpur Sial; Pir Mahal; Pindi Bhattian; Kot Radha Kishan; Ayubia; Changla Gali; Gulmit; Sost|sust; Passu; Shigar",
  }),
  prompt("historic-pak", "place", "Name a historical site or monument in Pakistan", {
    gems: [
      ["Katas Raj Temples|katas raj|katasraj", "Legend says the pool here formed from a tear Shiva shed for Sati."],
      ["Chaukhandi Tombs|chaukhandi|chowkandi|chaukundi tombs", "Sandstone graves near Karachi carved with jewellery for women and horsemen for warriors."],
    ],
    traps: [
      ["The Metro Bus|metro bus|metro|orange line", "Future archaeologists will have questions."],
      ["Shahid Afridi's career|afridi|afridi's retirement|afridi retirement", "Declared a ruin, then reopened to the public. Repeatedly."],
      ["PTCL phone|ptcl|landline|ptcl landline", "Preserved in every drawing room. Do not touch."],
    ],
    chai: "Badshahi Mosque|badshahi masjid; Minar-e-Pakistan|minar e pakistan|minar; Lahore Fort|shahi qila; Mohenjo-daro|mohenjo daro|moenjodaro|mohenjodaro; Quaid's Mazar|mazar e quaid|mazar-e-quaid|quaid e azam mazar|jinnah mausoleum",
    galli: "Shalimar Gardens|shalamar gardens|shalimar bagh|shalamar; Harappa; Taxila; Faisal Mosque|faisal masjid; Rohtas Fort|qila rohtas; Wazir Khan Mosque|masjid wazir khan; Derawar Fort|qila derawar; Makli|makli necropolis|makli graveyard; Allama Iqbal's Tomb|iqbal tomb|mazar e iqbal; Baltit Fort; Hiran Minar; Data Darbar; Mohatta Palace; Jahangir's Tomb|jahangir tomb|maqbara jahangir; Khewra Salt Mine|khewra",
    hidden: "Altit Fort; Takht-i-Bahi|takht bhai|takht i bahi; Noor Mahal; Frere Hall; Quaid-e-Azam Residency|ziarat residency; Ranikot Fort|ranikot; Tomb of Noor Jahan|noor jahan tomb|noor jahan's tomb; Shah Jahan Mosque|shah jahan mosque thatta|thatta mosque; Kot Diji Fort|kot diji; Empress Market; Clock Tower Faisalabad|ghanta ghar|clock tower|faisalabad clock tower; Kartarpur|gurdwara darbar sahib|kartarpur sahib; Nankana Sahib|gurdwara janam asthan; Tomb of Shah Rukn-e-Alam|shah rukn e alam|rukn e alam; Attock Fort; Bala Hisar Fort|bala hisar; Tomb of Anarkali|anarkali tomb; Sheesh Mahal; Islamia College|islamia college peshawar; Khyber Pass|bab e khyber|bab-e-khyber; Lahore Museum; Pakistan Monument",
    summit: "Mehrgarh; Umerkot Fort|umarkot fort; Shigar Fort|fong khar; Khaplu Palace|khaplu fort; Faiz Mahal; Begum Shahi Mosque|maryam zamani mosque; Sadiq Garh Palace; Chauburji; Dai Anga Mosque|dai anga; Hazuri Bagh; Asif Khan's Tomb|asif khan tomb; Sirkap; Dharmarajika; Jaulian; Butkara|butkara stupa; Sheikhupura Fort; Bibi Jawindi's Tomb|bibi jawindi|uch sharif; Mian Mir's Tomb|mian mir; Ali Mardan Khan's Tomb|ali mardan khan; Gurdwara Panja Sahib|panja sahib; Pakka Qila|hyderabad fort; Lansdowne Bridge; Naulakha Pavilion|naulakha; Kos Minar; Manora Lighthouse|manora; Rehman Dheri; Nandana Fort|nandana; Shahi Hammam|wazir khan hammam; Tomb of Qutb-ud-din Aibak|qutbuddin aibak tomb|aibak tomb; Khudabad Mosque; Malot Temple|malot; Gorakhnath Temple|gor khatri; Merewether Tower|merewether clock tower; Bhanbhore|banbhore; Pharwala Fort; Mahabat Khan Mosque|masjid mahabat khan; Sethi House|sethi mohalla; Tilla Jogian; Rawat Fort; Skardu Fort|kharpocho|kharpocho fort; Bhong Mosque|bhong masjid; Haveli of Nau Nihal Singh|nau nihal singh haveli",
  }),
  prompt("nature-pak", "place", "Name a lake, valley or mountain pass in Pakistan", {
    gems: [
      ["Karambar Lake|karomber lake|qurumbar|karambar|qurumber lake", "The water sits at 4,272 metres. That's higher than the summit of the Eiger."],
      ["Moola Chotok|mula chotok|moola", "A hidden turquoise gorge near Khuzdar that proves Balochistan has been keeping secrets."],
    ],
    traps: [
      ["The pothole on my street|pothole|khadda|my street", "Seasonal lake. Boating from July."],
      ["Drawing Room Pass|free pass|gate pass|hall pass", "Only valid if signed by the chowkidar."],
      ["Silicon Valley", "The LUMS graduates are working on it."],
    ],
    chai: "Hunza|hunza valley; Swat|swat valley; Saif-ul-Malook|saiful malook|saif ul malook|lake saif ul malook|saiful muluk; Neelum Valley|neelum|neelam valley; Khyber Pass|khyber; Attabad Lake|attabad; Naran|kaghan|kaghan valley|naran kaghan",
    galli: "Khunjerab Pass|khunjerab|khunjrab; Babusar Pass|babusar top|babusar; Shangrila Lake|lower kachura lake|shangrila; Upper Kachura Lake|kachura lake|kachura; Satpara Lake|satpara|sadpara lake; Kalash Valley|kalash|kailash valley; Rawal Lake|rawal dam; Kumrat Valley|kumrat; Mahodand Lake|mahodand; Rama Lake|rama meadows; Keenjhar Lake|kalri lake|keenjhar; Manchar Lake|manchar; Skardu|skardu valley; Lowari Pass|lowari|lowari top; Ansoo Lake|lake ansoo; Ratti Gali Lake|ratti gali; Lulusar Lake|lulusar; Fairy Meadows",
    hidden: "Shandur Pass|shandur; Deosai|deosai plains; Sheosar Lake|sheosar; Phander Lake|phander|phander valley; Bolan Pass|bolan; Borith Lake|borith; Hanna Lake|hanna urak; Shigar Valley|shigar; Astore Valley|astore; Nagar Valley|nagar; Chitral Valley|chitral; Soon Valley|soon sakesar|soan valley; Uchali Lake|uchhali lake; Leepa Valley|leepa; Dudipatsar Lake|dudipatsar; Khabikki Lake|khabeki lake|khabbaki lake; Banjosa Lake|banjosa; Haleji Lake|haleji; Yasin Valley|yasin; Ishkoman Valley|ishkoman; Gojal|gojal valley; Kallar Kahar Lake|kallar kahar; Khaplu Valley|khaplu; Quetta Valley|quetta; Kalam Valley|kalam; Tirah Valley|tirah; Malam Jabba; Naltar|naltar valley|naltar lake|naltar lakes; Kundol Lake|kundol",
    summit: "Chapursan Valley|chapursan|chipursan; Shimshal Valley|shimshal|shimshal pass; Hushe Valley|hushe; Rush Lake|rush phari; Chitta Katha Lake|chitta katha; Mintaka Pass|mintaka; Boroghil Pass|broghil|boroghil|broghil valley; Gondogoro La|gondogoro|gondoghoro; Hispar Pass|hispar; Jahaz Banda|katora lake; Kilik Pass|kilik; Shounter Pass|shounter|shounter lake; Dorah Pass|dorah; Gomal Pass|gomal; Khojak Pass|khojak; Ziarat Valley|ziarat; Baghsar Lake|baghsar; Saral Lake|saral; Bagrot Valley|bagrot; Burzil Pass|burzil; Basho Valley|basho; Hoper Valley|hopar|hoper; Tangir|darel|darel valley; Pir Chanasi; Kurram Valley|kurram; Peshawar Valley; Malakand Pass|malakand; Hingol; Siri Lake|siri paye; Pyala Lake|payala lake; Namal Lake|namal; Jahlar Lake|jhalar lake; Hadero Lake|hadiero lake; Drigh Lake; Gorakh Hill; Mastuj Valley|mastuj; Haramosh Valley|kutwal lake|haramosh; Biafo|snow lake",
  }),
  prompt("rivers", "place", "Name a famous river anywhere in the world", {
    pool: "endless",
    gems: [
      ["Hingol|hingol river", "Balochistan's longest river runs about 560 km and gives its name to Pakistan's famous coastal national park."],
      ["Shyok|shyok river", "This tributary of the Indus floods so fiercely that one theory translates its name as 'river of death'."],
    ],
    traps: [
      ["Leaking tap|nalka|the leaking tap", "Flowing since 2014. The plumber says kal pakka."],
      ["Denial|de nile", "Not just a river in Egypt. We know. We had to."],
      ["Ravi in January|nala lai|nullah lai|ganda nala", "We admire your optimism in calling that a river."],
    ],
    chai: "Indus|sindhu|darya e sindh|sindh; Nile; Amazon; Ganges|ganga; Ravi; Thames|river thames; Jhelum",
    galli: "Chenab; Sutlej; Mississippi; Yangtze|chang jiang; Euphrates|furat; Tigris|dajla; Kabul River|kabul; Danube; Rhine; Beas; Volga; Congo; Yamuna|jamuna; Hudson; Seine; Yellow River|huang he; Brahmaputra; Mekong; Swat River|swat; Jordan",
    hidden: "Neelum|neelam|kishanganga; Colorado; Missouri; Niger; Zambezi; Gilgit River|gilgit; Hunza River|hunza; Kunhar; Orinoco; Rio Grande; Tiber; Po; Loire; Elbe; Oder; Murray; Irrawaddy|ayeyarwady; Don; Dnieper; Orange River|orange; Limpopo; Ob; Lena; Yenisei; Potomac; Ohio; Columbia; Helmand; Amu Darya|oxus; Syr Darya|jaxartes; Kaveri|cauvery; Godavari; Narmada; Krishna; Tagus; Ebro; Shannon; Severn; Mersey; Clyde; Tyne",
    summit: "Zhob River|zhob; Gomal; Kurram; Soan|soan river|swan river; Panjkora; Poonch River|poonch; Shigar River|shigar; Hub River|hub; Dasht River|dasht; Haro|haro river; Malir|malir river; Lyari|lyari river; Karun; Amur; Ural; Mackenzie; Yukon; Vistula; Rhone; Garonne; Neva; Moskva; Vltava; Spree; Main; Moselle; Okavango; Volta; Senegal; Gambia; Parana; Paraguay; Uruguay; Madeira; Rio Negro; Magdalena; Salween; Chao Phraya; Red River; Pearl River; Han River|han; Darling; Snake River; Arkansas; Tennessee; Susquehanna; Delaware; Kunar; Hari River|hari rud; Arghandab; Barak; Teesta; Padma; Meghna; Luni; Tapti; Chambal; Gomti; Avon; Trent; Cam; Drina; Sava; Tisza; Dniester; Kura; Aras; Litani; Orontes; Blue Nile; White Nile; Ghizer|ghizer river; Astore River|astore",
  }),
  prompt("abad", "place", "Name a place whose name ends in -abad", {
    gems: [
      ["Ashkhabad|ashgabad", "Turkmenistan's capital hides an -abad: 'Ashkhabad' was its name in Soviet days."],
      ["Fatehabad", "Firoz Shah Tughlaq founded Haryana's Fatehabad in the 1350s and named it after his newborn son, Fateh Khan."],
    ],
    traps: [
      ["Zindabad|pakistan zindabad|zinda abad", "Not on a map, but population 240 million."],
      ["Khana-abad|khana abad|khana kharab", "What your mother calls your room before the insult lands."],
      ["Barbad|barbaad", "Two letters away and spiritually very close by."],
    ],
    chai: "Islamabad; Faisalabad; Hyderabad; Abbottabad|abbotabad; Muzaffarabad",
    galli: "Jacobabad; Ahmedabad|ahmadabad; Nazimabad|north nazimabad; Allahabad; Hafizabad; Sadiqabad; Wazirabad; Karimabad; Liaquatabad; Jalalabad; Aurangabad; Ghaziabad; Dhanbad|dhanabad; Faridabad; Firozabad|ferozabad",
    hidden: "Moradabad; Attabad; Nasirabad|naseerabad; Shahabad; Khurramabad; Farrukhabad; Harunabad|haroonabad; Murshidabad; Quaidabad; Ghulam Muhammad Abad; Secunderabad; Aliabad; Mansoorabad|mansurabad; Samanabad|samnabad; Azizabad; Shadabad; Sultanabad; Eminabad; Muslimabad; Mehmoodabad|mahmudabad; Saudabad; Jauharabad",
    summit: "Khorramabad; Najafabad; Eslamabad|eslamabad gharb; Mahabad; Dowlatabad|daulatabad; Adilabad; Nizamabad; Zaheerabad; Vikarabad; Mahbubabad; Osmanabad; Sikandarabad; Najibabad; Leninabad; Kirovabad; Stalinabad; Khanabad|khan abad; Asadabad; Faizabad; Khairabad; Mianabad; Mubarakabad; Usmanabad; Umarabad; Khalilabad; Ibrahimabad; Sharifabad; Rahimabad; Husainabad|hussainabad; Mustafabad; Jamalabad; Mominabad; Bahadurabad; Yusufabad; Azamabad; Akbarabad; Gulabad; Nooriabad|nooriabad|noriabad; Jafarabad|jaffarabad; Muradabad; Amirabad",
  }),
  prompt("murree-trip", "place", "Name something that happens on every trip to the northern areas", {
    open: true,
    gems: [
      ["A stranger offers chai and refuses payment|free chai|stranger invites|local invites|invited for chai", "Mountain hospitality: you'll leave with apricots, a phone number and a wedding invitation."],
      ["The KKH Closes From a Landslide|landslide|land sliding|landsliding|road closed|road block", "When the Karakoram Highway shuts, everyone gets out, brews tea and makes lifelong friends."],
    ],
    traps: [
      ["The plan actually works|everything goes to plan|plan works", "Beautiful fiction. The Goa plan sends its regards."],
      ["Someone proposes|proposal|someone gets engaged", "The mountains said yes. Both abbus are still reviewing."],
      ["Office Calls|office call|boss calls|work call", "'Bro just five minutes.' There is one signal bar and he found it."],
    ],
    chai: "Taking Photos|photos|pictures|selfie|selfies|photography; Vomiting|ulti|motion sickness|car sick|throwing up|carsick; Traffic Jam|traffic; Bonfire|bon fire|campfire; Drinking Chai|chai|tea; Eating|food|eating food|khana",
    galli: "No Signal|signal|signals|no network|network; Snow|snowfall|snow fight|snowball; Car Breaks Down|car breakdown|breakdown|car overheats|overheat|engine heat; Singing|songs|antakshari|gaane|music; Hiking|trekking|trek|hike; Tyre Puncture|puncture|flat tyre|flat tire|tyre burst; Boating|boat ride|boat; Getting Lost|lost|wrong turn; Fighting|arguments|argument|fight|larai; Jeep Ride|jeep; Playing Cards|cards|rung|ludo|mafia; Maggi or Pakoras|maggi|pakora|pakoras|noodles; Someone Cancels|cancel|someone backs out|last minute cancel; Camping|tent",
    hidden: "Horse Riding|horse|ghora; Buying Shawls|shawl|shopping|souvenirs|dry fruit; Someone Gets Sick|sick|fever|ill|stomach; Hotel Overcharges|overcharge|expensive hotel|hotel rates|bargaining|haggling; Falling|slipping|slip|someone falls|fall; Rain|barish|raining; Drone Video|drone|vlog|vlogging|reel|reels|tiktok; Budget Runs Out|money runs out|run out of money|out of money|over budget; Stargazing|stars|milky way; Fishing|trout|trout fish; Waking up Late|late start|leave late|waking late; Running out of Petrol|petrol|fuel; Phone Battery Dies|battery|charging|no electricity|electricity goes; Freezing|too cold|cold|cold water|no hot water",
    summit: "Altitude Sickness|altitude|headache|breathless; Police Checkpost|check post|checkpost|checkpoint|army checkpost|cnic check; Zip-lining|zipline|zip line|chairlift|chair lift|paragliding; Buying a Chitrali Cap|chitrali cap|pakol|hunza cap; Sunburn|tan|sun burn; Drinking Spring Water|spring water|chashma; Toilet Hunt|toilet|washroom|bathroom; Sleeping in the Car|sleep in the car|sleeping|sleep; Monkey Attack|monkey|monkeys|bandar; Stopping for Prayer|namaz|prayer|prayers; Splitting the Bill|splitwise|splitting|hisaab|hisab; Lost Luggage|forgot charger|forgot something|forgetting; Meeting a Biker Group|bikers|biker; Driver's Playlist|driver|attaullah|driver songs; Bridge Crossing|bridge|hussaini bridge|suspension bridge; Seeing a Marmot|marmot|bear|yak",
  }),
  prompt("asia-countries", "place", "Name a country in Asia", {
    gems: [
      ["Timor-Leste|east timor|timor leste", "Asia's youngest country became independent in 2002."],
      ["Brunei|brunei darussalam", "The sultan's palace has 1,788 rooms. Someone vacuums it."],
    ],
    traps: [
      ["Asia Cup", "Not a country, but wars have been politer."],
      ["Dubai", "Every uncle's favourite country. It's a city."],
      ["Australia", "They play in Asian football qualifiers, so we respect the confusion."],
    ],
    chai: "Pakistan; India|bharat; China; Japan; Bangladesh; Afghanistan; Sri Lanka",
    galli: "Saudi Arabia|ksa|saudia; Iran; Turkey|turkiye; UAE|united arab emirates|emirates; Nepal; Thailand; Malaysia; Indonesia; South Korea|korea; Singapore; Iraq; Qatar; North Korea; Vietnam; Palestine; Philippines; Kuwait; Syria",
    hidden: "Maldives; Oman; Bahrain; Yemen; Jordan; Lebanon; Myanmar|burma; Cambodia; Bhutan; Russia; Kazakhstan; Uzbekistan; Israel; Taiwan; Mongolia; Azerbaijan; Tajikistan; Turkmenistan",
    summit: "Kyrgyzstan|kirgizstan; Laos; Georgia; Armenia; Cyprus; Egypt",
  }),
  prompt("green-flags", "place", "Name a country with green on its flag", {
    gems: [
      ["Cyprus", "Look below the copper-coloured map: two green olive branches, a wish for peace."],
      ["Dominica", "Green field, and a sisserou parrot that gives the flag its rare splash of purple."],
    ],
    traps: [
      ["Greenland", "Red and white. The marketing department strikes again."],
      ["New Zealand|nz", "Greenest country alive. Forgot to tell the flag."],
      ["Shrek's swamp|shrek|swamp", "Recognised by no one. Respected by all."],
    ],
    chai: "Pakistan; India; Saudi Arabia|saudia|ksa; Bangladesh; Brazil; Italy; Ireland",
    galli: "Mexico; South Africa; UAE|united arab emirates|emirates; Iran; Nigeria; Palestine; Sri Lanka; Kuwait; Jordan; Portugal; Kenya; Jamaica; Hungary; Bulgaria; Algeria; Iraq; Afghanistan; Maldives; Syria",
    hidden: "Ghana; Cameroon; Senegal; Ivory Coast|cote d'ivoire|cote divoire; Ethiopia; Mali; Zimbabwe; Zambia; Sudan; Libya; Lebanon; Oman; Turkmenistan; Uzbekistan; Tajikistan; Azerbaijan; Myanmar|burma; Bolivia; Lithuania; Tanzania; Mozambique; Mauritania; Madagascar; Niger; Morocco; Belarus; Burundi; Rwanda; Namibia",
    summit: "Benin; Burkina Faso; Central African Republic|car; Comoros; Republic of the Congo|congo|congo brazzaville; Djibouti; Equatorial Guinea; Gabon; Gambia|the gambia; Grenada; Guinea; Guinea-Bissau|guinea bissau; Guyana; Malawi; Mauritius; Saint Kitts and Nevis|st kitts and nevis|st kitts|saint kitts; Sao Tome and Principe|sao tome; Seychelles; Sierra Leone; Solomon Islands; South Sudan; Suriname; Togo; Vanuatu; Belize; Ecuador; Fiji; Haiti; Eritrea; Dominican Republic; El Salvador; Nicaragua; Guatemala; Moldova; Montenegro; San Marino; Spain; Paraguay; Saint Vincent and the Grenadines|st vincent|saint vincent",
  }),
  prompt("capitals", "place", "Name a capital city", {
    gems: [
      ["Thimphu", "Bhutan's capital famously replaced its one traffic light with a police officer in white gloves."],
      ["Ngerulmud", "Palau's seat of government has so few residents that your baraat would outnumber it."],
    ],
    traps: [
      ["Lahore|karachi", "Capital of food, noise and opinions. Not of the country. (Karachi was, once.)"],
      ["New York|nyc|sydney|istanbul|dubai", "Everyone's first wrong answer since Class 5."],
      ["Capital Letters|capital letter|a|abc", "We're awarding points for lateral thinking and taking them back in spirit."],
    ],
    chai: "Islamabad; London; Paris; New Delhi|delhi; Washington|washington dc|dc; Tokyo; Beijing; Riyadh",
    galli: "Rome; Berlin; Madrid; Moscow; Dhaka; Kabul; Tehran; Ankara; Cairo; Canberra; Ottawa; Colombo|sri jayawardenepura kotte|kotte; Kathmandu; Doha; Abu Dhabi; Kuala Lumpur|kl; Bangkok; Baghdad; Damascus; Jakarta; Seoul; Singapore; Muscat; Amsterdam; Athens; Lisbon; Jerusalem|al quds; Dublin; Vienna",
    hidden: "Brussels; Copenhagen; Stockholm; Oslo; Helsinki; Warsaw; Prague; Budapest; Bern; Wellington; Buenos Aires; Brasilia; Santiago; Lima; Bogota; Havana; Mexico City; Nairobi; Pretoria|cape town|bloemfontein; Harare; Abuja; Accra; Addis Ababa; Rabat; Tunis; Tripoli; Algiers; Khartoum; Beirut; Amman; Sanaa; Manama; Kuwait City; Male; Hanoi; Manila; Pyongyang; Tashkent; Baku; Yerevan; Tbilisi; Kyiv|kiev; Minsk; Bucharest; Sofia; Belgrade; Zagreb; Sarajevo; Reykjavik; Taipei",
    summit: "Astana|nur sultan; Bishkek; Dushanbe; Ashgabat; Ulaanbaatar|ulan bator; Vientiane; Phnom Penh; Naypyidaw; Dili; Bandar Seri Begawan; Luxembourg|luxembourg city; Monaco; Vaduz; Andorra la Vella; San Marino; Vatican City; Valletta; Nicosia; Ljubljana; Bratislava; Tallinn; Riga; Vilnius; Chisinau; Skopje; Podgorica; Tirana; Pristina; Kampala; Kigali; Dodoma; Lusaka; Lilongwe; Maputo; Windhoek; Gaborone; Maseru; Mbabane|lobamba; Antananarivo; Port Louis; Victoria; Moroni; Djibouti; Asmara; Mogadishu; Juba; Bangui; Ndjamena|n'djamena; Yaounde; Libreville; Brazzaville; Kinshasa; Luanda; Malabo; Sao Tome; Niamey; Bamako; Ouagadougou; Dakar; Banjul; Bissau; Conakry; Freetown; Monrovia; Yamoussoukro; Lome; Porto-Novo|porto novo; Nouakchott; Praia; Caracas; Quito; La Paz|sucre; Asuncion; Montevideo; Georgetown; Paramaribo; Panama City; San Jose; Managua; Tegucigalpa; San Salvador; Guatemala City; Belmopan; Kingston; Port-au-Prince|port au prince; Santo Domingo; Nassau; Bridgetown; Port of Spain; Castries; Roseau; St George's|saint george's; Basseterre; Kingstown; Suva; Port Moresby; Honiara; Port Vila; Apia; Nuku'alofa|nukualofa; Funafuti; Tarawa|south tarawa; Majuro; Palikir; Yaren; Gitega|bujumbura; Port Stanley|stanley; Nuuk",
  }),
  prompt("islands", "place", "Name a country that is an island or group of islands", {
    pool: "endless",
    gems: [
      ["Kiribati", "Pronounced 'Kiribas', it's the only country with land in all four hemispheres."],
      ["Nauru", "The world's smallest island nation: one road circles the whole country, and the drive takes about half an hour."],
    ],
    traps: [
      ["Manora|manora island|charna island|charna", "Karachi's island. The passport office is still thinking about it."],
      ["Hawaii|bali|zanzibar", "Honeymoon package, yes. Country, no."],
      ["Love Island|gilligan's island|treasure island", "Your screen time report has been emailed to Ammi."],
    ],
    chai: "Maldives; Sri Lanka; Japan; Australia; United Kingdom|uk|england|britain|great britain; New Zealand|nz; Indonesia",
    galli: "Philippines; Ireland; Iceland; Cuba; Jamaica; Madagascar; Singapore; Bahrain; Taiwan; Mauritius; Malta; Cyprus; Fiji; Bahamas|the bahamas; Barbados; Haiti; Seychelles",
    hidden: "Dominican Republic; Trinidad and Tobago|trinidad; Grenada; Papua New Guinea|png; Samoa; Tonga; Brunei; Timor-Leste|east timor; Antigua and Barbuda|antigua; Saint Lucia|st lucia; Cape Verde|cabo verde; Comoros; Solomon Islands; Vanuatu; Dominica",
    summit: "Tuvalu; Palau; Micronesia|federated states of micronesia; Marshall Islands; Saint Kitts and Nevis|st kitts|st kitts and nevis; Saint Vincent and the Grenadines|st vincent|saint vincent; Sao Tome and Principe|sao tome; Cook Islands; Niue",
  }),
  prompt("landlocked", "place", "Name a country with no coastline", {
    pool: "endless",
    gems: [
      ["Liechtenstein", "One of only two doubly landlocked countries: every neighbour is landlocked too."],
      ["Lesotho", "Not just landlocked but fully surrounded by a single country, South Africa."],
    ],
    traps: [
      ["Lahore|punjab|islamabad", "Would trade three underpasses for one beach."],
      ["Karachi in monsoon|karachi", "Has a coastline. In July it has several."],
      ["Atlantis", "Opposite problem."],
    ],
    chai: "Afghanistan; Nepal; Switzerland; Bhutan; Austria",
    galli: "Mongolia; Kazakhstan; Uzbekistan; Tajikistan; Hungary; Czech Republic|czechia; Ethiopia; Zimbabwe; Uganda; Rwanda; Zambia; Serbia; Vatican City|vatican; Luxembourg; Turkmenistan; Kyrgyzstan",
    hidden: "Bolivia; Paraguay; Mali; Chad; Niger; Slovakia; Laos; Armenia; Azerbaijan; Belarus; Botswana; Malawi; Burundi; South Sudan; San Marino; Kosovo",
    summit: "Burkina Faso; Central African Republic|car; Eswatini|swaziland; Moldova; Andorra; North Macedonia|macedonia",
  }),
];
