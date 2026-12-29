import "server-only";
import { prompt } from "./build";

export const food = [
  prompt("handi-karahi", "food", "Name a Pakistani dish cooked in a handi or karahi", {
    gems: [
      ["Kunna|Chinioti kunna|mutton kunna|kunna gosht", "Chiniot's famous mutton kunna is named after the clay pot it slow-cooks in."],
      ["Namkeen Rosh|rosh|namkeen gosht|dumba rosh|dumpukht rosh", "The Pashtun classic uses little more than meat, its own fat and salt. The meat does the talking."],
    ],
    traps: [
      ["Leftovers|kal ka salan|bacha hua khana|yesterday's salan", "Day-two karahi beats day-one karahi. The jury agrees."],
      ["Maggi|noodles|instant noodles|indomie", "Technically it fits in the karahi. Ammi is technically disappointed."],
      ["Ice cream|kulfi", "Somewhere a reel of someone frying this is getting ten million views."],
    ],
    chai: "Chicken Karahi|karahi|murgh karahi|chicken kadhai; Chicken Handi|handi; Mutton Karahi|gosht karahi|goat karahi; Biryani|chicken biryani; Nihari|nehari; Haleem|daleem; Qorma|korma|chicken korma|chicken qorma",
    galli: "Daal|dal|lentils|daal chawal; White Karahi|chicken white karahi; Achari Chicken|achar gosht|achari gosht|achari handi; Aloo Gosht; Aloo Qeema|aloo keema; Qeema|keema|mince; Palak Gosht|saag gosht; Saag|sarson ka saag|sarson da saag; Paye|paya|siri paye; Kofta|koftay|kofta curry|nargisi kofta; Pulao|pilau|pilaf|yakhni pulao; Butter Chicken|makhni|chicken makhni; Chicken Jalfrezi|jalfrezi; Karhi Pakora|kadhi|karhi|kadhi pakora; Pakora|pakoray|pakore; Chana Masala|cholay|chole|chanay",
    hidden: "Bhindi Gosht|bhindi; Balochi Karahi|balochi tikka karahi; Shinwari Karahi|shinwari; Peshawari Karahi|charsi karahi; Beef Karahi; Reshmi Handi|chicken reshmi handi; Makhni Handi|chicken makhni handi; Daal Makhni|maash ki daal|daal mash; Kaleji|liver; Shaljam Gosht|shalgam gosht; Karela Gosht|qeema karela|karele gosht; Lauki Gosht|kaddu gosht; Baingan Bharta|baingan ka bharta; Fish Karahi|machli karahi; Prawn Karahi|jheenga karahi|shrimp karahi; Khichdi|khichri; Matar Qeema|keema matar|qeema matar; Chicken Ginger|ginger chicken; Zarda",
    summit: "Batair Karahi|quail karahi|batair; Desi Murgh Karahi|desi murgh; Katakat|kat a kat|taka tak; Bong Paye|bong; Maghaz Masala|maghaz|brain masala; Methi Gosht|methi chicken|aloo methi; Arvi Gosht|arvi; Lobia|lobia masala; Dum ka Qeema|dum qeema|hyderabadi qeema; Anda Ghotala|anda curry|egg curry; Pasanday|pasanda|pasande; Stew|ishtoo|dum pukht; Tinday Gosht|tinda gosht|tinday; Khatti Daal|khatti dal; Kachnar Gosht|kachnar; Bhee|lotus root|bhey; Sohanjna|sohanjna gosht|moringa",
  }),
  prompt("street-food", "food", "Name a Pakistani street food", {
    gems: [
      ["Lassi Peda|peday wali lassi|pera lassi|pede wali lassi", "Lahore's thickest lassi is churned with khoya peda. One glass doubles as a sleeping pill."],
      ["Kachalu|kachaloo|kachalu chaat", "Boiled taro, tamarind and chilli on a paper scrap. School gates ran on it."],
    ],
    traps: [
      ["Dust|dhool|mitti|smog|pollution", "It's in there. Nobody lists it."],
      ["Hepatitis|food poisoning|pet kharab|stomach ache|jaundice", "The complimentary side dish."],
      ["Ketchup|chilli garlic sauce|chutney", "Free with everything, including things that never asked for it."],
    ],
    chai: "Samosa|samosay|samose; Gol Gappa|gol gappay|golgappa|pani puri|panipuri; Chaat|dahi bhalla chaat|papri chaat; Pakora|pakoray|pakore; Bun Kabab|bun kebab|anday wala burger; Shawarma",
    galli: "Dahi Bhallay|dahi bhalla|dahi baray|dahi vada; Fruit Chaat; Chana Chaat|cholay chaat; Paratha Roll|kathi roll|chicken roll|roll paratha; Jalebi|jalebiyan; Seekh Kabab|seekh kebab; Tikka|chicken tikka; Chapli Kabab|chapli kebab; Halwa Puri|halwa poori; Bhutta|challi|corn on the cob|roasted corn|corn; French Fries|fries|chips; Nihari; Kulfi|qulfi; Falooda|faluda; Naan Chanay|naan cholay|chanay",
    hidden: "Kachori|kachoriyan; Aloo Tikki|aloo ki tikki; Katakat|kata kat|taka tak|kat a kat; Rabri|rabri doodh; Sugarcane Juice|ganne ka ras|ganay ka ras|roh; Gola Ganda|barf ka gola|snow cone; Boiled Eggs|anday|garam anday|ubla anda; Peanuts|moongphali|mungphali; Shakarkandi|sweet potato; Fried Fish|machli|lahori fish; Naan Khatai|nankhatai; Dhaka Chicken|broast; Haleem; Aloo Chips|lachha chips; Lassi; Soup|chicken corn soup|yakhni; Popcorn|pop corn; Biryani; Tawa Chicken|tawa piece; Loaded Fries|pizza fries|masala fries; Zinger Burger|zinger; Smash Burger; Tandoori Chai|chai|doodh patti; Dubai Chocolate|kunafa|dubai chocolate kunafa",
    summit: "Sajji|balochi sajji; Kabuli Pulao; Dahi Phulki|dahi phulkian; Reshmi Kabab|gola kabab|dhaga kabab; Gajak|gachak; Paye|siri paye; Aloo Samosa Chaat|samosa chaat; Anda Shami|anda shami burger|shami burger; Lahori Charga|charga|chargha; Phalsa Sharbat|sharbat|limo pani|lemonade|shikanjvi; Marrow Pulao|bannu pulao; Mantu|momo|momos|mantoo; Khoya Kulfi|matka kulfi; Karahi Doodh|garam doodh|hot milk; Chikar Cholay|cheekar cholay; Keema Naan|qeema naan; Bhel Puri|bhelpuri; Papar|papad; Kachi Lassi|kacchi lassi; Singhara|water chestnut|singharay; Tarbooz|watermelon slices; Bhuna Chana|roasted chickpeas",
  }),
  prompt("mithai", "food", "Name a desi sweet or dessert", {
    gems: [
      ["Multani Sohan Halwa|sohan halwa|multani halwa|hafiz halwa", "Multan's brittle, ghee-heavy slab comes in a tin that will outlive you as a sewing box."],
      ["Shahi Tukray|shahi tukda|shahi tukra|double ka meetha", "Fried bread soaked in saffron milk, a royal upgrade for stale slices."],
    ],
    traps: [
      ["Chai|doodh patti|tea", "With four spoons of sugar, we can't argue."],
      ["Revenge|badla", "Best served cold, like kheer."],
      ["Panadol|cough syrup|medicine", "The strawberry syrup of childhood was, in fairness, elite."],
    ],
    chai: "Gulab Jamun|gulab jaman; Jalebi; Kheer; Barfi|burfi; Ladoo|laddu|laddoo; Rasmalai|ras malai",
    galli: "Gajar ka Halwa|gajar halwa|carrot halwa|gajrela; Halwa|suji ka halwa|sooji halwa; Rasgulla|rasgullay; Kulfi; Falooda|faluda; Seviyan|sewaiyan|sheer khurma|sheer khorma|sawaiyan|vermicelli; Zarda|meethay chawal; Firni|phirni; Cham Cham|chum chum; Rabri; Custard|fruit custard; Qalaqand|kalakand",
    hidden: "Kaju Katli|kaju barfi; Pateesa|patisa|soan papdi|soan papri|sohan papdi; Balushahi|balu shahi; Gajak|gachak; Chikki|peanut chikki; Peda|pera|peray; Motichoor Ladoo|motichoor; Besan ke Ladoo|besan ladoo; Chanay ki Daal ka Halwa|chana daal halwa|daal ka halwa; Habshi Halwa; Imarti|amriti; Naan Khatai|nankhatai; Lauki ka Halwa|kaddu halwa; Trifle; Petha; Anday ka Halwa|egg halwa; Khoya|mawa; Gur|jaggery",
    summit: "Karachi Halwa|bombay halwa; Malpua|malpura; Mutanjan; Lab-e-Shireen|lab e shireen; Rewri|rewari|reori; Khurma|khurmay|shakar paray|shakarparay; Pinni|pinnian|panjeeri|panjiri; Akhrot ka Halwa|akhrot halwa; Andrassay|anarsa|andrasa; Mesu|mysore pak|besan barfi; Makhane ki Kheer|makhana kheer; Doodh Dulari|dudh dulari; Dahi Meetha|mishti doi|meetha dahi; Khubani ka Meetha|qubani ka meetha; Gulqand|gulkand; Meethi Tikiyan|meethi tikki|gulgulay|gulgule; Maleeda|malida|choori|churi; Basundi; Khajla|pheni|pheniyan; Khajoor Halwa|date halwa",
  }),
  prompt("spices", "food", "Name a spice, herb or seasoning in a Pakistani kitchen", {
    gems: [
      ["Pathar ke Phool|patthar ke phool|stone flower|dagar phool|kalpasi", "It's a lichen. Yes, the 'stone flower' in your nihari masala is a lichen."],
      ["Anardana|anar dana|pomegranate seeds|dried pomegranate seeds", "Dried wild pomegranate seeds are what give a chapli kabab its sour crunch."],
    ],
    traps: [
      ["Love|pyar|maa ka pyar|ammi ka pyar", "Sweet. Ammi says it's actually MSG."],
      ["Andaza|andazay se|andaaza", "The most used measurement in the subcontinent and the reason no recipe ever works."],
      ["Shan Masala|shan|national masala|national|masala packet", "The box behind every 'secret family recipe'."],
    ],
    chai: "Salt|namak; Red Chilli|lal mirch|chilli powder|red chili|chili powder|mirch|laal mirch; Turmeric|haldi; Black Pepper|kali mirch|pepper; Cumin|zeera|jeera; Garam Masala",
    galli: "Coriander|dhaniya|dhania; Cardamom|elaichi|ilaichi|green cardamom|choti elaichi; Cinnamon|darchini|dar chini; Cloves|laung|clove; Ginger|adrak; Garlic|lehsan|lahsan; Mint|podina|pudina; Chaat Masala; Bay Leaf|tez patta|tez paat; Fennel|saunf|sonf; Fenugreek|methi|kasuri methi|qasuri methi|methi dana; Green Chilli|hari mirch",
    hidden: "Carom Seeds|ajwain; Black Cardamom|bari elaichi|badi elaichi; Nutmeg|jaifal|jaiphal; Mace|javitri|jawatri; Star Anise|badiyan|badian|badiyan ka phool; Saffron|zafran|kesar; Nigella|kalonji|black seed; Mustard Seeds|rai|sarson|mustard; Amchur|aamchoor|dried mango powder|amchoor; Tamarind|imli; Black Salt|kala namak; Paprika|kashmiri mirch|kashmiri red chilli|deghi mirch; Curry Leaves|kari patta|curry patta; Crushed Red Chilli|kuti mirch|kuti lal mirch|chilli flakes; White Pepper|safed mirch; Black Cumin|shah zeera|kala zeera|shahi zeera",
    summit: "Poppy Seeds|khashkhash|khash khash; Sesame|til|sesame seeds; Asafoetida|hing|heeng; Long Pepper|pipli|peepli; Citric Acid|tatri|tartri; Ajinomoto|msg|chinese salt|chinese namak; Kewra|kewra water; Rose Water|araq e gulab|gulab ka arq; Dried Plums|aloo bukhara|alu bukhara; Dry Ginger|sonth|saunth; Sabut Dhaniya|coriander seeds; Kachri|kachri powder; Basil Seeds|tukh malanga|tukhm balanga|tukhmalanga; Himalayan Pink Salt|pink salt|sendha namak|lahori namak; Kokum; Sumac; Baking Soda|meetha soda; Papaya|kacha papita|raw papaya; Liquorice|mulethi; Camphor|kafoor",
  }),
  prompt("iftar", "food", "Name something you'd find on an iftar table", {
    gems: [
      ["Khajla Pheni|khajla|pheni|pheniyan", "Flaky fried discs drowned in milk that somehow only exist for one month a year."],
      ["Katlama|qatlama|katlamma", "Punjab's giant, blood-red, deep-fried bread. Your doctor has asked us not to mention it."],
    ],
    traps: [
      ["The Whole Family|family|family members|cousins", "Everyone, five minutes early, staring at a date."],
      ["Phone|mobile|phone for the azan app|tv", "Refreshing the azan app does not make Maghrib come faster."],
      ["Regret|acidity|eno|heartburn", "Served 20 minutes after the pakoras."],
    ],
    chai: "Dates|khajoor|khajur|date; Pakora|pakoray|pakore; Samosa|samosay|samose; Rooh Afza|roohafza; Fruit Chaat; Water|pani",
    galli: "Jam-e-Shirin|jam e shirin|jame shirin; Dahi Bhallay|dahi baray|dahi bhalla; Chana Chaat|cholay|chana|chickpeas; Spring Rolls|rolls|spring roll|chicken roll; Lemonade|nimbu pani|limo pani|lemon water; Kachori; Biryani; Jalebi; Sharbat; Tang; Milkshake|mango shake|banana shake|shake; Haleem; Fruit|fruits; Chutney|imli chutney|green chutney",
    hidden: "Lassi; Tukh Malanga|tukhmalanga|basil seed drink; Sandwiches|club sandwich|sandwich; Kabab|seekh kabab|shami kabab; Nuggets|chicken nuggets; French Fries|fries; Watermelon|tarbooz; Aloo Tikki|aloo cutlets|cutlets; Nihari; Soup; Doodh Soda|dudh soda; Papar|papad; Macaroni|pasta; Chai|tea; Paratha Roll; Ketchup; Raita|dahi|yogurt; Cream Chaat|creamy fruit chaat; Pizza|mini pizza",
    summit: "Sattu|sattoo; Phalsa Juice|falsa juice|phalsa sharbat; Bread Pakora|bread rolls|bread roll; Chicken Patties|patties|patty; Dahi Phulki|dahi phulkiyan; Imli Aloo Bukhara Sharbat|aloo bukhara sharbat|imli aloo bukhara; Sharbat-e-Bazoori|bazoori; Thandai|sardai; Gol Gappay|gol gappa; Mint Margarita; Ajwa Dates|ajwa; Olives|zaitoon; Khichra; Harissa; Zamzam|aab e zamzam|zam zam; Stuffed Dates; Dastarkhwan|dastarkhan; Honey|shehad; Paneer Pakora|cheese balls; Mirch Pakora|mirchi pakora",
  }),
  prompt("chai-with", "food", "Name something you eat with chai", {
    gems: [
      ["Bakarkhani|baqarkhani", "A layered, crackling disc said by legend to carry the names of Agha Baqir and his love Khani."],
      ["Kulcha|kashmiri kulcha|bakery kulcha|khasta kulcha", "In Kashmiri homes, noon chai without a crisp kulcha is just pink milk."],
    ],
    traps: [
      ["Gossip|ghibat|chugli|gupshup|gup shup", "Pairs with every blend. Zero calories, heavy on the akhirah."],
      ["More chai|another chai|chai|second cup", "Correct."],
      ["Cigarette|sutta|smoke", "Not food. Not good. Put it out."],
    ],
    chai: "Biscuits|biscuit|cookies|cookie; Rusk|papay|papa|cake rusk|rusks; Samosa|samosay; Paratha; Pakora|pakoray; Cake",
    galli: "Tuc|tuc biscuits; Prince|prince biscuit; Sooper|super biscuit|peek freans sooper; Rio; Gala; Naan Khatai|nankhatai; Toast|bread|double roti; Nimko|namkeen|dalmoth; Marie Biscuit|marie; Patties|chicken patties|patty; Bun|bun maska|bun butter; Zeera Biscuit|zeera plus|zeera; Croissant; Doughnut|donut; Sandwich|sandwiches",
    hidden: "Fruit Cake|dry cake|plain cake|pound cake; Roti|roti chapati|chapati; Puri|halwa puri|poori; Jalebi; Kachori; Oreo; Fries|chips|french fries; Omelette|anda|egg|anday; Peanuts|moongphali; Party|party biscuit; Cream Roll|cream rolls; Mithai|sweets|barfi; Khari|khari biscuit|puff pastry; Bisconni Cocomo|cocomo; Cupcake|muffin|brownie; Digestive|digestives; Bread Butter|makhan toast|butter toast; Shami Kabab|kabab; Lotus Biscuit|biscoff|lotus biscoff; Danish|cinnamon roll|cereal danish; Cheesecake; Maggi|noodles|instant noodles",
    summit: "Roghni Naan|naan|roghni; Lachha Paratha; Gur|jaggery; Dry Fruit|badam|almonds; Matthi|mathri|mathi; Shakar Paray|shakarparay; Cheese Straws|cheese stick; Gluco|gluco biscuit; Bakery Biscuit|besan biscuit|pista biscuit; Kaak|kaack|kak; Sheermal|shirmal|taftan; Lemon Tart|tart; Cheese Paratha|aloo paratha|aloo wala paratha; Sukkur Khajoor|dates|khajoor; Panjeeri|panjiri; Swiss Roll; Scone|scones; Macaron|macaroon|coconut macaroon; Malai|cream; Candi|candi biscuit; Lemon Sandwich Biscuit; Waffle|pancake|pancakes",
  }),
  prompt("breakfast", "food", "Name something Pakistanis eat for breakfast", {
    gems: [
      ["Doodh Jalebi|dudh jalebi|milk and jalebi", "Hot milk, crisp jalebi, one bowl. Winter in Lahore starts here."],
      ["Harissa|hareesa|lahori hareesa", "Kashmiri families cook it overnight and sell out by sunrise, only when it's cold."],
    ],
    traps: [
      ["Lunch|dopahar ka khana|brunch", "On a Sunday, nobody will notice."],
      ["Daant|dant|scolding|ammi ki daant", "Served hot for anyone waking after 10."],
      ["Nothing|kuch nahi|sleep|neend", "University students, please drink some water."],
    ],
    chai: "Paratha|parathay; Halwa Puri|halwa poori|puri|poori; Eggs|anda|egg|fried egg|half fry|anday; Omelette|omelet|amlet; Nihari; Bread|toast|double roti",
    galli: "Chanay|cholay|chana|lahori chanay|puri chanay; Paye|siri paye; Aloo Paratha; Chai|tea|doodh patti; Naan|kulcha|naan chanay; Lassi; Cereal|corn flakes|cornflakes; Rusk|papay|rusks; French Toast|meethay toast; Haleem; Yogurt|dahi; Roti|chapati; Aloo Bhujia|aloo ki bhujia|aloo tarkari; Boiled Egg|boiled eggs",
    hidden: "Porridge|dalia|daliya|oats; Honey|shehad; Butter|makhan; Jam; Cream|malai|balai; Pancakes|pancake; Halwa|suji halwa; Keema|qeema|qeema paratha; Cheese|paneer; Khichdi|khichri; Milk|doodh; Leftover Salan|raat ka salan|leftovers|salan; Biscuits; Fruit|banana|kela|seb; Kachori; Daal Paratha; Mooli Paratha|gobi paratha; Saag|makki ki roti; Shakshuka|khagina|scrambled eggs; Nutella|peanut butter",
    summit: "Sheermal|shirmal|taftan; Bong|bong nihari; Sattu|sattoo; Bakarkhani|baqarkhani; Roghni Naan|roghni; Maghaz|maghaz masala; Pheni|pheniyan|khajla; Seviyan|sewaiyan; Gur wali Roti|gur|meethi roti|gur paratha; Khameeri Roti|khamiri roti; Kaleji; Choori|churi; Panjeeri|panjiri; Missi Roti|besan roti|besan ki roti; Cheera|poha; Doodh Rusk|doodh double roti; Dried Apricots|khubani; Diram Fitti|dirum fitti; Phitti|fitti; Noon Chai|gulabi chai|kashmiri chai|sheer chai",
  }),
  prompt("sabzi", "food", "Name a vegetable sold at a Pakistani sabzi mandi", {
    gems: [
      ["Bhee|lotus root|bhey|bhen|kamal kakri|nadru", "Sindh's lotus stems come out of the lakes looking like something from a sci-fi prop box."],
      ["Kachnar|kachnar buds", "You're eating the flower buds of the orchid tree, for the few weeks they exist."],
    ],
    traps: [
      ["Tomato|tamatar|tomatoes", "Botanically a fruit. Economically a luxury item."],
      ["Free Dhaniya|free dhania|muft dhaniya|free mirchein", "Not sold. Demanded."],
      ["My brother|bhai|chota bhai|cousin", "Aloo of the family. We know one."],
    ],
    chai: "Potato|aloo|potatoes; Onion|pyaz|piyaz|onions; Carrot|gajar|carrots; Spinach|palak; Okra|bhindi|lady finger|ladyfinger; Cauliflower|gobi|phool gobi|gobhi",
    galli: "Cabbage|band gobi|bund gobi; Aubergine|baingan|eggplant|brinjal; Peas|matar|mattar; Cucumber|kheera; Radish|mooli; Turnip|shaljam|shalgam; Bitter Gourd|karela|karelay; Garlic|lehsan; Ginger|adrak; Green Chilli|hari mirch|mirch; Coriander|dhaniya; Bottle Gourd|lauki|kaddu|ghiya; Capsicum|shimla mirch|bell pepper",
    hidden: "Mint|podina|pudina; Pumpkin|petha|halwa kaddu; Taro|arvi; Beetroot|chuqandar|chukandar; Fenugreek|methi; Mustard Greens|sarson|saag|sarson ka saag; Tinda|tinday|apple gourd; Ridge Gourd|tori|turai; Lettuce|salad patta; Corn|makai|bhutta|maize; Sweet Potato|shakarkandi; Spring Onion|hara pyaz|hari pyaz; French Beans|phaliyan|green beans|beans; Lemon|limo|nimbu; Mushroom|mushrooms|khumbi; Broccoli",
    summit: "Moringa|sohanjna|drumstick; Cluster Beans|guar|gawar phali|guar phali; Mungray|moongray|mongray|radish pods; Bathua|bathu|bathway; Snake Gourd|chichinda; Pointed Gourd|parwal; Yam|zimikand|jimikand; Dill|soya|sowa; Purslane|kulfa; Broad Beans|sem|sem phali|sem ki phalli; Celery; Leek; Zucchini|courgette; Kohlrabi|ganth gobi; Iceberg|iceberg lettuce; Jackfruit|kathal; Cowpea Pods|lobia|lobia phali; Sponge Gourd|ghia tori|ghiya tori; Armenian Cucumber|tar|kakri; Olive|zaitoon; Raw Mango|kairi|kachi kairi; Red Cabbage; Artichoke; Asparagus",
  }),
  prompt("fruit", "food", "Name a fruit you can buy in Pakistan", {
    gems: [
      ["Phalsa|falsa", "Tiny, purple and sour, sold off the donkey cart for about five weeks of peak summer."],
      ["Loquat|lokat|lukat", "Kallar Kahar and Hassan Abdal's spring speciality. Four pips, one bite of fruit."],
    ],
    traps: [
      ["Fruit Chaat|fruit chat", "That's a committee of fruit."],
      ["Tomato|tamatar", "The botanists applaud. The cooks leave the room."],
      ["Results|sabr ka phal|sabar ka phal|patience", "Sabr ka phal: sweet, allegedly, and never in season."],
    ],
    chai: "Mango|aam|mangoes; Apple|seb|saib|apples; Banana|kela|kelay; Orange|malta|oranges; Kinnow|kinno|kino; Watermelon|tarbooz",
    galli: "Grapes|angoor|grape; Guava|amrood; Pomegranate|anar; Peach|aaru|aru; Apricot|khubani; Strawberry|strawberries; Melon|kharbooza|kharbuza|muskmelon|garma|sarda; Pineapple|ananas; Pear|nashpati; Plum|aloo bukhara|alu bukhara; Papaya|papita; Dates|khajoor|date; Cherry|cherries; Lychee|litchi|leechi",
    hidden: "Fig|anjeer|injeer; Jamun|jaman|java plum; Coconut|nariyal; Persimmon|japani phal|japanese fruit|amlok; Mulberry|shahtoot|shehtoot; Lemon|limo|nimbu; Kiwi; Grapefruit|chakotra; Sweet Lime|mosambi|musambi|mosami; Tangerine|fruiter|feutrell; Blueberry|blueberries; Dragon Fruit; Avocado; Sugarcane|ganna; Custard Apple|sharifa|sitaphal; Raspberry",
    summit: "Jujube|ber|bair; Sapodilla|chikoo|cheeku|chiku; Indian Gooseberry|amla; Quince|bihi|behi; Star Fruit|kamrakh|carambola; Wood Apple|bael|bel; Blackberry|blackberries; Passion Fruit; Nectarine|shaftalu; Jackfruit|kathal; Tamarind|imli; Golden Berry|rasbhari|cape gooseberry|physalis; Karonda|karaunda; Pomelo; Rambutan; Cranberry; Lasura|lasoora|gunda; Olive|zaitoon; Gooseberry; Sea Buckthorn|seabuckthorn; Blood Orange|red blood malta; Lime; Redcurrant|currant",
  }),
  prompt("dry-fruit", "food", "Name a nut, seed or dried fruit", {
    pool: "endless",
    gems: [
      ["Chilgoza|chalghoza|chilghoza|pine nuts|pine nut", "Balochistan and Chitral's pine nuts can cost more per kilo than your phone bill for the year."],
      ["Makhana|makhanay|phool makhana|fox nuts|lotus seeds", "Popped water-lily seeds: the desi answer to popcorn, centuries ahead of schedule."],
    ],
    traps: [
      ["Doughnut|donut", "Dough. Nut. We see you."],
      ["My cousin|cousin|chachu|my uncle", "Certified nut. Not sold by the kilo."],
      ["Bolt|nut bolt|nuts and bolts", "Hardware shop is two doors down, bhai."],
    ],
    chai: "Almond|badam|almonds; Peanut|moongphali|mungphali|peanuts; Cashew|kaju|cashews; Pistachio|pista|pistachios; Walnut|akhrot|walnuts; Raisin|kishmish|raisins",
    galli: "Dates|khajoor|date; Dried Fig|anjeer|fig|injeer; Dried Apricot|khubani|apricot; Coconut|khopra|nariyal; Hazelnut|hazelnuts; Sunflower Seed|sunflower seeds; Chestnut|chestnuts; Sesame|til; Pumpkin Seed|pumpkin seeds; Roasted Chickpeas|bhunay chanay|chanay; Chia|chia seeds",
    hidden: "Pecan|pecans; Macadamia|macadamia nut; Brazil Nut; Flax Seed|alsi|flaxseed|linseed; Melon Seeds|char maghaz|magaz; Prune|prunes|dried plum|aloo bukhara; Sultana|sultanas|munakka|munaqqa; Dried Mango; Dried Cranberry|cranberries; Poppy Seed|khashkhash; Watermelon Seed|watermelon seeds; Dried Dates|chuhara|chuara|chuhare; Fennel Seed|saunf",
    summit: "Apricot Kernel|khubani ki giri|apricot kernels; Betel Nut|chalia|supari|areca nut; Tiger Nut|tiger nuts; Dried Mulberry|dried shahtoot|shahtoot; Hemp Seed|hemp; Basil Seed|tukh malanga; Mustard Seed|rai; Currant|currants; Acorn; Beech Nut|beechnut; Candlenut; Kola Nut; Ginkgo Nut; Dried Banana|banana chips; Dried Blueberry; Goji Berry|goji; Soy Nut|soya nuts; Ber|dried jujube|jujube; Kanwal Gatta|kamal gatta; Charoli|chironji; Dried Peach; Dried Pineapple; Nigella Seed|kalonji",
  }),
  prompt("bread-types", "food", "Name a type of bread from anywhere in the world", {
    gems: [
      ["Taftan|taftoon|tafton", "A saffron-and-cardamom flatbread that travelled from Persia to Karachi's nihari shops."],
      ["Kaak|kaack|kak roti", "Balochistan's stone bread is wrapped around a hot rock and baked by the fire. Dentists love it."],
    ],
    traps: [
      ["Money|paisa|paise|cash", "Old slang, but the bank accepts it."],
      ["Shortbread|gingerbread|short bread", "It says bread on the label. The label lies."],
      ["Gol Roti|round roti|perfectly round roti", "The mythical one. Never seen on a first attempt."],
    ],
    chai: "Naan; Roti|chapati|chapatti|phulka; Paratha; White Bread|sliced bread|double roti; Brown Bread|whole wheat|wholemeal; Garlic Bread|garlic naan",
    galli: "Pita|pitta; Baguette|french bread; Bagel; Sourdough; Puri|poori; Bun|burger bun; Tortilla|wrap; Croissant; Ciabatta; Focaccia; Kulcha; Sheermal|shirmal; Rye Bread|rye; Tandoori Roti|khameeri roti|khamiri roti; Banana Bread",
    hidden: "Brioche; Roghni Naan|roghni; Makki ki Roti|corn roti|makai ki roti; Bakarkhani|baqarkhani; Multigrain|multi grain; Challah; Flatbread|flat bread; Cornbread|corn bread; Bhatura; Lavash; Dosa; Lachha Paratha; Missi Roti|besan roti; Soda Bread; Breadstick|breadsticks|grissini; Pretzel; Qeema Naan|keema naan; Injera; Milk Bread|shokupan",
    summit: "Pumpernickel; Rumali Roti|roomali roti; Barbari|barbari bread; Sangak; Simit; Kaiser Roll|kaiser; Damper; Bannock; Arepa; Bao|mantou|steamed bun; Jowar Roti|jowar ki roti; Bajra Roti|bajray ki roti|bajra ki roti; Rice Flour Roti|chawal ki roti|chawal ke atay ki roti; Lefse; Matzo|matzah; Panettone; Stollen; Crumpet; Manakish|manaqish; Khachapuri; Bolani; Phitti|fitti; Papadum|papad|papar; Fougasse; Bara Brith; Dorayaki; Pide; Msemen; Appam; Luchi; Afghani Naan|peshawari naan|kandahari naan; Katlama|qatlama",
  }),
  prompt("drinks", "food", "Name a drink Pakistanis love", {
    pool: "endless",
    gems: [
      ["Sattu|sattoo|sattu sharbat", "Roasted barley flour, shakkar and cold water: Punjab's original energy drink."],
      ["Thadal|sardai|thandai|thaadal", "Sindh's almond, poppy and melon-seed cooler is ground by hand in a ribbed clay bowl."],
    ],
    traps: [
      ["Tears|aansu|ansoo|aansoo", "Exam season exclusive. Also match-day."],
      ["Tanker water|tanker ka pani|tanker", "Love is a strong word, but Karachi is committed."],
      ["Blood|khoon|mera khoon", "Your boss asked us to accept this one."],
    ],
    chai: "Chai|tea|doodh patti; Lassi|meethi lassi|namkeen lassi; Rooh Afza|roohafza; Pepsi; Coke|coca cola|cocacola; Water|pani",
    galli: "Sharbat; Sugarcane Juice|ganne ka ras|roh; Lemonade|nimbu pani|limo pani|shikanjvi; Green Tea|sabz chai; Qahwa|kahwa|kehwa; Kashmiri Chai|pink tea|gulabi chai|noon chai; Coffee; Sprite; 7Up|seven up|7 up; Mango Shake|mango milkshake|aam ka shake; Mirinda|marinda; Fanta; Jam-e-Shirin|jam e shirin; Tang; Mountain Dew|dew; Orange Juice|malta juice|kinnow juice; Sting",
    hidden: "Pakola|pakola ice cream soda; Doodh Soda|dudh soda; Milk|doodh; Banana Shake|banana milkshake; Strawberry Shake; Mint Margarita; Falooda; Pomegranate Juice|anar ka juice|anar juice; Carrot Juice|gajar ka juice; Mango Juice|nestle fruita vitals|slice juice|slice; Karak Chai|karak; Badam Milk|badam doodh|almond milk; Apple Juice; Cold Coffee|iced coffee; Coconut Water|nariyal pani; Red Bull; Gur wali Chai|gur ki chai|gurr chai; Tandoori Chai|matka chai; Soup|yakhni",
    summit: "Imli Aloo Bukhara Sharbat|imli aloo bukhara|aloo bukhara sharbat; Phalsa Juice|falsa juice|phalsa sharbat; Kachi Lassi|kacchi lassi; Bubble Up|bubbleup; Apple Sidra|apple sidra soda; Sharbat-e-Bazoori|bazoori; Tukh Malanga|tukhmalanga; Haldi Doodh|turmeric milk|haldi wala doodh; Murree Sparklets|sparkling water|soda water|soda; Ispaghol|isabgol; Peshawari Qahwa|peshawari kahwa; Kanji|kaanji; Amrood Juice|guava juice; Chaas|chaach|buttermilk; Ovaltine|milo|horlicks; Zeera Pani|jal jeera|jaljeera; Sandal Sharbat|sharbat e sandal|sandal; Sulemani Chai|black tea|lemon tea|suleimani chai; Cola Next|next cola; Frost; Rani; Peach Juice|aaru juice; Bel Sharbat|bael sharbat; Zafrani Chai; Hot Chocolate; Sharbat-e-Ilaichi|elaichi sharbat",
  }),
];
