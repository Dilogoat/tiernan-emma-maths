function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function make(id, question, answer, distractors, visual = '') {
  const opts = shuffle([answer, ...distractors.filter(d => d !== answer)].slice(0, 3));
  while (opts.length < 4) opts.push(`—${opts.length}`);
  return { id, question, answer, options: shuffle(opts), visual, category: 'wordsQuiz' };
}

function buildWordsBank() {
  const bank = [];
  let n = 0;
  const add = (question, answer, distractors, visual = '') => {
    bank.push(make(`words-${String(++n).padStart(3, '0')}`, question, answer, distractors, visual));
  };

  // ── Ireland ──
  add('What is the capital city of Ireland?', 'Dublin', ['Cork', 'Galway', 'Limerick'], '🇮🇪');
  add('Which sport uses a hurley stick and a small ball called a sliotar?', 'Hurling', ['Rugby', 'Cricket', 'Tennis'], '🏑');
  add('What is the national symbol of Ireland shown on passports and coins?', 'Harp', ['Shamrock only', 'Crown', 'Sword'], '🎵');
  add('On which day do people wear green and celebrate St Patrick?', '17 March', ['1 January', '25 December', '31 October'], '☘️');
  add('What colour is on the Irish flag besides white and orange?', 'Green', ['Blue', 'Red', 'Yellow'], '🇮🇪');
  add('Which Irish county is famous for the Cliffs of Moher?', 'Clare', ['Kerry', 'Donegal', 'Mayo'], '🌊');
  add('What is the longest river in Ireland?', 'River Shannon', ['River Liffey', 'River Boyne', 'River Lee'], '🛶');
  add('Which city does the River Liffey flow through?', 'Dublin', ['Cork', 'Waterford', 'Belfast'], '🌉');
  add('What currency does Ireland use?', 'Euro', ['Pound', 'Dollar', 'Franc'], '💶');
  add('What is a famous Irish potato crisp brand?', 'Tayto', ['Walkers', 'Lays', 'Pringles'], '🥔');
  add('Which stadium in Dublin hosts big GAA finals?', 'Croke Park', ['Aviva Stadium', 'Thomond Park', 'Wembley'], '🏟️');
  add('GAA stands for…?', 'Gaelic Athletic Association', ['Great Athletic Alliance', 'Green Athletic Association', 'Gaelic Active Association'], '🏐');
  add('Which Irish dance is famous worldwide with fast footwork?', 'Irish dancing', ['Ballet', 'Hip-hop', 'Salsa'], '💃');
  add('What instrument appears on Irish euro coins and logos?', 'Harp', ['Fiddle', 'Flute', 'Accordion'], '🎵');
  add('What greeting means "Hello" in Irish?', 'Dia duit', ['Slán', 'Go raibh maith agat', 'Fáilte'], '👋');
  add('What does "Slán" mean in Irish?', 'Goodbye', ['Hello', 'Please', 'Thanks'], '👋');
  add('Which Irish county is known as the "Rebel County"?', 'Cork', ['Dublin', 'Galway', 'Kerry'], '🔴');
  add('Which county is Killarney National Park in?', 'Kerry', ['Clare', 'Mayo', 'Tipperary'], '🏞️');
  add('What famous stone do tourists kiss in Cork?', 'Blarney Stone', ['Stone of Destiny', 'Giant Stone', 'Emerald Stone'], '🪨');
  add('Northern Ireland is part of which country?', 'United Kingdom', ['Ireland', 'France', 'Iceland'], '🗺️');
  add('What sea lies east of Ireland?', 'Irish Sea', ['North Sea', 'Red Sea', 'Baltic Sea'], '🌊');
  add('What ocean lies west of Ireland?', 'Atlantic Ocean', ['Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'], '🌊');
  add('What is traditional Irish soda bread made without?', 'Yeast', ['Flour', 'Salt', 'Water'], '🍞');
  add('Which bird is linked to the legend of the Children of Lir in Irish myth?', 'Swan', ['Eagle', 'Penguin', 'Parrot'], '🦢');
  add('What is the Irish word for "thank you"?', 'Go raibh maith agat', ['Dia duit', 'Slán', 'Fáilte'], '🙏');
  add('Which province is Galway in?', 'Connacht', ['Leinster', 'Munster', 'Ulster'], '🗺️');
  add('Which province is Dublin in?', 'Leinster', ['Connacht', 'Munster', 'Ulster'], '🗺️');
  add('Which Irish island group is famous for its knitted sweaters?', 'Aran Islands', ['Skellig Islands', 'Canary Islands', 'Faroe Islands'], '🧶');
  add('What sport is played with a round ball and goals like Hurling but no stick?', 'Gaelic football', ['Soccer', 'Basketball', 'Handball'], '🏐');
  add('What is the Irish name for Ireland?', 'Éire', ['Alba', 'Cymru', 'España'], '🇮🇪');
  add('Which Irish city is nicknamed "The Rebel City"?', 'Cork', ['Dublin', 'Limerick', 'Belfast'], '🏙️');
  add('What famous book of illuminated manuscripts is in Trinity College Dublin?', 'Book of Kells', ['Book of Mormon', 'Beowulf', 'Domesday Book'], '📖');
  add('Which Irish mammal is a small horse-like animal?', 'Pony (Connemara pony)', ['Zebra', 'Camel', 'Llama'], '🐴');
  add('What do people often search for at the end of a rainbow in Irish stories?', 'Pot of gold', ['Magic wand', 'Dragon egg', 'Silver key'], '🌈');
  add('Which Irish county has the Giant\'s Causeway (UNESCO site)?', 'Antrim (Northern Ireland)', ['Dublin', 'Wicklow', 'Sligo'], '🪨');
  add('What is Ireland\'s emergency phone number?', '112 or 999', ['911', '101', '000'], '📞');
  add('Which Irish lake is the largest lake in the Republic?', 'Lough Corrib', ['Lough Neagh', 'Lough Derg', 'Lough Mask'], '🏞️');
  add('What fruit is often used in an Irish Halloween game "snap apple"?', 'Apple', ['Orange', 'Banana', 'Pear'], '🍎');
  add('Which Irish festival celebrates arts and culture in Galway each year?', 'Galway Arts Festival', ['Oktoberfest', 'Cannes Film Festival', 'La Tomatina'], '🎭');

  // ── Germany ──
  add('What is the capital of Germany?', 'Berlin', ['Munich', 'Hamburg', 'Frankfurt'], '🇩🇪');
  add('How do you say "Hello" in German?', 'Guten Tag / Hallo', ['Bonjour', 'Hola', 'Ciao'], '👋');
  add('How do you say "Thank you" in German?', 'Danke', ['Bitte', 'Ja', 'Nein'], '🙏');
  add('How do you say "Yes" in German?', 'Ja', ['Nein', 'Danke', 'Bitte'], '✅');
  add('How do you say "No" in German?', 'Nein', ['Ja', 'Danke', 'Gut'], '❌');
  add('How do you say "Bread" in German?', 'Brot', ['Milch', 'Käse', 'Wasser'], '🍞');
  add('How do you say "Dog" in German?', 'Hund', ['Katze', 'Vogel', 'Fisch'], '🐕');
  add('How do you say "Cat" in German?', 'Katze', ['Hund', 'Maus', 'Pferd'], '🐈');
  add('How do you say "School" in German?', 'Schule', ['Haus', 'Park', 'Bahn'], '🏫');
  add('How do you say "Water" in German?', 'Wasser', ['Brot', 'Saft', 'Milch'], '💧');
  add('What is a famous German sausage?', 'Bratwurst', ['Salami', 'Chorizo', 'Hot dog only'], '🌭');
  add('What twisted bread snack is popular in Germany?', 'Pretzel (Brezel)', ['Bagel', 'Croissant', 'Muffin'], '🥨');
  add('Which German region is famous for cuckoo clocks and forests?', 'Black Forest (Schwarzwald)', ['Alps only', 'Rhine Valley only', 'North Sea coast'], '🌲');
  add('Which river is the longest in Germany?', 'Rhine (Rhein)', ['Danube only in Germany', 'Elbe', 'Main'], '🛶');
  add('Which famous castle inspired Disney\'s Sleeping Beauty castle?', 'Neuschwanstein', ['Windsor Castle', 'Edinburgh Castle', 'Alhambra'], '🏰');
  add('Which city hosts the famous Oktoberfest beer festival?', 'Munich (München)', ['Berlin', 'Hamburg', 'Cologne'], '🍺');
  add('What is the German word for "child"?', 'Kind', ['Mann', 'Frau', 'Haus'], '👧');
  add('What is the German word for "mother"?', 'Mutter', ['Vater', 'Schwester', 'Oma'], '👩');
  add('What is the German word for "father"?', 'Vater', ['Mutter', 'Bruder', 'Opa'], '👨');
  add('Which brothers collected famous fairy tales like Cinderella?', 'Brothers Grimm', ['Brothers Wright', 'Brothers Marx', 'Brothers Karamazov'], '📚');
  add('Which German city is famous for its harbour and Reeperbahn?', 'Hamburg', ['Munich', 'Stuttgart', 'Dresden'], '⚓');
  add('Which German state is home to Munich?', 'Bavaria (Bayern)', ['Saxony', 'Hesse', 'Brandenburg'], '🗺️');
  add('What fast motorway has no general speed limit in parts of Germany?', 'Autobahn', ['M1', 'Route 66', 'Trans-Siberian'], '🚗');
  add('What is the German word for "book"?', 'Buch', ['Tisch', 'Stuhl', 'Fenster'], '📖');
  add('What is the German word for "friend"?', 'Freund / Freundin', ['Feind', 'Lehrer', 'Nachbar only'], '🤝');
  add('Which German car brands are famous worldwide?', 'BMW and Mercedes-Benz', ['Fiat and Renault', 'Ford and Tesla only', 'Toyota and Honda'], '🚙');
  add('What sweet is given to German kids on their first day of school?', 'Schultüte (cone of treats)', ['Easter egg', 'Advent calendar only', 'Birthday cake'], '🎒');
  add('Which German city was divided by a wall until 1989?', 'Berlin', ['Vienna', 'Prague', 'Amsterdam'], '🧱');
  add('What is sauerkraut made from?', 'Fermented cabbage', ['Potatoes', 'Carrots', 'Beetroot'], '🥬');
  add('Which mountain range runs through southern Germany?', 'The Alps', ['Pyrenees', 'Carpathians', 'Ural'], '🏔️');
  add('What is the German word for "one"?', 'Eins', ['Zwei', 'Drei', 'Vier'], '1️⃣');
  add('What is the German word for "two"?', 'Zwei', ['Eins', 'Drei', 'Fünf'], '2️⃣');
  add('What is the German word for "red"?', 'Rot', ['Blau', 'Grün', 'Gelb'], '🔴');
  add('What is the German word for "blue"?', 'Blau', ['Rot', 'Weiß', 'Schwarz'], '🔵');
  add('Which German composer wrote famous symphonies and lived in Bonn/Vienna?', 'Beethoven', ['Elvis', 'Ed Sheeran', 'Taylor Swift'], '🎼');
  add('What animal is on the Berlin coat of arms?', 'Bear', ['Eagle', 'Lion', 'Wolf'], '🐻');

  // ── Europe ──
  const capitals = [
    ['France', 'Paris', 'Lyon'], ['Spain', 'Madrid', 'Barcelona'], ['Italy', 'Rome', 'Milan'],
    ['Portugal', 'Lisbon', 'Porto'], ['Netherlands', 'Amsterdam', 'Rotterdam'],
    ['Belgium', 'Brussels', 'Antwerp'], ['Austria', 'Vienna', 'Salzburg'],
    ['Poland', 'Warsaw', 'Kraków'], ['Sweden', 'Stockholm', 'Gothenburg'],
    ['Norway', 'Oslo', 'Bergen'], ['Denmark', 'Copenhagen', 'Aarhus'],
    ['Finland', 'Helsinki', 'Tampere'], ['Greece', 'Athens', 'Thessaloniki'],
    ['Czech Republic', 'Prague', 'Brno'], ['Hungary', 'Budapest', 'Debrecen'],
    ['Switzerland', 'Bern', 'Zurich'], ['United Kingdom', 'London', 'Manchester'],
    ['Scotland', 'Edinburgh', 'Glasgow'], ['Wales', 'Cardiff', 'Swansea'],
    ['Croatia', 'Zagreb', 'Split'], ['Iceland', 'Reykjavik', 'Akureyri'],
    ['Romania', 'Bucharest', 'Cluj'], ['Slovakia', 'Bratislava', 'Košice'],
    ['Slovenia', 'Ljubljana', 'Maribor'], ['Estonia', 'Tallinn', 'Tartu'],
    ['Latvia', 'Riga', 'Daugavpils'], ['Lithuania', 'Vilnius', 'Kaunas']
  ];
  capitals.forEach(([country, capital, wrong1]) => {
    add(`What is the capital of ${country}?`, capital, [wrong1, 'Berlin', 'Rome'].filter(x => x !== capital), '🏛️');
  });

  add('Which famous tower is in Paris?', 'Eiffel Tower', ['Big Ben', 'Leaning Tower', 'CN Tower'], '🗼');
  add('Big Ben is in which city?', 'London', ['Paris', 'Dublin', 'Edinburgh'], '🕰️');
  add('The Colosseum is in which city?', 'Rome', ['Athens', 'Madrid', 'Berlin'], '🏛️');
  add('Which sea is popular for holidays in Spain and Italy?', 'Mediterranean Sea', ['North Sea', 'Baltic Sea', 'Dead Sea'], '🏖️');
  add('How many stars are on the EU flag?', '12', ['10', '15', '27'], '🇪🇺');
  add('Which country is shaped like a boot?', 'Italy', ['Spain', 'Greece', 'Portugal'], '🇮🇹');
  add('Which country is famous for tulips and windmills?', 'Netherlands', ['Belgium', 'Denmark', 'Sweden'], '🌷');
  add('Which country is famous for fjords?', 'Norway', ['Finland', 'Poland', 'Portugal'], '🏔️');
  add('Which ancient warriors came from Scandinavia?', 'Vikings', ['Romans', 'Aztecs', 'Samurai'], '⚔️');
  add('Which mountain is the highest in western Europe?', 'Mont Blanc', ['Ben Nevis', 'Matterhorn only', 'Mount Etna'], '🏔️');
  add('Which sport\'s biggest club tournament is the Champions League?', 'Football (soccer)', ['Rugby', 'Cricket', 'Basketball'], '⚽');
  add('Which country invented pizza?', 'Italy', ['France', 'Greece', 'USA'], '🍕');
  add('Paella is a famous dish from which country?', 'Spain', ['Italy', 'Portugal', 'Mexico'], '🥘');
  add('Croissants are famously linked to which country?', 'France', ['Germany', 'Austria', 'Belgium'], '🥐');
  add('Which European country has the most volcanoes?', 'Italy', ['Ireland', 'Sweden', 'Poland'], '🌋');
  add('The Acropolis is in which city?', 'Athens', ['Rome', 'Istanbul', 'Cairo'], '🏛️');
  add('Which strait separates Spain from Morocco?', 'Strait of Gibraltar', ['English Channel', 'Irish Sea', 'Bosphorus'], '🌊');
  add('Which channel separates England from France?', 'English Channel', ['Irish Sea', 'North Sea only', 'Baltic Sea'], '🚢');
  add('Which small country is between France and Spain?', 'Andorra', ['Monaco', 'Luxembourg', 'Malta'], '🗺️');
  add('Which country is home to LEGO?', 'Denmark', ['Sweden', 'Germany', 'Netherlands'], '🧱');
  add('Which country is famous for ABBA and IKEA?', 'Sweden', ['Norway', 'Finland', 'Denmark'], '🇸🇪');
  add('What is the currency used in most of Europe?', 'Euro', ['Pound', 'Dollar', 'Franc only'], '💶');
  add('Which country uses the pound sterling?', 'United Kingdom', ['Ireland', 'France', 'Germany'], '💷');
  add('Which language is spoken in Brazil — NOT Europe, trick! closest European is…', 'Portuguese (also spoken in Portugal)', ['Spanish', 'Italian', 'French'], '🗣️');
  add('Which language is spoken in Austria besides local dialects?', 'German', ['French', 'Italian', 'Dutch'], '🗣️');
  add('In which country would you find Lapland and Santa tourism?', 'Finland (also Norway/Sweden)', ['Spain', 'Greece', 'Portugal'], '🎅');
  add('Which European city is built on water with canals?', 'Venice', ['Paris', 'Berlin', 'Madrid'], '🛶');
  add('Which country is famous for chocolate and waffles?', 'Belgium', ['Switzerland only', 'Austria', 'Poland'], '🍫');
  add('Swiss chocolate and watches come from…?', 'Switzerland', ['Sweden', 'Austria', 'Germany'], '⌚');

  // ── Fun general knowledge (European kid life) ──
  add('How many days are in a leap year?', '366', ['365', '364', '360'], '📅');
  add('How many months are in a year?', '12', ['10', '13', '11'], '📅');
  add('Which season comes after winter in Europe?', 'Spring', ['Summer', 'Autumn', 'Monsoon'], '🌸');
  add('What do bees make?', 'Honey', ['Milk', 'Jam', 'Butter'], '🐝');
  add('What is the largest planet in our solar system?', 'Jupiter', ['Mars', 'Earth', 'Venus'], '🪐');
  add('Which organ pumps blood around your body?', 'Heart', ['Lungs', 'Brain', 'Stomach'], '❤️');
  add('What gas do plants take in that humans breathe out?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Helium'], '🌿');
  add('What gas do humans need to breathe?', 'Oxygen', ['Carbon dioxide', 'Smoke', 'Steam'], '💨');
  add('Which animal is known as "man\'s best friend"?', 'Dog', ['Cat', 'Goldfish', 'Hamster'], '🐕');
  add('What baby animal is called a kitten?', 'Cat', ['Dog', 'Cow', 'Sheep'], '🐱');
  add('What do caterpillars turn into?', 'Butterflies', ['Bees', 'Birds', 'Frogs'], '🦋');
  add('Which sport uses a oval ball and is popular in Ireland and France?', 'Rugby', ['Tennis', 'Cricket', 'Golf'], '🏉');
  add('How many players are on a football (soccer) team on the pitch?', '11', ['9', '10', '12'], '⚽');
  add('What colour card means a player is sent off in football?', 'Red', ['Yellow', 'Green', 'Blue'], '🟥');
  add('Which instrument has black and white keys?', 'Piano', ['Guitar', 'Drums', 'Flute'], '🎹');
  add('Which instrument do you blow into with a reed?', 'Clarinet / saxophone', ['Piano', 'Violin', 'Triangle'], '🎷');
  add('What is the first book in the Harry Potter series?', 'Philosopher\'s Stone (Sorcerer\'s in US)', ['Chamber of Secrets', 'Prisoner of Azkaban', 'Goblet of Fire'], '⚡');
  add('Who is the boy wizard at Hogwarts?', 'Harry Potter', ['Percy Jackson', 'Frodo', 'Peter Pan'], '🧙');
  add('Which country is Hogwarts in?', 'Scotland (United Kingdom)', ['Ireland', 'France', 'Germany'], '🏰');
  add('What platform do wizards use at King\'s Cross station?', 'Platform 9¾', ['Platform 1', 'Platform 7', 'Platform 12'], '🚂');
  add('Which sea creature has eight arms?', 'Octopus', ['Dolphin', 'Seal', 'Shark'], '🐙');
  add('Which bird cannot fly and lives in Antarctica?', 'Penguin', ['Eagle', 'Owl', 'Swan'], '🐧');
  add('What is the hardest natural substance?', 'Diamond', ['Gold', 'Iron', 'Wood'], '💎');
  add('What do you call a baby sheep?', 'Lamb', ['Calf', 'Chick', 'Puppy'], '🐑');
  add('What do you call a female horse?', 'Mare', ['Stallion', 'Colt', 'Foal only'], '🐴');
  add('Which tree drops acorns?', 'Oak', ['Pine', 'Palm', 'Birch'], '🌳');
  add('Which fruit keeps the doctor away, according to the saying?', 'Apple', ['Banana', 'Grape', 'Peach'], '🍎');
  add('What is the main ingredient in guacamole?', 'Avocado', ['Tomato', 'Potato', 'Cucumber'], '🥑');
  add('Which planet is known as the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Mercury'], '🔴');
  add('How many continents are there on Earth?', '7', ['5', '6', '8'], '🌍');
  add('Which continent is Ireland on?', 'Europe', ['Asia', 'Africa', 'North America'], '🌍');
  add('Which ocean is the largest?', 'Pacific Ocean', ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'], '🌊');
  add('What is frozen water called?', 'Ice', ['Steam', 'Rain', 'Fog'], '🧊');
  add('What do you call a story that is not true but teaches a lesson?', 'Fable', ['Dictionary', 'Map', 'Recipe'], '📖');
  add('Which German word means "please"?', 'Bitte', ['Danke', 'Ja', 'Nein'], '🙏');
  add('Which Irish word means "welcome"?', 'Fáilte', ['Slán', 'Dia duit', 'Leabhar'], '🤗');
  add('What language is spoken in Ireland besides English?', 'Irish (Gaeilge)', ['German', 'French', 'Spanish'], '🗣️');
  add('Which European country speaks Welsh?', 'Wales (UK)', ['Scotland', 'Ireland', 'Iceland'], '🏴');
  add('What is the study of past events called?', 'History', ['Geography', 'Biology', 'Music'], '📜');
  add('What is the study of countries and maps called?', 'Geography', ['History', 'Chemistry', 'Art'], '🗺️');
  add('Which chess piece can only move diagonally?', 'Bishop', ['Rook', 'Knight', 'Pawn only forward always'], '♟️');
  add('How many sides does a hexagon have?', '6', ['5', '7', '8'], '⬡');
  add('What is the opposite of "north"?', 'South', ['East', 'West', 'Up'], '🧭');
  add('Which holiday involves pumpkins and costumes?', 'Halloween', ['Easter', 'Christmas', 'St Patrick\'s Day'], '🎃');
  add('Which holiday celebrates the birth of Jesus?', 'Christmas', ['Easter', 'Diwali', 'Ramadan'], '🎄');
  add('On Christmas, who delivers presents in many European stories?', 'Santa Claus / Father Christmas', ['Easter Bunny', 'Tooth Fairy', 'Leprechaun only always'], '🎅');
  add('What small Irish fairy hides gold at rainbows?', 'Leprechaun', ['Elf', 'Gnome', 'Troll'], '🧚');
  add('Which sport is played at Wimbledon with rackets?', 'Tennis', ['Badminton', 'Squash', 'Cricket'], '🎾');
  add('Which swimming stroke is named after an insect?', 'Butterfly', ['Freestyle', 'Backstroke', 'Doggy paddle'], '🏊');
  add('What is H₂O commonly known as?', 'Water', ['Salt', 'Air', 'Oil'], '💧');
  add('Which gas makes balloons float if sealed tightly?', 'Helium', ['Oxygen', 'Carbon dioxide', 'Smoke'], '🎈');
  add('What is the capital of the country you live in if you live in Ireland?', 'Dublin', ['London', 'Paris', 'Berlin'], '🏠');
  add('Which European animal is white and lives in the Arctic?', 'Polar bear', ['Penguin', 'Camel', 'Kangaroo'], '🐻‍❄️');
  add('Which dog breed is large and often rescues in the Alps?', 'St Bernard', ['Chihuahua', 'Poodle', 'Dalmatian'], '🐕');
  add('What is the main language of instruction in most Irish schools?', 'English', ['Irish only', 'German', 'French only'], '🏫');
  add('Which subject teaches numbers and sums?', 'Maths', ['PE', 'Art', 'History'], '🔢');
  add('Which subject teaches experiments and elements?', 'Science', ['Geography', 'Music', 'English'], '🔬');
  add('What do you call someone who flies an aeroplane?', 'Pilot', ['Captain of a ship only', 'Driver', 'Conductor'], '✈️');
  add('Which transport runs on tracks between cities in Europe?', 'Train', ['Bus only', 'Bicycle', 'Helicopter always'], '🚆');
  add('What is the Irish word for "book"?', 'Leabhar', ['Brot', 'Libro', 'Livre'], '📖');
  add('What is the German word for "apple"?', 'Apfel', ['Banane', 'Orange', 'Brot'], '🍎');
  add('What is the German word for "milk"?', 'Milch', ['Wasser', 'Saft', 'Käse'], '🥛');
  add('Which famous wall divided East and West in Germany?', 'Berlin Wall', ['Great Wall of China', 'Hadrian\'s Wall only', 'Wall Street'], '🧱');
  add('Which Irish saint is celebrated worldwide on 17 March?', 'St Patrick', ['St Nicholas', 'St George', 'St Valentine'], '☘️');
  add('What colour do people associate with St Patrick\'s Day?', 'Green', ['Red', 'Blue', 'Purple'], '💚');
  add('Which province is Munster rugby famous for?', 'Munster (south-west Ireland)', ['Leinster only', 'Ulster only', 'Connacht only'], '🏉');
  add('Which European country has a boot, a ball, and Rome?', 'Italy', ['Spain', 'Greece', 'Turkey'], '🇮🇹');
  add('Schnitzel is a breaded cutlet popular in which country?', 'Austria / Germany', ['France', 'Sweden', 'Portugal'], '🍽️');
  add('Which sea is north of Germany?', 'North Sea / Baltic to east', ['Mediterranean', 'Red Sea', 'Caribbean'], '🌊');
  add('Which festival has colourful parades in Cologne before Lent?', 'Carnival (Karneval)', ['Oktoberfest', 'Burning Man', 'Diwali'], '🎭');
  add('What is the German word for "house"?', 'Haus', ['Schule', 'Auto', 'Baum'], '🏠');
  add('What is the German word for "tree"?', 'Baum', ['Blume', 'Stein', 'Wolke'], '🌳');
  add('What is the German word for "sun"?', 'Sonne', ['Mond', 'Stern', 'Regen'], '☀️');
  add('What is the German word for "moon"?', 'Mond', ['Sonne', 'Himmel', 'Wind'], '🌙');
  add('Which Irish county is Dublin in?', 'County Dublin', ['Cork', 'Galway', 'Kerry'], '📍');
  add('Which mountain range is on the border of Ireland\'s highest peak Carrauntoohil?', 'MacGillycuddy\'s Reeks (Kerry)', ['Alps', 'Pyrenees', 'Andes'], '⛰️');
  add('What is Ireland\'s highest mountain?', 'Carrauntoohil', ['Ben Nevis', 'Snowdon', 'Mont Blanc'], '🏔️');
  add('Which sport uses a small white ball and wickets?', 'Cricket', ['Hurling', 'Hockey', 'Baseball'], '🏏');
  add('Which country won the UEFA Euro 2024 football tournament?', 'Spain', ['England', 'Germany', 'France'], '🏆');
  add('Real Madrid is a famous club from which country?', 'Spain', ['Italy', 'Portugal', 'France'], '⚽');
  add('Bayern Munich is a famous club from which country?', 'Germany', ['Austria', 'Netherlands', 'Belgium'], '⚽');
  add('Which Irish rugby team plays at the Aviva Stadium?', 'Ireland national team / Leinster', ['France', 'Wales only club', 'Scotland club'], '🏉');

  return bank;
}

export const WORDS_BANK = buildWordsBank();
