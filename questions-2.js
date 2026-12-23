// Days 5 to 12. The format is explained at the top of questions.js.
globalThis.LF_QUESTIONS.push(
// ---------------------------------------------------------------- Day 5
{ id: "ruth-people", kind: "who", themes: "conquest,women", prompt: "Name someone in the book of Ruth", answers: `
Ruth|1|Ruth 1:4|
Naomi|1|Ruth 1:2|mara, noemi, ruths mother in law
Boaz|1|Ruth 2:1|booz
Orpah|3|Ruth 1:4|
Elimelech|4|Ruth 1:2|naomis husband
Obed|3|Ruth 4:17|baby obed
David|3|Ruth 4:17|
Jesse|4|Ruth 4:17|
Mahlon|5|Ruth 1:2|ruths husband
Chilion|5|Ruth 1:2|kilion
Perez|5|Ruth 4:18|pharez
Tamar|5|Ruth 4:12|
Rachel|5|Ruth 4:11|
Leah|5|Ruth 4:11|
God|3|Ruth 1:16|lord, yahweh
The closer relative|4|Ruth 4:1|near kinsman, kinsman, kinsman redeemer, nearer relative, guardian redeemer, other relative
The elders at the gate|5|Ruth 4:2|elders, ten elders, elders of bethlehem, witnesses
Boaz's foreman|5|Ruth 2:5|foreman, servant in charge of the reapers, overseer, servant, boazs servant
The reapers|4|Ruth 2:4|reaper, harvesters, harvester, workers, field workers, boazs workers
The women of Bethlehem|5|Ruth 4:14|women, neighbors, naomis neighbors, neighbor women, townswomen, neighbours
Boaz's young women|5|Ruth 2:8|servant girls, maidens, boazs maidens, female servants, young women
Judah|5|Ruth 4:12|
Israel|5|Ruth 4:11|jacob
Hezron|5|Ruth 4:18|esrom
Ram|5|Ruth 4:19|aram
Amminadab|5|Ruth 4:19|aminadab
Nahshon|5|Ruth 4:20|naasson
Salmon|5|Ruth 4:20|salma` },
{ id: "commandments", kind: "phrase", themes: "moses", prompt: "Name one of the Ten Commandments", hint: "A few words will do", answers: `
Do not murder|1|Exodus 20:13|murder, kill, do not kill, dont kill, dont murder, thou shalt not kill, thou shall not kill, you shall not murder, killing, no killing, no murder, do not kill people, no murdering
Do not steal|1|Exodus 20:15|steal, stealing, dont steal, thou shalt not steal, thou shall not steal, you shall not steal, no stealing, theft, robbery, no theft, dont rob, thou shalt not rob, stealing is wrong
Do not commit adultery|1|Exodus 20:14|adultery,dont commit adultery,thou shalt not commit adultery,you shall not commit adultery,no adultery,dont cheat on your wife,be faithful in marriage,cheating,do not cheat,dont cheat on your spouse,no cheating,commit adultery,committing adultery
Honor your father and mother|1|Exodus 20:12|honor your parents, honor parents, honour your father and mother, honor thy father and mother, honor your mother and father, honour your parents, honor your father and your mother, honor thy mother and father, respect your parents, obey your parents, honor mother and father, honor father and mother, honour thy father and thy mother, honor thy parents, honor your mom and dad, honoring your parents, parents, honoring your mother and father, honoring your father and mother, honoring parents
No other gods|2|Exodus 20:3|no other gods before me, have no other gods, you shall have no other gods before me, one god, no other gods but god, thou shalt have no other gods before me, dont have other gods, have no other gods before me, other gods, one god only, only one god, false gods, no false gods, worship only god, i am the lord your god, dont worship other gods, love god, put god first, god first, only worship god, thou shall have no other gods
Do not lie about your neighbor|2|Exodus 20:16|lie,lying,do not lie,dont lie,false witness,do not bear false witness,dont bear false witness,thou shalt not bear false witness,false testimony,no lying,thou shalt not lie,you shall not lie,telling lies,dont tell lies,thou shalt not bear false witness against thy neighbor,bearing false witness,you shall not bear false witness,do not bear false witness against your neighbor,you shall not give false testimony,do not give false testimony,tell the truth,no false witness,false witness against your neighbor,bear false witness
Keep the Sabbath holy|2|Exodus 20:8|sabbath, keep the sabbath, remember the sabbath, remember the sabbath day, honor the sabbath, keep the sabbath day holy, remember the sabbath day to keep it holy, remember to keep the sabbath holy, keep holy the sabbath, keep holy the sabbath day, keep holy the lords day, keep the lords day holy, rest on the sabbath, rest on sunday, rest on the seventh day, sabbath day, keep sunday holy, day of rest, honor the sabbath day, observe the sabbath, observe the sabbath day, dont work on the sabbath, lords day
Do not covet|3|Exodus 20:17|covet, coveting, dont covet, thou shalt not covet, no coveting, envy, you shall not covet, do not covet your neighbors house, do not covet your neighbors goods, thou shalt not covet thy neighbors wife, thou shalt not covet thy neighbors goods, dont covet your neighbors wife, dont be jealous, do not envy, dont envy, jealousy, greed, covet your neighbors wife, covet your neighbors goods, coveting your neighbors wife, wanting other peoples things, envying
Do not make idols|3|Exodus 20:4|idols, idol, idolatry, no idols, graven images, no graven images, dont worship idols, do not worship idols, false idols, no false idols, thou shalt not make graven images, thou shalt not make any graven image, dont make an idol, do not make any graven images, worshiping idols, idol worship, no idol worship, you shall not make idols, you shall not make for yourself an idol, carved image, dont make graven images, do not make for yourself an idol, do not bow down to idols, no idolatry
Do not misuse God's name|5|Exodus 20:7|lords name in vain,gods name in vain,name in vain,do not take the lords name in vain,dont take the lords name in vain,taking the lords name in vain,dont use the lords name in vain,blasphemy,do not take gods name in vain,thou shalt not take the lords name in vain,you shall not take the lords name in vain,do not take the name of the lord in vain,do not take the name of the lord your god in vain,you shall not take the name of the lord your god in vain,thou shalt not take the name of the lord thy god in vain,using the lords name in vain,using gods name in vain,do not use gods name in vain,misusing gods name,taking gods name in vain,dont swear,do not swear,swearing,dont curse,cursing,cussing,respect gods name,keep gods name holy,dont say gods name in vain,no swearing,gods name,take the name of the lord in vain,taking the name of the lord in vain,in vain` },
{ id: "birds", kind: "thing", themes: "nature", prompt: "Name a kind of bird mentioned in the Bible", answers: `
Dove|1|Genesis 8:8|doves, white dove
Raven|1|Genesis 8:7|ravens, crow, crows
Eagle|1|Isaiah 40:31|eagles
Sparrow|2|Matthew 10:29|sparrows
Rooster|2|Matthew 26:34|cock, cockerel
Quail|3|Exodus 16:13|quails
Hen|3|Matthew 23:37|chicken, chickens, chicks, hens
Owl|3|Psalm 102:6|owls, screech owl, great owl, little owl, horned owl, desert owl, white owl, barn owl
Pigeon|3|Leviticus 1:14|pigeons
Peacock|4|1 Kings 10:22|peacocks, peafowl, peahen
Vulture|4|Leviticus 11:13|vultures, black vulture, buzzard, buzzards, griffon vulture, bearded vulture, gier eagle, ossifrage, carrion vulture
Turtledove|3|Leviticus 1:14|turtledoves, turtle dove
Ostrich|4|Job 39:13|ostriches
Stork|4|Psalm 104:17|storks
Hawk|4|Job 39:26|hawks, sparrow hawk
Falcon|5|Job 28:7|falcons, peregrine falcon
Swallow|5|Psalm 84:3|swallows, barn swallow
Partridge|5|Jeremiah 17:11|partridges
Pelican|5|Psalm 102:6|pelicans
Heron|5|Leviticus 11:19|herons
Hoopoe|5|Leviticus 11:19|lapwing
Seagull|5|Leviticus 11:16|gull, seagulls, sea gull, sea mew, gulls
Crane|5|Isaiah 38:14|cranes
Cormorant|5|Leviticus 11:17|cormorants
Osprey|5|Deuteronomy 14:12|ospreys, fish eagle
Kite|5|Deuteronomy 14:13|kites, red kite, black kite, glede
Swift|5|Jeremiah 8:7|
Thrush|5|Jeremiah 8:7|
Nighthawk|5|Leviticus 11:16|nightjar
Cuckoo|5|Leviticus 11:16|
Swan|5|Leviticus 11:18|swans
Bittern|5|Isaiah 34:11|
Ibis|5|Leviticus 11:17|
Fattened fowl|5|1 Kings 4:23|fowl, fowls, poultry, goose, geese
Bird of prey|4|Genesis 15:11|birds of prey
Bat|5|Leviticus 11:19|bats
Speckled bird|5|Jeremiah 12:9|` },
{ id: "esther-people", kind: "who", themes: "exile,women,courage", prompt: "Name someone in the book of Esther", answers: `
Esther|1|Esther 2:7|hadassah
Mordecai|1|Esther 2:5|esthers cousin, esthers uncle
Haman|1|Esther 3:1|haman the agagite
King Ahasuerus|2|Esther 1:1|xerxes, the king, king of persia, assuerus
Vashti|2|Esther 1:9|
Zeresh|5|Esther 5:10|hamans wife, wife of haman
Hegai|5|Esther 2:8|hege
Abihail|5|Esther 2:15|esthers father
Hathach|5|Esther 4:5|hatach
Harbona|5|Esther 7:9|harbonah
Bigthan|5|Esther 2:21|bigthana
Teresh|5|Esther 2:21|
Memucan|5|Esther 1:16|
Shaashgaz|5|Esther 2:14|
Hammedatha|5|Esther 3:1|
Haman's ten sons|4|Esther 9:10|hamans sons, sons of haman, ten sons of haman
The Jews|3|Esther 4:16|jews, jewish people
Esther's maids|5|Esther 2:9|maids, maidens, seven maids, esthers maidens, esthers servants
The king's eunuchs|5|Esther 1:10|eunuchs, eunuch, kings servants, servants
Jair|5|Esther 2:5|
Shimei|5|Esther 2:5|
Kish|5|Esther 2:5|
Jeconiah|5|Esther 2:6|jehoiachin
Nebuchadnezzar|5|Esther 2:6|
Mehuman|5|Esther 1:10|
Biztha|5|Esther 1:10|
Bigtha|5|Esther 1:10|
Abagtha|5|Esther 1:10|
Zethar|5|Esther 1:10|
Carcas|5|Esther 1:10|carcass, karkas
Carshena|5|Esther 1:14|
Shethar|5|Esther 1:14|
Admatha|5|Esther 1:14|
Tarshish|5|Esther 1:14|
Meres|5|Esther 1:14|
Marsena|5|Esther 1:14|
Parshandatha|5|Esther 9:7|
Dalphon|5|Esther 9:7|
Aspatha|5|Esther 9:7|
Poratha|5|Esther 9:8|
Adalia|5|Esther 9:8|
Aridatha|5|Esther 9:8|
Parmashta|5|Esther 9:9|
Arisai|5|Esther 9:9|
Aridai|5|Esther 9:9|
Vaizatha|5|Esther 9:9|vajezatha` },
{ id: "i-am", kind: "phrase", themes: "jesus,teaching", prompt: "Finish what Jesus said: \u201cI am the\u2026\u201d", hint: "One of the seven famous “I am” sayings in the Gospel of John", answers: `
Way, the truth and the life|1|John 14:6|way, truth, life, way truth life, way the truth the life, way truth and life, way and the truth and the life, way truth and the life, way and truth and life, way the truth and life, way and the truth and life, way the truth the light, way the truth and the light, way the life and the truth, truth and the life
Bread of life|1|John 6:35|bread, living bread, living bread from heaven, bread from heaven, bread that came down from heaven, bread of heaven
Light of the world|1|John 8:12|light, light of life
Good shepherd|2|John 10:11|shepherd, great shepherd
Resurrection and the life|3|John 11:25|resurrection, resurrection and life
Vine|3|John 15:1|true vine, vine and you are the branches, vine you are the branches
Door|5|John 10:7|gate, sheeps door, door of the sheep, gate for the sheep, door for the sheep, gate of the sheep, sheep gate, gate for sheep, door for sheep` },
{ id: "philistine-cities", kind: "where", themes: "places,david", prompt: "Name one of the five great Philistine cities", answers: `
Gaza|1|1 Samuel 6:17|
Gath|2|1 Samuel 6:17|geth
Ashkelon|3|1 Samuel 6:17|askelon, ascalon
Ashdod|4|1 Samuel 6:17|azotus
Ekron|5|1 Samuel 6:17|accaron` },
{ id: "creation", kind: "thing", themes: "beginnings,nature", prompt: "Name something God made in Genesis 1", answers: `
Light|1|Genesis 1:3|lights
Heavens|1|Genesis 1:1|heaven, sky, expanse, firmament, skies, space, universe, atmosphere, air, heaven and earth
Earth|1|Genesis 1:1|land, dry land, world, dry ground, ground, continents
People|1|Genesis 1:27|man, humans, mankind, woman, adam, adam and eve, human, men, man and woman, humanity, person, women, adam and eve and people, human beings, us, eve, male and female, human being
Animals|1|Genesis 1:25|animal, beasts, wild animals, beasts of the earth, land animals, living creatures, creatures, wild beasts, creature
Stars|2|Genesis 1:16|star, lights in the sky, planets
Sun|2|Genesis 1:16|greater light
Moon|2|Genesis 1:16|lesser light
Seas|2|Genesis 1:10|sea, oceans, ocean, water, waters, seas and oceans
Birds|3|Genesis 1:21|bird, fowl, fowls, flying creatures, winged birds
Fish|3|Genesis 1:26|fishes, sea animals, ocean animals
Trees|3|Genesis 1:11|fruit trees, tree, fruit, fruits
Plants|3|Genesis 1:11|herbs, grass, vegetation, plant, flowers, flower, herb, vegetables, greenery, bushes, bush
Day and night|4|Genesis 1:5|day, night, night and day, evening and morning, evening, morning, daytime
Livestock|4|Genesis 1:25|cattle, cows, farm animals, sheep, cow
Seeds|4|Genesis 1:11|seed
Creeping things|5|Genesis 1:24|insects, reptiles, creeping creatures, bugs, reptile, insect, snakes, crawling things, lizards, bug, snake, lizard
Great sea creatures|5|Genesis 1:21|whales, sea monsters, great whales, whale, large sea creatures, sea monster, sharks, sea creatures, sea creature
Seasons|5|Genesis 1:14|years, days, time, months, signs, years and days, year, sign
Food|5|Genesis 1:29|` },
// ---------------------------------------------------------------- Day 6
{ id: "exodus-people", kind: "who", themes: "moses", prompt: "Name someone in the book of Exodus", answers: `
Moses|1|Exodus 2:10|baby moses
Aaron|1|Exodus 4:14|
Pharaoh|1|Exodus 5:1|king of egypt, pharoah
Miriam|2|Exodus 15:20|moses sister, sister of moses
Joshua|2|Exodus 17:9|
Pharaoh's daughter|3|Exodus 2:5|daughter of pharaoh, egyptian princess, princess
Jethro|3|Exodus 3:1|reuel, moses father in law
Zipporah|3|Exodus 2:21|moses wife, sephora
Joseph|3|Exodus 1:8|
Hur|4|Exodus 17:10|
Jochebed|4|Exodus 6:20|moses mother
Gershom|5|Exodus 2:22|
Eliezer|5|Exodus 18:4|
Amram|5|Exodus 6:20|moses father
Shiphrah|5|Exodus 1:15|
Puah|5|Exodus 1:15|pua
Bezalel|5|Exodus 31:2|bezaleel
Oholiab|5|Exodus 31:6|aholiab
Nadab|5|Exodus 24:1|
Abihu|5|Exodus 24:1|
Eleazar|5|Exodus 6:23|
Ithamar|5|Exodus 6:23|
Phinehas|5|Exodus 6:25|
Korah|5|Exodus 6:21|
God|2|Exodus 3:4|lord, yahweh, i am, jehovah
The Hebrew midwives|3|Exodus 1:15|midwives, midwife
The Israelites|2|Exodus 1:9|israelites, hebrews, people of israel, children of israel, slaves, hebrew slaves
The Egyptians|3|Exodus 14:9|egyptians, egyptian army, pharaohs army, egyptian soldiers, soldiers, pharaohs soldiers
The Egyptian Moses killed|4|Exodus 2:12|egyptian, egyptian man
The taskmasters|4|Exodus 1:11|taskmaster, slave drivers, foremen, slave master
Pharaoh's magicians|4|Exodus 7:11|magicians, magician, sorcerers, wise men of egypt, jannes and jambres, jannes, jambres
Jethro's daughters|5|Exodus 2:16|seven daughters, daughters of jethro, daughters of the priest of midian
The angel of the Lord|4|Exodus 3:2|angel, angel of the lord
Amalek|4|Exodus 17:8|amalekites
The elders of Israel|5|Exodus 24:9|elders, seventy elders, 70 elders
Jacob|3|Exodus 1:1|israel
Abraham|3|Exodus 3:6|
Isaac|3|Exodus 3:6|
Reuben|4|Exodus 1:2|
Simeon|4|Exodus 1:2|
Levi|4|Exodus 1:2|
Judah|4|Exodus 1:2|
Issachar|4|Exodus 1:3|
Zebulun|4|Exodus 1:3|
Benjamin|4|Exodus 1:3|
Dan|4|Exodus 1:4|
Naphtali|4|Exodus 1:4|
Gad|4|Exodus 1:4|
Asher|4|Exodus 1:4|
Uri|5|Exodus 31:2|
Ahisamach|5|Exodus 31:6|
Elisheba|5|Exodus 6:23|aarons wife
Amminadab|5|Exodus 6:23|
Nahshon|5|Exodus 6:23|naashon
Putiel|5|Exodus 6:25|
Gershon|5|Exodus 6:16|
Kohath|5|Exodus 6:16|
Merari|5|Exodus 6:16|
Izhar|5|Exodus 6:18|
Hebron|5|Exodus 6:18|
Uzziel|5|Exodus 6:18|
Libni|5|Exodus 6:17|
Shimei|5|Exodus 6:17|shimi
Mahli|5|Exodus 6:19|mahali
Mushi|5|Exodus 6:19|
Nepheg|5|Exodus 6:21|
Zichri|5|Exodus 6:21|
Mishael|5|Exodus 6:22|
Elzaphan|5|Exodus 6:22|elizaphan
Sithri|5|Exodus 6:22|zithri
Assir|5|Exodus 6:24|
Elkanah|5|Exodus 6:24|
Abiasaph|5|Exodus 6:24|
Hanoch|5|Exodus 6:14|
Pallu|5|Exodus 6:14|
Hezron|5|Exodus 6:14|
Carmi|5|Exodus 6:14|
Jemuel|5|Exodus 6:15|
Jamin|5|Exodus 6:15|
Ohad|5|Exodus 6:15|
Jachin|5|Exodus 6:15|
Zohar|5|Exodus 6:15|
Shaul|5|Exodus 6:15|` },
{ id: "job-people", kind: "who", themes: "wisdom", prompt: "Name someone in the book of Job", answers: `
Job|1|Job 1:1|
Satan|1|Job 1:6|devil, lucifer, the accuser, accuser
God|1|Job 1:1|lord, yahweh, jehovah
Job's wife|2|Job 2:9|wife of job, wife, his wife
Eliphaz|3|Job 2:11|eliphaz the temanite
Bildad|3|Job 2:11|bildad the shuhite
Zophar|3|Job 2:11|zophar the naamathite
Elihu|4|Job 32:2|eliu
Jemimah|5|Job 42:14|jemima
Keziah|5|Job 42:14|kezia
Keren-Happuch|5|Job 42:14|keren
Job's sons and daughters|2|Job 1:2|jobs children, jobs sons, jobs daughters, children, sons, daughters, seven sons, three daughters, jobs kids, ten children
Job's friends|2|Job 2:11|friends, three friends, jobs three friends, jobs comforters
The messengers|4|Job 1:14|messenger, servants, jobs servants, servant
The sons of God|5|Job 1:6|angels, sons of god, heavenly beings
The Sabeans|5|Job 1:15|sabeans
The Chaldeans|5|Job 1:17|chaldeans
Job's brothers and sisters|5|Job 42:11|brothers and sisters, jobs brothers, jobs sisters, jobs family
Barachel|5|Job 32:2|elihus father
Adam|5|Job 31:33|` },
{ id: "jesus-towns", kind: "where", themes: "jesus,places", prompt: "Name a town, city or region Jesus visited", answers: `
Jerusalem|1|Matthew 21:10|
Bethlehem|1|Matthew 2:1|bethlehem of judea
Nazareth|1|Luke 4:16|
Capernaum|2|Matthew 4:13|
Galilee|2|Matthew 4:23|
Jericho|2|Luke 19:1|
Bethany|2|John 12:1|
Cana|2|John 2:1|cana in galilee
Egypt|3|Matthew 2:14|
Samaria|3|John 4:4|samaritan village
Judea|3|John 4:3|judaea, judah
Bethsaida|3|Mark 8:22|
Bethphage|4|Matthew 21:1|bethsphage
Caesarea Philippi|4|Matthew 16:13|caesarea, cesarea philippi
Sychar|5|John 4:5|
Nain|5|Luke 7:11|naim
Tyre|4|Mark 7:24|
Sidon|4|Mark 7:24|
Decapolis|5|Mark 7:31|ten cities
Gennesaret|5|Matthew 14:34|
Dalmanutha|5|Mark 8:10|
Magadan|5|Matthew 15:39|magdala
Perea|5|Matthew 19:1|beyond the jordan
Emmaus|4|Luke 24:13|
Ephraim|5|John 11:54|
Gadara|5|Mark 5:1|gerasa, gadarenes, gerasenes, country of the gerasenes, country of the gadarenes, gergesa, gergesenes, land of the gadarenes
Chorazin|4|Matthew 11:21|korazin
Israel|3|Matthew 2:21|land of israel
The wilderness of Judea|4|Matthew 4:1|wilderness, desert, judean desert, judean wilderness, desert of judea
Bethany beyond the Jordan|5|John 1:28|bethabara
Zebulun and Naphtali|5|Matthew 4:13|zebulun, naphtali` },
{ id: "instruments", kind: "thing", themes: "worship", prompt: "Name a musical instrument in the Bible", answers: `
Harp|1|1 Samuel 16:23|harps, hand harp
Trumpet|1|Joshua 6:4|trumpets, silver trumpets
Lyre|2|Daniel 3:5|lyres, kinnor
Drum|3|Psalm 150:4|drums
Tambourine|2|Exodus 15:20|timbrel, tambourines, tabrets, timbrels, tabor
Cymbals|2|Psalm 150:5|cymbal
Flute|3|Daniel 3:5|flutes, pipe, recorder, whistle
Shofar|3|Joshua 6:5|ram's horn, rams horn, horn, horns, shofars, ram horn, rams horns, ram horns, cornet
Pipes|4|Daniel 3:5|bagpipe, bagpipes, organ, pipe organ, reed pipe
Lute|4|Psalm 57:8|psaltery, lutes, viol, nebel
Stringed instruments|4|Psalm 150:4|strings, stringed instrument
Zither|5|Daniel 3:5|sackbut, sambuca, dulcimer
Castanets|5|2 Samuel 6:5|sistrums, sistrum, rattles, rattle
Bells|5|Exodus 28:33|bell
Gong|5|1 Corinthians 13:1|brass, brass gong, noisy gong
Ten-stringed harp|5|Psalm 33:2|ten stringed lyre, ten stringed instrument, ten strings, instrument of ten strings, 10 string harp
Trigon|5|Daniel 3:5|` },
{ id: "psalm-23", kind: "thing", themes: "wisdom,prayer", prompt: "Name a person or thing mentioned in Psalm 23", answers: `
Shepherd|1|Psalm 23:1|good shepherd, my shepherd
Green pastures|1|Psalm 23:2|pastures, pasture, green pasture, grass, green, field, meadows, green grass, fields
Still waters|1|Psalm 23:2|water, waters, quiet waters, still water, stream, streams, river, rivers
Valley of the shadow of death|1|Psalm 23:4|valley, shadow of death, shadow, death, darkest valley, dark valley, valley of death
Rod|2|Psalm 23:4|rod and staff, rod and thy staff
Staff|2|Psalm 23:4|
Table|3|Psalm 23:5|banquet, feast, meal
Cup|3|Psalm 23:5|my cup, cup runneth over, my cup runneth over, cup overflows, overflowing cup
Oil|3|Psalm 23:5|anointing oil, anointing, anoint, anointed
Soul|3|Psalm 23:3|my soul
Enemies|4|Psalm 23:5|enemy,foes,mine enemies
House of the Lord|3|Psalm 23:6|house, gods house, house of god
Goodness|4|Psalm 23:6|goodness and mercy
Mercy|4|Psalm 23:6|loving kindness, lovingkindness, love
Paths of righteousness|4|Psalm 23:3|paths, righteousness, path, right paths, paths of justice
Head|5|Psalm 23:5|my head
Evil|5|Psalm 23:4|
The Lord|1|Psalm 23:1|god, yahweh, jehovah
Comfort|4|Psalm 23:4|
Fear|4|Psalm 23:4|no fear
Life|5|Psalm 23:6|days, all the days of my life, days of my life, my life
His name|5|Psalm 23:3|name, names sake, his names sake
Want|4|Psalm 23:1|i shall not want, lack, nothing
David|4|Psalm 23:1|king david
Forever|5|Psalm 23:6|eternity` },
{ id: "offerings", kind: "thing", themes: "worship,moses", prompt: "Name one of the five main offerings in Leviticus", hint: "Leviticus 1–7", answers: `
Burnt offering|1|Leviticus 1:3|burnt, burnt sacrifice, burnt offerings, whole burnt offering, holocaust
Sin offering|2|Leviticus 4:3|sin, purification offering, offering for sin
Grain offering|3|Leviticus 2:1|grain, meal offering, meat offering, cereal offering, food offering, meal, cereal, bread offering, flour offering
Peace offering|3|Leviticus 3:1|peace, fellowship offering, peace offerings, thank offering, thanksgiving offering, fellowship, communion sacrifice, communion offering, offering of well being, well being offering, thanksgiving
Trespass offering|5|Leviticus 5:15|guilt offering, trespass, guilt, reparation offering` },
{ id: "ark-people", kind: "who", themes: "beginnings", prompt: "Name someone who was on Noah's ark", answers: `
Noah|1|Genesis 7:13|noe
Noah's wife|2|Genesis 7:13|wife of noah, mrs noah, his wife
Shem|2|Genesis 7:13|sem, noahs sons, sons of noah, noahs son, his sons, noahs three sons, three sons
Ham|2|Genesis 7:13|cham
Japheth|4|Genesis 7:13|
Shem's wife|5|Genesis 7:13|noahs daughters in law, sons wives, wives of noahs sons, daughter in law, wife of shem, daughters in law, noahs sons wives, his sons wives, their wives
Ham's wife|5|Genesis 7:13|wife of ham
Japheth's wife|5|Genesis 7:13|wife of japheth` },
// ---------------------------------------------------------------- Day 7
{ id: "daniel-people", kind: "who", themes: "exile,courage", prompt: "Name someone in the book of Daniel", answers: `
Daniel|1|Daniel 1:6|belteshazzar
Nebuchadnezzar|1|Daniel 1:1|nebuchadrezzar, king neb, king, king of babylon
Shadrach|1|Daniel 1:7|hananiah, shadrach meshach and abednego, daniels three friends, three friends, daniels friends
Meshach|2|Daniel 1:7|mishael
Abednego|2|Daniel 1:7|azariah
Belshazzar|3|Daniel 5:1|
Darius|2|Daniel 5:31|darius the mede
Gabriel|3|Daniel 8:16|angel gabriel
Michael|4|Daniel 10:13|archangel michael, michael the archangel
Cyrus|4|Daniel 6:28|
Jehoiakim|5|Daniel 1:1|
Ashpenaz|5|Daniel 1:3|chief of the eunuchs, prince of the eunuchs
Arioch|5|Daniel 2:14|
Jeremiah|5|Daniel 9:2|
Ahasuerus|5|Daniel 9:1|xerxes
God|2|Daniel 2:28|lord, yahweh, god of heaven, most high
The fourth man in the fire|2|Daniel 3:25|fourth man, fourth man in the furnace, angel in the fire, angel, son of the gods, son of god, angel in the furnace
The Ancient of Days|4|Daniel 7:9|ancient of days
The son of man|4|Daniel 7:13|son of man
The Anointed One|5|Daniel 9:25|messiah, anointed prince, christ
The wise men of Babylon|3|Daniel 2:2|wise men, magicians, astrologers, enchanters, sorcerers, chaldeans, babylonian wise men, magi
The officials who plotted against Daniel|3|Daniel 6:4|satraps, presidents, governors, daniels enemies, officials, daniels accusers, administrators, princes, jealous officials
The queen|5|Daniel 5:10|queen, queen mother
The steward|5|Daniel 1:11|steward, melzar, guard, overseer
Moses|5|Daniel 9:11|
The watcher|5|Daniel 4:13|watcher, holy one, watchers
The prince of Persia|5|Daniel 10:13|prince of persia
The prince of Greece|5|Daniel 10:20|prince of greece
The angel who shut the lions' mouths|3|Daniel 6:22|angel in the lions den
The soldiers who died at the furnace|5|Daniel 3:22|soldiers, soldiers who threw them into the fire
The king of the south|5|Daniel 11:5|king of the south` },
{ id: "trees", kind: "thing", themes: "nature", prompt: "Name a tree, plant or flower in the Bible", answers: `
Fig tree|1|Matthew 21:19|fig, figs, fig leaves, fig leaf, fig trees
Olive tree|1|Judges 9:8|olive,olives,olive trees,olive branch,wild olive,wild olive tree,olive leaf,oil tree
Vine|1|John 15:1|grapevine, grapes, grape, vines, grapevines, vineyard, branches, vineyards, branch
Cedar|2|1 Kings 5:6|cedars, cedar of lebanon, cedar tree, cedar trees, cedars of lebanon
Palm tree|2|John 12:13|palm, palms, date palm, palm trees, palm branches, palm branch, dates
Mustard|2|Matthew 13:31|mustard seed, mustard plant, mustard tree, mustard seeds
Lily|2|Matthew 6:28|lilies, lilies of the field, lily of the valleys, lilies of the valley
Sycamore|2|Luke 19:4|sycamore fig, sycomore, sycamore tree, sycamore fig tree
Wheat|2|Matthew 13:25|corn, grain
Thorns|2|Matthew 27:29|thorn, thornbush, thorn bush, briers, thistles, thistle, brier, thorn bushes, crown of thorns
Hyssop|3|Exodus 12:22|hyssop plant, hyssop branch
Rose|3|Song of Solomon 2:1|rose of sharon, roses, rose of sharon flower
Oak|3|Genesis 35:4|oaks, oak tree, oak trees, holm oak, holm tree
Acacia|3|Exodus 25:10|shittim, shittah, acacia tree, acacia wood, shittim tree
Barley|3|Ruth 1:22|
Reeds|3|Exodus 2:3|bulrushes, papyrus, reed, bulrush, rushes, papyrus reeds, rush, papyrus plant, flags
Pomegranate|3|Deuteronomy 8:8|pomegranates, pomegranate tree
Almond|4|Numbers 17:8|almond tree, almonds, hazel, hazel tree
Myrtle|4|Zechariah 1:8|myrtle trees
Apple tree|4|Song of Solomon 2:3|apple, apples
Cypress|4|Isaiah 44:14|fir, fir tree, cypress trees, gopher wood, gopher, fir trees
Willow|4|Psalm 137:2|willows, willow trees, weeping willow
Flax|4|Exodus 9:31|flax plant
Aloe|4|John 19:39|aloes, aloe vera, lign aloes
Mint|4|Matthew 23:23|mint leaves
Mandrake|5|Genesis 30:14|mandrakes
Gourd|5|Jonah 4:6|castor oil plant, vine of jonah, jonahs plant, gourds, castor bean plant, castor bean, wild gourds, wild gourd
Cumin|5|Matthew 23:23|cummin, black cumin, fitches, caraway
Dill|5|Matthew 23:23|anise
Broom tree|5|1 Kings 19:4|broom, broom bush, white broom, juniper, juniper tree, juniper bush
Wormwood|5|Revelation 8:11|absinthe
Mulberry|5|2 Samuel 5:24|sycamine, mulberry tree, mulberry trees, black mulberry, sycamine tree
Terebinth|5|Isaiah 6:13|terebinth tree, elm, teil tree, terebinths
Cucumber|5|Numbers 11:5|cucumbers
Henna|5|Song of Solomon 1:14|camphire, henna blossoms
Crocus|5|Isaiah 35:1|autumn crocus
Coriander|5|Exodus 16:31|
Saffron|5|Song of Solomon 4:14|
Tree of life|1|Genesis 2:9|
Tree of the knowledge of good and evil|1|Genesis 2:17|tree of knowledge, tree of knowledge of good and evil, tree of good and evil, forbidden tree, knowledge of good and evil
Burning bush|2|Exodus 3:2|bush, burning bush tree
Grass|2|Isaiah 40:8|green grass
Flowers of the field|3|Isaiah 40:6|flower of the field, wildflower, flower, flowers
Weeds|3|Matthew 13:25|weed, tares, tare, darnel, darnel weeds, cockles
Frankincense|3|Song of Solomon 4:14|frankincense tree, incense tree
Myrrh|3|Song of Solomon 4:14|myrrh tree, myrrh bush
Cinnamon|4|Exodus 30:23|cinnamon tree
Cassia|5|Exodus 30:24|cassia tree
Calamus|5|Song of Solomon 4:14|sweet cane, fragrant cane, cane, sugar cane, sweet calamus
Spikenard|4|John 12:3|nard, spikenard plant
Balm of Gilead|4|Jeremiah 8:22|balm, balsam, balm tree
Bramble|4|Judges 9:14|bramble bush, buckthorn
Nettles|5|Proverbs 24:31|stinging nettles
Tamarisk|5|Genesis 21:33|tamarisk tree,grove
Poplar|4|Genesis 30:37|poplar tree, white poplar
Plane tree|5|Genesis 30:37|plane,chestnut,chestnut tree,chesnut tree,chesnut
Pine|4|Isaiah 60:13|pine trees, pines
Box tree|5|Isaiah 60:13|boxwood, box
Algum tree|5|2 Chronicles 9:10|algum, almug, almug wood, almug trees, sandalwood, algum trees
Ebony|5|Ezekiel 27:15|ebony tree
Lotus|5|Job 40:21|lotus trees, lotus plant
Bay tree|5|Psalm 37:35|green bay tree, bay, laurel
Thyine wood|5|Revelation 18:12|citron, citron tree, citron wood, thyine
Pistachio|5|Genesis 43:11|pistachio nuts, pistachio tree, nuts, nut
Nut tree|5|Song of Solomon 6:11|walnut, walnut tree
Lentils|4|Genesis 25:34|lentil
Beans|4|2 Samuel 17:28|bean
Millet|5|Ezekiel 4:9|
Spelt|5|Exodus 9:32|rye,emmer,rie
Melons|5|Numbers 11:5|melon, watermelon
Leeks|5|Numbers 11:5|leek
Onions|5|Numbers 11:5|onion
Garlic|5|Numbers 11:5|
Rue|5|Luke 11:42|
Hemlock|5|Hosea 10:4|gall
Galbanum|5|Exodus 30:34|
Tumbleweed|5|Psalm 83:13|wheel
Saltwort|5|Job 30:4|mallow, mallows, salt herbs
Caper|5|Ecclesiastes 12:5|caperberry, capers
Carob|5|Luke 15:16|carob pods, carob tree, pods, husks, locust tree
Bitter herbs|4|Exodus 12:8|bitter herb, herbs, herb
Shrub|5|Genesis 21:15|shrubs, bushes
Ash tree|5|Isaiah 44:14|ash` },
{ id: "acts-people", kind: "who", themes: "church", prompt: "Name someone in the book of Acts, apart from Jesus", answers: `
Paul|1|Acts 13:9|saul, saul of tarsus, apostle paul
Peter|1|Acts 2:14|simon peter
Stephen|2|Acts 6:5|steven
Barnabas|2|Acts 4:36|joseph called barnabas, joseph barnabas
Silas|2|Acts 15:22|silvanus, sylvanus
John|2|Acts 3:1|apostle john
Philip|2|Acts 8:5|philip the evangelist, phillip
Timothy|2|Acts 16:1|timotheus
Lydia|3|Acts 16:14|
Cornelius|3|Acts 10:1|
Ananias|3|Acts 5:1|ananias of damascus, ananias husband of sapphira
Sapphira|3|Acts 5:1|
James|3|Acts 12:2|james brother of john, james brother of jesus, james the apostle
Mary|3|Acts 1:14|mary mother of jesus,mother of jesus,virgin mary,mother mary
Matthias|3|Acts 1:26|
John Mark|3|Acts 12:12|mark
Priscilla|3|Acts 18:2|prisca
Aquila|3|Acts 18:2|
Apollos|3|Acts 18:24|
Tabitha|3|Acts 9:36|dorcas
Ethiopian eunuch|3|Acts 8:27|ethiopian, eunuch, ethiopian official, ethiopian man
Philippian jailer|4|Acts 16:27|jailer, jailor, jail keeper, jailer at philippi
Herod Agrippa|4|Acts 12:1|herod, agrippa, agrippa ii, agrippa i
Gamaliel|4|Acts 5:34|
Rhoda|4|Acts 12:13|
Eutychus|4|Acts 20:9|man who fell asleep, young man who fell out of the window
Felix|4|Acts 23:24|governor felix
Festus|4|Acts 24:27|porcius festus
Simon the sorcerer|4|Acts 8:9|simon magus, simon, simon the magician
Agabus|5|Acts 11:28|
Bernice|5|Acts 25:13|berenice
Drusilla|5|Acts 24:24|
Demetrius|5|Acts 19:24|demetrius the silversmith
Elymas|5|Acts 13:8|bar jesus, elymas the sorcerer
Sergius Paulus|5|Acts 13:7|
Gallio|5|Acts 18:12|
Publius|5|Acts 28:7|chief of malta
Aeneas|5|Acts 9:33|
Damaris|5|Acts 17:34|
Dionysius|5|Acts 17:34|dionysius the areopagite
Claudius Lysias|5|Acts 23:26|lysias
Tertullus|5|Acts 24:1|
Crispus|5|Acts 18:8|
Sosthenes|5|Acts 18:17|
Jason|5|Acts 17:5|
Julius|5|Acts 27:1|julius the centurion
Sceva|5|Acts 19:14|sons of sceva, seven sons of sceva, scevas sons
Joseph Barsabbas|5|Acts 1:23|barsabbas, justus, joseph justus, joseph called barsabbas
Judas Iscariot|4|Acts 1:16|judas
Mnason|5|Acts 21:16|
Trophimus|5|Acts 21:29|
Aristarchus|5|Acts 19:29|
Gaius|5|Acts 19:29|
Andrew|3|Acts 1:13|
Thomas|3|Acts 1:13|
Matthew|3|Acts 1:13|levi
Bartholomew|4|Acts 1:13|nathanael
Simon the Zealot|4|Acts 1:13|
Prochorus|5|Acts 6:5|
Nicanor|5|Acts 6:5|
Timon|5|Acts 6:5|
Parmenas|5|Acts 6:5|
Nicolaus|5|Acts 6:5|nicolas
Sopater|5|Acts 20:4|
Secundus|5|Acts 20:4|
Tychicus|5|Acts 20:4|
Erastus|5|Acts 19:22|
Candace|5|Acts 8:27|kandake, queen of the ethiopians
Caiaphas|4|Acts 4:6|
Annas|4|Acts 4:6|
The Holy Spirit|2|Acts 2:4|holy spirit, holy ghost, spirit
God|2|Acts 2:17|lord, father
The apostles|2|Acts 1:2|apostles, disciples, twelve, eleven, believers, christians
The lame man at the temple gate|3|Acts 3:2|lame man, lame beggar, beggar, lame man at the gate, man at the beautiful gate, crippled man, beggar at the gate, crippled beggar
The slave girl who told fortunes|4|Acts 16:16|slave girl, fortune teller, fortune telling girl, girl with a spirit, servant girl
The angel of the Lord|3|Acts 12:7|angel, angels, angel of the lord
James, son of Alphaeus|5|Acts 1:13|james the less
Judas, son of James|5|Acts 1:13|judas son of james, jude, thaddaeus, thaddeus
Judas Barsabbas|5|Acts 15:22|judas called barsabbas
Judas of Damascus|5|Acts 9:11|
Judas the Galilean|5|Acts 5:37|judas of galilee
Theudas|5|Acts 5:36|
Theophilus|4|Acts 1:1|
Simon the tanner|4|Acts 9:43|tanner
Simeon Niger|5|Acts 13:1|niger, simeon called niger
Lucius|5|Acts 13:1|lucius of cyrene
Manaen|5|Acts 13:1|
Blastus|5|Acts 12:20|
Tyrannus|5|Acts 19:9|
Titius Justus|5|Acts 18:7|titus justus
Alexander|5|Acts 19:33|
Ananias the high priest|5|Acts 23:2|high priest ananias, high priest
Claudius|5|Acts 18:2|claudius caesar, emperor claudius
Caesar|4|Acts 25:11|
Pontius Pilate|4|Acts 4:27|pilate
John the Baptist|3|Acts 13:24|
Paul's nephew|5|Acts 23:16|pauls sisters son, nephew of paul
Paul's sister|5|Acts 23:16|sister of paul
Philip's daughters|5|Acts 21:9|four daughters of philip, daughters of philip, four daughters who prophesied
The Macedonian man|4|Acts 16:9|man of macedonia, macedonian, man from macedonia
The lame man at Lystra|5|Acts 14:8|man at lystra, crippled man at lystra
The Egyptian rebel|5|Acts 21:38|egyptian
The town clerk|5|Acts 19:35|town clerk, city clerk
Publius' father|5|Acts 28:8|father of publius
Satan|4|Acts 5:3|devil
David|3|Acts 2:25|king david
Moses|3|Acts 7:20|
Abraham|3|Acts 7:2|
Isaac|4|Acts 7:8|
Jacob|4|Acts 7:8|israel
Joseph, son of Jacob|4|Acts 7:9|joseph
Pharaoh|4|Acts 7:10|
Pharaoh's daughter|5|Acts 7:21|
Aaron|5|Acts 7:40|
Joshua|5|Acts 7:45|
Solomon|4|Acts 7:47|
Saul, son of Kish|5|Acts 13:21|
Kish|5|Acts 13:21|
Jesse|5|Acts 13:22|
Samuel|4|Acts 3:24|
Joel|4|Acts 2:16|
Isaiah|4|Acts 8:28|esaias
Hamor|5|Acts 7:16|
Timothy's mother|5|Acts 16:1|eunice, mother of timothy
Jesus' brothers|5|Acts 1:14|brothers of jesus
Artemis|5|Acts 19:28|diana
Zeus|5|Acts 14:12|jupiter
Hermes|5|Acts 14:12|mercury
Luke|4|Acts 16:10|doctor luke` },
{ id: "love-is", kind: "phrase", themes: "letters", prompt: "Finish it: \u201cLove is\u2026\u201d or \u201cLove is not\u2026\u201d", hint: "1 Corinthians 13:4–8. One word or phrase", answers: `
Patient|1|1 Corinthians 13:4|patience, love is patient, long suffering, longsuffering, suffers long, suffereth long, slow to anger, it is patient
Kind|1|1 Corinthians 13:4|love is kind, kindness, it is kind
Not envious|2|1 Corinthians 13:4|envy, does not envy, envious, jealous, not jealous, doesnt envy, envieth not, jealousy, not envy, never jealous, it does not envy, love does not envy
Not boastful|2|1 Corinthians 13:4|boast, does not boast, boastful, brag, doesnt brag, bragging, braggy, vaunteth not itself, conceited, showing off, not conceited, never boastful, not bragging, it does not boast, love does not boast
Not proud|3|1 Corinthians 13:4|proud, arrogant, not arrogant, not puffed up, pride, does not have pride, prideful, not prideful, is not proud, puffed up, not pompous, arrogance, pompous, never proud, it is not proud, love is not proud
Not rude|4|1 Corinthians 13:5|rude, does not dishonor others, inappropriate, does not behave rudely, doth not behave itself unseemly, dishonoring, does not dishonor, not dishonoring, polite, never rude, rudeness, unseemly, ill mannered, it is not rude, love is not rude
Not self-seeking|4|1 Corinthians 13:5|self seeking, selfish, not selfish, does not seek its own, does not insist on its own way, seeketh not her own, does not seek its own way, never selfish, not demanding, demanding, doesnt demand its own way, insist on its own way, own way, it is not self seeking, love is not self seeking, love is not selfish
Not easily angered|4|1 Corinthians 13:5|easily angered, angry, not angry, provoked, not provoked, irritable, not irritable, anger, not easily provoked, does not get angry easily, easily provoked, quick tempered, not quick tempered, doesnt get angry, short tempered, it is not easily angered, love is not easily angered
Keeps no record of wrongs|4|1 Corinthians 13:5|no record of wrongs, record of wrongs, resentful, not resentful, takes no account of evil, keeps no score, forgiving, does not keep a record of wrongs, thinketh no evil, thinks no evil, does not brood over injury, doesnt hold grudges, keeps no record of being wronged, doesnt keep score, it keeps no record of wrongs, love keeps no record of wrongs
Rejoices with the truth|5|1 Corinthians 13:6|truth, rejoices in the truth, rejoices in truth, rejoices when the truth wins out, truthful, glad about the truth, joyful, honest
Bears all things|5|1 Corinthians 13:7|bears, protects, always protects, beareth all things, always protective, never gives up, puts up with everything, protecting, bear, it always protects, love bears all things
Believes all things|5|1 Corinthians 13:7|believes, trusts, always trusts, trusting, always trusting, never loses faith, trust, always believes, believes everything, believing, believe, it always trusts, love believes all things
Hopes all things|5|1 Corinthians 13:7|hopes, always hopes, hope, hopeful, always hopeful, hopes for everything, hoping, it always hopes, love hopes all things
Endures all things|5|1 Corinthians 13:7|endures, perseveres, always perseveres, always endures, enduring, persevering, endures through every circumstance, endures everything, perseverance, always persevering, puts up with all things, endure, it always perseveres, love endures all things
Never fails|2|1 Corinthians 13:8|unfailing, love never fails, eternal, never ends, does not fail, love never ends, never ending, lasts forever, forever, never dies, everlasting, never failing, fail
Does not delight in evil|5|1 Corinthians 13:6|not happy with evil, does not rejoice in evil, does not rejoice at wrongdoing, does not rejoice in unrighteousness, not glad about evil, evil, unrighteousness, rejoiceth not in iniquity, does not rejoice in iniquity, wrongdoing, injustice` },
{ id: "deacons", kind: "who", themes: "church", prompt: "Name one of the seven men chosen to serve in Acts 6", answers: `
Stephen|1|Acts 6:5|steven
Philip|2|Acts 6:5|philip the evangelist
Prochorus|4|Acts 6:5|procorus
Nicanor|5|Acts 6:5|
Timon|4|Acts 6:5|
Parmenas|5|Acts 6:5|
Nicolaus|4|Acts 6:5|nicolas, nicholas, nicolaus of antioch` },
{ id: "battles", kind: "thing", themes: "courage,conquest", prompt: "Name something used in the battles of Moses, Joshua, Gideon or David", hint: "A weapon, tool or signal", answers: `
Trumpets|1|Joshua 6:4|trumpet, rams horns, rams horn, horns, shofar, shofars, 300 trumpets, seven trumpets, trumpets of rams horns, ram horn
Sling|1|1 Samuel 17:40|slingshot, sling and stone, davids sling
Stones|1|1 Samuel 17:40|stone, five stones, five smooth stones, rock, smooth stones, 5 stones, 5 smooth stones, five small stones, pebbles, rocks, smooth stone
Sword|1|1 Samuel 17:51|swords, goliaths sword, blade
Ark of the covenant|2|Joshua 6:6|ark, the ark of the lord, ark of god
Torches|2|Judges 7:16|torch, lamps, lamp, fire torches, lanterns, torches and pitchers, torches and jars, torch and pitcher
Jars|3|Judges 7:16|pitchers, jar, pitcher, clay jars, empty jars, clay jar, clay pots, empty pitchers, pots, clay pitchers, pot, clay pot
Spear|3|1 Samuel 17:7|spears, goliaths spear, lance
Moses' staff|3|Exodus 17:9|rod, staff, rod of god, gods rod, staff of god, moses rod, rod of moses, stick, staffs, sticks
Shouting|3|Joshua 6:20|shout, a shout, shouts, yelling, battle cry, war cry, sword of the lord and of gideon, sword for the lord and for gideon, loud shout, yell
Hailstones|4|Joshua 10:11|hail, stones from heaven
Shield|3|1 Samuel 17:7|shields, shield bearer
Helmet|4|1 Samuel 17:5|helmets, bronze helmet
Javelin|5|1 Samuel 18:10|dart,javelins,darts
Armor|3|1 Samuel 17:38|sauls armor, armour, coat of mail, breastplate, sauls armour, coat of armor, goliaths armor, bronze armor, chain mail
Scarlet cord|5|Joshua 2:18|scarlet thread, rahabs cord, red cord, red rope, scarlet rope, red thread, rahabs scarlet cord, crimson cord
Moses' raised hands|3|Exodus 17:11|raised hands, hands, arms, moses arms, moses raised arms, hands lifted up, moses hand, hand, arm
Bow and arrows|3|2 Samuel 1:22|bow, arrows, arrow, bows, bow and arrow, bows and arrows
David's shepherd's bag|4|1 Samuel 17:40|bag, pouch, shepherds bag, shepherds pouch, shoulder bag
David's staff|4|1 Samuel 17:40|shepherds staff, shepherds stick, davids stick
Marching|3|Joshua 6:3|marching around the city, marching around the walls, walking around the walls, march
The sun and moon|4|Joshua 10:13|sun, moon, sun standing still, sun stood still, sun and moon
Gideon's fleece|4|Judges 6:37|fleece, wool fleece
Chariots|3|Joshua 11:6|chariot, horses, horse, iron chariots, horses and chariots
Fire|4|Joshua 8:19|burning
The stone Moses sat on|5|Exodus 17:12|stone seat, moses seat
An ambush|5|Joshua 8:2|ambush, trap, surprise attack
Rahab's rope|5|Joshua 2:15|rope, cord
The ephod|5|1 Samuel 30:7|ephod
Hornets|5|Joshua 24:12|hornet
The Red Sea|3|Exodus 14:27|red sea, sea
Prayer|4|1 Samuel 30:8|praying` },
{ id: "horsemen", kind: "thing", themes: "revelation", prompt: "Name the color or rider of one of the four horses in Revelation 6", answers: `
White|2|Revelation 6:2|conquest, white horse, conqueror, victory, white horse rider, rider on the white horse, conquering
Red|2|Revelation 6:4|war, red horse, fiery red, bright red, fiery red horse, rider on the red horse, red horses
Black|3|Revelation 6:5|famine, black horse, hunger, rider on the black horse, starvation
Pale|5|Revelation 6:8|pale horse, green, pale green, ashen, grey, gray, greenish, ashy, sickly green, pestilence, plague, ashen horse, pale green horse, yellowish green, sickness, disease
Death|1|Revelation 6:8|rider on the pale horse
Hades|5|Revelation 6:8|hell, the grave` },
// ---------------------------------------------------------------- Day 8
{ id: "elijah-story", kind: "who", themes: "kings,prophets", prompt: "Name someone in the stories of Elijah and Elisha", answers: `
Elijah|1|1 Kings 17:1|elias, elijah the tishbite
Elisha|1|1 Kings 19:19|eliseus
Ahab|1|1 Kings 18:1|achab
Jezebel|1|1 Kings 18:4|
Naaman|2|2 Kings 5:1|naaman the leper
Widow of Zarephath|3|1 Kings 17:9|widow, zarephath widow, widow of sarepta
Prophets of Baal|2|1 Kings 18:22|baals prophets, baal prophets, prophet of baal, 450 prophets of baal, false prophets
Gehazi|4|2 Kings 4:12|elishas servant
Naboth|3|1 Kings 21:1|
Obadiah|4|1 Kings 18:3|
Shunammite woman|4|2 Kings 4:12|shunammite, woman of shunem, woman from shunem, rich woman of shunem, shunamite woman
Hazael|5|1 Kings 19:15|
Jehu|4|1 Kings 19:16|
Shaphat|5|1 Kings 19:16|
Ben-Hadad|5|2 Kings 8:7|benhadad
Ahaziah|5|2 Kings 1:2|
Jehoshaphat|5|2 Kings 3:14|
Jehoram|5|2 Kings 3:1|joram
Joash|5|2 Kings 13:14|jehoash
Naaman's servant girl|5|2 Kings 5:2|servant girl, naamans maid, little maiden, israelite girl, slave girl, little girl, maid, young girl from israel
God|2|1 Kings 19:9|lord, yahweh
The widow's son|3|1 Kings 17:17|widows son, son of the widow, widow of zarephaths son, boy elijah raised
The Shunammite's son|4|2 Kings 4:32|shunammites son, shunammite womans son, boy elisha raised
The Shunammite's husband|5|2 Kings 4:14|shunammites husband
The angel|3|1 Kings 19:5|angel, angel of the lord
The widow with the oil|3|2 Kings 4:1|widow with the jar of oil, prophets widow, widow and her oil, woman with the oil, widow with oil
The widow's two sons|5|2 Kings 4:1|two sons, widows sons
Prophets of Asherah|5|1 Kings 18:19|asherah prophets
The sons of the prophets|4|2 Kings 2:3|sons of the prophets, company of prophets, company of the prophets, young prophets, school of prophets, prophets
The boys who mocked Elisha|3|2 Kings 2:23|boys who mocked elisha, youths, boys, young men, mocking boys, children, kids who mocked elisha, youths who mocked elisha, 42 youths, young boys, mocking children, boys who made fun of elisha
The four lepers|4|2 Kings 7:3|lepers, four lepers, 4 lepers, leper, lepers at the gate
Elijah's servant|4|1 Kings 18:43|elijahs servant, servant who saw the cloud
The captain of fifty|5|2 Kings 1:9|captain, captains of fifty, soldiers, captain and his fifty men
Naaman's wife|5|2 Kings 5:2|wife of naaman
Naaman's servants|5|2 Kings 5:13|servants, servants of naaman
The blinded Syrian army|4|2 Kings 6:18|syrian army, syrians, aramean army, arameans, syrian soldiers
Elisha's frightened servant|5|2 Kings 6:15|elishas young servant, servant who saw the chariots of fire
The captain who doubted|5|2 Kings 7:2|officer who doubted, kings officer
The man from Baal Shalishah|5|2 Kings 4:42|man with twenty loaves
The man raised in Elisha's tomb|5|2 Kings 13:21|man who touched elishas bones, dead man
The false witnesses against Naboth|5|1 Kings 21:13|false witnesses, two scoundrels, wicked men
The young prophet who anointed Jehu|5|2 Kings 9:4|young prophet
King of Edom|5|2 Kings 3:9|
Baal|3|1 Kings 18:26|
Micaiah|5|1 Kings 22:8|
Zedekiah, son of Chenaanah|5|1 Kings 22:11|zedekiah
Imlah|5|1 Kings 22:8|
Chenaanah|5|1 Kings 22:11|
Amon|5|1 Kings 22:26|amon the governor
Bidkar|5|2 Kings 9:25|
Nimshi|5|2 Kings 9:2|
Omri|5|1 Kings 16:16|
Ethbaal|5|1 Kings 16:31|
Hiel|5|1 Kings 16:34|
Mesha|5|2 Kings 3:4|king of moab
Baal-Zebub|5|2 Kings 1:2|beelzebub
Athaliah|5|2 Kings 8:26|` },
{ id: "genesis-men", kind: "who", themes: "beginnings,patriarchs", prompt: "Name a man in the book of Genesis", answers: `
Adam|1|Genesis 3:17|
Noah|1|Genesis 6:8|noe
Abraham|1|Genesis 17:5|abram
Isaac|1|Genesis 21:3|
Jacob|1|Genesis 25:26|israel
Joseph|1|Genesis 37:2|joseph son of jacob, zaphenath paneah
Cain|1|Genesis 4:1|
Abel|1|Genesis 4:2|
Esau|2|Genesis 25:25|edom
Lot|2|Genesis 12:4|
Ishmael|2|Genesis 16:11|
Seth|2|Genesis 4:25|sheth
Methuselah|2|Genesis 5:21|methusaleh, mathusala
Judah|2|Genesis 29:35|
Benjamin|2|Genesis 35:18|benoni, ben oni
Reuben|3|Genesis 29:32|
Simeon|3|Genesis 29:33|
Levi|3|Genesis 29:34|
Dan|3|Genesis 30:6|
Naphtali|3|Genesis 30:8|
Gad|3|Genesis 30:11|
Asher|3|Genesis 30:13|
Issachar|4|Genesis 30:18|
Zebulun|4|Genesis 30:20|
Shem|3|Genesis 5:32|
Ham|3|Genesis 5:32|
Japheth|3|Genesis 5:32|
Enoch|3|Genesis 5:18|
Laban|3|Genesis 24:29|rebekahs brother
Potiphar|3|Genesis 37:36|captain of the guard
Pharaoh|2|Genesis 12:15|king of egypt
Melchizedek|3|Genesis 14:18|melchisedec, king of salem
Manasseh|3|Genesis 41:51|
Ephraim|3|Genesis 41:52|
Nimrod|4|Genesis 10:8|
Lamech|4|Genesis 4:19|
Terah|4|Genesis 11:26|abrahams father
Abimelech|4|Genesis 20:2|
Nahor|5|Genesis 11:26|
Haran|5|Genesis 11:26|
Bethuel|5|Genesis 22:22|
Enos|5|Genesis 4:26|enosh
Jared|5|Genesis 5:15|
Mahalalel|5|Genesis 5:12|mahalaleel
Kenan|5|Genesis 5:9|cainan
Jubal|5|Genesis 4:21|
Jabal|5|Genesis 4:20|
Tubal-Cain|5|Genesis 4:22|
Canaan|4|Genesis 9:18|
Cush|5|Genesis 10:6|
Peleg|5|Genesis 10:25|
Eber|5|Genesis 10:21|
Arphaxad|5|Genesis 10:22|arpachshad
Serug|5|Genesis 11:20|
Reu|5|Genesis 11:18|
Shelah|5|Genesis 38:5|
Er|5|Genesis 38:3|
Onan|5|Genesis 38:4|
Perez|5|Genesis 38:29|pharez
Zerah|5|Genesis 38:30|
Shechem|5|Genesis 34:2|sichem
Hamor|5|Genesis 34:2|
Ephron|5|Genesis 23:8|
Eliezer|5|Genesis 15:2|eliezer of damascus, abrahams servant
Midian|5|Genesis 25:2|
Potiphera|5|Genesis 41:45|potipherah
Abimael|5|Genesis 10:28|
Chedorlaomer|5|Genesis 14:1|kedorlaomer
Phicol|5|Genesis 21:22|phichol
Kedar|5|Genesis 25:13|
Moab|5|Genesis 19:37|
Ben-Ammi|5|Genesis 19:38|
Amalek|5|Genesis 36:12|
Pharaoh's cupbearer|3|Genesis 40:5|cupbearer, butler, pharaohs butler, chief cupbearer
Pharaoh's baker|3|Genesis 40:5|baker, chief baker
The prison warden|5|Genesis 39:21|jailer, warden, keeper of the prison, prison keeper
Joseph's steward|5|Genesis 44:1|steward, josephs servant
Irad|5|Genesis 4:18|
Mehujael|5|Genesis 4:18|
Methushael|5|Genesis 4:18|methusael
Gomer|5|Genesis 10:2|
Magog|5|Genesis 10:2|
Madai|5|Genesis 10:2|
Javan|5|Genesis 10:2|
Tubal|5|Genesis 10:2|
Meshech|5|Genesis 10:2|
Tiras|5|Genesis 10:2|
Ashkenaz|5|Genesis 10:3|
Riphath|5|Genesis 10:3|
Togarmah|5|Genesis 10:3|
Elishah|5|Genesis 10:4|
Tarshish|5|Genesis 10:4|
Kittim|5|Genesis 10:4|
Dodanim|5|Genesis 10:4|
Mizraim|5|Genesis 10:6|
Put|5|Genesis 10:6|phut
Seba|5|Genesis 10:7|
Havilah|5|Genesis 10:7|
Sabtah|5|Genesis 10:7|
Raamah|5|Genesis 10:7|
Sabteca|5|Genesis 10:7|sabtecha
Sheba|5|Genesis 10:7|
Dedan|5|Genesis 10:7|
Sidon|5|Genesis 10:15|
Heth|5|Genesis 10:15|
Elam|5|Genesis 10:22|
Asshur|5|Genesis 10:22|
Lud|5|Genesis 10:22|
Aram|5|Genesis 10:22|
Uz|5|Genesis 10:23|
Hul|5|Genesis 10:23|
Gether|5|Genesis 10:23|
Mash|5|Genesis 10:23|
Joktan|5|Genesis 10:25|
Almodad|5|Genesis 10:26|
Sheleph|5|Genesis 10:26|
Hazarmaveth|5|Genesis 10:26|
Jerah|5|Genesis 10:26|
Hadoram|5|Genesis 10:27|
Uzal|5|Genesis 10:27|
Diklah|5|Genesis 10:27|
Obal|5|Genesis 10:28|
Ophir|5|Genesis 10:29|
Jobab|5|Genesis 10:29|
Shelah, son of Arphaxad|5|Genesis 10:24|salah
Mamre|5|Genesis 14:13|
Eshcol|5|Genesis 14:13|
Aner|5|Genesis 14:13|
Amraphel|5|Genesis 14:1|
Arioch|5|Genesis 14:1|
Tidal|5|Genesis 14:1|
Bera|5|Genesis 14:2|king of sodom
Birsha|5|Genesis 14:2|king of gomorrah
Shinab|5|Genesis 14:2|
Shemeber|5|Genesis 14:2|
Buz|5|Genesis 22:21|
Kemuel|5|Genesis 22:21|
Chesed|5|Genesis 22:22|
Hazo|5|Genesis 22:22|
Pildash|5|Genesis 22:22|
Jidlaph|5|Genesis 22:22|
Tebah|5|Genesis 22:24|
Gaham|5|Genesis 22:24|
Tahash|5|Genesis 22:24|thahash
Maacah|5|Genesis 22:24|maachah
Zohar|5|Genesis 23:8|
Zimran|5|Genesis 25:2|
Jokshan|5|Genesis 25:2|
Medan|5|Genesis 25:2|
Ishbak|5|Genesis 25:2|
Shuah|5|Genesis 25:2|
Ephah|5|Genesis 25:4|
Epher|5|Genesis 25:4|
Hanoch|5|Genesis 25:4|
Abida|5|Genesis 25:4|
Eldaah|5|Genesis 25:4|
Nebaioth|5|Genesis 25:13|nebajoth
Adbeel|5|Genesis 25:13|
Mibsam|5|Genesis 25:13|
Mishma|5|Genesis 25:14|
Dumah|5|Genesis 25:14|
Massa|5|Genesis 25:14|
Hadad|5|Genesis 25:15|
Tema|5|Genesis 25:15|
Jetur|5|Genesis 25:15|
Naphish|5|Genesis 25:15|
Kedemah|5|Genesis 25:15|
Ahuzzath|5|Genesis 26:26|
Beeri|5|Genesis 26:34|
Elon|5|Genesis 26:34|
Eliphaz|5|Genesis 36:4|
Reuel|5|Genesis 36:4|
Jeush|5|Genesis 36:5|
Jalam|5|Genesis 36:5|jaalam
Korah|5|Genesis 36:5|
Teman|5|Genesis 36:11|
Omar|5|Genesis 36:11|
Zepho|5|Genesis 36:11|
Gatam|5|Genesis 36:11|
Kenaz|5|Genesis 36:11|
Nahath|5|Genesis 36:13|
Shammah|5|Genesis 36:13|
Mizzah|5|Genesis 36:13|
Seir|5|Genesis 36:8|
Lotan|5|Genesis 36:20|
Shobal|5|Genesis 36:20|
Zibeon|5|Genesis 36:2|
Anah|5|Genesis 36:2|
Dishon|5|Genesis 36:21|
Ezer|5|Genesis 36:21|
Dishan|5|Genesis 36:21|
Hori|5|Genesis 36:22|
Heman|5|Genesis 36:22|hemam
Alvan|5|Genesis 36:23|
Manahath|5|Genesis 36:23|
Ebal|5|Genesis 36:23|
Shepho|5|Genesis 36:23|
Onam|5|Genesis 36:23|
Aiah|5|Genesis 36:24|ajah
Hemdan|5|Genesis 36:26|
Eshban|5|Genesis 36:26|
Ithran|5|Genesis 36:26|
Cheran|5|Genesis 36:26|
Bilhan|5|Genesis 36:27|
Zaavan|5|Genesis 36:27|
Akan|5|Genesis 36:27|
Aran|5|Genesis 36:28|
Bela|5|Genesis 36:32|
Beor|5|Genesis 36:32|
Husham|5|Genesis 36:34|
Bedad|5|Genesis 36:35|
Samlah|5|Genesis 36:36|
Shaul|5|Genesis 36:37|
Baal-Hanan|5|Genesis 36:38|
Achbor|5|Genesis 36:38|
Hadar|5|Genesis 36:39|
Alvah|5|Genesis 36:40|
Jetheth|5|Genesis 36:40|
Elah|5|Genesis 36:41|
Pinon|5|Genesis 36:41|
Mibzar|5|Genesis 36:42|
Magdiel|5|Genesis 36:43|
Iram|5|Genesis 36:43|
Hirah|5|Genesis 38:1|
Shua|5|Genesis 38:2|
Pallu|5|Genesis 46:9|phallu
Hezron|5|Genesis 46:9|
Carmi|5|Genesis 46:9|
Jemuel|5|Genesis 46:10|
Jamin|5|Genesis 46:10|
Ohad|5|Genesis 46:10|
Jachin|5|Genesis 46:10|
Gershon|5|Genesis 46:11|
Kohath|5|Genesis 46:11|
Merari|5|Genesis 46:11|
Hamul|5|Genesis 46:12|
Tola|5|Genesis 46:13|
Puvah|5|Genesis 46:13|puah,phuvah
Iob|5|Genesis 46:13|
Shimron|5|Genesis 46:13|
Sered|5|Genesis 46:14|
Jahleel|5|Genesis 46:14|
Ziphion|5|Genesis 46:16|
Haggi|5|Genesis 46:16|
Shuni|5|Genesis 46:16|
Ezbon|5|Genesis 46:16|
Eri|5|Genesis 46:16|
Arodi|5|Genesis 46:16|
Areli|5|Genesis 46:16|
Imnah|5|Genesis 46:17|jimnah
Ishvah|5|Genesis 46:17|ishuah
Ishvi|5|Genesis 46:17|isui
Beriah|5|Genesis 46:17|
Heber|5|Genesis 46:17|
Malchiel|5|Genesis 46:17|
Becher|5|Genesis 46:21|
Ashbel|5|Genesis 46:21|
Gera|5|Genesis 46:21|
Naaman|5|Genesis 46:21|
Ehi|5|Genesis 46:21|
Rosh|5|Genesis 46:21|
Muppim|5|Genesis 46:21|
Huppim|5|Genesis 46:21|
Ard|5|Genesis 46:21|
Hushim|5|Genesis 46:23|
Jahzeel|5|Genesis 46:24|
Guni|5|Genesis 46:24|
Jezer|5|Genesis 46:24|
Shillem|5|Genesis 46:24|
Machir|5|Genesis 50:23|` },
{ id: "jesus-animals", kind: "thing", themes: "teaching,nature,jesus", prompt: "Name an animal Jesus talked about", answers: `
Sheep|1|Matthew 18:12|lost sheep, ram, flock, lamb, lambs
Fish|1|Matthew 7:10|fishes
Camel|2|Matthew 19:24|camels
Goat|2|Matthew 25:32|goats, kid, young goat
Pig|2|Matthew 7:6|pigs, swine, hog, hogs
Wolf|2|Matthew 7:15|wolves, wolves in sheeps clothing
Dove|3|Matthew 10:16|doves
Snake|2|Matthew 10:16|serpent, snakes, serpents, viper, vipers
Fox|3|Luke 13:32|foxes
Sparrow|2|Matthew 10:29|sparrows
Hen|3|Matthew 23:37|chicken, chickens, chicks, hen and chicks
Dog|3|Matthew 7:6|dogs
Donkey|3|Matthew 21:2|colt, donkeys, ass, donkeys colt, young donkey
Ox|4|Luke 14:5|oxen, bull, cow, cows, cattle, bulls
Raven|4|Luke 12:24|ravens, crow, crows
Rooster|3|Matthew 26:34|cock, cockerel
Moth|5|Matthew 6:19|moths
Gnat|5|Matthew 23:24|gnats, gnat and the camel
Scorpion|5|Luke 11:12|scorpions
Eagle|5|Matthew 24:28|vulture, vultures, eagles
Calf|4|Luke 15:23|fattened calf, fatted calf, calves
Worm|5|Mark 9:48|worms, maggot, maggots
Birds|2|Matthew 6:26|bird, birds of the air, birds of the sky
Jonah's great fish|3|Matthew 12:40|whale, great fish, jonahs whale, big fish, huge fish, sea monster
Fattened cattle|5|Matthew 22:4|fatlings, fatling, fattened animals` },
{ id: "feasts", kind: "thing", themes: "worship", prompt: "Name a Jewish feast or holy day in the Bible", answers: `
Passover|1|Exodus 12:11|pesach, feast of passover, feast of the passover, easter, festival of passover
Pentecost|1|Acts 2:1|feast of pentecost
Sabbath|1|Exodus 20:8|shabbat, sabbath day, seventh day, sabbaths
Day of Atonement|2|Leviticus 23:27|yom kippur, atonement, atonement day
Feast of Booths|2|Leviticus 23:34|tabernacles, feast of tabernacles, booths, sukkot, feast of shelters, ingathering, feast of ingathering, tents, feast of tents, succoth, booth, tabernacle, feast of the tabernacles, tent, festival of booths, festival of tabernacles, festival of shelters
Purim|3|Esther 9:26|feast of purim, feast of lots, lots, festival of purim
Unleavened Bread|3|Leviticus 23:6|feast of unleavened bread, festival of unleavened bread, days of unleavened bread, matzah
Feast of Weeks|4|Deuteronomy 16:10|weeks, shavuot, harvest, feast of harvest, festival of weeks, feast of the harvest, harvest festival, week
Hanukkah|3|John 10:22|dedication, feast of dedication, chanukah, festival of lights, feast of lights, feast of the dedication
Feast of Trumpets|4|Leviticus 23:24|trumpets, rosh hashanah, blowing of trumpets, day of trumpets, memorial of trumpets, festival of trumpets, trumpet
Firstfruits|4|Leviticus 23:10|first fruits, feast of first fruits, wave sheaf
New Moon|5|1 Samuel 20:5|new moons, new moon festival, new moon feast, rosh chodesh
Year of Jubilee|4|Leviticus 25:10|jubilee, jubilee year, fiftieth year
Sabbath year|5|Leviticus 25:4|sabbatical year, seventh year, year of release, shemitah, sabbath of the land
The eighth day assembly|5|Leviticus 23:36|solemn assembly, eighth day, last great day, shemini atzeret, sacred assembly
Second Passover|5|Numbers 9:11|little passover, pesach sheni
The yearly feast at Shiloh|5|Judges 21:19|feast at shiloh, shiloh festival, yearly feast` },
{ id: "david-story", kind: "who", themes: "david", prompt: "Name someone in the life of King David", answers: `
Goliath|1|1 Samuel 17:4|goliath of gath, the giant, giant
Saul|1|1 Samuel 16:14|
Jonathan|1|1 Samuel 18:1|davids best friend, johnathan
Bathsheba|1|2 Samuel 11:3|bath shua, uriahs wife, wife of uriah
Samuel|1|1 Samuel 16:13|
Solomon|2|2 Samuel 12:24|
Absalom|2|2 Samuel 13:1|
Jesse|2|1 Samuel 16:1|davids father
Nathan|2|2 Samuel 12:1|nathan the prophet
Uriah|2|2 Samuel 11:3|uriah the hittite
Michal|2|1 Samuel 18:20|
Abigail|3|1 Samuel 25:3|
Joab|3|2 Samuel 2:13|
Mephibosheth|3|2 Samuel 9:6|merib baal, meribbaal
Nabal|4|1 Samuel 25:3|
Amnon|4|2 Samuel 13:1|
Tamar|4|2 Samuel 13:1|
Adonijah|4|1 Kings 1:5|
Abner|4|2 Samuel 2:8|
Eliab|4|1 Samuel 16:6|davids oldest brother, davids brother
Abishag|4|1 Kings 1:3|
Zadok|4|2 Samuel 15:24|
Abiathar|4|1 Samuel 22:20|
Ahithophel|5|2 Samuel 15:12|
Hushai|5|2 Samuel 15:32|
Ahimelech|5|1 Samuel 21:1|
Doeg|5|1 Samuel 21:7|
Achish|5|1 Samuel 21:10|
Abishai|5|1 Samuel 26:6|
Asahel|5|2 Samuel 2:18|
Amasa|5|2 Samuel 17:25|
Benaiah|5|2 Samuel 23:20|
Shimei|5|2 Samuel 16:5|
Ziba|5|2 Samuel 9:2|
Barzillai|5|2 Samuel 17:27|
Sheba|5|2 Samuel 20:1|
Ish-Bosheth|5|2 Samuel 2:8|ishbosheth, eshbaal
Abinadab|5|1 Samuel 16:8|
Shammah|5|1 Samuel 16:9|shimea
Ahinoam|5|1 Samuel 25:43|
Merab|5|1 Samuel 18:17|
Uzzah|4|2 Samuel 6:6|uzza
Obed-Edom|5|2 Samuel 6:10|obededom
Araunah|5|2 Samuel 24:18|ornan
Hiram|5|2 Samuel 5:11|king of tyre
Gad|5|1 Samuel 22:5|gad the prophet
Rizpah|5|2 Samuel 21:8|
Ittai|5|2 Samuel 15:19|
God|2|1 Samuel 17:37|lord, yahweh
David's brothers|3|1 Samuel 17:22|seven brothers, brothers, his brothers
Bathsheba's first baby|4|2 Samuel 12:18|davids baby, baby who died, bathshebas baby
David's mighty men|3|2 Samuel 23:8|mighty men, thirty mighty men, three mighty men, davids men, 30 mighty men
Shammah the Hararite|5|2 Samuel 23:11|
The Philistines|3|1 Samuel 17:1|philistines, philistine
The Amalekite who claimed to kill Saul|5|2 Samuel 1:8|amalekite, young amalekite
The Egyptian servant|5|1 Samuel 30:11|egyptian, egyptian slave
The woman of Tekoa|5|2 Samuel 14:4|wise woman of tekoa, tekoite woman, woman from tekoa, tekoa woman
The wise woman of Abel|5|2 Samuel 20:16|wise woman, wise woman of abel beth maacah
The priests of Nob|5|1 Samuel 22:18|priests, eighty five priests
Goliath's brother|5|1 Chronicles 20:5|lahmi, brother of goliath
Goliath's shield bearer|5|1 Samuel 17:41|shield bearer, armor bearer
Eleazar, son of Dodo|5|2 Samuel 23:9|eleazar
Jashobeam|5|1 Chronicles 11:11|josheb basshebeth
Jehoshaphat the recorder|5|2 Samuel 8:16|jehoshaphat
Jonathan, son of Abiathar|5|2 Samuel 17:17|
David's concubines|5|2 Samuel 15:16|concubines, ten concubines
David's mother|5|1 Samuel 22:3|mother of david, davids parents
Maacah|5|2 Samuel 3:3|
Talmai|5|2 Samuel 3:3|
Haggith|5|2 Samuel 3:4|
Chileab|5|2 Samuel 3:3|daniel
Abital|5|2 Samuel 3:4|
Shephatiah|5|2 Samuel 3:4|
Eglah|5|2 Samuel 3:5|
Ithream|5|2 Samuel 3:5|
Paltiel|5|2 Samuel 3:15|palti,phaltiel
Ner|5|2 Samuel 3:23|
Baanah|5|2 Samuel 4:2|
Rechab|5|2 Samuel 4:2|
Shammua|5|2 Samuel 5:14|
Shobab|5|2 Samuel 5:14|
Ibhar|5|2 Samuel 5:15|
Elishua|5|2 Samuel 5:15|
Nepheg|5|2 Samuel 5:15|
Japhia|5|2 Samuel 5:15|
Elishama|5|2 Samuel 5:16|
Eliada|5|2 Samuel 5:16|
Eliphelet|5|2 Samuel 5:16|eliphalet
Nogah|5|1 Chronicles 3:7|
Ahio|5|2 Samuel 6:3|
Hadadezer|5|2 Samuel 8:3|
Toi|5|2 Samuel 8:9|tou
Joram|5|2 Samuel 8:10|hadoram
Seraiah|5|2 Samuel 8:17|sheva, shavsha
Mica|5|2 Samuel 9:12|micha
Machir|5|2 Samuel 9:4|
Hanun|5|2 Samuel 10:1|
Nahash|5|2 Samuel 10:2|
Shobach|5|2 Samuel 10:16|
Jonadab|5|2 Samuel 13:3|
Ahimaaz|5|2 Samuel 15:27|
Zeruiah|5|2 Samuel 16:9|
Shobi|5|2 Samuel 17:27|
Ithra|5|2 Samuel 17:25|jether
The Cushite|5|2 Samuel 18:21|cushite, cushi
Chimham|5|2 Samuel 19:37|
Ira|5|2 Samuel 20:26|
Adoram|5|2 Samuel 20:24|adoniram
Armoni|5|2 Samuel 21:8|
Adriel|5|2 Samuel 21:8|
Ishbibenob|5|2 Samuel 21:16|
Saph|5|2 Samuel 21:18|sippai
Sibbecai|5|2 Samuel 21:18|sibbechai
Elhanan|5|2 Samuel 23:24|
Elika|5|2 Samuel 23:25|
Helez|5|2 Samuel 23:26|
Abiezer|5|2 Samuel 23:27|
Mebunnai|5|2 Samuel 23:27|
Zalmon|5|2 Samuel 23:28|
Maharai|5|2 Samuel 23:28|
Heleb|5|2 Samuel 23:29|heled
Hiddai|5|2 Samuel 23:30|
Azmaveth|5|2 Samuel 23:31|
Eliahba|5|2 Samuel 23:32|
Ahiam|5|2 Samuel 23:33|
Eliam|5|2 Samuel 23:34|ammiel
Hezro|5|2 Samuel 23:35|hezrai
Paarai|5|2 Samuel 23:35|
Igal|5|2 Samuel 23:36|
Zelek|5|2 Samuel 23:37|
Naharai|5|2 Samuel 23:37|
Gareb|5|2 Samuel 23:38|
Ahimelech the Hittite|5|1 Samuel 26:6|
Maoch|5|1 Samuel 27:2|
Raddai|5|1 Chronicles 2:14|
Ozem|5|1 Chronicles 2:15|
Nethanel|5|1 Chronicles 2:14|nethaneel
Asaph|5|1 Chronicles 15:17|
Heman|5|1 Chronicles 15:17|
Ethan|5|1 Chronicles 15:17|
Chenaniah|5|1 Chronicles 15:22|
Jeduthun|5|1 Chronicles 16:38|
Jonathan, son of Shimei|5|2 Samuel 21:21|davids nephew jonathan
Abigail, David's sister|5|1 Chronicles 2:16|davids sisters
The six-fingered giant|5|2 Samuel 21:20|six fingered giant, six fingered man, man with six fingers` },
{ id: "refuge", kind: "where", themes: "places,conquest", prompt: "Name one of the six cities of refuge", hint: "Joshua 20:7–8. A hard one", answers: `
Hebron|1|Joshua 20:7|kiriath arba, kirjath arba
Shechem|2|Joshua 20:7|sichem
Kedesh|4|Joshua 20:7|kadesh in galilee, kedesh naphtali
Ramoth|3|Joshua 20:8|ramoth gilead, ramoth in gilead, ramoth in gad
Bezer|5|Joshua 20:8|bosor
Golan|4|Joshua 20:8|golan heights, golan in bashan` },
{ id: "birth-death-things", kind: "thing", themes: "christmas,easter,jesus", prompt: "Name something carried, given or worn in the story of Jesus' birth or death", answers: `
Gold|1|Matthew 2:11|gold coins, gold coin
Frankincense|1|Matthew 2:11|incense
Myrrh|1|Matthew 2:11|
Crown of thorns|1|Matthew 27:29|crown, thorns, thorn crown, crowns, thorn
Cross|1|John 19:17|wooden cross
Swaddling clothes|2|Luke 2:7|strips of cloth, swaddling, swaddling cloths, cloths, bands of cloth, blanket, baby clothes, cloth, wrappings, swaddling bands
Purple robe|2|John 19:2|robe, purple garment, scarlet robe, scarlet cloak, royal robe, red robe, purple cloth, cloak
Thirty pieces of silver|2|Matthew 27:3|silver, coins, 30 pieces of silver, money, silver coins, silver pieces, thirty silver coins, 30 silver coins, thirty coins, coin, silver coin, silver piece
Nails|2|John 20:25|nail, spikes, spike
Spear|3|John 19:34|lance
Sponge|3|Matthew 27:48|
Sour wine|3|Matthew 27:48|vinegar, wine, wine vinegar, wine mixed with gall, gall, wine mixed with myrrh, wine and myrrh
Linen cloth|3|Matthew 27:59|linen, shroud, burial cloths, burial cloth, linen shroud, linen cloths, burial shroud, grave clothes, linen wrappings, strips of linen, linen strips
Seamless tunic|4|John 19:23|coat, tunic, seamless garment, clothes, garments, jesus clothes, robe without seams, jesus garments, jesus tunic, undergarment, outer garments, coats, tunics, garment, outer garment
Aloes|5|John 19:39|aloe
Reed|4|Matthew 27:29|staff, stick, reed scepter, scepter, rod, staffs, sticks
Hyssop|5|John 19:29|
Sign above the cross|4|John 19:19|sign, inri, title, sign on the cross, inscription, king of the jews sign, notice, superscription, sign king of the jews, title on the cross, signs
Two turtledoves|5|Luke 2:24|turtledoves, doves, pigeons, two doves, two pigeons, two young pigeons, pair of doves, turtledove, pigeon, dove, sacrifice of two doves
Swords and clubs|4|Matthew 26:47|swords, sword, clubs, staves, weapons, swords and staves, peters sword, club, weapon
Lanterns|5|John 18:3|torches, lantern, torch, torches and lanterns, lamps, lamp
The wise men's gifts|2|Matthew 2:11|gifts, gift, presents, treasures, three gifts, gifts of the wise men, present
Burial spices|3|Luke 23:56|spices, spice, spices and ointments, ointment, ointments
Perfume|3|Matthew 26:12|alabaster jar, alabaster box, perfume jar, expensive perfume, jar of perfume, nard, spikenard
The kiss of Judas|4|Luke 22:48|kiss, judas kiss
Whips|3|John 19:1|whip, scourge, flogging, lashes
Lots|3|Matthew 27:35|dice, casting lots
Ropes|5|John 18:12|rope, bonds, chains, binding, bond, chain
Blindfold|5|Luke 22:64|
Pilate's bowl of water|5|Matthew 27:24|water, bowl of water, basin, basin of water
Bread|3|Matthew 26:26|loaf, broken bread
Cup|3|Matthew 26:27|cup of wine, chalice
The body of Jesus|4|Matthew 27:59|body, jesus body
The linen cloth of the young man|5|Mark 14:51|young mans linen cloth
The high priest's clothes|5|Matthew 26:65|torn clothes, torn robes, high priests robes` },
// ---------------------------------------------------------------- Day 9
{ id: "foods", kind: "thing", themes: "giving,nature", prompt: "Name a food or drink in the Bible", answers: `
Bread|1|Matthew 4:4|loaves, loaf, loaf of bread, loaves of bread, barley bread, daily bread, communion bread, showbread, loaves and fishes, loaves and fish, five loaves
Fish|1|John 21:9|fishes, broiled fish, grilled fish, roast fish, two fish, dried fish
Wine|1|John 2:3|new wine,communion wine,grape wine,flagon of wine,flagons,flagons of wine
Manna|1|Exodus 16:31|
Milk|1|Exodus 3:8|goat milk, milk and honey
Honey|1|Exodus 3:8|wild honey
Fruit|1|Genesis 3:3|forbidden fruit, fruits
Lamb|1|Exodus 12:3|sheep, mutton, roasted lamb, roast lamb, passover lamb
Water|1|John 4:7|living water
Grapes|2|Numbers 13:23|grape
Figs|2|Numbers 13:23|fig, fig cakes, cakes of figs, dried figs
Olives|2|Micah 6:15|olive, olive oil, oil
Lentils|2|Genesis 25:34|lentil stew, stew, lentil soup, pottage, lentil, red stew, lentil pottage, red lentil stew, soup, esaus stew
Quail|2|Numbers 11:31|quails
Eggs|3|Luke 11:12|egg
Salt|2|Matthew 5:13|
Locusts|2|Matthew 3:4|locust, grasshopper, grasshoppers, bugs
Wheat|2|Deuteronomy 8:8|grain, corn, heads of grain, ears of corn, ears of grain, wheat flour
Barley|3|John 6:9|barley loaves, barley cake
Pomegranates|3|Numbers 13:23|pomegranate
Apples|3|Proverbs 25:11|apple
Dates|4|2 Samuel 6:19|date
Raisins|4|1 Samuel 25:18|raisin cakes, raisin, cakes of raisins, clusters of raisins
Cheese|4|1 Samuel 17:18|cheeses
Butter|4|Genesis 18:8|curds, cream, yogurt, curd, butter and milk
Beans|4|Ezekiel 4:9|bean
Cucumbers|4|Numbers 11:5|cucumber
Onions|4|Numbers 11:5|onion
Garlic|4|Numbers 11:5|
Leeks|5|Numbers 11:5|leek
Melons|4|Numbers 11:5|melon, watermelon
Almonds|4|Genesis 43:11|almond
Pistachios|5|Genesis 43:11|nuts, pistachio nuts, pistachio, nut, walnuts
Millet|5|Ezekiel 4:9|
Spelt|5|Ezekiel 4:9|fitches
Vinegar|4|Ruth 2:14|sour wine, wine vinegar
Calf|3|Luke 15:23|beef, fattened calf, fatted calf, veal
Goat|4|Genesis 27:9|goat meat, young goat, kid, goats
Venison|5|1 Kings 4:23|deer, roebuck, roe deer, wild game, game, deer meat
Mint|5|Matthew 23:23|
Honeycomb|4|Luke 24:42|
Bitter herbs|3|Exodus 12:8|herbs
Unleavened bread|2|Exodus 12:8|matzah, matzo, matza, flatbread, flat bread, bread without yeast
Meat|2|Exodus 16:12|flesh, roasted meat, roast meat
Cake|4|1 Kings 17:13|cakes, griddle cakes, honey cakes, oil cakes, flat cakes, raisin bread
Mustard|4|Matthew 13:31|mustard seed, mustard seeds
Cumin|5|Matthew 23:23|cummin
Dill|5|Matthew 23:23|anise
Parched grain|5|Ruth 2:14|roasted grain, parched corn
Strong drink|4|Numbers 6:3|beer, fermented drink, alcohol, liquor
Grape juice|4|Numbers 6:3|juice, juice of grapes
Pomegranate juice|5|Song of Solomon 8:2|juice of pomegranate
Spiced wine|5|Song of Solomon 8:2|mixed wine
Flour|3|1 Kings 17:12|meal, fine flour, flour and oil
Dough|5|2 Samuel 13:8|
Wafers|5|Exodus 29:2|wafer
Vegetables|3|Daniel 1:12|vegetable, pulse, veggies, daniels vegetables, green
Tasty stew for Isaac|5|Genesis 27:4|savory food, savory meat, isaacs stew, tasty food
Ox|4|1 Kings 19:21|oxen, bull, cow
Fattened fowl|5|1 Kings 4:23|fowl, chicken, poultry, geese, goose
Dove|5|Leviticus 1:14|pigeon, doves, pigeons, turtledove, turtledoves
Gazelle|5|Deuteronomy 12:15|gazelles
Antelope|5|Deuteronomy 14:5|pygarg
Ibex|5|Deuteronomy 14:5|mountain goat, wild goat
Crickets|5|Leviticus 11:22|cricket, katydid, beetle, beetles
Pork|4|Isaiah 65:4|pig, pigs meat, swine, pigs flesh, bacon, ham
Rabbit|5|Leviticus 11:6|hare
Wild gourds|5|2 Kings 4:39|gourd, gourds, wild gourd
Carob pods|4|Luke 15:16|pods, husks, pig food, pig slop, carob
Crumbs|4|Matthew 15:27|bread crumbs
Sycamore figs|5|Amos 7:14|sycamore fig, sycamore fruit
Rye|5|Exodus 9:32|
Coriander|5|Exodus 16:31|coriander seed
Cinnamon|4|Song of Solomon 4:14|
Rue|5|Luke 11:42|
Salt herbs|5|Job 30:4|mallow, mallows, saltwort
Mandrakes|5|Genesis 30:14|mandrake
Donkey's head|5|2 Kings 6:25|donkey, asss head
Dove's dung|5|2 Kings 6:25|dove dung, dove droppings, bird droppings
Ezekiel's scroll|5|Ezekiel 3:1|scroll
Fat|5|Nehemiah 8:10|rich food, fat of the land
The king's delicacies|5|Daniel 1:8|delicacies, dainties, royal food, kings food, dainty
Fruit of the tree of life|4|Revelation 22:2|tree of life
Yeast|4|Matthew 13:33|leaven` },
{ id: "abraham-family", kind: "who", themes: "patriarchs", prompt: "Name a relative of Abraham in Genesis", hint: "Family of any kind: wives, parents, brothers, nephews, children and those who came after", answers: `
Sarah|1|Genesis 17:15|sarai, abrahams wife
Isaac|1|Genesis 21:3|
Ishmael|1|Genesis 16:15|
Lot|1|Genesis 11:27|abrahams nephew
Jacob|1|Genesis 25:26|israel
Hagar|2|Genesis 16:3|agar
Esau|2|Genesis 25:25|
Terah|3|Genesis 11:27|abrahams father
Rebekah|2|Genesis 24:15|
Keturah|4|Genesis 25:1|
Nahor|4|Genesis 11:27|
Haran|4|Genesis 11:27|
Bethuel|5|Genesis 22:22|
Laban|4|Genesis 24:29|
Milcah|5|Genesis 11:29|
Iscah|5|Genesis 11:29|
Midian|4|Genesis 25:2|
Zimran|5|Genesis 25:2|
Jokshan|5|Genesis 25:2|
Medan|5|Genesis 25:2|
Ishbak|5|Genesis 25:2|
Shuah|5|Genesis 25:2|
Lot's wife|4|Genesis 19:26|
Shem|4|Genesis 11:10|
Nebaioth|5|Genesis 25:13|nebajoth
Kedar|5|Genesis 25:13|
Judah|2|Genesis 29:35|
Joseph|2|Genesis 30:24|
Benjamin|2|Genesis 35:18|
Reuben|3|Genesis 29:32|
Simeon|3|Genesis 29:33|
Levi|3|Genesis 29:34|
Dan|3|Genesis 30:6|
Naphtali|4|Genesis 30:8|
Gad|4|Genesis 30:11|
Asher|4|Genesis 30:13|
Issachar|4|Genesis 30:18|
Zebulun|4|Genesis 30:20|
Dinah|4|Genesis 30:21|
Rachel|2|Genesis 29:6|
Leah|3|Genesis 29:16|
Manasseh|4|Genesis 41:51|
Ephraim|4|Genesis 41:52|
Lot's daughters|4|Genesis 19:15|lots daughter, daughters of lot
Noah|3|Genesis 9:29|
Adam|4|Genesis 5:3|
Seth|5|Genesis 5:6|
Bilhah|5|Genesis 30:4|
Zilpah|5|Genesis 30:9|
Asenath|5|Genesis 41:45|
Tamar|5|Genesis 38:6|
Ishmael's wife|5|Genesis 21:21|
Arphaxad|5|Genesis 11:10|arpachshad
Shelah|5|Genesis 11:12|salah
Eber|5|Genesis 11:14|
Peleg|5|Genesis 11:16|
Reu|5|Genesis 11:18|
Serug|5|Genesis 11:20|
Moab|5|Genesis 19:37|
Ben-Ammi|5|Genesis 19:38|
Uz|5|Genesis 22:21|huz
Buz|5|Genesis 22:21|
Kemuel|5|Genesis 22:21|
Aram|5|Genesis 22:21|
Chesed|5|Genesis 22:22|
Hazo|5|Genesis 22:22|
Pildash|5|Genesis 22:22|
Jidlaph|5|Genesis 22:22|
Reumah|5|Genesis 22:24|
Tebah|5|Genesis 22:24|
Gaham|5|Genesis 22:24|
Tahash|5|Genesis 22:24|thahash
Maacah|5|Genesis 22:24|maachah
Sheba|5|Genesis 25:3|
Dedan|5|Genesis 25:3|
Ephah|5|Genesis 25:4|
Epher|5|Genesis 25:4|
Hanoch|5|Genesis 25:4|
Abida|5|Genesis 25:4|
Eldaah|5|Genesis 25:4|
Adbeel|5|Genesis 25:13|
Mibsam|5|Genesis 25:13|
Mishma|5|Genesis 25:14|
Dumah|5|Genesis 25:14|
Massa|5|Genesis 25:14|
Hadad|5|Genesis 25:15|hadar
Tema|5|Genesis 25:15|
Jetur|5|Genesis 25:15|
Naphish|5|Genesis 25:15|
Kedemah|5|Genesis 25:15|
Judith|5|Genesis 26:34|
Basemath|5|Genesis 26:34|bashemath
Mahalath|5|Genesis 28:9|
Adah|5|Genesis 36:2|
Oholibamah|5|Genesis 36:2|aholibamah
Eliphaz|5|Genesis 36:4|
Reuel|5|Genesis 36:4|
Jeush|5|Genesis 36:5|
Jalam|5|Genesis 36:5|jaalam
Korah|5|Genesis 36:5|
Amalek|5|Genesis 36:12|
Er|5|Genesis 38:3|
Onan|5|Genesis 38:4|
Perez|5|Genesis 38:29|pharez
Zerah|5|Genesis 38:30|` },
{ id: "titles-jesus", kind: "phrase", themes: "jesus,christmas,worship", prompt: "Name a title or name given to Jesus in the Bible", answers: `
Christ|1|Matthew 16:16|messiah, anointed one, jesus christ, anointed
Son of God|1|Matthew 16:16|son of the living god, gods son, holy son of god
Savior|1|Luke 2:11|saviour, our savior, savior of the world, saviour of the world, rescuer
Lord|1|John 20:28|my lord, lord jesus, lord jesus christ, our lord, lord and savior, lord god
King of Kings|1|Revelation 19:16|king of kings and lord of lords
Lord of Lords|2|Revelation 19:16|
Prince of Peace|1|Isaiah 9:6|prince
Lamb of God|1|John 1:29|lamb, lamb that was slain
Emmanuel|1|Matthew 1:23|immanuel, god with us
Son of Man|2|Matthew 8:20|
Good Shepherd|2|John 10:11|shepherd, great shepherd, chief shepherd, great shepherd of the sheep, shepherd of souls
Light of the World|2|John 8:12|light, true light, light of men
Bread of Life|2|John 6:35|living bread, bread, bread from heaven
King of the Jews|2|Matthew 27:37|
Alpha and Omega|2|Revelation 22:13|alpha, omega, beginning and the end, first and the last, beginning and end, first and last, beginning, the end, the first, the last, alpha omega
The Word|2|John 1:14|word, logos, word of god, the word made flesh, word made flesh, word of life
Wonderful Counselor|2|Isaiah 9:6|wonderful, counselor, wonderful counsellor
Mighty God|3|Isaiah 9:6|almighty god
Everlasting Father|3|Isaiah 9:6|eternal father, father
Son of David|3|Matthew 1:1|davids son, seed of david
Teacher|3|John 13:13|master, good teacher, good master
Rabbi|3|John 1:38|rabboni
Redeemer|3|Isaiah 59:20|our redeemer, my redeemer
Lion of Judah|3|Revelation 5:5|lion, lion of the tribe of judah
High Priest|3|Hebrews 4:14|great high priest, priest, priest forever
The Way|3|John 14:6|way the truth and the life, truth, life, truth and the life
The Vine|3|John 15:1|true vine, vine and the branches
The Door|4|John 10:9|gate, gate for the sheep, door of the sheep
Resurrection and the Life|4|John 11:25|resurrection, resurrection and life
Cornerstone|4|Ephesians 2:20|chief cornerstone, corner stone, living stone, stone the builders rejected, stone, foundation, capstone, rejected stone
Mediator|4|1 Timothy 2:5|mediator of the new covenant, one mediator
Prophet|4|Matthew 21:11|prophet from nazareth
Nazarene|4|Matthew 2:23|jesus of nazareth, jesus the nazarene, jesus of nazareth of galilee
Carpenter|4|Mark 6:3|carpenters son
Morning Star|4|Revelation 22:16|bright and morning star, day star, bright morning star
Advocate|5|1 John 2:1|counselor with the father, helper, advocate with the father, intercessor
Last Adam|5|1 Corinthians 15:45|second adam
Root of David|5|Revelation 5:5|root of jesse, offspring of david, root and offspring of david
Only begotten Son|3|John 3:16|one and only son, only son, one and only, only begotten, only begotten son of god
Author of faith|5|Hebrews 12:2|author and perfecter of our faith, author and finisher of our faith, pioneer of faith, author of our faith, finisher of our faith, perfecter of faith, founder of our faith, pioneer and perfecter of faith
Firstborn|5|Colossians 1:15|firstborn of all creation, firstborn from the dead, firstborn of the dead, firstborn of creation
Holy One of God|5|Mark 1:24|holy one
Bridegroom|5|Matthew 9:15|groom
Judge|5|Acts 10:42|judge of the living and the dead, righteous judge
I Am|3|John 8:58|i am who i am
Amen|5|Revelation 3:14|
Faithful and True|5|Revelation 19:11|
Beloved Son|4|Matthew 3:17|beloved, my beloved son
Passover lamb|5|1 Corinthians 5:7|our passover, our passover lamb
Jesus|1|Matthew 1:21|yeshua
God|2|John 20:28|my god, my lord and my god, god the son, true god
King|2|John 18:37|
King of Israel|4|John 1:49|
King of the nations|5|Revelation 15:3|king of saints, king of the ages
Son of Mary|4|Mark 6:3|marys son
Son of Joseph|4|John 6:42|josephs son
Son of the Most High|4|Luke 1:32|son of the highest, son of the most high god
Son of the Blessed|5|Mark 14:61|son of the blessed one
Son of Abraham|5|Matthew 1:1|seed of abraham, offspring of abraham
Son|3|Hebrews 1:2|the son
Almighty|4|Revelation 1:8|lord god almighty
Lord of the Sabbath|4|Matthew 12:8|
Lord of all|5|Acts 10:36|
Lord of glory|5|1 Corinthians 2:8|king of glory
Rock|4|1 Corinthians 10:4|spiritual rock, the rock
Righteous One|4|Acts 7:52|just one, holy and righteous one, the righteous
Prince of life|5|Acts 3:15|author of life
Branch|5|Jeremiah 23:5|righteous branch, the branch
Dayspring|5|Luke 1:78|dawn from on high, rising sun, sunrise from on high, dayspring from on high
Sun of righteousness|5|Malachi 4:2|
Shiloh|5|Genesis 49:10|
Star of Jacob|5|Numbers 24:17|star out of jacob, star from jacob
Desire of all nations|5|Haggai 2:7|desire of nations
Horn of salvation|5|Luke 1:69|
Consolation of Israel|5|Luke 2:25|
Glory of Israel|5|Luke 2:32|light to the nations, light to the gentiles, glory of your people israel
Governor|5|Matthew 2:6|ruler
Image of God|5|Colossians 1:15|image of the invisible god
Head of the church|4|Colossians 1:18|head, head of the body
Heir of all things|5|Hebrews 1:2|heir
Radiance of God's glory|5|Hebrews 1:3|radiance, brightness of his glory, brightness of gods glory
Power of God|5|1 Corinthians 1:24|wisdom of god, power and wisdom of god
Deliverer|4|Romans 11:26|the deliverer
Captain of salvation|5|Hebrews 2:10|author of salvation, author of their salvation, pioneer of salvation, captain of our salvation, founder of salvation
Forerunner|5|Hebrews 6:20|
Guarantee of a better covenant|5|Hebrews 7:22|guarantee, surety
Apostle|5|Hebrews 3:1|apostle of our confession
Servant|4|Matthew 12:18|gods servant, suffering servant, holy servant, servant of god, my servant
Man of sorrows|4|Isaiah 53:3|man of suffering
Chosen One|4|Luke 23:35|gods chosen, chosen, elect, elect one, chosen of god
Firstfruits|5|1 Corinthians 15:20|first fruits
Faithful witness|5|Revelation 1:5|true witness, faithful and true witness
Ruler of the kings of the earth|5|Revelation 1:5|
Physician|4|Matthew 9:12|great physician, doctor, healer
Friend of sinners|4|Matthew 11:19|friend, friend of tax collectors and sinners
Overseer of souls|5|1 Peter 2:25|overseer, bishop of your souls, guardian of your souls, bishop
Our peace|5|Ephesians 2:14|peace
Our hope|5|1 Timothy 1:1|hope, hope of glory, blessed hope
Atoning sacrifice|5|1 John 2:2|propitiation, sacrifice, ransom
Eternal life|5|1 John 5:20|
The Lord our Righteousness|5|Jeremiah 23:6|lord our righteousness, jehovah tsidkenu, our righteousness` },
{ id: "prophets", kind: "who", themes: "prophets", prompt: "Name a prophet in the Old Testament", hint: "Men and women, with or without a book of their own", answers: `
Isaiah|1|2 Kings 19:2|esaias
Jeremiah|1|Jeremiah 1:1|
Elijah|1|1 Kings 18:36|elias, elijah the tishbite
Ezekiel|1|Ezekiel 1:3|
Daniel|1|Daniel 2:19|belteshazzar
Jonah|1|Jonah 1:1|jonas
Elisha|2|2 Kings 9:1|eliseus
Samuel|2|1 Samuel 3:20|
Moses|2|Deuteronomy 34:10|
Hosea|3|Hosea 1:1|osee
Joel|3|Joel 1:1|
Amos|3|Amos 1:1|
Micah|2|Micah 1:1|
Malachi|2|Malachi 1:1|
Zechariah|3|Zechariah 1:1|zacharias, zachariah
Nahum|3|Nahum 1:1|
Habakkuk|3|Habakkuk 1:1|
Zephaniah|4|Zephaniah 1:1|
Haggai|4|Haggai 1:1|
Obadiah|4|Obadiah 1:1|
Nathan|3|2 Samuel 12:1|nathan the prophet
Deborah|3|Judges 4:4|debra
Miriam|4|Exodus 15:20|
Aaron|4|Exodus 7:1|
Abraham|4|Genesis 20:7|
Gad|5|1 Samuel 22:5|gad the seer
Huldah|5|2 Kings 22:14|
Balaam|4|Numbers 22:5|balaam son of beor
Micaiah|5|1 Kings 22:8|micaiah son of imlah
Ahijah|5|1 Kings 11:29|
Shemaiah|5|1 Kings 12:22|
Iddo|5|2 Chronicles 13:22|
Jehu, son of Hanani|5|1 Kings 16:7|jehu
Hanani|5|2 Chronicles 16:7|
Azariah|5|2 Chronicles 15:1|
Oded|5|2 Chronicles 28:9|
Hananiah|5|Jeremiah 28:1|
Uriah|5|Jeremiah 26:20|urijah
Noadiah|5|Nehemiah 6:14|
Eldad|5|Numbers 11:26|
Medad|5|Numbers 11:26|
David|3|Acts 2:30|king david
Saul|4|1 Samuel 10:11|king saul
Enoch|5|Jude 1:14|
Asaph|5|2 Chronicles 29:30|asaph the seer
Heman|5|1 Chronicles 25:5|
Jeduthun|5|2 Chronicles 35:15|
Zadok|5|2 Samuel 15:27|
Jahaziel|5|2 Chronicles 20:14|
Eliezer|5|2 Chronicles 20:37|eliezer son of dodavahu
Zechariah, son of Jehoiada|5|2 Chronicles 24:20|
Zedekiah, son of Chenaanah|5|1 Kings 22:24|zedekiah
Isaiah's wife|5|Isaiah 8:3|the prophetess, prophetess, wife of isaiah
The old prophet of Bethel|5|1 Kings 13:11|old prophet, prophet of bethel
The man of God from Judah|4|1 Kings 13:1|man of god, man of god from judah, unnamed prophet
The seventy elders|5|Numbers 11:25|seventy elders, elders
Ahab, son of Kolaiah|5|Jeremiah 29:21|
The prophets of Baal|4|1 Kings 18:22|prophets of baal, prophet of baal, false prophets` },
{ id: "spiritual-gifts", kind: "thing", themes: "letters,church", prompt: "Name a spiritual gift listed by Paul", hint: "Romans 12, 1 Corinthians 12 or Ephesians 4", answers: `
Prophecy|1|1 Corinthians 12:10|prophesying, prophet, prophets, prophesy, prophecies, prophetic words
Speaking in tongues|1|1 Corinthians 12:10|tongues,languages,different kinds of languages,speaking tongues,speaking in other tongues,different kinds of tongues,tongue,speaking in different languages,unknown tongues,various kinds of tongues,language,divers kinds of tongues,diversities of tongues
Healing|1|1 Corinthians 12:9|healings, gifts of healing, heal, healer, faith healing, heals
Teaching|2|Romans 12:7|teacher, teachers, teach
Wisdom|2|1 Corinthians 12:8|word of wisdom
Faith|2|1 Corinthians 12:9|great faith
Miracles|2|1 Corinthians 12:10|working of miracles, working miracles, miraculous powers, miracle worker, mighty works, performing miracles, worker of miracles
Knowledge|3|1 Corinthians 12:8|word of knowledge
Interpretation of tongues|3|1 Corinthians 12:10|interpretation, interpreting tongues, interpreting, interpretation of languages, interpreting of tongues, interpreter, interpret tongues
Discernment|3|1 Corinthians 12:10|discerning of spirits, discerning spirits, discernment of spirits, distinguishing between spirits, distinguishing of spirits, discerner of spirits, distinguishing spirits, discern spirits
Service|4|Romans 12:7|serving, ministry, serve, servant, servants
Giving|4|Romans 12:8|generosity, contributing, contributing to the needs of others, give, generous giving
Encouragement|4|Romans 12:8|exhortation, encouraging, exhorting, encourage, exhort, encourager
Mercy|4|Romans 12:8|showing mercy, merciful, acts of mercy, compassion, kindness
Leadership|4|Romans 12:8|leading, ruling, lead, leader, rule, governing, leaders
Administration|5|1 Corinthians 12:28|governments, guidance, administrations, admin
Helping|5|1 Corinthians 12:28|helps, helper, help, helping others, helps ministry, helpers
Apostleship|5|1 Corinthians 12:28|apostle, apostles, being an apostle, apostolic
Evangelism|3|Ephesians 4:11|evangelist, evangelists, evangelizing, preaching, sharing the gospel
Pastoring|3|Ephesians 4:11|pastor, pastors, shepherd, shepherds, shepherding` },
{ id: "wisdom-books", kind: "book", themes: "books,wisdom", prompt: "Name an Old Testament book from Job to Daniel", hint: "The ones found in every Christian Bible", answers: `
Psalms|1|Psalm 1:1|psalm, psalter, book of psalms
Proverbs|1|Proverbs 1:1|proverb, book of proverbs
Job|2|Job 1:1|
Isaiah|1|Isaiah 1:1|
Jeremiah|2|Jeremiah 1:1|
Daniel|2|Daniel 1:1|
Ezekiel|3|Ezekiel 1:1|
Ecclesiastes|3|Ecclesiastes 1:1|qoheleth
Song of Solomon|4|Song of Solomon 1:1|song of songs, canticles, canticle of canticles, song of song, songs of solomon, song of songs of solomon, songs
Lamentations|5|Lamentations 1:1|lamentation, lamentations of jeremiah` },
{ id: "metals", kind: "thing", themes: "nature", prompt: "Name a metal or precious stone in the Bible", answers: `
Gold|1|Exodus 25:11|pure gold, fine gold
Silver|1|Genesis 13:2|
Bronze|1|Exodus 27:2|brass
Iron|2|Genesis 4:22|
Pearl|2|Matthew 13:46|pearls, pearl of great price
Sapphire|2|Exodus 28:18|sapphires, lapis lazuli, lapis
Emerald|2|Exodus 28:18|emeralds
Ruby|2|Proverbs 31:10|rubies
Copper|3|Ezra 8:27|
Diamond|3|Ezekiel 3:9|diamonds, adamant
Onyx|3|Exodus 28:20|onyx stone, onyx stones
Jasper|3|Revelation 21:19|jasper stone
Topaz|3|Revelation 21:20|
Amethyst|4|Revelation 21:20|
Tin|4|Numbers 31:22|
Lead|4|Numbers 31:22|
Crystal|3|Revelation 22:1|quartz, rock crystal
Beryl|4|Revelation 21:20|aquamarine
Turquoise|5|Exodus 28:18|
Agate|5|Exodus 28:19|
Chalcedony|5|Revelation 21:19|
Sardius|5|Revelation 21:20|carnelian, sardine
Sardonyx|5|Revelation 21:20|
Chrysolite|5|Revelation 21:20|peridot, olivine
Chrysoprase|5|Revelation 21:20|chrysoprasus
Jacinth|5|Exodus 28:19|hyacinth, ligure
Coral|5|Job 28:18|
Steel|5|Jeremiah 15:12|
Carbuncle|5|Exodus 28:17|garnet
Amber|5|Ezekiel 1:4|electrum, glowing metal
Marble|3|1 Chronicles 29:2|
Alabaster|4|Matthew 26:7|
Bdellium|5|Genesis 2:12|
Porphyry|5|Esther 1:6|
Mother of pearl|5|Esther 1:6|
Antimony|5|1 Chronicles 29:2|stibium` },
// ---------------------------------------------------------------- Day 10
{ id: "john-people", kind: "who", themes: "jesus", prompt: "Name someone Jesus speaks to in the Gospel of John", answers: `
Peter|1|John 21:15|simon peter, simon, cephas
Thomas|1|John 20:27|doubting thomas, didymus
Nicodemus|2|John 3:10|
The woman at the well|1|John 4:7|samaritan woman, woman of samaria, woman at the well in samaria, samaritan, woman at jacobs well, woman from samaria
Mary Magdalene|2|John 20:16|magdalene, mary magdalen
Mary, his mother|2|John 2:4|mary, mary mother of jesus, his mother, jesus mother, mother of jesus
Martha|2|John 11:25|
Lazarus|2|John 11:43|lazarus of bethany
Pilate|2|John 18:37|pontius pilate
Judas Iscariot|2|John 13:27|judas
Philip|3|John 14:9|phillip
Andrew|4|John 1:38|
Nathanael|4|John 1:47|bartholomew, nathaniel
The man born blind|3|John 9:7|blind man, man blind from birth, man blind since birth, blind beggar
The woman caught in adultery|3|John 8:10|adulterous woman, woman taken in adultery, adulteress, woman accused of adultery
The man at the pool of Bethesda|4|John 5:6|sick man at bethesda, lame man, paralyzed man, man at bethesda, man at the pool, crippled man, invalid, paralytic, man at the pool of bethsaida, paralysed man, man who couldnt walk
Mary of Bethany|4|John 11:33|mary sister of martha, marthas sister, mary sister of lazarus
Judas, not Iscariot|5|John 14:22|jude, thaddaeus, other judas, judas son of james, thaddeus
The royal official|5|John 4:48|nobleman, official, royal officer, official whose son was sick, man whose son was sick, father of the sick boy
John, the beloved disciple|3|John 19:27|john, beloved disciple, disciple whom jesus loved, john son of zebedee
Annas|5|John 18:20|high priest
The disciples|1|John 13:33|disciple, apostles, twelve, his disciples, eleven
God the Father|2|John 17:1|god, father, his father, the lord
The servants at the wedding|3|John 2:7|servants, servants at cana, wedding servants, servant, waiters
The dove sellers|4|John 2:16|money changers, moneychangers, sellers in the temple, merchants, people selling doves, people selling in the temple, traders
His brothers|4|John 7:6|jesus brothers, brothers of jesus, brothers
The crowd|3|John 6:26|crowds, multitude, people, the five thousand, five thousand
The Pharisees|3|John 9:41|pharisees, pharisee, scribes and pharisees, scribes
The Jews|3|John 8:31|jews, jewish leaders, jewish people
The soldiers who arrested him|4|John 18:4|soldiers, soldier, guards, temple guards, officers, guard
The officer who slapped him|5|John 18:23|officer, officer who struck him, man who slapped him
James|5|John 21:2|sons of zebedee, james son of zebedee` },
{ id: "nehemiah-people", kind: "who", themes: "exile", prompt: "Name someone in the books of Ezra or Nehemiah", answers: `
Nehemiah|1|Nehemiah 1:1|nehemiah the governor, governor, cupbearer
Ezra|1|Ezra 7:1|esdras, ezra the scribe, ezra the priest
Cyrus|2|Ezra 1:1|cyrus the great
Artaxerxes|3|Nehemiah 2:1|king of persia
Darius|3|Ezra 4:5|
Sanballat|3|Nehemiah 2:10|sanballat the horonite
Tobiah|4|Nehemiah 2:10|tobiah the ammonite
Zerubbabel|3|Ezra 3:2|zorobabel
Haggai|4|Ezra 5:1|
Zechariah|4|Ezra 5:1|
Geshem|5|Nehemiah 2:19|gashmu, geshem the arab
Jeshua|4|Ezra 3:2|joshua, jeshua the high priest
Eliashib|5|Nehemiah 3:1|
Hanani|5|Nehemiah 1:2|
Sheshbazzar|5|Ezra 1:8|
Tattenai|5|Ezra 5:3|tatnai, governor tattenai
Rehum|5|Ezra 4:8|
Shimshai|5|Ezra 4:8|
Noadiah|5|Nehemiah 6:14|
Shecaniah|5|Ezra 10:2|shechaniah
Ahasuerus|5|Ezra 4:6|xerxes
Moses|3|Nehemiah 8:1|
Nebuchadnezzar|3|Ezra 1:7|
Meshullam|5|Nehemiah 3:4|
Shallum|5|Nehemiah 3:12|
God|2|Nehemiah 1:4|lord, yahweh, god of heaven
The queen|5|Nehemiah 2:6|queen
Shallum's daughters|5|Nehemiah 3:12|daughters of shallum
The priests|4|Nehemiah 3:1|priests, priest
The Levites|4|Nehemiah 8:7|levites
The Jews|3|Nehemiah 4:2|jews, israelites, people of israel, jewish people
David|4|Ezra 3:10|
Solomon|4|Nehemiah 13:26|
Abraham|4|Nehemiah 9:7|
Aaron|5|Ezra 7:5|
Balaam|5|Nehemiah 13:2|
Joshua, son of Nun|5|Nehemiah 8:17|
Mordecai|5|Ezra 2:2|
Bilshan|5|Ezra 2:2|
Mispar|5|Ezra 2:2|
Bigvai|5|Ezra 2:2|
Reelaiah|5|Ezra 2:2|
Mithredath|5|Ezra 1:8|
Shealtiel|5|Ezra 3:2|
Jozadak|5|Ezra 3:2|jehozadak
Kadmiel|5|Ezra 3:9|
Henadad|5|Ezra 3:9|
Asaph|5|Ezra 3:10|
Esar Haddon|5|Ezra 4:2|esarhaddon
Bishlam|5|Ezra 4:7|
Tabeel|5|Ezra 4:7|
Osnappar|5|Ezra 4:10|ashurbanipal,asnappar
Shetharbozenai|5|Ezra 5:3|shethar boznai
Iddo|5|Ezra 5:1|
Seraiah|5|Ezra 7:1|
Azariah|5|Ezra 7:1|
Hilkiah|5|Ezra 7:1|
Zadok|5|Ezra 7:2|
Ahitub|5|Ezra 7:2|
Amariah|5|Ezra 7:3|
Meraioth|5|Ezra 7:3|
Zerahiah|5|Ezra 7:4|
Uzzi|5|Ezra 7:4|
Bukki|5|Ezra 7:4|
Abishua|5|Ezra 7:5|
Phinehas|5|Ezra 7:5|
Eleazar|5|Ezra 7:5|
Gershom|5|Ezra 8:2|
Ithamar|5|Ezra 8:2|
Daniel|5|Ezra 8:2|
Hattush|5|Ezra 8:2|
Parosh|5|Ezra 8:3|pharosh
Pahathmoab|5|Ezra 8:4|
Eliehoenai|5|Ezra 8:4|elihoenai
Jahaziel|5|Ezra 8:5|
Adin|5|Ezra 8:6|
Ebed|5|Ezra 8:6|
Elam|5|Ezra 8:7|
Jeshaiah|5|Ezra 8:7|
Athaliah|5|Ezra 8:7|
Shephatiah|5|Ezra 8:8|
Zebadiah|5|Ezra 8:8|
Michael|5|Ezra 8:8|
Joab|5|Ezra 8:9|
Obadiah|5|Ezra 8:9|
Jehiel|5|Ezra 8:9|
Shelomith|5|Ezra 8:10|
Josiphiah|5|Ezra 8:10|
Bebai|5|Ezra 8:11|
Azgad|5|Ezra 8:12|
Johanan|5|Ezra 8:12|jehohanan
Hakkatan|5|Ezra 8:12|
Adonikam|5|Ezra 8:13|
Eliphelet|5|Ezra 8:13|
Jeuel|5|Ezra 8:13|jeiel
Shemaiah|5|Ezra 8:13|
Uthai|5|Ezra 8:14|
Zabbud|5|Ezra 8:14|
Eliezer|5|Ezra 8:16|
Ariel|5|Ezra 8:16|
Elnathan|5|Ezra 8:16|
Jarib|5|Ezra 8:16|
Nathan|5|Ezra 8:16|
Joiarib|5|Ezra 8:16|
Sherebiah|5|Ezra 8:18|
Mahli|5|Ezra 8:18|
Levi|5|Ezra 8:15|
Hashabiah|5|Ezra 8:19|
Merari|5|Ezra 8:19|
Meremoth|5|Ezra 8:33|
Uriah|5|Ezra 8:33|
Jozabad|5|Ezra 8:33|
Binnui|5|Ezra 8:33|
Jonathan|5|Ezra 8:6|
Asahel|5|Ezra 10:15|
Jahzeiah|5|Ezra 10:15|jahaziah
Tikvah|5|Ezra 10:15|
Shabbethai|5|Ezra 10:15|
Maaseiah|5|Ezra 10:18|
Gedaliah|5|Ezra 10:18|
Immer|5|Ezra 10:20|
Harim|5|Ezra 10:21|
Elijah|5|Ezra 10:21|
Uzziah|5|Ezra 10:21|
Pashhur|5|Ezra 10:22|pashur
Elioenai|5|Ezra 10:22|
Ishmael|5|Ezra 10:22|
Nethanel|5|Ezra 10:22|nethaneel
Elasah|5|Ezra 10:22|
Shimei|5|Ezra 10:23|
Kelaiah|5|Ezra 10:23|kelita
Pethahiah|5|Ezra 10:23|
Judah|5|Ezra 10:23|
Telem|5|Ezra 10:24|
Uri|5|Ezra 10:24|
Ramiah|5|Ezra 10:25|
Izziah|5|Ezra 10:25|jeziah
Malchijah|5|Ezra 10:25|
Mijamin|5|Ezra 10:25|miamin
Benaiah|5|Ezra 10:25|
Mattaniah|5|Ezra 10:26|
Abdi|5|Ezra 10:26|
Jeremoth|5|Ezra 10:26|
Zattu|5|Ezra 10:27|
Zabad|5|Ezra 10:27|
Aziza|5|Ezra 10:27|
Hananiah|5|Ezra 10:28|
Zabbai|5|Ezra 10:28|
Athlai|5|Ezra 10:28|
Bani|5|Ezra 10:29|
Malluch|5|Ezra 10:29|
Adaiah|5|Ezra 10:29|
Jashub|5|Ezra 10:29|
Sheal|5|Ezra 10:29|
Adna|5|Ezra 10:30|
Chelal|5|Ezra 10:30|
Bezalel|5|Ezra 10:30|bezaleel
Manasseh|5|Ezra 10:30|
Isshijah|5|Ezra 10:31|ishijah
Benjamin|5|Nehemiah 3:23|
Shemariah|5|Ezra 10:32|
Hashum|5|Ezra 10:33|
Mattenai|5|Ezra 10:33|
Mattattah|5|Ezra 10:33|mattathah
Jeremai|5|Ezra 10:33|
Maadai|5|Ezra 10:34|
Amram|5|Ezra 10:34|
Uel|5|Ezra 10:34|
Bedeiah|5|Ezra 10:35|
Cheluhi|5|Ezra 10:35|chelluh
Vaniah|5|Ezra 10:36|
Jaasu|5|Ezra 10:37|jaasau
Shelemiah|5|Ezra 10:39|
Machnadebai|5|Ezra 10:40|
Shashai|5|Ezra 10:40|
Azarel|5|Ezra 10:41|azareel
Joseph|5|Ezra 10:42|
Zebina|5|Ezra 10:43|
Jaddua|5|Nehemiah 10:21|
Joel|5|Ezra 10:43|
Hacaliah|5|Nehemiah 1:1|hachaliah
Zaccur|5|Nehemiah 3:2|
Imri|5|Nehemiah 3:2|
Hassenaah|5|Nehemiah 3:3|
Hakkoz|5|Nehemiah 3:4|
Berechiah|5|Nehemiah 3:4|
Meshezabel|5|Nehemiah 3:4|meshezabeel
Baana|5|Nehemiah 3:4|
Joiada|5|Nehemiah 3:6|jehoiada
Paseah|5|Nehemiah 3:6|
Besodeiah|5|Nehemiah 3:6|
Melatiah|5|Nehemiah 3:7|
Jadon|5|Nehemiah 3:7|
Uzziel|5|Nehemiah 3:8|
Harhaiah|5|Nehemiah 3:8|
Rephaiah|5|Nehemiah 3:9|
Hur|5|Nehemiah 3:9|
Jedaiah|5|Nehemiah 3:10|
Harumaph|5|Nehemiah 3:10|
Hashabneiah|5|Nehemiah 3:10|hashabniah
Hasshub|5|Nehemiah 3:11|hashub
Hallohesh|5|Nehemiah 3:12|halohesh
Hanun|5|Nehemiah 3:13|
Rechab|5|Nehemiah 3:14|
Shallun|5|Nehemiah 3:15|
Colhozeh|5|Nehemiah 3:15|
Azbuk|5|Nehemiah 3:16|
Bavvai|5|Nehemiah 3:18|bavai
Ezer|5|Nehemiah 3:19|
Baruch|5|Nehemiah 3:20|
Ananiah|5|Nehemiah 3:23|
Palal|5|Nehemiah 3:25|
Uzai|5|Nehemiah 3:25|
Pedaiah|5|Nehemiah 3:25|
Hanan|5|Nehemiah 8:7|
Zalaph|5|Nehemiah 3:30|
Mattithiah|5|Ezra 10:43|
Anaiah|5|Nehemiah 8:4|
Mishael|5|Nehemiah 8:4|
Hashbaddanah|5|Nehemiah 8:4|hashbadana
Jamin|5|Nehemiah 8:7|
Akkub|5|Nehemiah 8:7|
Hodiah|5|Nehemiah 8:7|hodijah
Pelaiah|5|Nehemiah 8:7|
Shebaniah|5|Nehemiah 9:4|
Bunni|5|Nehemiah 9:4|
Chenani|5|Nehemiah 9:4|
Zedekiah|5|Nehemiah 10:1|zidkijah
Abijah|5|Nehemiah 10:7|
Maaziah|5|Nehemiah 10:8|
Bilgai|5|Nehemiah 10:8|
Adonijah|5|Nehemiah 10:16|
Ater|5|Nehemiah 10:17|
Hezekiah|5|Nehemiah 10:17|hizkijah
Azzur|5|Nehemiah 10:17|
Bezai|5|Nehemiah 10:18|
Hariph|5|Nehemiah 10:19|
Nobai|5|Nehemiah 10:19|nebai
Magpiash|5|Nehemiah 10:20|
Hezir|5|Nehemiah 10:20|
Pelatiah|5|Nehemiah 10:22|
Hoshea|5|Nehemiah 10:23|
Pilha|5|Nehemiah 10:24|pileha
Shobek|5|Nehemiah 10:24|
Hashabnah|5|Nehemiah 10:25|
Ahiah|5|Nehemiah 10:26|ahijah
Anan|5|Nehemiah 10:26|
Athaiah|5|Nehemiah 11:4|
Mahalalel|5|Nehemiah 11:4|mahalaleel
Perez|5|Nehemiah 11:4|
Sallu|5|Nehemiah 11:7|
Kolaiah|5|Nehemiah 11:7|
Ithiel|5|Nehemiah 11:7|
Zichri|5|Nehemiah 11:9|
Jachin|5|Nehemiah 11:10|
Jeroham|5|Nehemiah 11:12|
Zabdiel|5|Nehemiah 11:14|
Mica|5|Nehemiah 10:11|micha
Abda|5|Nehemiah 11:17|
Shammua|5|Nehemiah 11:17|
Galal|5|Nehemiah 11:17|
Talmon|5|Nehemiah 11:19|
Ziha|5|Nehemiah 11:21|
Gishpa|5|Nehemiah 11:21|gispa
Jeremiah|5|Ezra 1:1|
Amok|5|Nehemiah 12:7|
Ginnethoi|5|Nehemiah 12:4|ginnetho
Moadiah|5|Nehemiah 12:17|
Bilgah|5|Nehemiah 12:5|
Joiakim|5|Nehemiah 12:10|
Unno|5|Nehemiah 12:9|unni
Meraiah|5|Nehemiah 12:12|
Piltai|5|Nehemiah 12:17|
Kallai|5|Nehemiah 12:20|
Eber|5|Nehemiah 12:20|
Bakbukiah|5|Nehemiah 11:17|
Hoshaiah|5|Nehemiah 12:32|
Micaiah|5|Nehemiah 12:35|michaiah
Milalai|5|Nehemiah 12:36|
Gilalai|5|Nehemiah 12:36|
Maai|5|Nehemiah 12:36|
Miniamin|5|Nehemiah 12:17|
Jezrahiah|5|Nehemiah 12:42|
Og|5|Nehemiah 9:22|
Sihon|5|Nehemiah 9:22|
Pharaoh|5|Nehemiah 9:10|` },
{ id: "flesh", kind: "thing", themes: "letters", prompt: "Name something Paul lists among the \u201cworks of the flesh\u201d", hint: "Galatians 5:19–21", answers: `
Sexual immorality|1|Galatians 5:19|fornication, immorality, sexual sin, unchastity, sexual impurity, premarital sex
Idolatry|1|Galatians 5:20|idols, idol worship, worshiping idols, idol
Drunkenness|2|Galatians 5:21|drinking, drunk, getting drunk, drinking bouts, alcohol
Jealousy|2|Galatians 5:20|jealousies, jealous, emulation
Envy|2|Galatians 5:21|envying, envyings, envious
Hatred|2|Galatians 5:20|hate, enmity, enmities, hating, variance, hostility
Anger|2|Galatians 5:20|outbursts of anger, wrath, fits of rage, rage, fits of anger, angry, outbursts of wrath, uncontrolled rage, temper
Sorcery|3|Galatians 5:20|witchcraft, magic, magic arts, sorcerer, occult, sorcerers
Strife|3|Galatians 5:20|discord, fighting, arguing, quarrels, contentions, quarreling, conflict
Murder|3|Galatians 5:21|murders, killing, murdering
Impurity|4|Galatians 5:19|uncleanness, impure, moral impurity, filthiness
Selfish ambition|4|Galatians 5:20|selfishness, rivalries, rivalry, ambition, selfish, acts of selfishness, selfish rivalry
Divisions|4|Galatians 5:20|dissensions, division, dissension, seditions, divisiveness
Orgies|4|Galatians 5:21|revelry, revelings, carousing, wild parties, orgy, partying, revelries, wild party
Debauchery|5|Galatians 5:19|lustfulness, sensuality, lasciviousness, licentiousness, lust, lewdness, lustful pleasures, indecency
Heresies|5|Galatians 5:20|factions, heresy, sect
Adultery|2|Galatians 5:19|cheating` },
{ id: "healed", kind: "who", themes: "miracles,jesus", prompt: "Name someone Jesus healed, freed or raised", answers: `
Lazarus|1|John 11:43|lazarus of bethany
Blind Bartimaeus|1|Mark 10:46|bartimaeus, blind man, blind men, blind beggar, two blind men
Lepers|1|Luke 17:12|leper, ten lepers, a leper, man with leprosy, leprosy, 10 lepers
Jairus' daughter|2|Mark 5:41|daughter of jairus, jairuss daughter, little girl, talitha, synagogue rulers daughter
The woman who touched his cloak|2|Mark 5:29|bleeding woman, woman with the issue of blood, woman who touched his garment, hemorrhaging woman, woman with issue of blood, woman with bleeding, woman who touched his robe, woman who touched the hem of his garment, woman who touched jesus cloak, woman with the flow of blood, woman with a hemorrhage, woman who bled for twelve years, woman with the bleeding, bleeding lady, hemorrhaging lady, woman who was bleeding, woman who touched his clothes
The paralyzed man|2|Mark 2:3|paralytic, paralyzed man lowered through the roof, lame man, paralysed man, man lowered through the roof, paralyzed man on a mat, man on the mat, cripple, crippled man, man with palsy, man sick of the palsy, man let down through the roof, paralytic man
Centurion's servant|3|Matthew 8:13|servant of the centurion, roman centurions servant, roman soldiers servant, centurions slave, centurions boy
Peter's mother-in-law|3|Mark 1:30|simons mother in law, simon peters mother in law, mother in law of peter, simons wifes mother, peters wifes mother, peters mother, simons mother
Mary Magdalene|3|Luke 8:2|magdalene, mary magdalen
Malchus|4|Luke 22:51|man whose ear was cut off, servant of the high priest, high priests servant, servant whose ear was cut off, man with the cut off ear, malcus
The man called Legion|3|Mark 5:9|legion, gerasene demoniac, demoniac, gadarene demoniac, demon possessed man, man with demons, man possessed by demons, gergesene demoniacs, man with the legion of demons, demon possessed man in the tombs, man in the tombs
The man born blind|3|John 9:7|man blind from birth, man born blind from birth, man who washed in siloam, man who washed in the pool of siloam
The widow's son at Nain|4|Luke 7:14|widows son, son of the widow of nain, widow of nains son, young man of nain, boy at nain, widow of nain son, man from nain
The man with the withered hand|4|Mark 3:5|withered hand, man with a withered hand, shriveled hand, man with a shriveled hand, man with the shriveled hand, man with a crippled hand, man with a deformed hand
The Syrophoenician woman's daughter|5|Mark 7:26|canaanite womans daughter, syrophoenician daughter, canaanite womans child, canaanite girl, daughter of the canaanite woman, syrophoenician girl
The boy with an evil spirit|4|Mark 9:25|demon possessed boy, boy with a demon, epileptic boy, boy with seizures, demon possessed son, boy with the evil spirit, boy possessed by a demon, epileptic, boy with epilepsy, father with the demon possessed son, possessed boy, boy with an unclean spirit
The deaf man|4|Mark 7:32|deaf and mute man, deaf mute, deaf mute man, deaf and dumb man, deaf person, man who was deaf and mute, deaf man with a speech impediment, deaf
The man at the pool of Bethesda|4|John 5:8|man at bethesda, man at the pool, lame man at the pool, invalid at bethesda, man at the pool of bethsaida, invalid
The bent-over woman|5|Luke 13:11|crippled woman, bent woman, woman bent over, hunched woman, woman who couldnt stand up straight, woman crippled for eighteen years, woman with a bent back, woman with a crooked back, woman with a spirit of infirmity, stooped woman, daughter of abraham
The man with dropsy|5|Luke 14:2|dropsy, man with swollen limbs, swollen man, man with abnormal swelling
The royal official's son|5|John 4:50|officials son, noblemans son, son of the royal official, son of the nobleman
The man with an unclean spirit|4|Mark 1:23|man in the synagogue, demoniac in the synagogue, man with an evil spirit
The blind man of Bethsaida|4|Mark 8:22|man who saw people like trees
The mute man|4|Matthew 9:32|mute, mute man with a demon, man who couldnt speak, dumb man
The blind and mute man|5|Matthew 12:22|blind and mute demoniac, blind and dumb man, blind mute
Joanna|5|Luke 8:3|
Susanna|5|Luke 8:3|
The Samaritan leper|3|Luke 17:16|thankful leper, grateful leper, leper who said thank you, leper who came back, one leper, samaritan
The crowds|4|Matthew 4:24|sick people, crowd, the sick, sick, multitudes, people of galilee
The blind and lame in the temple|5|Matthew 21:14|blind and lame, blind and the lame
Aeneas|5|Acts 9:34|` },
{ id: "samuel-people", kind: "who", themes: "david", prompt: "Name someone in 1 Samuel, apart from David", answers: `
Saul|1|1 Samuel 9:2|
Samuel|1|1 Samuel 1:20|
Goliath|1|1 Samuel 17:4|goliath of gath, the giant, giant
Jonathan|1|1 Samuel 13:2|johnathan, sauls son
Hannah|1|1 Samuel 1:2|samuels mother
Eli|2|1 Samuel 1:3|eli the priest
Jesse|2|1 Samuel 16:1|davids father
Michal|3|1 Samuel 18:20|
Abigail|3|1 Samuel 25:3|
Nabal|3|1 Samuel 25:3|abigails husband
Witch of Endor|3|1 Samuel 28:7|medium of endor, the medium, medium, woman of endor, witch, endor witch
Elkanah|4|1 Samuel 1:1|samuels father
Peninnah|4|1 Samuel 1:2|
Hophni|4|1 Samuel 1:3|elis sons, sons of eli
Phinehas|4|1 Samuel 1:3|
Agag|4|1 Samuel 15:8|king of the amalekites, agag the amalekite
Abner|4|1 Samuel 14:50|
Eliab|4|1 Samuel 16:6|davids oldest brother, davids brother
Kish|4|1 Samuel 9:1|sauls father
Ichabod|4|1 Samuel 4:21|
Doeg|5|1 Samuel 21:7|doeg the edomite
Ahimelech|5|1 Samuel 21:1|
Abiathar|5|1 Samuel 22:20|
Achish|5|1 Samuel 21:10|king of gath
Merab|5|1 Samuel 14:49|
Ahinoam|5|1 Samuel 14:50|
Abishai|5|1 Samuel 26:6|
Joab|5|1 Samuel 26:6|
Joel|5|1 Samuel 8:2|
Abijah|5|1 Samuel 8:2|abiah
Nahash|5|1 Samuel 11:1|
Abinadab|5|1 Samuel 16:8|
Shammah|5|1 Samuel 16:9|
Malchishua|5|1 Samuel 14:49|melchi shua
Gad|5|1 Samuel 22:5|gad the prophet
God|2|1 Samuel 1:3|lord, yahweh
Jonathan's armor bearer|3|1 Samuel 14:7|armor bearer, armour bearer, jonathans young armor bearer
Saul's armor bearer|4|1 Samuel 31:4|
Goliath's shield bearer|5|1 Samuel 17:41|shield bearer
Saul's servant|5|1 Samuel 9:5|servant who looked for the donkeys
Phinehas' wife|4|1 Samuel 4:19|ichabods mother, wife of phinehas, mother of ichabod
The Philistines|2|1 Samuel 17:1|philistines, philistine, philistine army
The Philistine priests|5|1 Samuel 6:2|philistine priests and diviners
Dagon|4|1 Samuel 5:4|
David's brothers|4|1 Samuel 17:22|seven brothers, brothers
David's parents|5|1 Samuel 22:3|davids mother, davids mother and father
The Egyptian servant|5|1 Samuel 30:11|egyptian, egyptian slave
Nabal's servants|5|1 Samuel 25:14|nabals servant
The women who sang for David|4|1 Samuel 18:7|women, singing women, dancing women
Joshua of Beth Shemesh|5|1 Samuel 6:14|joshua
The man who brought news of the ark|5|1 Samuel 4:12|messenger, benjamite messenger
Jeroham|5|1 Samuel 1:1|
Elihu|5|1 Samuel 1:1|
Tohu|5|1 Samuel 1:1|
Zuph|5|1 Samuel 1:1|
Abiel|5|1 Samuel 9:1|
Zeror|5|1 Samuel 9:1|
Becorath|5|1 Samuel 9:1|bechorath
Aphiah|5|1 Samuel 9:1|
Eleazar|5|1 Samuel 7:1|
Jerubbaal|5|1 Samuel 12:11|gideon
Bedan|5|1 Samuel 12:11|
Jephthah|5|1 Samuel 12:11|
Sisera|5|1 Samuel 12:9|
Jacob|5|1 Samuel 12:8|
Moses|5|1 Samuel 12:6|
Aaron|5|1 Samuel 12:6|
Rachel|5|1 Samuel 10:2|
Ahitub|5|1 Samuel 14:3|
Ahijah|5|1 Samuel 14:3|ahiah
Ishvi|5|1 Samuel 14:49|ishui
Ahimaaz|5|1 Samuel 14:50|
Ner|5|1 Samuel 14:50|
Adriel|5|1 Samuel 18:19|
Palti|5|1 Samuel 25:44|paltiel,phalti
Laish|5|1 Samuel 25:44|
Caleb|5|1 Samuel 25:3|
Zeruiah|5|1 Samuel 26:6|
Maoch|5|1 Samuel 27:2|
Ahimelech the Hittite|5|1 Samuel 26:6|` },
{ id: "phil-4-8", kind: "thing", themes: "letters", prompt: "Name something Paul says to think about: \u201cWhatever is\u2026\u201d", hint: "Philippians 4:8", answers: `
True|1|Philippians 4:8|truth, truthful
Pure|1|Philippians 4:8|purity, holy, pure of heart, clean
Lovely|2|Philippians 4:8|beautiful, love, loveliness, pleasing
Honorable|2|Philippians 4:8|noble, honest, honourable, honor, dignified, worthy of respect, honorable things, respectable, worthy of reverence
Just|3|Philippians 4:8|right, fair, justice, righteous, fairness
Good report|4|Philippians 4:8|of good report, admirable, commendable, gracious, good, admired, good repute, well spoken of, of good repute, admiration
Excellent|3|Philippians 4:8|excellence, virtue, virtuous, moral excellence, excellent things
Praiseworthy|5|Philippians 4:8|praise, worthy of praise, worthy praise` },
{ id: "saw-angels", kind: "who", themes: "christmas,easter", prompt: "Name someone who saw or heard an angel in the Bible", answers: `
Mary|1|Luke 1:30|mary mother of jesus, virgin mary, mary the mother of jesus, jesus mother
Joseph|1|Matthew 1:20|joseph husband of mary, marys husband
The shepherds|1|Luke 2:15|shepherd
Zechariah|2|Luke 1:13|zacharias, zechariah the prophet, john the baptists father
Daniel|2|Daniel 10:11|
Abraham|2|Genesis 22:11|abram
Jacob|2|Genesis 32:1|israel
Moses|2|Exodus 3:2|
Lot|3|Genesis 19:1|
Hagar|3|Genesis 16:8|
Gideon|3|Judges 6:22|
Peter|3|Acts 12:7|simon peter
Mary Magdalene|3|John 20:12|magdalene
Balaam|3|Numbers 22:31|
Elijah|4|1 Kings 19:5|
Cornelius|4|Acts 10:3|cornelius the centurion
Paul|4|Acts 27:24|saul
John|3|Revelation 1:1|john of patmos, apostle john
Jesus|3|Luke 22:43|christ, jesus christ
Philip|5|Acts 8:26|philip the evangelist
Manoah|5|Judges 13:13|samsons father
Manoah's wife|5|Judges 13:3|samsons mother, samsons parents, wife of manoah
David|5|2 Samuel 24:17|
Isaiah|4|Isaiah 6:2|
Shadrach|5|Daniel 3:28|shadrach meshach and abednego, hananiah
Nebuchadnezzar|5|Daniel 3:28|
Joshua|5|Joshua 5:14|
Sarah|5|Genesis 18:10|sarai, abrahams wife
Meshach|5|Daniel 3:28|mishael
Abednego|5|Daniel 3:28|azariah
Balaam's donkey|2|Numbers 22:23|donkey, balaams ass, the donkey
The women at the tomb|2|Matthew 28:5|women at the tomb, women, the women, women at the empty tomb
Mary, mother of James|5|Mark 16:5|mary mother of james, the other mary
Salome|5|Mark 16:5|
Joanna|5|Luke 24:4|
The guards at the tomb|4|Matthew 28:4|guards, guard, soldiers, roman soldiers, roman guards
The apostles|4|Acts 5:19|apostles, disciples, eleven
Ezekiel|4|Ezekiel 10:1|
Araunah|5|1 Chronicles 21:20|ornan
Lot's wife|4|Genesis 19:15|wife of lot
Lot's daughters|5|Genesis 19:15|daughters of lot, lots family
The Israelites|5|Judges 2:4|israelites, people of israel, children of israel
Micaiah|5|1 Kings 22:19|` },
// ---------------------------------------------------------------- Day 11
{ id: "places-exodus", kind: "where", themes: "moses,places", prompt: "Name a place in the Exodus journey, from Egypt to the Jordan", answers: `
Egypt|1|Exodus 12:41|land of egypt
Red Sea|1|Exodus 13:18|sea of reeds
Mount Sinai|1|Exodus 19:20|sinai, horeb, mountain of god
Jericho|2|Numbers 22:1|
Jordan River|2|Numbers 22:1|jordan, river jordan
Marah|3|Exodus 15:23|
Elim|3|Exodus 15:27|
Moab|3|Numbers 22:1|plains of moab
Kadesh|3|Numbers 13:26|kadesh barnea
Mount Nebo|2|Deuteronomy 34:1|nebo, pisgah
Meribah|4|Exodus 17:7|
Massah|5|Exodus 17:7|
Rephidim|5|Exodus 17:1|
Goshen|4|Exodus 9:26|land of goshen
Rameses|4|Exodus 12:37|raamses
Succoth|4|Exodus 12:37|
Etham|5|Exodus 13:20|
Pi Hahiroth|5|Exodus 14:2|pihahiroth
Baal Zephon|5|Exodus 14:2|
Migdol|5|Exodus 14:2|
Wilderness of Shur|5|Exodus 15:22|shur, desert of shur
Wilderness of Sin|5|Exodus 16:1|sin, desert of sin
Wilderness of Zin|5|Numbers 20:1|zin, desert of zin
Paran|5|Numbers 10:12|wilderness of paran, desert of paran
Taberah|5|Numbers 11:3|
Hazeroth|5|Numbers 11:35|
Kibroth Hattaavah|5|Numbers 11:34|
Mount Hor|5|Numbers 20:22|hor
Edom|4|Numbers 20:14|seir, mount seir
Shittim|5|Numbers 25:1|abel shittim, acacia grove
Heshbon|5|Numbers 21:25|
Bashan|5|Numbers 21:33|
Arnon|5|Numbers 21:13|river arnon, arnon river
The wilderness|1|Exodus 15:22|wilderness, desert, the desert
Canaan|2|Numbers 33:51|promised land, land of canaan, land of milk and honey
Midian|3|Numbers 22:4|
Wilderness of Sinai|4|Exodus 19:1|desert of sinai, sinai desert
Gilgal|4|Joshua 4:19|
Valley of Eshcol|4|Numbers 13:23|eshcol
Hebron|5|Numbers 13:22|
Negev|5|Numbers 13:17|the south, negeb
Dophkah|5|Numbers 33:12|
Alush|5|Numbers 33:13|
Rithmah|5|Numbers 33:18|
Rimmon Perez|5|Numbers 33:19|rimmon parez
Libnah|5|Numbers 33:20|
Rissah|5|Numbers 33:21|
Kehelathah|5|Numbers 33:22|
Mount Shepher|5|Numbers 33:23|shapher
Haradah|5|Numbers 33:24|
Makheloth|5|Numbers 33:25|
Tahath|5|Numbers 33:26|
Terah|5|Numbers 33:27|tarah
Mithkah|5|Numbers 33:28|mithcah
Hashmonah|5|Numbers 33:29|
Moseroth|5|Numbers 33:30|
Bene Jaakan|5|Numbers 33:31|beeroth bene jaakan
Hor Haggidgad|5|Numbers 33:32|gudgodah,hor hagidgad
Jotbathah|5|Numbers 33:33|
Abronah|5|Numbers 33:34|ebronah
Ezion Geber|5|Numbers 33:35|ezion gaber
Zalmonah|5|Numbers 33:41|
Punon|5|Numbers 33:42|
Oboth|5|Numbers 33:43|
Iye Abarim|5|Numbers 33:44|iyim,ije abarim
Dibon Gad|5|Numbers 33:45|dibon
Almon Diblathaim|5|Numbers 33:46|
Abarim|5|Numbers 33:47|mountains of abarim
Beth Jeshimoth|5|Numbers 33:49|beth jesimoth
Zered|5|Numbers 21:12|valley of zered,brook zered,zared
Beer|5|Numbers 21:16|
Mattanah|5|Numbers 21:18|
Nahaliel|5|Numbers 21:19|
Bamoth|5|Numbers 21:19|
Jahaz|5|Numbers 21:23|
Edrei|5|Numbers 21:33|
Hormah|5|Numbers 21:3|
Arad|5|Numbers 21:1|
Jazer|5|Numbers 21:32|jaazer
Ar|5|Deuteronomy 2:18|
Beth Peor|5|Deuteronomy 3:29|peor, baal peor
Dizahab|5|Deuteronomy 1:1|
Tophel|5|Deuteronomy 1:1|` },
{ id: "siblings", kind: "who", themes: "patriarchs,family", prompt: "Name someone in the Bible who had a twin or a well-known brother or sister", answers: `
Cain|1|Genesis 4:8|
Abel|1|Genesis 4:8|
Jacob|1|Genesis 25:26|
Esau|1|Genesis 25:26|
Moses|1|Exodus 4:14|baby moses
Aaron|1|Exodus 4:14|
Miriam|2|Exodus 15:20|
Martha|1|John 11:1|
Mary of Bethany|1|John 11:1|mary, mary sister of martha, marthas sister
Lazarus|2|John 11:2|
Peter|2|Matthew 4:18|simon peter, simon, cephas
Andrew|2|Matthew 4:18|
James|2|Matthew 4:21|james son of zebedee
John|2|Matthew 4:21|john son of zebedee
Rachel|2|Genesis 29:16|
Leah|2|Genesis 29:16|lea
Joseph|1|Genesis 37:2|
Benjamin|2|Genesis 35:24|
Isaac|3|Genesis 21:3|
Ishmael|3|Genesis 25:9|
Seth|3|Genesis 4:25|
Shem|3|Genesis 9:18|
Ham|3|Genesis 9:18|
Japheth|3|Genesis 9:18|
Manasseh|4|Genesis 48:14|
Ephraim|4|Genesis 48:14|
Absalom|3|2 Samuel 13:1|
Tamar|4|2 Samuel 13:1|
Amnon|4|2 Samuel 13:1|
Thomas|4|John 11:16|didymus, the twin, twin
Laban|4|Genesis 24:29|
Rebekah|4|Genesis 24:29|
Dinah|4|Genesis 34:25|
David|3|1 Samuel 17:28|
Eliab|5|1 Samuel 17:28|
Solomon|4|1 Kings 1:10|
Adonijah|5|1 Kings 1:10|
Hophni|5|1 Samuel 1:3|
Phinehas|5|1 Samuel 1:3|
Perez|5|Genesis 38:29|pharez
Zerah|5|Genesis 38:30|
Michal|5|1 Samuel 14:49|
Merab|5|1 Samuel 14:49|
Nadab|5|Leviticus 10:1|
Abihu|5|Leviticus 10:1|
Judah|3|Genesis 37:26|
Reuben|3|Genesis 37:22|
Simeon|4|Genesis 34:25|
Levi|4|Genesis 34:25|
Jesus|3|Mark 6:3|
James, brother of Jesus|4|Mark 6:3|james the lords brother, james the just
Abraham|4|Genesis 11:26|abram
Nahor|5|Genesis 11:26|
Haran|5|Genesis 11:26|
Gideon|5|Judges 8:19|jerubbaal
Herodias|5|Mark 6:17|
Dan|4|Genesis 30:6|
Naphtali|4|Genesis 30:8|
Gad|4|Genesis 30:11|
Asher|4|Genesis 30:13|
Issachar|4|Genesis 30:18|
Zebulun|4|Genesis 30:20|
Sarah|4|Genesis 20:12|sarai
Milcah|5|Genesis 11:29|
Iscah|5|Genesis 11:29|
Jabal|5|Genesis 4:20|
Jubal|5|Genesis 4:21|
Tubal-Cain|5|Genesis 4:22|
Naamah|5|Genesis 4:22|
Peleg|5|Genesis 10:25|
Joktan|5|Genesis 10:25|
Midian|5|Genesis 25:2|
Nebaioth|5|Genesis 28:9|nebajoth
Mahalath|5|Genesis 28:9|
Lotan|5|Genesis 36:22|
Timna|5|Genesis 36:22|
Er|5|Genesis 38:3|
Onan|5|Genesis 38:4|
Shelah|5|Genesis 38:5|
Serah|5|Genesis 46:17|
Gershom|5|Exodus 18:3|
Eliezer|5|Exodus 18:4|
Eleazar|4|Exodus 6:23|
Ithamar|5|Exodus 6:23|
Elisheba|5|Exodus 6:23|
Nahshon|5|Exodus 6:23|naashon
The daughters of Zelophehad|5|Numbers 27:1|mahlah, hoglah, tirzah, zelophehads daughters
Caleb|5|Judges 1:13|
Othniel|5|Judges 1:13|
Abimelech|5|Judges 9:5|
Jotham|5|Judges 9:5|
Mahlon|4|Ruth 1:2|
Chilion|4|Ruth 1:2|kilion
Joel|5|1 Samuel 8:2|
Abijah|5|1 Samuel 8:2|abiah
Jonathan|3|1 Samuel 14:49|
Malchishua|5|1 Samuel 14:49|melchi shua
Ish-Bosheth|5|2 Samuel 2:8|ishbosheth, ishvi
Abinadab|5|1 Samuel 16:8|
Shammah|5|1 Samuel 16:9|
Joab|4|2 Samuel 2:18|
Abishai|4|2 Samuel 2:18|
Asahel|4|2 Samuel 2:18|
Zeruiah|5|1 Chronicles 2:16|
Abigail, David's sister|5|1 Chronicles 2:16|abigail
Goliath|4|1 Chronicles 20:5|
Lahmi|5|1 Chronicles 20:5|goliaths brother
Rechab|5|2 Samuel 4:2|
Baanah|5|2 Samuel 4:2|
Nathan|5|2 Samuel 5:14|
Uzzah|5|2 Samuel 6:3|
Ahio|5|2 Samuel 6:3|
Ahaziah|5|2 Kings 11:2|
Jehosheba|5|2 Kings 11:2|jehoshabeath
Joram|5|2 Kings 1:17|jehoram
Jehoahaz|5|2 Kings 23:34|
Jehoiakim|5|2 Kings 23:34|eliakim
Nehemiah|4|Nehemiah 1:2|
Hanani|5|Nehemiah 1:2|
Jemimah|4|Job 42:14|jemima, jobs daughters
Keziah|5|Job 42:14|kezia
Keren-Happuch|5|Job 42:14|keren happuch
Jezreel|5|Hosea 1:4|
Lo-Ruhamah|5|Hosea 1:6|
Lo-Ammi|5|Hosea 1:9|
Joses|5|Mark 6:3|joseph brother of jesus
Simon, brother of Jesus|5|Mark 6:3|
Judas, brother of Jesus|4|Mark 6:3|jude, judas
Mary, mother of Jesus|4|John 19:25|virgin mary
Mary of Clopas|5|John 19:25|
Herod Antipas|5|Luke 3:1|herod
Philip, Herod's brother|5|Mark 6:17|philip
Alexander|5|Mark 15:21|
Rufus|5|Mark 15:21|
The prodigal son|3|Luke 15:28|prodigal, older brother, prodigal sons brother, younger son
Paul|5|Acts 23:16|saul of tarsus
Herod Agrippa|5|Acts 25:13|agrippa
Bernice|5|Acts 25:13|
Drusilla|5|Acts 24:24|
Nereus|5|Romans 16:15|` },
{ id: "couples", kind: "who", themes: "family,women", prompt: "Name someone from a married couple in the Bible", hint: "Husband or wife. It counts even if we never learn the other one's name", answers: `
Adam|1|Genesis 3:21|adam and eve
Eve|1|Genesis 3:20|
Abraham|1|Genesis 17:15|abraham and sarah, abram
Sarah|1|Genesis 17:15|sarai
Mary|1|Matthew 1:20|mary mother of jesus, mary and joseph, virgin mary
Joseph|1|Matthew 1:20|
Isaac|1|Genesis 24:67|isaac and rebekah
Rebekah|2|Genesis 24:67|rebecca, rebeccah
Jacob|1|Genesis 29:28|jacob and rachel, israel
Rachel|1|Genesis 29:28|
Leah|2|Genesis 29:23|
Ruth|1|Ruth 4:13|
Boaz|1|Ruth 4:13|boaz and ruth
David|1|2 Samuel 12:24|
Bathsheba|1|2 Samuel 12:24|
Uriah|3|2 Samuel 11:3|uriah the hittite
Ahab|2|1 Kings 21:25|ahab and jezebel
Jezebel|2|1 Kings 16:31|
Moses|2|Exodus 2:21|
Zipporah|3|Exodus 2:21|moses wife
Esther|2|Esther 2:17|
Ahasuerus|3|Esther 2:16|xerxes
Vashti|4|Esther 1:9|
Hannah|3|1 Samuel 1:8|
Elkanah|4|1 Samuel 1:8|
Zechariah|3|Luke 1:5|zacharias
Elizabeth|2|Luke 1:5|elisabeth
Priscilla|3|Acts 18:2|prisca
Aquila|3|Acts 18:2|
Ananias|3|Acts 5:1|ananias and sapphira
Sapphira|3|Acts 5:1|
Hosea|3|Hosea 1:3|
Gomer|4|Hosea 1:3|
Naomi|3|Ruth 1:2|
Elimelech|4|Ruth 1:2|
Abigail|4|1 Samuel 25:3|
Nabal|4|1 Samuel 25:3|
Michal|4|1 Samuel 18:27|
Haman|4|Esther 5:10|
Zeresh|5|Esther 5:10|
Hagar|4|Genesis 16:3|
Keturah|5|Genesis 25:1|
Herodias|5|Mark 6:17|
Esau|4|Genesis 26:34|
Judith|5|Genesis 26:34|esaus wife
Asenath|5|Genesis 41:45|
Amram|5|Exodus 6:20|
Jochebed|5|Exodus 6:20|
Lapidoth|5|Judges 4:4|lappidoth, deborahs husband
Deborah|4|Judges 4:4|
Jael|5|Judges 4:17|yael
Heber|5|Judges 4:17|heber the kenite
Othniel|5|Judges 1:13|
Achsah|5|Judges 1:13|acsah
Aaron|5|Exodus 6:23|
Elisheba|5|Exodus 6:23|
Felix|5|Acts 24:24|
Drusilla|5|Acts 24:24|
Lamech|5|Genesis 4:19|
Orpah|5|Ruth 1:4|
Salmon|5|Matthew 1:5|
Rahab|5|Matthew 1:5|
Chuza|5|Luke 8:3|chuzas, cuza
Joanna|5|Luke 8:3|
Noah|2|Genesis 7:7|
Noah's wife|3|Genesis 7:13|wife of noah
Shem|4|Genesis 7:13|
Ham|4|Genesis 7:13|
Japheth|4|Genesis 7:13|
Lot|2|Genesis 19:26|
Lot's wife|2|Genesis 19:26|wife of lot
Job|2|Job 2:9|
Job's wife|3|Job 2:9|wife of job
Potiphar|3|Genesis 39:1|
Potiphar's wife|3|Genesis 39:7|wife of potiphar
Pontius Pilate|4|Matthew 27:19|pilate
Pilate's wife|4|Matthew 27:19|wife of pilate
Peter|4|Mark 1:30|simon peter, cephas, simon
Solomon|2|1 Kings 11:3|king solomon
Pharaoh's daughter|5|1 Kings 3:1|solomons wife
Samson|3|Judges 14:20|sampson
Samson's wife|5|Judges 14:20|wife of samson
Manoah|4|Judges 13:2|samsons father
Manoah's wife|4|Judges 13:2|samsons mother, wife of manoah
Cain|4|Genesis 4:17|
Cain's wife|4|Genesis 4:17|wife of cain
Saul|3|1 Samuel 14:50|king saul
Ahinoam|5|1 Samuel 14:50|
Maacah|5|2 Samuel 3:3|
Haggith|5|2 Samuel 3:4|
Abital|5|2 Samuel 3:4|
Eglah|5|2 Samuel 3:5|
Phinehas|5|1 Samuel 4:19|
Phinehas' wife|5|1 Samuel 4:19|ichabods mother
Peninnah|4|1 Samuel 1:2|
Mahlon|4|Ruth 4:10|
Chilion|5|Ruth 1:4|kilion
Merab|5|1 Samuel 18:19|
Adriel|5|1 Samuel 18:19|
Paltiel|5|2 Samuel 3:15|palti,phaltiel
Nahor|5|Genesis 11:29|
Milcah|5|Genesis 11:29|
Bilhah|5|Genesis 30:4|
Zilpah|5|Genesis 30:9|
Ishmael|5|Genesis 21:21|
Basemath|5|Genesis 26:34|bashemath
Mahalath|5|Genesis 28:9|
Adah|5|Genesis 4:19|
Zillah|5|Genesis 4:19|
Oholibamah|5|Genesis 36:2|aholibamah
Judah|5|Genesis 38:12|
Er|5|Genesis 38:6|
Onan|5|Genesis 38:8|
Tamar|4|Genesis 38:6|
Hadar|5|Genesis 36:39|
Mehetabel|5|Genesis 36:39|
Moses' Cushite wife|5|Numbers 12:1|cushite woman, cushite wife, ethiopian wife
Caleb|5|1 Chronicles 2:19|
Azubah|5|1 Chronicles 2:18|
Ephrath|5|1 Chronicles 2:19|
Mered|5|1 Chronicles 4:18|
Bithiah|5|1 Chronicles 4:18|
Rehoboam|5|2 Chronicles 11:18|
Jeroboam|5|1 Kings 14:2|
Jeroboam's wife|5|1 Kings 14:2|wife of jeroboam
Jehoram|5|2 Kings 8:18|joram
Athaliah|5|2 Kings 8:18|
Jehoiada|5|2 Chronicles 22:11|
Jehosheba|5|2 Chronicles 22:11|jehoshabeath
Pharaoh|5|1 Kings 11:19|
Tahpenes|5|1 Kings 11:19|
Naaman|4|2 Kings 5:2|
Naaman's wife|4|2 Kings 5:2|wife of naaman
The Shunammite woman|4|2 Kings 4:9|shunammite, shunammite woman
Huldah|5|2 Kings 22:14|
Shallum|5|2 Kings 22:14|
Isaiah|5|Isaiah 8:3|
Isaiah's wife|5|Isaiah 8:3|prophetess, wife of isaiah
Ezekiel|4|Ezekiel 24:18|
Ezekiel's wife|5|Ezekiel 24:18|wife of ezekiel
Zebedee|5|Matthew 27:56|
Zebedee's wife|5|Matthew 27:56|wife of zebedee, mother of james and john
Jairus|5|Luke 8:51|
Jairus' wife|5|Luke 8:51|wife of jairus
Clopas|5|John 19:25|cleopas
Mary of Clopas|5|John 19:25|mary wife of clopas, mary the wife of clopas
Herod Antipas|4|Mark 6:17|herod
Philip, Herod's brother|5|Mark 6:17|philip, herod philip
Anna|5|Luke 2:36|
Gideon|5|Judges 8:30|
The bride and groom at Cana|4|John 2:9|bride, groom, bridegroom, bride and groom, bride and bridegroom at cana
The Shunammite's husband|5|2 Kings 4:14|shunammites husband` },
{ id: "jobs", kind: "thing", themes: "work", prompt: "Name a job or trade someone has in the Bible", answers: `
Fisherman|1|Matthew 4:18|fisher, fishermen, fishers, fisher of men
Carpenter|1|Mark 6:3|woodworker, joiner, carpenters
Shepherd|1|Genesis 46:32|sheep keeper, shepherds, keeper of sheep, sheep herder
King|1|1 Samuel 16:1|kings
Tax collector|1|Luke 5:27|publican, tax man, tax collectors, chief tax collector, toll collector
Priest|1|Luke 1:5|high priest, priests, chief priest, high priests, chief priests
Prophet|1|1 Samuel 3:20|prophetess, prophets, seer
Farmer|2|Matthew 13:3|husbandman, farmers, sower, tiller of the soil, farming
Soldier|2|Acts 10:7|soldiers, warrior, warriors, army man, fighter
Doctor|2|Colossians 4:14|physician, physicians, medic
Tentmaker|2|Acts 18:3|tent maker, tent making, tentmaking, tent makers
Servant|2|2 Kings 4:12|slave, maid, slaves, servants, maidservant, maids
Judge|2|Judges 2:16|judges
Centurion|3|Matthew 8:5|roman centurion, army officer
Midwife|3|Exodus 1:15|midwives
Potter|3|Jeremiah 18:4|
Baker|3|Genesis 40:1|bakers
Cupbearer|3|Nehemiah 1:11|butler, cup bearer, wine taster
Scribe|3|Ezra 7:6|secretary, scribes, secretaries, writer, copyist
Governor|3|Matthew 27:2|proconsul, tetrarch, procurator, governors
Queen|3|Esther 2:17|queens
Hunter|4|Genesis 25:27|
Seller of purple|4|Acts 16:14|merchant, purple cloth dealer, dealer in purple cloth, trader, seller of purple cloth, merchants, cloth seller, dealer in purple, businesswoman, salesman, traders, purple seller, sales woman
Jailer|4|Acts 16:27|jailor, prison guard, prison keeper, jail keeper, warden, prison warden
Lawyer|4|Titus 3:13|lawyers, orator, attorney, expert in the law
Musician|3|1 Samuel 16:18|harpist, musicians, harp player, lyre player
Silversmith|5|Acts 19:24|silversmiths
Coppersmith|5|2 Timothy 4:14|metalworker, bronze worker, bronzesmith
Tanner|5|Acts 10:6|leatherworker
Innkeeper|5|Luke 10:35|host, inn keeper, hotel keeper
Blacksmith|5|1 Samuel 13:19|smith, metal worker, ironworker
Spy|4|Joshua 2:1|spies
Perfumer|5|1 Samuel 8:13|perfume maker, apothecary, perfumers
Weaver|5|Exodus 35:35|
Embroiderer|5|Exodus 35:35|needleworker
Stonemason|5|1 Kings 5:18|stonecutter, mason, stonecutters, gebalites, masons
Nurse|5|Genesis 35:8|wet nurse, nanny
Prostitute|3|Joshua 2:1|harlot, prostitutes, harlots
Astrologer|4|Daniel 2:10|magician, magi, wise man, wise men, magicians, astrologers, stargazer
Eunuch|4|Acts 8:27|court official, eunuchs
Sailor|4|Jonah 1:5|mariner, sailors, seaman, mariners, seafarer
Teacher|2|John 3:2|rabbi, teachers, schoolmaster, tutor
Money changer|4|Matthew 21:12|moneychanger, banker, money changers, moneylender, bankers
Builder|2|Matthew 7:24|builders, construction worker, architect, master builder
Gardener|2|John 20:15|
Goldsmith|4|Nehemiah 3:8|goldsmiths
Singer|3|1 Chronicles 15:19|singers, choir singer, minstrel, choir director
Cook|4|1 Samuel 9:23|chef, cooks
Watchman|3|Ezekiel 33:7|watchmen, guard, lookout, guards
Gatekeeper|4|1 Chronicles 9:22|doorkeeper, porter, gatekeepers
Vinedresser|4|2 Kings 25:12|vineyard worker, winemaker, vineyard keeper, vinedressers
Harvester|3|Ruth 2:3|reaper, reapers, harvesters, field worker, farm worker, farmhand
Gleaner|4|Ruth 2:3|gleaning
Plowman|5|Amos 9:13|ploughman
Herdsman|4|Amos 7:14|herder, cattle herder, rancher, swineherd, pig farmer, pig herder, herdsmen, goat herder, pig keeper
Steward|3|Genesis 43:16|manager, house manager, estate manager, household manager, stewards, managers
Overseer|4|Genesis 39:4|supervisor, foreman, bishop, elder, elders
Taskmaster|4|Exodus 1:11|slave driver, slave master, taskmasters
Treasurer|4|Ezra 1:8|city treasurer, accountant, treasurers
Recorder|5|2 Samuel 8:16|historian, royal recorder
Messenger|4|1 Samuel 11:4|courier, runner, couriers, messengers
Ambassador|4|2 Chronicles 32:31|envoy, ambassadors
Herald|5|Daniel 3:4|town crier
Craftsman|3|Exodus 35:35|craftsmen, skilled workman, craftsperson, artisans
Engraver|5|Exodus 28:11|gem cutter, jeweller
Tailor|4|Acts 9:39|seamstress, dressmaker, sewing, clothes maker, garment maker
Launderer|5|Mark 9:3|fuller, washerman, laundry worker
Barber|5|Ezekiel 5:1|
Woodcutter|4|Joshua 9:21|woodsman, lumberjack, logger, woodchopper
Water carrier|4|Joshua 9:21|water drawer, drawer of water
Brickmaker|4|Exodus 5:7|brick layer
Refiner|5|Malachi 3:3|refiner of silver
Shipbuilder|5|Ezekiel 27:9|caulker, boat builder
Rower|5|Ezekiel 27:26|oarsman, rowers
Ship's captain|4|Jonah 1:6|shipmaster, captain, helmsman, pilot, ships pilot, ship captain
Army commander|3|2 Kings 5:1|commander, general, captain of the army, army captain, army general, captain of the guard
Archer|5|Genesis 21:20|archers, bowman
Armor bearer|4|1 Samuel 14:7|armour bearer, armor bearers
Bodyguard|5|1 Samuel 28:2|
Chariot driver|5|1 Kings 22:34|charioteer, driver
Mourner|5|Jeremiah 9:17|professional mourner, mourning women, mourners
Town clerk|5|Acts 19:35|city clerk, clerk
Magistrate|5|Acts 16:20|magistrates
Philosopher|5|Acts 17:18|philosophers
Exorcist|5|Acts 19:13|exorcists
Fortune teller|4|Acts 16:16|sorcerer, witch, medium, diviner, soothsayer, sorcerers
Preacher|3|Ecclesiastes 1:1|evangelist, minister, missionary, evangelists, ministers
Apostle|3|1 Corinthians 1:1|apostles
Deacon|4|1 Timothy 3:8|deacons
Pastor|3|Ephesians 4:11|pastors
Miller|5|Matthew 24:41|grinder, grinding grain
Dream interpreter|4|Genesis 41:15|interpreter of dreams, interpreter
Landowner|4|Matthew 20:1|householder
Undertaker|5|Ezekiel 39:15|grave digger, undertakers, buriers
Pharaoh|3|Exodus 5:1|pharaohs
Emperor|4|Luke 2:1|caesar, roman emperor` },
{ id: "easter-signs", kind: "phrase", themes: "easter", prompt: "Name something people saw or felt when Jesus died or rose", answers: `
Earthquake|1|Matthew 27:51|shaking, earth shook, ground shook, shaking ground, ground shaking
Darkness|1|Matthew 27:45|dark, dark sky, sun went dark, sun stopped shining, dark at noon, three hours of darkness, sun darkened, eclipse, the sky went dark, black sky, darkness over the land, dark skies, sky got dark, sky went black, it got dark, sun turned black
Torn temple curtain|1|Matthew 27:51|curtain, veil, veil torn, curtain torn, torn curtain, torn veil, temple veil, temple curtain, curtain of the temple torn in two, veil torn in two, veil of the temple torn, temple curtain torn, temple veil torn, curtain ripped, veil was torn, curtain tore, ripped curtain, the curtain tore, curtains, the curtain tearing, temple veil was torn, veil was torn in two, curtain was torn, curtain was torn in two, veil tearing, temple curtain tearing, temple veil torn in two, curtain torn in half, curtain ripped in half, veil ripped
Empty tomb|1|Luke 24:3|tomb, grave, empty grave, open tomb, no body, tombs, graves
Stone rolled away|1|Luke 24:2|stone, rolled stone, rolled away stone, the stone was rolled away, stone moved, moved stone, stones, the stone was moved, stone had been moved, stone was moved away
Angel|1|Matthew 28:5|angels, two angels, angel in the tomb, men in white, two men in shining clothes, young man in white, young man in a white robe, angel on the stone
Blood and water|2|John 19:34|blood, water, water and blood, spear in his side
Rocks split|4|Matthew 27:51|rocks, split rocks, rocks broke, rocks splitting, rocks were split, rock
Tombs opened|3|Matthew 27:52|graves opened, dead raised, dead rose, opened graves, dead people walking, saints raised, dead people came to life, open tombs, people rising from the dead, dead coming to life, graves opening, dead people rising, dead rising, people came back to life, people came out of their graves, people rose from the dead, dead people coming to life
Linen cloths|3|John 20:6|linen, grave clothes, burial cloths, linen wrappings, linen cloth, burial clothes, strips of linen, burial cloth, cloths, cloth
Folded face cloth|5|John 20:7|face cloth, head cloth, napkin, folded cloth, folded napkin, folded linen
Fear|3|Matthew 28:4|afraid, scared, terror, frightened, trembling, terrified, trembling and fear
Joy|2|Matthew 28:8|happiness, joyful, great joy, happy, gladness, glad
Guards like dead men|5|Matthew 28:4|guards, soldiers, roman guards, scared guards, guards fainted, guards shaking, guards at the tomb, guard, soldier
Lightning|5|Matthew 28:3|appearance like lightning, bright light
Scars in his hands|2|John 20:27|scars, nail marks, wounds, holes in his hands, holes in his side, scars in his side, nail holes, nail scars, wounds in his hands, hands and feet, his hands and side, scar, nail prints, pierced hands
Gardener|4|John 20:15|
The risen Jesus|1|John 20:20|jesus, risen jesus, jesus alive, resurrected jesus, risen lord, jesus appeared, the lord
Sadness|3|John 20:11|sorrow, weeping, tears, crying, grief, sad, mourning, wailing, tear
Amazement|4|Luke 24:12|amazed, wonder, astonishment, awe, marveled, surprise, astonished
Doubt|3|John 20:25|disbelief, doubted, unbelief, doubting
Peace|4|John 20:19|
Belief|4|John 20:8|faith, believed
Confusion|4|Luke 24:4|perplexed, puzzled, confused
Burning hearts|4|Luke 24:32|hearts burning, burning heart, hearts on fire
A loud cry|4|Matthew 27:50|loud cry, loud voice, shout, jesus cried out, shouts
Breaking of bread|4|Luke 24:35|broken bread, bread, breaking bread
People beating their chests|5|Luke 23:48|beating their breasts, beat their breasts, beating their chests
The cross|3|John 19:25|cross, three crosses, crosses
The sign above the cross|4|John 19:19|sign, inri, sign on the cross
Fish on the fire|4|John 21:9|fish, breakfast, breakfast on the beach, charcoal fire, net full of fish
Locked doors|5|John 20:19|closed doors, doors locked
Jesus' breath|5|John 20:22|breath, breathed on them, holy spirit` },
{ id: "jacob-family", kind: "who", themes: "patriarchs,family", prompt: "Name someone in the family of Jacob (Israel)", hint: "Parents, brother, wives, children, grandchildren, uncles and aunts", answers: `
Isaac|1|Genesis 25:26|jacobs father
Rebekah|1|Genesis 25:28|rebecca
Esau|1|Genesis 25:26|edom
Rachel|1|Genesis 29:28|jacobs wife
Leah|1|Genesis 29:23|
Joseph|1|Genesis 30:24|
Benjamin|1|Genesis 35:18|benoni
Jacob|1|Genesis 25:26|israel
Judah|1|Genesis 29:35|
Reuben|2|Genesis 29:32|
Levi|2|Genesis 29:34|
Simeon|2|Genesis 29:33|
Dan|2|Genesis 30:6|
Gad|3|Genesis 30:11|
Asher|3|Genesis 30:13|
Naphtali|3|Genesis 30:8|
Issachar|4|Genesis 30:18|
Zebulun|4|Genesis 30:20|
Dinah|3|Genesis 30:21|jacobs daughter
Bilhah|4|Genesis 30:4|
Zilpah|4|Genesis 30:9|
Laban|3|Genesis 29:10|
Manasseh|3|Genesis 41:51|
Ephraim|3|Genesis 41:52|
Asenath|5|Genesis 41:45|
Abraham|2|Genesis 25:19|
Sarah|3|Genesis 21:3|
Ishmael|4|Genesis 25:9|
Bethuel|5|Genesis 28:2|
Milcah|5|Genesis 24:15|
Nahor|5|Genesis 24:15|
Terah|5|Genesis 11:27|
Tamar|4|Genesis 38:6|
Judah's wife|5|Genesis 38:12|shuas daughter, daughter of shua
Eliphaz|5|Genesis 36:4|
Judith|5|Genesis 26:34|
Basemath|5|Genesis 26:34|bashemath
Mahalath|5|Genesis 28:9|
Adah|5|Genesis 36:4|
Oholibamah|5|Genesis 36:5|aholibamah
Reuel|5|Genesis 36:4|
Machir|5|Genesis 50:23|
Hanoch|5|Genesis 46:9|
Pallu|5|Genesis 46:9|phallu
Hezron|5|Genesis 46:9|
Carmi|5|Genesis 46:9|
Jemuel|5|Genesis 46:10|
Jamin|5|Genesis 46:10|
Ohad|5|Genesis 46:10|
Jachin|5|Genesis 46:10|
Zohar|5|Genesis 46:10|
Shaul|5|Genesis 46:10|
Gershon|5|Genesis 46:11|
Kohath|5|Genesis 46:11|
Merari|5|Genesis 46:11|
Er|5|Genesis 46:12|
Onan|5|Genesis 46:12|
Shelah|5|Genesis 46:12|
Perez|5|Genesis 46:12|pharez
Zerah|5|Genesis 46:12|
Hamul|5|Genesis 46:12|
Tola|5|Genesis 46:13|
Puvah|5|Genesis 46:13|puah,phuvah
Iob|5|Genesis 46:13|
Shimron|5|Genesis 46:13|
Sered|5|Genesis 46:14|
Elon|5|Genesis 46:14|
Jahleel|5|Genesis 46:14|
Ziphion|5|Genesis 46:16|
Haggi|5|Genesis 46:16|
Shuni|5|Genesis 46:16|
Ezbon|5|Genesis 46:16|
Eri|5|Genesis 46:16|
Arodi|5|Genesis 46:16|
Areli|5|Genesis 46:16|
Imnah|5|Genesis 46:17|jimnah
Ishvah|5|Genesis 46:17|ishuah
Ishvi|5|Genesis 46:17|isui
Beriah|5|Genesis 46:17|
Serah|5|Genesis 46:17|
Heber|5|Genesis 46:17|
Malchiel|5|Genesis 46:17|
Bela|5|Genesis 46:21|belah
Becher|5|Genesis 46:21|
Ashbel|5|Genesis 46:21|
Gera|5|Genesis 46:21|
Naaman|5|Genesis 46:21|
Ehi|5|Genesis 46:21|
Rosh|5|Genesis 46:21|
Muppim|5|Genesis 46:21|
Huppim|5|Genesis 46:21|
Ard|5|Genesis 46:21|
Hushim|5|Genesis 46:23|
Jahzeel|5|Genesis 46:24|
Guni|5|Genesis 46:24|
Jezer|5|Genesis 46:24|
Shillem|5|Genesis 46:24|
Lot|5|Genesis 11:31|
Hagar|5|Genesis 16:3|` },
{ id: "jesus-brothers", kind: "who", themes: "jesus,family", prompt: "Name one of the brothers of Jesus listed in Mark 6:3", hint: "Some churches call them cousins or close relatives", answers: `
James|1|Mark 6:3|james the just, james the lords brother
Judah|3|Mark 6:3|jude, judas, juda
Joses|5|Mark 6:3|joseph, joset, jose
Simon|3|Mark 6:3|` },
// ---------------------------------------------------------------- Day 12
{ id: "dreamers", kind: "who", themes: "prophets,patriarchs", prompt: "Name someone who had a dream or vision from God", answers: `
Joseph, son of Jacob|1|Genesis 37:5|joseph, joseph the dreamer, joseph with the coat of many colors, dreamer
Joseph, husband of Mary|2|Matthew 1:20|joseph husband of mary mother of jesus, jesus father, marys husband, joseph father of jesus, joseph the carpenter
Pharaoh|1|Genesis 41:1|king of egypt
Daniel|1|Daniel 7:1|
Jacob|1|Genesis 28:16|israel
Nebuchadnezzar|2|Daniel 2:1|
John|2|Revelation 1:1|john of patmos, john the revelator, apostle john
Peter|2|Acts 10:17|simon peter
Paul|2|Acts 16:9|saul
Ezekiel|2|Ezekiel 1:1|
Isaiah|2|Isaiah 1:1|
Solomon|3|1 Kings 3:5|
The wise men|3|Matthew 2:12|magi, wise man, wisemen, three wise men, three kings
Samuel|3|1 Samuel 3:15|
Abraham|3|Genesis 15:1|abram
Pharaoh's baker|3|Genesis 40:5|baker, chief baker
Pharaoh's cupbearer|3|Genesis 40:5|cupbearer, butler, chief cupbearer, pharaohs butler
Pilate's wife|4|Matthew 27:19|wife of pilate
Cornelius|4|Acts 10:3|cornelius the centurion
Ananias of Damascus|4|Acts 9:10|ananias
Abimelech|5|Genesis 20:3|
Laban|5|Genesis 31:24|
Zechariah|4|Zechariah 1:8|zacharias
Amos|5|Amos 7:8|
Obadiah|5|Obadiah 1:1|
Nahum|5|Nahum 1:1|
Nathan|5|2 Samuel 7:17|nathan the prophet
Midianite soldier|5|Judges 7:13|midianite
Micaiah|5|1 Kings 22:19|
Stephen|4|Acts 7:55|
Jeremiah|4|Jeremiah 1:11|
Habakkuk|5|Habakkuk 2:2|
Balaam|5|Numbers 24:4|
James|5|Matthew 17:9|james son of zebedee
Isaac|5|Genesis 26:24|
Micah|5|Micah 1:1|
Iddo|5|2 Chronicles 9:29|
Job|5|Job 7:14|
Eliphaz|5|Job 4:13|
Elisha's servant|5|2 Kings 6:17|elishas helper
The women at the tomb|5|Luke 24:23|women at the tomb, women` },
{ id: "luke-people", kind: "who", themes: "jesus", prompt: "Name someone who appears in the Gospel of Luke", answers: `
Jesus|1|Luke 2:21|baby jesus, christ, jesus christ
Mary|1|Luke 1:27|virgin mary, mary mother of jesus
Joseph|1|Luke 1:27|
Peter|1|Luke 5:8|simon peter, simon, cephas
John the Baptist|1|Luke 7:20|john the baptiser, john the baptizer
Zacchaeus|2|Luke 19:2|zaccheus
Martha|2|Luke 10:38|
Mary Magdalene|2|Luke 8:2|magdalene
Elizabeth|2|Luke 1:5|elisabeth
Zechariah|2|Luke 1:5|zacharias
Gabriel|2|Luke 1:19|angel gabriel
Simeon|3|Luke 2:25|
Anna|3|Luke 2:36|
Judas Iscariot|2|Luke 6:16|judas
Pilate|2|Luke 23:1|pontius pilate, governor pilate
Herod|2|Luke 3:1|herod antipas, antipas
Barabbas|3|Luke 23:18|
Joanna|4|Luke 8:3|
Susanna|5|Luke 8:3|susannah
Jairus|3|Luke 8:41|
Cleopas|4|Luke 24:18|clopas
Joseph of Arimathea|3|Luke 23:50|
Simon of Cyrene|3|Luke 23:26|simon the cyrene
Caesar Augustus|3|Luke 2:1|augustus, caesar
Quirinius|5|Luke 2:2|cyrenius
Tiberius|5|Luke 3:1|tiberius caesar
Theophilus|5|Luke 1:3|
Moses|3|Luke 9:30|
Elijah|3|Luke 9:30|elias
John|2|Luke 5:10|john son of zebedee
James|2|Luke 5:10|james son of zebedee
Andrew|2|Luke 6:14|
Matthew|2|Luke 6:15|levi
Thomas|2|Luke 6:15|
Philip|3|Luke 6:14|
Bartholomew|4|Luke 6:14|nathanael
Simon the Zealot|4|Luke 6:15|
Caiaphas|4|Luke 3:2|
Annas|5|Luke 3:2|
Lazarus|3|Luke 16:20|beggar lazarus
Herodias|5|Luke 3:19|
Zebedee|4|Luke 5:10|
Chuza|5|Luke 8:3|chuzas
Lysanias|5|Luke 3:1|
Mary of Bethany|3|Luke 10:39|marthas sister, mary sister of martha
Satan|3|Luke 10:18|devil, beelzebub, beelzebul
God|2|Luke 1:32|lord, father, god the father
The Holy Spirit|3|Luke 3:22|holy spirit, holy ghost, spirit
The shepherds|2|Luke 2:8|shepherds, shepherd
The angels|2|Luke 2:13|angels, angel, heavenly host
The disciples|2|Luke 6:13|disciples, apostles, twelve
The good Samaritan|2|Luke 10:33|good samaritan, samaritan
The prodigal son|2|Luke 15:13|prodigal son, prodigal, lost son, younger son
The older brother|4|Luke 15:25|older brother, elder brother, older son, prodigal sons brother
The prodigal son's father|4|Luke 15:20|father of the prodigal son, prodigals father, forgiving father
The innkeeper|4|Luke 10:35|innkeeper, host
The priest and the Levite|4|Luke 10:31|priest, levite, priest and levite
The ten lepers|3|Luke 17:12|lepers, ten lepers, leper, thankful leper, samaritan leper
The centurion|3|Luke 7:2|centurion, roman centurion
The centurion's servant|5|Luke 7:2|centurions servant
The widow of Nain|3|Luke 7:12|widow of nain
The widow's son at Nain|4|Luke 7:14|widows son, widow of nains son, young man of nain
The poor widow|3|Luke 21:2|widow, widow with two coins, widow with two mites, poor widow
The persistent widow|4|Luke 18:3|persistent widow, importunate widow
The unjust judge|5|Luke 18:2|judge, unjust judge, unrighteous judge
The Pharisee and the tax collector|4|Luke 18:10|tax collector, publican, pharisee and the tax collector
The sinful woman|3|Luke 7:37|sinful woman, woman who washed jesus feet, woman who anointed jesus, sinner
The woman with the flow of blood|3|Luke 8:43|bleeding woman, woman with the issue of blood, woman who touched jesus cloak, woman with the flow of blood, woman who touched his garment
Jairus' daughter|3|Luke 8:42|jairus daughter, jairuss daughter, little girl, daughter of jairus
The man called Legion|4|Luke 8:30|legion, demon possessed man, man with demons, demoniac
The bent-over woman|4|Luke 13:11|crippled woman, bent over woman, woman bent over
The man with dropsy|5|Luke 14:2|dropsy
The paralyzed man|3|Luke 5:18|paralyzed man, paralytic, man lowered through the roof
The man with the withered hand|4|Luke 6:6|withered hand, man with a withered hand, man with a shriveled hand
The blind man near Jericho|4|Luke 18:35|blind man, bartimaeus, blind beggar, blind bartimaeus
Peter's mother-in-law|4|Luke 4:38|peters mother in law, simons mother in law
The rich young ruler|3|Luke 18:18|rich ruler, rich young man, ruler, rich young ruler
The rich fool|4|Luke 12:20|rich fool
The rich man|4|Luke 16:19|rich man
Simon the Pharisee|4|Luke 7:40|
The Pharisees|3|Luke 5:30|pharisees, pharisee, scribes, scribes and pharisees, teachers of the law
The chief priests|3|Luke 22:2|chief priests, high priest, priests, elders, sanhedrin
The two thieves|3|Luke 23:32|thieves, two thieves, criminals, thief on the cross, two criminals, good thief, thief, robbers
The soldiers|3|Luke 23:36|soldiers, soldier, roman soldiers
The centurion at the cross|4|Luke 23:47|centurion at the cross
The high priest's servant|5|Luke 22:50|high priests servant, malchus, servant of the high priest
The servant girl|5|Luke 22:56|servant girl, maid
The crowd|3|Luke 5:1|crowd, crowds, multitude, people
The women of Jerusalem|5|Luke 23:28|daughters of jerusalem, women of jerusalem
Judas, son of James|5|Luke 6:16|judas son of james, jude, thaddaeus
James, son of Alphaeus|5|Luke 6:15|james son of alphaeus, james the less
Mary, mother of James|5|Luke 24:10|mary mother of james
Philip the tetrarch|5|Luke 3:1|herod philip
Phanuel|5|Luke 2:36|
Abraham|3|Luke 16:22|
Isaac|4|Luke 13:28|
Jacob|4|Luke 13:28|
David|3|Luke 6:3|king david
Isaiah|4|Luke 4:17|esaias
Jonah|4|Luke 11:29|jonas
Solomon|4|Luke 11:31|king solomon
Queen of the South|4|Luke 11:31|queen of sheba
Noah|4|Luke 17:26|
Lot|4|Luke 17:28|
Lot's wife|4|Luke 17:32|wife of lot
Elisha|4|Luke 4:27|eliseus
Naaman|4|Luke 4:27|
The widow of Zarephath|4|Luke 4:26|widow of zarephath, widow of sarepta
Abel|5|Luke 11:51|
Aaron|5|Luke 1:5|
Adam|4|Luke 3:38|
Seth|5|Luke 3:38|
Enos|5|Luke 3:38|enosh
Enoch|5|Luke 3:37|
Methuselah|5|Luke 3:37|mathusala
Lamech|5|Luke 3:36|
Jared|5|Luke 3:37|
Mahalaleel|5|Luke 3:37|mahalalel,maleleel
Cainan|5|Luke 3:36|kenan
Shem|5|Luke 3:36|
Arphaxad|5|Luke 3:36|
Shelah|5|Luke 3:35|
Eber|5|Luke 3:35|heber
Peleg|5|Luke 3:35|
Reu|5|Luke 3:35|
Serug|5|Luke 3:35|
Nahor|5|Luke 3:34|
Terah|5|Luke 3:34|
Judah|5|Luke 3:26|
Perez|5|Luke 3:33|pharez
Hezron|5|Luke 3:33|
Aram|5|Luke 3:33|ram
Amminadab|5|Luke 3:33|
Nahshon|5|Luke 3:32|
Salmon|5|Luke 3:32|
Boaz|5|Luke 3:32|
Obed|5|Luke 3:32|
Jesse|5|Luke 3:32|
Nathan|5|Luke 3:31|
Mattatha|5|Luke 3:31|
Menan|5|Luke 3:31|
Melea|5|Luke 3:31|
Eliakim|5|Luke 3:30|
Jonan|5|Luke 3:30|
Jorim|5|Luke 3:29|
Eliezer|5|Luke 3:29|
Jose|5|Luke 3:29|
Er|5|Luke 3:28|
Elmodam|5|Luke 3:28|
Cosam|5|Luke 3:28|
Addi|5|Luke 3:28|
Melchi|5|Luke 3:24|
Neri|5|Luke 3:27|
Shealtiel|5|Luke 3:27|
Zerubbabel|5|Luke 3:27|zorobabel
Rhesa|5|Luke 3:27|
Joanan|5|Luke 3:27|
Semein|5|Luke 3:26|semei
Mattathias|5|Luke 3:25|
Maath|5|Luke 3:26|
Naggai|5|Luke 3:25|nagge
Esli|5|Luke 3:25|
Nahum|5|Luke 3:25|naum
Amos|5|Luke 3:25|
Jannai|5|Luke 3:24|janna
Matthat|5|Luke 3:24|
Heli|5|Luke 3:23|eli` },
{ id: "animals", kind: "thing", themes: "nature", prompt: "Name a four-legged animal in the Bible", answers: `
Sheep|1|Genesis 4:2|lamb, lambs, ram, rams, ewe
Lion|1|Daniel 6:16|lions,lioness,lion cub,young lion,whelp,lions whelp
Donkey|1|Numbers 22:23|donkeys, ass, colt, colts, foal, wild donkey, wild ass, donkey colt, asses
Camel|1|Genesis 24:10|camels, dromedary, dromedaries
Goat|1|Leviticus 16:8|goats, scapegoat, kid, billy goat, nanny goat, young goat, he goat
Horse|1|Exodus 15:1|horses, white horse, stallion
Pig|1|Matthew 8:30|pigs, swine, hog, hogs, sow, piglet
Cow|1|Genesis 41:2|cows, cattle, calf, golden calf, heifer, red heifer, calves
Ox|2|Exodus 20:17|oxen
Bull|2|Leviticus 4:3|bulls
Dog|2|Luke 16:21|dogs
Wolf|2|Isaiah 11:6|wolves
Bear|2|2 Kings 2:24|bears, she bears
Leopard|3|Isaiah 11:6|leopards
Deer|3|Psalm 42:1|hart, stag, doe, hind, does, buck, fawn, harts
Fox|3|Judges 15:4|foxes
Mule|4|2 Samuel 18:9|mules
Frog|2|Exodus 8:6|frogs, toad
Mouse|4|1 Samuel 6:4|mice, rat, rats, jerboa
Gazelle|4|Deuteronomy 12:15|gazelles
Jackal|4|Isaiah 13:22|jackals
Hyena|5|Isaiah 34:14|hyenas, wolves of the desert
Rabbit|4|Leviticus 11:6|hare, hares
Hyrax|5|Leviticus 11:5|coney, rock badger, conies, badger, cony, rock hyrax, badgers
Lizard|5|Leviticus 11:30|lizards, wall lizard, sand lizard, monitor lizard, skink
Gecko|5|Leviticus 11:30|
Chameleon|5|Leviticus 11:30|
Weasel|5|Leviticus 11:29|ferret
Behemoth|4|Job 40:15|hippo, hippopotamus
Monkey|5|1 Kings 10:22|ape, apes, monkeys, baboons
Porcupine|5|Isaiah 34:11|hedgehog
Boar|5|Psalm 80:13|wild boar
Crocodile|5|Leviticus 11:29|great lizard, crocodiles, alligator
Wild ox|5|Numbers 23:22|unicorn, unicorns, aurochs
Ibex|5|Deuteronomy 14:5|wild goat, mountain goat, mountain sheep, wild goats, mountain goats
Antelope|5|Deuteronomy 14:5|pygarg, oryx
Roebuck|5|Deuteronomy 14:5|roe deer, fallow deer
Chamois|5|Deuteronomy 14:5|
Mole|5|Isaiah 2:20|moles
Tortoise|5|Leviticus 11:29|turtle
Wildcat|5|Isaiah 34:14|wild cats` },
{ id: "numbers-people", kind: "who", themes: "moses", prompt: "Name someone who wandered in the wilderness with Moses", answers: `
Aaron|1|Numbers 14:26|moses brother, his brother
Miriam|1|Numbers 12:1|moses sister, his sister
Joshua|1|Numbers 14:6|hoshea, joshua son of nun
Caleb|1|Numbers 14:6|caleb son of jephunneh
Korah|3|Numbers 16:1|
Dathan|4|Numbers 16:1|
Abiram|4|Numbers 16:1|
Eleazar|4|Numbers 20:25|
Phinehas|4|Numbers 25:7|
Hur|4|Exodus 17:12|
Zipporah|3|Exodus 18:2|moses wife, his wife
Jethro|3|Exodus 18:1|moses father in law, reuel
Nadab|4|Leviticus 10:1|
Abihu|4|Leviticus 10:1|
Ithamar|5|Leviticus 10:6|
Gershom|5|Exodus 18:3|
Eliezer|5|Exodus 18:4|
Bezalel|4|Exodus 35:30|bezaleel
Oholiab|5|Exodus 35:34|aholiab
Eldad|5|Numbers 11:26|
Medad|5|Numbers 11:26|
Hobab|5|Numbers 10:29|
Zelophehad|5|Numbers 27:1|zelophehads daughters, daughters of zelophehad
Mahlah|5|Numbers 27:1|
Tirzah|5|Numbers 27:1|
Hoglah|5|Numbers 27:1|
Milcah|5|Numbers 27:1|
Noah, daughter of Zelophehad|5|Numbers 27:1|noah
Zimri|5|Numbers 25:14|
Nahshon|5|Numbers 1:7|nahshon son of amminadab
On|5|Numbers 16:1|
The Israelites|2|Numbers 14:2|israelites, israel, people of israel, children of israel, hebrews, jews
The Levites|3|Numbers 1:50|levites
The priests|4|Numbers 3:3|priests
The twelve spies|3|Numbers 13:2|spies, twelve spies, ten spies, 12 spies
The seventy elders|4|Numbers 11:16|elders, seventy elders, 70 elders
The mixed multitude|5|Numbers 11:4|mixed multitude, rabble
God|3|Numbers 9:15|lord, yahweh
Moses' Cushite wife|5|Numbers 12:1|cushite woman, cushite wife, ethiopian wife, ethiopian woman
The man who gathered sticks on the Sabbath|5|Numbers 15:32|sabbath breaker, man gathering sticks, man who gathered sticks
Elisheba|5|Exodus 6:23|aarons wife
Uri|5|Exodus 31:2|
Ahisamach|5|Exodus 31:6|
Mishael|5|Leviticus 10:4|
Elzaphan|5|Leviticus 10:4|elizaphan
Shelomith|5|Leviticus 24:11|
Dibri|5|Leviticus 24:11|
Izhar|5|Numbers 16:1|
Shammua|5|Numbers 13:4|
Shaphat|5|Numbers 13:5|
Igal|5|Numbers 13:7|
Palti|5|Numbers 13:9|
Gaddiel|5|Numbers 13:10|
Gaddi|5|Numbers 13:11|
Ammiel|5|Numbers 13:12|
Sethur|5|Numbers 13:13|
Nahbi|5|Numbers 13:14|
Geuel|5|Numbers 13:15|
Elizur|5|Numbers 1:5|
Shelumiel|5|Numbers 1:6|
Nethanel|5|Numbers 1:8|nethaneel
Eliab|5|Numbers 1:9|
Elishama|5|Numbers 1:10|
Gamaliel|5|Numbers 1:10|
Abidan|5|Numbers 1:11|
Ahiezer|5|Numbers 1:12|
Pagiel|5|Numbers 1:13|
Eliasaph|5|Numbers 1:14|
Ahira|5|Numbers 1:15|
Shemuel|5|Numbers 34:20|
Elidad|5|Numbers 34:21|
Bukki|5|Numbers 34:22|
Hanniel|5|Numbers 34:23|
Kemuel|5|Numbers 34:24|
Paltiel|5|Numbers 34:26|
Ahihud|5|Numbers 34:27|
Pedahel|5|Numbers 34:28|
Zuriel|5|Numbers 3:35|
Jair|5|Numbers 32:41|
Nobah|5|Numbers 32:42|
Machir|5|Numbers 32:39|
Salu|5|Numbers 25:14|` },
{ id: "heaven-revelation", kind: "thing", themes: "revelation", prompt: "Name something John saw in the book of Revelation", answers: `
Throne|1|Revelation 4:2|thrones, throne of god, gods throne, great white throne, white throne, throne room, throne in heaven
The Lamb|1|Revelation 5:6|lamb, lamb of god, slain lamb, lamb that was slain
Beast|1|Revelation 13:1|beasts, antichrist, beast from the sea, beast out of the sea, monster, two beasts, beast from the earth, monsters
Dragon|1|Revelation 12:3|red dragon, great dragon, serpent, old serpent, great red dragon
Angels|1|Revelation 5:11|angel, seven angels, mighty angel, archangel
Four horsemen|1|Revelation 6:2|horsemen, horses, white horse, horse, red horse, black horse, pale horse, horseman, 4 horsemen, four horses
New Jerusalem|1|Revelation 21:2|holy city, jerusalem, heavenly city, heavenly jerusalem, golden city, city of gold, celestial city
Seven seals|2|Revelation 5:1|seals, scroll, scrolls, seal, book, 7 seals, scroll with seven seals, sealed scroll, books
Seven trumpets|2|Revelation 8:2|trumpets, trumpet, 7 trumpets, seven angels with trumpets
Seven bowls|3|Revelation 16:1|bowls, bowl, vials, 7 bowls, bowls of wrath, seven vials, vial
Lake of fire|2|Revelation 20:15|fire, hell, burning sulfur, lake of burning sulfur, fire and brimstone, fires
Pearly gates|2|Revelation 21:21|gates, pearl gates, gates of pearl, twelve gates, 12 gates, pearl, pearls, twelve pearls, gate
Streets of gold|2|Revelation 21:21|gold street, golden street, street of gold, gold, golden streets, street, pure gold, streets
River of life|3|Revelation 22:1|river, river of water of life, water of life, crystal river, rivers
Tree of life|3|Revelation 22:2|
Book of life|3|Revelation 20:12|
Seven lampstands|3|Revelation 1:12|lampstands, lampstand, seven golden lampstands, candlesticks, golden lampstands, candlestick, 7 lampstands, seven candlesticks
Seven stars|3|Revelation 1:16|stars, star, 7 stars, stars in his hand
Twenty-four elders|3|Revelation 4:4|elders, 24 elders, elder
Four living creatures|3|Revelation 4:6|living creatures, 4 living creatures, creatures with six wings, creatures, living beings, four creatures, four beasts, creatures full of eyes, creature
Woman clothed with the sun|3|Revelation 12:1|woman, pregnant woman, woman and the dragon, woman with the crown of twelve stars
Babylon|3|Revelation 17:5|whore of babylon, great prostitute, prostitute, whore, harlot, babylon the great, woman on the beast, scarlet woman
Sea of glass|4|Revelation 4:6|glass sea, crystal sea, glass
Rainbow|4|Revelation 4:3|
Locusts|4|Revelation 9:3|locust, locusts like horses
Great multitude|4|Revelation 7:9|multitude, crowd, people from every nation, huge crowd, all nations
144,000|3|Revelation 7:4|144000,144 000, 144 thousand, one hundred forty four thousand, sealed servants
Two witnesses|4|Revelation 11:3|witnesses, 2 witnesses, witness
Two olive trees|5|Revelation 11:4|olive trees, olive tree
False prophet|4|Revelation 19:20|
Bottomless pit|4|Revelation 9:2|pit, abyss, pit of the abyss, bottomless abyss
Wormwood|5|Revelation 8:11|
Golden censer|5|Revelation 8:3|censer, gold censer
Great hailstones|5|Revelation 16:21|hail, hailstones, hailstorm, huge hailstones
Sickle|5|Revelation 14:14|sharp sickle
Millstone|5|Revelation 18:21|great millstone
Frogs|5|Revelation 16:13|
Palm branches|5|Revelation 7:9|palms, palm branch, palm
Two-edged sword|4|Revelation 1:16|sword, double edged sword, sword from his mouth, sharp sword, swords
Harps|5|Revelation 5:8|harp, harps of god
New heaven and new earth|2|Revelation 21:1|new heaven, new earth, new heaven and a new earth
Souls under the altar|5|Revelation 6:9|altar, martyrs, souls, souls of the martyrs, soul
Satan|3|Revelation 20:2|devil, the devil
Jesus|1|Revelation 1:13|christ, jesus christ, son of man, lord, risen jesus
God|2|Revelation 4:2|lord god, one on the throne, the one on the throne
Heaven|1|Revelation 4:1|heavens
An open door in heaven|4|Revelation 4:1|open door, door, door in heaven
The mark of the beast|2|Revelation 13:16|mark, 666, mark of the beast, number of the beast, six six six
The image of the beast|5|Revelation 13:15|image, statue of the beast
Armageddon|3|Revelation 16:16|har magedon, battle of armageddon
White robes|3|Revelation 7:9|robes, white robe, robe, white clothes, white garments
Crowns|3|Revelation 4:4|crown, gold crowns, golden crowns, many crowns, crown of twelve stars, crown of stars, gold crown, golden crown
The rider on the white horse|3|Revelation 19:11|faithful and true, rider on a white horse, word of god, king of kings
The seven last plagues|4|Revelation 15:1|plagues, plague, seven plagues, 7 plagues
Michael|4|Revelation 12:7|archangel michael, michael the archangel
War in heaven|4|Revelation 12:7|war, war in the sky, battle
The male child|5|Revelation 12:5|baby, child, son, baby boy
Two wings of an eagle|5|Revelation 12:14|wings, eagles wings
Eagle|5|Revelation 4:7|eagles,flying eagle
Lion|4|Revelation 4:7|lion of judah
Scorpions|5|Revelation 9:10|scorpion, scorpion tails
Black sun|4|Revelation 6:12|sun, darkened sun, sun turned black
Moon like blood|4|Revelation 6:12|moon, blood moon, red moon, moon turned to blood
Falling stars|4|Revelation 6:13|stars falling, falling star, stars falling from the sky
Earthquake|4|Revelation 6:12|earthquakes, great earthquake
Lightning and thunder|4|Revelation 4:5|lightning, thunder, thunder and lightning, thunders, seven thunders, lightnings
Burning mountain|5|Revelation 8:8|mountain, great mountain burning with fire, burning mountain thrown into the sea
Water turned to blood|4|Revelation 16:4|blood, sea of blood, river of blood, rivers of blood
The little scroll|4|Revelation 10:2|little scroll, little book, small scroll, bitter scroll, scroll he ate
Measuring rod|5|Revelation 21:15|measuring reed, gold measuring rod, golden reed, measuring stick
The temple in heaven|4|Revelation 11:19|temple, tabernacle
The ark of the covenant|4|Revelation 11:19|ark, ark of the covenant
Mount Zion|5|Revelation 14:1|zion
Winepress|5|Revelation 14:19|wine press, grapes, great winepress, grape
White cloud|4|Revelation 14:14|cloud, clouds
Key to the pit|5|Revelation 20:1|key, key of the abyss, keys
Great chain|5|Revelation 20:1|chain
The dead before the throne|4|Revelation 20:12|dead, dead people, judgment day, final judgment, judgment
Death and Hades|4|Revelation 20:14|death, hades
Jewels|3|Revelation 21:19|precious stones, gems, jasper, jewel, gemstones, twelve foundations, foundations, jeweled walls, precious stone, foundation, gem
City walls|4|Revelation 21:12|walls, wall, city wall, jasper wall
Leaves for healing|4|Revelation 22:2|leaves, healing leaves, twelve kinds of fruit, twelve fruits, fruit, leaf, fruits
The bride of Christ|3|Revelation 21:2|bride, bride of the lamb, wife of the lamb
The marriage supper of the Lamb|3|Revelation 19:9|wedding supper of the lamb, marriage supper, wedding feast, wedding of the lamb, wedding supper, marriage of the lamb
The seven churches|3|Revelation 1:11|churches, seven churches, 7 churches
The seven spirits|5|Revelation 4:5|seven spirits of god, seven lamps, seven torches, torches, lamps, torch, lamp
Seven heads and ten horns|4|Revelation 13:1|seven heads, ten horns, horns, 7 heads, heads, horn, head
Scarlet beast|5|Revelation 17:3|
Golden cup|5|Revelation 17:4|cup
Merchants|5|Revelation 18:11|merchant
Kings of the earth|5|Revelation 6:15|kings, king
Gog and Magog|5|Revelation 20:8|gog, magog
Birds|5|Revelation 19:17|bird
Incense|5|Revelation 8:4|smoke of incense, smoke, bowls of incense, prayers of the saints
Ships destroyed|5|Revelation 8:9|ships, ship
The river Euphrates|5|Revelation 16:12|euphrates, dried up river
The four angels|5|Revelation 7:1|four angels, four winds, four angels at the corners of the earth
The armies of heaven|5|Revelation 19:14|army, armies, armies of heaven
Unclean spirits|5|Revelation 16:13|unclean spirits, demons, demon, evil spirits, unclean spirit, evil spirit
Apollyon|5|Revelation 9:11|abaddon, angel of the abyss
Bow|5|Revelation 6:2|bow of the white horse rider
Scales|5|Revelation 6:5|balance, pair of scales, balances` },
{ id: "joshua-to-kings", kind: "book", themes: "books", prompt: "Name one of the first seven books after the Law, from Joshua to 2 Kings", answers: `
Joshua|1|Joshua 1:1|book of joshua, josue
Judges|1|Judges 1:1|book of judges
Ruth|2|Ruth 1:1|book of ruth
1 Samuel|2|1 Samuel 1:1|samuel
2 Samuel|3|2 Samuel 1:1|
1 Kings|4|1 Kings 1:1|kings
2 Kings|5|2 Kings 1:1|` },
{ id: "temptation", kind: "thing", themes: "jesus", prompt: "Name something from the story of Jesus being tempted in the wilderness", hint: "Matthew 4:1–11", answers: `
The devil|1|Matthew 4:1|satan, tempter, lucifer
Stones into bread|1|Matthew 4:3|stones, bread, stones to bread, stone, turning stones into bread, bread from stones, stones turned into bread, rocks into bread, rocks, rock, turn stones to bread, loaves of bread, food
Forty days|1|Matthew 4:2|40 days, forty, forty nights, 40, forty days and forty nights, 40 days and 40 nights, forty days and nights, 40 nights, 40 days and nights
Fasting|2|Matthew 4:2|fasted, hungry, hunger, fast, not eating, no food
The wilderness|2|Matthew 4:1|desert, judean desert
The temple|2|Matthew 4:5|pinnacle, pinnacle of the temple, top of the temple, temple roof, highest point of the temple, roof of the temple, jump off the temple, throw yourself down
High mountain|3|Matthew 4:8|mountain, mountain top, very high mountain, mount, mountains
Kingdoms of the world|2|Matthew 4:8|kingdoms, all the kingdoms, all the kingdoms of the world, kingdom, kingdoms of the earth, power, riches, glory, authority, world, the whole world
Angels|3|Matthew 4:11|angel, ministering angels, angels ministering
The Holy Spirit|4|Matthew 4:1|spirit, holy ghost
Worship|4|Matthew 4:9|bow down, worship me, bowing down, worship god, worship satan, worship the lord your god
Holy city|5|Matthew 4:5|jerusalem
Scripture|3|Matthew 4:4|it is written, word of god, scriptures, deuteronomy, verses, bible verses, gods word, man shall not live by bread alone, man does not live by bread alone, bible, the word
Jesus|1|Matthew 4:1|christ, jesus christ
God|3|Matthew 4:10|lord, the lord your god, father, lord your god
Temptation|3|Matthew 4:1|test, testing, temptations, three temptations, tempted
Foot|5|Matthew 4:6|feet, foot against a stone, striking your foot, hands, hand
Son of God|4|Matthew 4:3|if you are the son of god
Wild animals|5|Mark 1:13|animals, wild beasts, beasts` },
);
