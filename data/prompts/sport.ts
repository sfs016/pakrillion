import "server-only";
import { prompt } from "./build";

export const sport = [
  prompt("left-arm-bowlers", "sport", "Name a Pakistani cricketer who bowls or bowled left-arm", {
    gems: [
      ["Mufasir-ul-Haq|mufasir ul haq|mufassir ul haq", "A left-arm seamer with exactly one Test cap to his name, won in New Zealand."],
      ["Nasim-ul-Ghani|nasim ul ghani|naseem ul ghani", "Test debut at 16, then a century at Lord's in 1962 after going in as a nightwatchman."],
    ],
    traps: [
      ["Shoaib Akhtar|rawalpindi express|akhtar", "Right arm. But at 161 km/h, who was checking?"],
      ["Shahid Afridi|lala|boom boom", "Wrong arm, right Afridi family. Try the son-in-law."],
      ["Babar Azam|babar", "Bowls with the arm nobody asks him to use."],
    ],
    chai: "Wasim Akram|wasim|sultan of swing; Shaheen Shah Afridi|shaheen afridi|shaheen; Mohammad Amir|amir|muhammad amir|mohammed amir|aamir; Wahab Riaz|wahab",
    galli: "Junaid Khan|junaid; Sohail Tanvir|tanvir; Mohammad Irfan|muhammad irfan|irfan; Imad Wasim|imad; Mohammad Nawaz|muhammad nawaz|nawaz; Nauman Ali|noman ali|nauman",
    hidden: "Abdur Rehman|abdul rehman|abdur rahman; Zulfiqar Babar; Rahat Ali; Usman Shinwari|usman khan shinwari; Rumman Raees|ruman raees; Mir Hamza; Aamer Sohail|aamir sohail|amir sohail; Haris Sohail; Khushdil Shah|khushdil; Iqbal Qasim; Sufiyan Muqeem|sufyan muqeem|sufiyan; Sadia Iqbal; Nashra Sandhu|nashra; Anam Amin",
    summit: "Saleem Jaffar|salim jaffer|saleem jaffer; Azeem Hafeez|azim hafeez; Pervez Sajjad|parvez sajjad; Nadeem Ghauri; Nadeem Khan; Masood Anwar; Kabir Khan; Najaf Shah; Samiullah Khan|samiullah khan niazi; Liaqat Ali|liaquat ali; Raza Hasan; Zafar Gohar; Kashif Bhatti; Faisal Akram; Akif Javed; Asif Afridi; Mehran Mumtaz; Saeed Anwar; Mohammad Asghar|muhammad asghar; Zia-ur-Rehman|zia ur rehman",
  }),
  prompt("test-centurions", "sport", "Name a Pakistani who has scored a Test century", {
    gems: [
      ["Nazar Mohammad|nazar muhammad", "He scored Pakistan's very first Test hundred, in Lucknow in 1952, and carried his bat."],
      ["Taslim Arif|tasleem arif", "The wicketkeeper made 210 not out against Australia in Faisalabad in 1980."],
    ],
    traps: [
      ["Tapal Danedar|chai wala|chaiwala", "Unbeaten since the first session."],
      ["My mamu|mamu|chachu|my dad|abbu|chacha", "'I had an U-19 trial, beta. Then my knee…'"],
      ["Petrol|petrol price|dollar|the dollar", "Crossed 100, crossed 200, still batting."],
    ],
    chai: "Babar Azam|babar; Younis Khan|younus khan|younis; Javed Miandad|miandad; Inzamam-ul-Haq|inzamam|inzi|inzamam ul haq; Misbah-ul-Haq|misbah|misbah ul haq; Mohammad Yousuf|yousuf youhana|yousuf|muhammad yousuf",
    galli: "Saeed Anwar; Imran Khan|imran; Wasim Akram|wasim; Shahid Afridi|afridi; Azhar Ali; Hanif Mohammad|hanif muhammad|hanif; Zaheer Abbas; Mohammad Rizwan|rizwan|muhammad rizwan; Shan Masood; Saud Shakeel; Abdullah Shafique|abdullah shafiq; Asad Shafiq|asad shafique; Mohammad Hafeez|hafeez|muhammad hafeez; Shoaib Malik; Sarfaraz Ahmed|sarfraz ahmed|sarfaraz; Ijaz Ahmed; Saleem Malik|salim malik",
    hidden: "Abid Ali; Fawad Alam; Kamran Akmal; Umar Akmal; Salman Butt; Taufeeq Umar|taufiq umar; Imran Farhat; Yasir Hameed; Ramiz Raja|rameez raja; Mudassar Nazar; Mohsin Khan; Majid Khan; Mushtaq Mohammad|mushtaq muhammad; Asif Iqbal; Sadiq Mohammad|sadiq muhammad; Salman Ali Agha|agha salman|salman agha; Aamer Sohail|aamir sohail; Moin Khan; Rashid Latif; Abdul Razzaq|razzaq; Azhar Mahmood; Kamran Ghulam; Imam-ul-Haq|imam ul haq|imam; Haris Sohail; Yasir Shah|yasir",
    summit: "Wasim Raja; Saeed Ahmed; Imtiaz Ahmed; Waqar Hassan|waqar hasan; Alimuddin; Wazir Mohammad|wazir muhammad; Mansoor Akhtar; Ijaz Faqih; Aamer Malik|amir malik; Basit Ali; Imran Nazir; Saqlain Mushtaq|saqlain; Kiran Baluch|kiran baloch; Javed Burki; Khalid Ibadulla|billy ibadulla; Haroon Rashid|haroon rasheed; Qasim Umar|qasim omar; Shoaib Mohammad|shoaib muhammad; Ali Naqvi; Wajahatullah Wasti|wajahatullah wasti; Khurram Manzoor; Ahmed Shehzad|ahmad shahzad|ahmed shahzad; Nasim-ul-Ghani|nasim ul ghani; Intikhab Alam; Mohammad Ilyas|muhammad ilyas; Mohammad Wasim|muhammad wasim; Faisal Iqbal",
  }),
  prompt("fielding-positions", "sport", "Name a cricket fielding position", {
    gems: [
      ["Fly Slip", "Halfway between slip and third man, where captains go when the edges keep flying."],
      ["Cow Corner|cowcorner", "Said to be named for a corner of Dulwich College where cows could graze undisturbed."],
    ],
    traps: [
      ["Neighbour's roof|roof|chhat|neighbor's roof|aunty's house", "Out in galli cricket, and you go get the ball."],
      ["The sofa|sofa|couch|drawing room", "Where 240 million selectors field."],
      ["Drinks break|water boy|twelfth man|12th man", "Vital role. Excellent hydration."],
    ],
    chai: "Slip|first slip|slips; Point; Wicketkeeper|keeper|wicket keeper; Long On; Mid Off; Mid On; Cover|covers",
    galli: "Gully; Square Leg; Third Man|short third man|third; Fine Leg|short fine leg|long leg; Long Off; Mid Wicket|midwicket; Extra Cover; Deep Mid Wicket|deep midwicket; Silly Point; Short Leg|forward short leg; Second Slip; Bowler",
    hidden: "Silly Mid On; Silly Mid Off; Backward Point; Deep Square Leg; Leg Slip; Deep Point|deep square; Deep Cover; Third Slip; Sweeper|deep cover sweeper; Leg Gully; Backward Square Leg; Short Cover; Short Mid Wicket|short midwicket",
    summit: "Long Stop|longstop; Deep Extra Cover; Deep Backward Square|deep backward square leg; Deep Backward Point; Cover Point; Fourth Slip; Fifth Slip; Forward Point; Deep Fine Leg; Short Third; Backward Short Leg; Straight Hit|straight long off|straight long on; Bat Pad|bat-pad; Short Extra Cover; Deep Forward Square Leg|deep forward square; Silly Mid Wicket; Square Third Man|fine third man; Sixth Slip|seventh slip|ninth slip; Forward Square Leg; Deep Mid On|deep mid off; Short Mid On|short mid off",
  }),
  prompt("olympic-sports", "sport", "Name a sport that has been in the Olympics", {
    gems: [
      ["Tug of War|tug-of-war|rassa kashi|rasa kashi", "Rassa kashi was a real Olympic event from 1900 to 1920. We'd have cleaned up."],
      ["Croquet", "Appeared in 1900 and reportedly sold one ticket."],
    ],
    traps: [
      ["Kabaddi|kabbadi|kabadi", "Shown off in Berlin in 1936, but never officially. We discuss this scandal at every wedding."],
      ["Rooftop kite flying|kite flying|patang bazi|basant", "Gold medal: Lahore. Silver medal: also Lahore."],
      ["Squash", "Not until Los Angeles 2028. Jahangir and Jansher were born too early."],
    ],
    chai: "Hockey|field hockey; Football|soccer; Swimming; Running|sprint|sprinting|100m|100 metres|athletics|track and field; Javelin|javelin throw; Boxing; Tennis; Cricket",
    galli: "Basketball; Volleyball; Badminton; Gymnastics; Wrestling; Weightlifting|weight lifting; Table Tennis|ping pong; Cycling; Shooting; Archery; Long Jump; High Jump; Rowing; Marathon; Diving; Judo; Taekwondo|tae kwon do; Skiing; Ice Hockey; Golf; Fencing; Discus|discus throw; Shot Put",
    hidden: "Skateboarding; Surfing; Handball; Water Polo; Sailing; Karate; Rugby|rugby sevens; Triathlon; Pole Vault; Hurdles; Hammer Throw; Figure Skating|ice skating; Snowboarding; Bobsleigh|bobsled; Curling; Luge; Baseball; Softball; Beach Volleyball; Triple Jump; Relay; Sport Climbing|climbing|rock climbing; Equestrian|horse riding|show jumping|dressage; Canoeing|kayaking|canoe; BMX; Breaking|breakdancing|breakdance; Decathlon; Polo",
    summit: "Modern Pentathlon|pentathlon; Skeleton; Biathlon; Nordic Combined; Ski Jumping; Speed Skating; Heptathlon; Race Walking|walking; Steeplechase; Synchronised Swimming|artistic swimming|synchronized swimming; Rhythmic Gymnastics; Trampoline; Lacrosse; Rope Climbing; Pelota|basque pelota|jai alai; Rackets|racquets; Real Tennis|jeu de paume; Roque; Motor Boating|motorboating|powerboating; Standing High Jump|standing long jump; Keirin; Slalom; Cross Country Skiing|cross-country skiing; Ski Mountaineering; Mountain Biking; Plunge for Distance; Freestyle Skiing|moguls",
  }),
  prompt("cricket-shots", "sport", "Name a cricket shot, or a way to get out", {
    gems: [
      ["Obstructing the Field|obstructing", "Inzamam was given out this way in an ODI for blocking a throw with his bat. He looked very hurt."],
      ["Marillier Scoop|the marillier|marillier", "Zimbabwe's Doug Marillier was flicking yorkers over his shoulder before the ramp was fashionable."],
    ],
    traps: [
      ["Umpire cheated|umpire|match fixing|bad umpiring", "The most common dismissal in galli cricket."],
      ["Ammi called|ammi|dinner is ready|maghrib|called home", "Retired, dinner. No appeal possible."],
      ["Selfie|photo shot|screenshot", "Good timing, no footwork."],
    ],
    chai: "Six|sixer|chakka; Four|chauka|boundary; Bowled|bold; Caught|catch|catch out; LBW|leg before wicket|leg before; Run Out|runout; Cover Drive",
    galli: "Stumped|stumping|stump; Pull Shot|pull; Hook Shot|hook; Cut|square cut|cut shot; Sweep|sweep shot; Reverse Sweep; Straight Drive; Defence|block|forward defence|defensive shot; Helicopter Shot|helicopter; Scoop|dilscoop|dil scoop|ramp|ramp shot; Drive; Flick; Hit Wicket",
    hidden: "Late Cut; On Drive; Off Drive; Leg Glance|glance; Switch Hit; Upper Cut|uppercut; Paddle Sweep|paddle; Slog|slog sweep; Square Drive; Caught Behind|caught and bowled|caught at slip; Mankad|mankading|run out at the non striker's end; Lofted Drive|lofted shot; Backfoot Punch|punch|back foot punch|back foot defence; Edge|nick|inside edge|outside edge; Timed Out; Handled the Ball|handling the ball",
    summit: "Hit the Ball Twice|hit twice|double hit; Retired Out|retired hurt|retired; Slash; Nudge; Dab; Lap Shot|lap; French Cut|chinese cut|harrow drive; Reverse Scoop|reverse ramp|reverse lap; Periscope; Pick-up Shot|pick up shot; Chip; Check Drive; Inside Out Drive|inside out|inside-out; Leading Edge|top edge; Leave|leave alone|left alone; Natraj Shot|nataraja|natraj; Upside Down Sweep|hard sweep|lap sweep; Cow Shot|agricultural shot|tuk; Falling Sweep; Dead Bat; Push; Drop and Run|soft hands",
  }),
  prompt("pak-captains", "sport", "Name someone who has captained Pakistan in cricket", {
    gems: [
      ["Abdul Hafeez Kardar|kardar|a h kardar|hafeez kardar|ah kardar", "Pakistan's first Test captain had already played Tests for India before Partition."],
      ["Shaiza Khan|shaiza", "She led the women's side from its first tours and took a Test hat-trick in 2004."],
    ],
    traps: [
      ["Captain Jack Sparrow|jack sparrow|captain hook|captain america|captain planet", "Lost his ship, his crew and the toss. Still a better net run rate."],
      ["Every uncle|every uncle on tv|my abbu|tv analyst|everyone", "Undefeated in the drawing room since 1992."],
      ["Mohsin Naqvi|najam sethi|chairman pcb|pcb chairman|zaka ashraf", "Picks captains. Changes captains. Technically never tossed a coin."],
    ],
    chai: "Imran Khan|imran|kaptaan; Babar Azam|babar; Misbah-ul-Haq|misbah|misbah ul haq; Shahid Afridi|afridi; Wasim Akram|wasim; Sarfaraz Ahmed|sarfraz|sarfaraz|sarfraz ahmed",
    galli: "Inzamam-ul-Haq|inzamam|inzi|inzamam ul haq; Younis Khan|younis|younus khan; Waqar Younis|waqar; Shoaib Malik; Mohammad Rizwan|rizwan|muhammad rizwan; Shaheen Afridi|shaheen|shaheen shah afridi; Javed Miandad|miandad; Shan Masood; Mohammad Hafeez|hafeez|muhammad hafeez; Azhar Ali; Salman Ali Agha|salman agha|agha salman; Shadab Khan|shadab",
    hidden: "Rashid Latif; Moin Khan; Ramiz Raja|rameez raja; Salman Butt; Mohammad Yousuf|yousuf|muhammad yousuf; Saeed Anwar; Aamer Sohail|aamir sohail; Saleem Malik|salim malik; Zaheer Abbas; Imad Wasim; Sana Mir; Bismah Maroof|bisma maroof; Fatima Sana; Nida Dar; Abdul Qadir; Hanif Mohammad|hanif muhammad; Mushtaq Mohammad|mushtaq muhammad; Asif Iqbal; Majid Khan; Intikhab Alam; Fazal Mahmood; Abdul Razzaq|razzaq",
    summit: "Imtiaz Ahmed; Javed Burki; Saeed Ahmed; Wasim Bari; Sarfraz Nawaz; Javeria Khan; Urooj Mumtaz; Muneeba Ali; Sana Javed; Sadia Butt; Qasim Akram",
  }),
];
