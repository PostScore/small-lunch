// The question bank. Each answer is one line:
//   Name | how rare it is, 1 (everyone says it) to 5 (hardly anyone does) | Bible reference | other accepted spellings
// Every seven questions make one day: five loaves, then two fish.
globalThis.LF_QUESTIONS = [
// ---------------------------------------------------------------- Day 1
{ id: "apostles", kind: "who", themes: "jesus,church", prompt: "Name one of the twelve apostles Jesus chose", answers: `
Peter|1|Matthew 10:2|simon peter, simon, cephas, simon called peter, simon bar jonah, apostle peter
John|1|Matthew 10:2|john son of zebedee, john the apostle, john the beloved, john the evangelist, john brother of james, john zebedee, beloved disciple, apostle john
James, son of Zebedee|1|Matthew 10:2|james, james the greater, james brother of john, james zebedee, big james
Andrew|2|Matthew 10:2|andrew brother of peter, peters brother
Matthew|2|Matthew 10:3|levi, levi son of alphaeus, matthew the tax collector
Thomas|2|Matthew 10:3|doubting thomas, didymus, thomas the twin, thomas didymus, twin
Judas Iscariot|1|Matthew 10:4|judas, judas the betrayer, judas the traitor
Philip|3|Matthew 10:3|philip of bethsaida
Bartholomew|4|Matthew 10:3|nathanael, nathaniel
Simon the Zealot|4|Luke 6:15|simon the canaanite, simon the cananaean, simon zelotes, zealot, simon zealot
Thaddaeus|5|Matthew 10:3|jude, judas son of james, lebbaeus, thaddeus, jude thaddaeus, judas thaddeus, judas brother of james, judas not iscariot, judas the son of james
James, son of Alphaeus|5|Matthew 10:3|james the less, james the lesser, james the younger, little james, james alphaeus, the other james` },
{ id: "christmas", kind: "who", themes: "christmas,jesus", prompt: "Name someone in the story of Jesus' birth", hint: "Matthew 1–2 or Luke 1–2, not counting the list of ancestors", answers: `
Mary|1|Luke 2:5|virgin mary, mother mary, mary mother of jesus, jesus mother, mother of jesus
Joseph|1|Luke 2:4|joseph the carpenter, marys husband, joseph husband of mary
Jesus|1|Luke 2:21|baby jesus, christ, jesus christ, the baby, baby, christ child, the lord jesus, messiah, savior
The shepherds|1|Luke 2:8|shepherd
The wise men|1|Matthew 2:1|3 wise men, 3 kings, wise man, magi, three kings, three wise men, kings, wisemen, 3 magi, three magi, kings from the east
Gabriel|2|Luke 1:26|angel gabriel, archangel gabriel
The angels|2|Luke 2:13|angel, heavenly host, angel of the lord, heavenly army, host of angels, choir of angels, angel choir
Herod|2|Matthew 2:1|king herod, herod the great
Elizabeth|3|Luke 1:5|elisabeth, marys cousin, cousin elizabeth
John the Baptist|3|Luke 1:13|john, john the baptiser, baby john
Zechariah|4|Luke 1:5|zacharias, zachariah, zachary
Caesar Augustus|3|Luke 2:1|augustus, caesar, emperor augustus, caesar augustus emperor
Simeon|4|Luke 2:25|
Anna|4|Luke 2:36|
Quirinius|5|Luke 2:2|cyrenius, governor of syria
Archelaus|5|Matthew 2:22|
The Holy Spirit|4|Luke 1:35|holy ghost, spirit
The chief priests and scribes|5|Matthew 2:4|chief priests, scribes, priests, teachers of the law, chief priests and teachers of the law
God|2|Luke 1:26|lord, lord god, god the father, father
David|4|Luke 2:4|king david
Phanuel|5|Luke 2:36|
The children of Bethlehem|4|Matthew 2:16|children, babies, holy innocents, innocents, male children, boys of bethlehem, babies of bethlehem, baby boys
Elizabeth's neighbors and relatives|5|Luke 1:58|neighbors, relatives, elizabeths neighbors, neighbours
Rachel|5|Matthew 2:18|
Jeremiah|5|Matthew 2:17|jeremy
Elijah|5|Luke 1:17|elias
Abraham|5|Luke 1:55|
Jacob|5|Luke 1:33|
Aaron|5|Luke 1:5|
Abijah|5|Luke 1:5|abia
Asher|5|Luke 2:36|
Moses|5|Luke 2:22|
Theophilus|5|Luke 1:3|` },
{ id: "plagues", kind: "phrase", themes: "moses", prompt: "Name one of the ten plagues of Egypt", answers: `
Water into blood|1|Exodus 7:20|blood, river of blood, nile to blood, water to blood, plague of blood, water turned to blood, nile turned to blood, rivers of blood, bloody water, bloody river, river turned to blood, blood in the nile, nile river turned to blood, nile river to blood, bloody nile
Frogs|1|Exodus 8:6|frog, plague of frogs
Lice or gnats|3|Exodus 8:17|lice, gnats, gnat, mosquitoes, louse, plague of gnats, plague of lice, mosquito, dust into gnats, dust into lice, fleas, bugs, flea
Flies|3|Exodus 8:24|fly, swarms of flies, plague of flies, swarm of flies, dog flies, insects
Death of livestock|5|Exodus 9:6|livestock, cattle, dead livestock, cattle disease, pestilence, murrain, dead cattle, animals dying, plague on livestock, plague on cattle, death of the livestock, death of cattle, death of animals, dead animals, cows dying, dead cows, cows died, sick animals, sick cows, livestock disease, livestock died, animals died, diseased livestock, cattle plague, plague on the livestock, cattle dying, livestock dying, sick cattle, death of the cattle, cattle died, death of cows
Boils|4|Exodus 9:10|boil, sores, plague of boils, sores and boils, boils and sores, skin sores, blisters, ulcers
Hail|3|Exodus 9:23|hailstorm, hail and fire, plague of hail, thunder and hail, hailstones, fire and hail, thunder hail and fire
Locusts|2|Exodus 10:14|locust, plague of locusts, grasshoppers, locust swarm, swarm of locusts
Darkness|2|Exodus 10:22|dark, plague of darkness, three days of darkness, 3 days of darkness, no light, no sun
Death of the firstborn|1|Exodus 12:29|firstborn, death of firstborn, first born, death of the first born, firstborn son, first born sons, killing of the firstborn, death of the oldest son, death of the first born son, firstborn dying, firstborn died, angel of death, death angel, killing of first born, killing of first born sons, firstborn children die, death of first born sons, killing the first born, firstborn sons died, first born died` },
{ id: "parables", kind: "phrase", themes: "jesus,teaching", prompt: "Name a parable Jesus told", answers: `
The good Samaritan|1|Luke 10:33|samaritan, good samaritan story, kind samaritan, samaritans
The prodigal son|1|Luke 15:24|lost son, prodigal, lost son and his brother, loving father, father and the lost son, wasteful son
The lost sheep|1|Luke 15:4|sheep, 99 sheep, ninety nine sheep, one lost sheep, 100 sheep, hundred sheep
The mustard seed|1|Matthew 13:31|mustard, mustard tree, grain of mustard seed, mustard seeds
The sower|2|Matthew 13:3|seeds, sower and the seed, soils, four soils, sower and the soils, soil, parable of the sower, parable of the soils, seed, farmer, farmer and the seeds, farmer sowing seed, four seeds, sowing seeds, sower of seeds, seed and the soil, seed and the sower, farmers
The lost coin|2|Luke 15:8|coin, lost silver coin, ten coins, woman with the lost coin, woman and the lost coin, silver coin, ten silver coins, silver coins, coins
The talents|2|Matthew 25:15|talent, bags of gold, three servants, five talents, buried talent, ten talents, gold bags, parable of the talents, servants and the talents
The wheat and the weeds|3|Matthew 13:25|weeds, tares, wheat and tares, wheat and the tares, darnel, weeds among the wheat, tares among the wheat, wheat and weeds, wheat, weeds in the wheat, weeds and wheat, weeds in the field, darnel weeds, good seed and the weeds, weed
The pearl of great price|3|Matthew 13:46|pearl, pearl of great value, merchant, merchant and the pearl, pearl merchant, fine pearl, costly pearl, expensive pearl, priceless pearl, pearls, merchants
The ten virgins|3|Matthew 25:1|ten bridesmaids, virgins, bridesmaids, wise and foolish virgins, ten maidens, ten girls, maidens, foolish virgins, ten lamps, oil lamps, five foolish virgins, wise and foolish bridesmaids, wise virgins, ten young women, virgin, maiden, oil lamp, lamps
The wedding feast|3|Matthew 22:2|wedding banquet, marriage feast, wedding, wedding garment, wedding clothes, wedding supper, kings wedding, royal wedding, king who gave a wedding feast, marriage of the kings son, wedding party, kings sons wedding, marriage supper, weddings
The wise and foolish builders|3|Matthew 7:24|builders, house on the rock, wise builder, house on sand, wise and foolish builder, house built on the rock, house on a rock, house built on sand, two builders, two houses, house on the sand, houses on rock and sand, rock and sand, rock and the sand, wise man built his house, wise man and foolish man, foolish builder, foolish man, house built on rock, wise man, wise man built his house on the rock, builder
The rich man and Lazarus|3|Luke 16:20|lazarus, lazarus and the rich man, dives and lazarus, dives, beggar lazarus, beggar, beggar and the rich man, rich man and the beggar, rich man, beggars
The Pharisee and the tax collector|3|Luke 18:10|pharisee and publican, tax collector, pharisee and the publican, pharisee, publican, tax collector and the pharisee, publican and the pharisee, pharisee and tax collector, two men praying, two men praying in the temple, tax collectors, pharisees
The sheep and the goats|3|Matthew 25:32|goats, sheep and goats, goats and sheep, judgment of the nations, goat
The lamp under a basket|3|Matthew 5:15|lamp, lamp under a bushel, lampstand, light under a bushel, lamp under a bowl, light under a basket, lamp on a stand, candle under a bushel, candle, candlestick, hide it under a bushel, hidden lamp, light, light of the world, lamp on a lampstand, lighted lamp, city on a hill, lights
The leaven|4|Matthew 13:33|yeast, yeast in the dough, leaven in the flour, yeast in the flour, dough, woman and the yeast, leaven in the dough, bread, yeast and flour, leavened bread
The hidden treasure|4|Matthew 13:44|treasure, treasure in the field, treasure in a field, buried treasure, treasure hidden in a field, treasure in the ground, hidden treasure in a field, field, treasure buried in a field, treasures
The unforgiving servant|4|Matthew 18:32|unmerciful servant, wicked servant, ungrateful servant, unforgiving debtor, unforgiving slave, unmerciful debtor, servant who would not forgive, king and the servant, merciless servant, ten thousand talents, unforgiving steward, servant who didnt forgive
The workers in the vineyard|4|Matthew 20:1|laborers in the vineyard, vineyard workers, labourers in the vineyard, vineyard, hired workers, workers, laborers, labourers, day laborers, eleventh hour, generous landowner, eleventh hour workers, vineyard laborers, hired hands, vineyard owner hiring workers, workers in the field, vineyard worker, vineyards, hired worker, worker, laborer
The wicked tenants|4|Matthew 21:33|tenants, wicked husbandmen, vinedressers, tenant farmers, wicked vinedressers, vineyard owner, wicked farmers, evil farmers, evil tenants, bad tenants, vineyard owners son, landowner and the tenants, husbandmen, tenants in the vineyard, wicked tenant farmers
The great banquet|4|Luke 14:16|great supper, banquet, great feast, great dinner, big feast, big dinner, feast, supper, banquet and the excuses, excuses, guests who made excuses, dinner party, feasts, banquets
The rich fool|4|Luke 12:20|bigger barns, foolish rich man, rich farmer, barns, building bigger barns, rich man and his barns, rich man who built bigger barns, barn
The persistent widow|4|Luke 18:3|unjust judge, widow and the judge, widow, widow and the unjust judge, unrighteous judge, judge, judge and the widow, persistent woman, nagging widow, importunate widow, unjust judge and the widow, widows, judges
New wine in old wineskins|4|Matthew 9:17|wineskins, new wine, old wineskins, wine, wine skins, new wineskins, wine and wineskins, new wine in new wineskins, new wine in old bottles, wineskin
The net|5|Matthew 13:47|dragnet, fishing net, fishnet, net full of fish, fishermens net, good and bad fish, good fish and bad fish, fishing, fish
The minas|5|Luke 19:13|pounds, ten minas, mina, ten pounds, parable of the pounds, nobleman, ten servants, king and the ten servants, pound
The two sons|5|Matthew 21:28|two brothers, son who said no, obedient and disobedient sons, father and two sons
The barren fig tree|5|Luke 13:6|fig tree, fruitless fig tree, unfruitful fig tree, fig tree without fruit, tree without fruit, fig tree with no fruit, gardener and the fig tree, fig trees
The dishonest manager|5|Luke 16:1|unjust steward, shrewd manager, dishonest steward, shrewd steward, unrighteous steward, unfaithful steward, crooked manager, unjust manager, manager, steward, bad manager, managers, stewards
The friend at midnight|5|Luke 11:5|midnight friend, persistent friend, friend in the night, neighbor at midnight, importunate friend, friend, friend in need, friend asking for bread, three loaves, persistent neighbor, friends
The growing seed|5|Mark 4:27|seed growing secretly, seed that grows by itself, secretly growing seed, seed growing by itself
The two debtors|5|Luke 7:41|debtors, moneylender, moneylender and two debtors, two people who owed money, creditor and two debtors, debtor
Counting the cost of a tower|5|Luke 14:28|tower builder, tower, counting the cost, building a tower, cost of a tower, man building a tower, unfinished tower, cost of building a tower, towers
The king going to war|5|Luke 14:31|warring king, king at war, king counting his soldiers, two kings at war
The faithful servant|5|Matthew 24:45|faithful and wise servant, wise servant, faithful steward, faithful and wise manager, faithful and unfaithful servants, wise and faithful servant, faithful and wise steward
The watchful servants|5|Luke 12:37|watchful servant, servants waiting for their master, waiting servants, alert servants, master returning from the wedding
The lowest seat at the feast|5|Luke 14:10|lowest seat, places of honor, wedding guests, best seat, places at the table, seats at the feast, humble guest
The good shepherd|3|John 10:11|shepherd, sheepfold, sheep pen, shepherd and the sheep, shepherd and his sheep, hired hand, door of the sheep, gate of the sheep, shepherds
The new patch on an old garment|5|Matthew 9:16|patch, new cloth, new patch, new cloth on an old garment, old garment, patched garment, old clothes, unshrunk cloth, old coat, new cloth on old garment, new cloth on old cloth
The vine and the branches|4|John 15:5|vine, branches, true vine, vine and branches, vinedresser, vines, branch
The speck and the log|4|Luke 6:41|speck, log, plank, speck and the plank, log in your eye, plank in your eye, speck in your brothers eye, beam, mote and the beam, splinter and the beam, log in the eye, plank in the eye, planks, beams, logs, log and speck, log and the speck, plank and the speck
The blind leading the blind|4|Luke 6:39|blind guide, blind leading blind
The fig tree in leaf|5|Matthew 24:32|budding fig tree, fig tree putting out leaves, lesson of the fig tree, sign of the fig tree, leaves on the fig tree
The thief in the night|5|Matthew 24:43|thief, burglar, thief and the house owner, homeowner and the thief
The doorkeeper|5|Mark 13:34|porter, man on a far journey, master returning to his house, absent householder, watchful doorkeeper
Treasures new and old|5|Matthew 13:52|new and old treasures, householder, head of the household
The unworthy servants|5|Luke 17:10|unprofitable servant, master and servant, servants duty, dutiful servant
The children in the marketplace|5|Matthew 11:16|children in the market, children, children playing in the market
The return of the unclean spirit|5|Matthew 12:43|unclean spirit, empty house, seven worse spirits, evil spirit returning, unclean spirits
The strong man|5|Mark 3:27|binding the strong man, strong mans house, robbing the strong man
The house divided|5|Mark 3:25|divided house, house divided against itself, kingdom divided, divided kingdom
The narrow door|4|Luke 13:24|narrow gate, narrow way, narrow and wide gates, wide gate, narrow road, closed door, wide and narrow gates, shut door
What makes a person unclean|5|Matthew 15:11|what defiles a man, what goes into the mouth, what defiles a person, what comes out of the mouth, heart of man
The good tree and the bad tree|5|Matthew 7:17|tree and its fruit, good tree, bad tree, good fruit and bad fruit, tree known by its fruit, trees and their fruit, good fruit
The salt of the earth|4|Matthew 5:13|salt, salt that lost its flavor
The bridegroom and his friends|5|Matthew 9:15|bridegroom, friends of the bridegroom, guests of the bridegroom, bridegrooms guests
The grain of wheat|5|John 12:24|kernel of wheat, seed that dies, grain of wheat that dies
A father's good gifts|5|Matthew 7:9|son asking for bread, bread or a stone, good gifts, father giving good gifts, fish or a serpent
Settling on the way to court|5|Luke 12:58|accuser, going to court with your adversary, adversary, settle with your accuser, going before the judge
Physician, heal yourself|5|Luke 4:23|physician, doctor heal yourself, doctor` },
{ id: "genesis-women", kind: "who", themes: "beginnings,patriarchs,women", prompt: "Name a woman in the book of Genesis", answers: `
Eve|1|Genesis 3:20|adams wife
Sarah|1|Genesis 17:15|sarai, abrahams wife
Rebekah|1|Genesis 24:15|rebecca, isaacs wife, rebeccah
Rachel|1|Genesis 29:6|
Hagar|2|Genesis 16:1|sarahs maid, sarahs servant
Leah|2|Genesis 29:16|lea
Dinah|3|Genesis 30:21|
Tamar|3|Genesis 38:6|
Zilpah|4|Genesis 29:24|
Bilhah|4|Genesis 29:29|
Asenath|4|Genesis 41:45|josephs wife
Lot's wife|2|Genesis 19:26|wife of lot, pillar of salt, wife turned to salt
Potiphar's wife|3|Genesis 39:7|wife of potiphar, mrs potiphar
Keturah|5|Genesis 25:1|
Adah|5|Genesis 4:19|ada
Zillah|5|Genesis 4:19|
Naamah|5|Genesis 4:22|
Milcah|5|Genesis 11:29|
Iscah|5|Genesis 11:29|
Reumah|5|Genesis 22:24|
Deborah, Rebekah's nurse|5|Genesis 35:8|deborah, rebekahs nurse, rebeccas nurse
Judith|5|Genesis 26:34|
Basemath|5|Genesis 26:34|bashemath
Mahalath|5|Genesis 28:9|
Oholibamah|5|Genesis 36:2|aholibamah
Timna|5|Genesis 36:12|timnah
Mehetabel|5|Genesis 36:39|
Matred|5|Genesis 36:39|
Serah|5|Genesis 46:17|sarah daughter of asher
Noah's wife|3|Genesis 7:13|wife of noah, mrs noah
Lot's daughters|3|Genesis 19:15|lots daughter, daughters of lot, lots two daughters
The wives of Noah's sons|4|Genesis 7:13|noahs daughters in law, shems wife, hams wife, japheths wife, sons wives, wife of shem, wife of ham, wife of japheth
Cain's wife|3|Genesis 4:17|wife of cain
Judah's wife|5|Genesis 38:12|daughter of shua, shuas daughter, bath shua, wife of judah
Abimelech's wife|5|Genesis 20:17|wife of abimelech
Ishmael's wife|5|Genesis 21:21|ishmaels egyptian wife, wife of ishmael
The midwife|5|Genesis 35:17|midwife, rachels midwife, tamars midwife
Simeon's Canaanite wife|5|Genesis 46:10|canaanite woman, simeons wife, mother of shaul` },
{ id: "mountains", kind: "where", themes: "places,nature", prompt: "Name a mountain or hill in the Bible", answers: `
Sinai|1|Exodus 19:20|horeb, mt horeb, mountain of god, mountain of the lord
Ararat|1|Genesis 8:4|mountains of ararat
Zion|1|2 Samuel 5:7|sion, mount sion
Mount of Olives|1|Luke 22:39|olives, olivet, mountain of olives, olive
Golgotha|1|Matthew 27:33|calvary, skull, place of the skull, place of a skull, skull hill, hill of calvary
Carmel|2|1 Kings 18:20|
Moriah|2|2 Chronicles 3:1|temple mount
Nebo|2|Deuteronomy 34:1|
Tabor|3|Judges 4:6|
Hermon|3|Deuteronomy 3:8|senir, sirion, sion of hermon, baal hermon, mount baal hermon
Pisgah|4|Deuteronomy 34:1|
Gilboa|4|1 Samuel 31:1|
Gerizim|4|Deuteronomy 11:29|
Ebal|4|Deuteronomy 11:29|
Seir|4|Genesis 36:8|mountain of esau, mount esau, hill country of seir
Gilead|4|Genesis 31:21|
Lebanon|4|Judges 3:3|mountains of lebanon
Areopagus|4|Acts 17:22|mars hill, hill of ares
Hor|5|Numbers 20:22|
Halak|5|Joshua 11:17|
Bashan|5|Psalm 68:15|mountains of bashan
Perazim|5|Isaiah 28:21|
Zemaraim|5|2 Chronicles 13:4|
Ephraim|5|Joshua 20:7|hill country of ephraim
Gaash|5|Joshua 24:30|
Shepher|5|Numbers 33:23|shapher
Paran|5|Deuteronomy 33:2|
Zalmon|5|Judges 9:48|salmon
Abarim|5|Numbers 27:12|
Mizar|5|Psalm 42:6|hill mizar
The Mount of Transfiguration|3|Matthew 17:1|mount of transfiguration, transfiguration, mountain of transfiguration, transfiguration mountain, holy mountain
The mountain of the Sermon on the Mount|3|Matthew 5:1|mount of beatitudes, mount of the beatitudes, beatitudes, sermon on the mount, mountain of the beatitudes
Hill country of Judah|5|Luke 1:39|hill country of judea, judean hills, mountains of judah, hills of judea
Hill of Samaria|5|1 Kings 16:24|samaria, mountains of samaria, mount samaria
Hill of Moreh|5|Judges 7:1|moreh
Hill of Hachilah|5|1 Samuel 23:19|hakilah
Hill of Ammah|5|2 Samuel 2:24|ammah
Hill of Gareb|5|Jeremiah 31:39|gareb
Mount Heres|5|Judges 1:35|heres
Mount Jearim|5|Joshua 15:10|jearim, chesalon
Mount Baalah|5|Joshua 15:11|baalah
Mount Ephron|5|Joshua 15:9|ephron
Mount of Bethel|5|Joshua 16:1|hill country of bethel
Hill country of Naphtali|5|Joshua 20:7|hills of naphtali
Hill of Phinehas|5|Joshua 24:33|gibeah of phinehas
Hill of God|5|1 Samuel 10:5|gibeah of god, gibeath elohim
Amana|5|Song of Solomon 4:8|
Bether|5|Song of Solomon 2:17|mountains of bether
Hill country of the Amorites|5|Deuteronomy 1:7|amorite hill country, mount of the amorites
The mountain of temptation|5|Matthew 4:8|mount of temptation, high mountain
The mountain in Galilee|5|Matthew 28:16|mountain of the great commission
The hill of Nazareth|5|Luke 4:29|mount precipice, brow of the hill
The mountain of corruption|5|2 Kings 23:13|mount of corruption, hill of corruption, hill of destruction
Hill of the foreskins|5|Joshua 5:3|gibeath haaraloth` },
{ id: "armor", kind: "thing", themes: "letters,courage", prompt: "Name a piece of the armor of God", answers: `
Sword of the Spirit|1|Ephesians 6:17|sword, word of god, spirits sword, the word, bible, swords
Shield of faith|1|Ephesians 6:16|shield, faith, faith shield, shields
Helmet of salvation|2|Ephesians 6:17|helmet, salvation, salvation helmet, helmets
Breastplate of righteousness|2|Ephesians 6:14|breastplate, breast plate, righteousness, chest plate, body armor, breastplates
Belt of truth|4|Ephesians 6:14|belt, girdle of truth, truth, truth belt, girdle, buckle of truth, loins girt about with truth, belts
Shoes of the gospel of peace|5|Ephesians 6:15|shoes,sandals,boots,feet,footwear,shoes of peace,gospel of peace,shoe,gospel shoes,peace,shoes of the gospel,gospel,readiness,sandals of peace,boots of peace,shoes of readiness,shoes of the preparation of the gospel of peace,feet shod with the gospel of peace,gospel of peace shoes,feet fitted with readiness,sandal,boot,feet of peace,peace shoes,preparation of the gospel of peace,preparation of the gospel,feet shod with the preparation of the gospel of peace` },
// ---------------------------------------------------------------- Day 2
{ id: "fruit", kind: "thing", themes: "letters", prompt: "Name a fruit of the Spirit", answers: `
Love|1|Galatians 5:22|charity, loving
Joy|1|Galatians 5:22|joyful, joyfulness, happiness
Peace|1|Galatians 5:22|peaceful, peacefulness
Longsuffering|2|Galatians 5:22|patience,forbearance,patient,long suffering,longanimity
Gentleness|3|Galatians 5:22|kindness,benignity,kind,gentle
Goodness|4|Galatians 5:22|generosity, good
Faith|4|Galatians 5:22|faithfulness,fidelity,faithful
Meekness|4|Galatians 5:23|mildness,meek,humility
Temperance|5|Galatians 5:23|self-control,continency,chastity,modesty` },
{ id: "jacob-sons", kind: "who", themes: "patriarchs", prompt: "Name one of Jacob's twelve sons", answers: `
Joseph|1|Genesis 35:24|
Judah|1|Genesis 35:23|juda
Benjamin|1|Genesis 35:24|benoni, ben oni
Reuben|2|Genesis 35:23|ruben
Levi|2|Genesis 35:23|
Simeon|3|Genesis 35:23|
Dan|3|Genesis 35:25|
Naphtali|4|Genesis 35:25|nephtali
Gad|4|Genesis 35:26|
Asher|4|Genesis 35:26|aser
Issachar|5|Genesis 35:23|
Zebulun|5|Genesis 35:23|zebulon` },
{ id: "passion", kind: "who", themes: "easter,jesus", prompt: "Name someone in the story of Jesus' arrest, trial and crucifixion", answers: `
Jesus|1|Matthew 27:37|christ, jesus christ, the lord jesus, messiah, king of the jews
Pontius Pilate|1|Matthew 27:2|pilate, governor pilate
Judas Iscariot|1|Matthew 26:14|judas, judas the betrayer
Peter|1|Matthew 26:69|simon peter
Mary, mother of Jesus|1|John 19:25|mary, virgin mary, jesus mother, mother of jesus
Barabbas|2|Matthew 27:16|
Mary Magdalene|2|Matthew 27:56|magdalene, mary magdalen
John, the beloved disciple|2|John 19:26|john, beloved disciple, disciple whom jesus loved, john son of zebedee
The two thieves|2|Luke 23:32|thief,thieves,criminals,robbers,thief on the cross,good thief,two robbers,two criminals,criminal,robber,bad thief,repentant thief,thieves on the cross,good thief on the cross,criminals on the cross,two malefactors
The soldiers|2|Matthew 27:27|soldier, roman soldiers, roman soldier, guards, guard, roman guards, soldier who pierced his side, soldier with the spear
Simon of Cyrene|3|Matthew 27:32|simon, simon the cyrene
The centurion|3|Matthew 27:54|roman centurion
Caiaphas|3|Matthew 26:57|high priest
Herod Antipas|3|Luke 23:7|herod, antipas
Joseph of Arimathea|3|Matthew 27:57|joseph, joseph of arimathaea
Nicodemus|4|John 19:39|
Annas|4|John 18:13|
The servant girl|4|Matthew 26:69|maid, servant, maidservant, servant girls, slave girl
Malchus|5|John 18:10|high priests servant, servant of the high priest, malcus, man whose ear was cut off, servant whose ear was cut off
Pilate's wife|5|Matthew 27:19|wife of pilate
Salome|5|Mark 15:40|mother of james and john, mother of the sons of zebedee, mother of zebedees sons, zebedees wife
Mary of Clopas|5|John 19:25|mary wife of clopas, mary wife of cleophas, mary of cleophas, mary the wife of clopas
Mary, mother of James|5|Matthew 27:56|mary mother of james and joses, mary mother of joses, the other mary
Alexander|5|Mark 15:21|son of simon of cyrene
Rufus|5|Mark 15:21|
The crowd|2|Matthew 27:22|crowds, mob, people, jews, multitude
The chief priests|3|Matthew 26:59|priests, priest, chief priest, elders, scribes, sanhedrin, council, jewish leaders, religious leaders, chief priests and elders, pharisees, teachers of the law
The disciples|2|Matthew 26:56|disciple, apostles, twelve, eleven
James|4|Mark 14:33|james son of zebedee, james brother of john
The women who watched|4|Matthew 27:55|women, women from galilee, women at the cross
The women of Jerusalem|5|Luke 23:28|daughters of jerusalem, weeping women, women of jerusalem who wept
False witnesses|5|Matthew 26:60|false witness, witnesses, liars
The temple guards|4|John 18:3|officers, officer, temple police, officers of the jews
The officer who struck Jesus|5|John 18:22|officer who slapped jesus, man who slapped jesus
The young man who ran away naked|5|Mark 14:51|young man, naked young man, naked man, young man who fled, young man who fled naked
The relative of Malchus|5|John 18:26|malchus relative, relative of malchus
The angel who strengthened Jesus|4|Luke 22:43|angel, angels, angel in the garden
God the Father|3|Matthew 27:46|god, father, the lord
Satan|4|Luke 22:3|devil
Elijah|5|Matthew 27:47|elias
The mockers|5|Matthew 27:39|passersby, people passing by, those who passed by
The man with the sponge|5|Matthew 27:48|man who gave jesus vinegar, man who gave him sour wine
Caesar|5|John 19:15|tiberius, tiberius caesar, emperor
The saints who were raised|5|Matthew 27:52|saints, dead people who came out of the tombs, saints raised from the dead` },
{ id: "paul-places", kind: "where", themes: "church,places", prompt: "Name a city, island or region Paul went to in the book of Acts", answers: `
Rome|1|Acts 28:16|
Corinth|1|Acts 18:1|
Ephesus|1|Acts 18:19|
Jerusalem|1|Acts 9:26|
Damascus|2|Acts 9:8|
Antioch|2|Acts 11:26|antioch in syria, syrian antioch
Athens|2|Acts 17:15|
Philippi|2|Acts 16:12|
Thessalonica|2|Acts 17:1|
Tarsus|2|Acts 9:30|
Malta|3|Acts 28:1|melita
Cyprus|3|Acts 13:4|
Berea|3|Acts 17:10|beroea, berea in macedonia
Caesarea|3|Acts 18:22|caesarea maritima, cesarea
Crete|3|Acts 27:7|
Macedonia|3|Acts 16:10|
Galatia|3|Acts 16:6|
Greece|3|Acts 20:2|greek, greeks
Asia|3|Acts 20:18|asia minor, province of asia
Syria|3|Acts 15:41|
Samaria|4|Acts 15:3|
Phoenicia|4|Acts 15:3|phenice
Cilicia|4|Acts 15:41|
Iconium|4|Acts 13:51|
Lystra|4|Acts 14:6|
Derbe|4|Acts 14:6|
Troas|4|Acts 16:8|
Miletus|4|Acts 20:15|
Tyre|4|Acts 21:3|
Sidon|4|Acts 27:3|
Rhodes|4|Acts 21:1|
Phrygia|5|Acts 16:6|
Pisidia|5|Acts 14:24|
Pamphylia|5|Acts 14:24|
Salamis|5|Acts 13:5|
Paphos|5|Acts 13:6|
Perga|5|Acts 13:13|
Attalia|5|Acts 14:25|
Seleucia|5|Acts 13:4|
Neapolis|5|Acts 16:11|
Samothrace|5|Acts 16:11|samothracia
Amphipolis|5|Acts 17:1|
Apollonia|5|Acts 17:1|
Cenchreae|5|Acts 18:18|cenchrea
Assos|5|Acts 20:14|
Mitylene|5|Acts 20:14|
Chios|5|Acts 20:15|
Samos|5|Acts 20:15|
Cos|5|Acts 21:1|kos, coos
Patara|5|Acts 21:1|
Ptolemais|5|Acts 21:7|
Antipatris|5|Acts 23:31|
Myra|5|Acts 27:5|
Fair Havens|5|Acts 27:8|
Syracuse|5|Acts 28:12|
Rhegium|5|Acts 28:13|
Puteoli|5|Acts 28:13|
Achaia|4|Acts 18:12|
Antioch of Pisidia|4|Acts 13:14|pisidian antioch, antioch in pisidia, antioch pisidia
Italy|2|Acts 27:1|
Judea|3|Acts 28:21|judaea
Lycaonia|5|Acts 14:6|
Mysia|5|Acts 16:7|
Lycia|5|Acts 27:5|
Clauda|5|Acts 27:16|cauda
Cnidus|5|Acts 27:7|
Salmone|5|Acts 27:7|
Lasea|5|Acts 27:8|
Trogyllium|5|Acts 20:15|
The Market of Appius|5|Acts 28:15|appii forum, forum of appius, market of appius
The Three Taverns|5|Acts 28:15|three taverns, three inns
Areopagus|4|Acts 17:19|mars hill` },
{ id: "judges", kind: "who", themes: "conquest,courage", prompt: "Name one of the judges of Israel", answers: `
Samson|1|Judges 13:24|sampson
Deborah|1|Judges 4:4|debra
Gideon|1|Judges 6:11|jerubbaal, jerub baal
Samuel|2|1 Samuel 7:15|
Ehud|3|Judges 3:15|
Jephthah|3|Judges 11:1|jephtha
Eli|3|1 Samuel 4:16|
Othniel|4|Judges 3:9|
Shamgar|5|Judges 3:31|
Tola|5|Judges 10:1|
Jair|5|Judges 10:3|
Ibzan|5|Judges 12:8|
Elon|5|Judges 12:11|
Abdon|5|Judges 12:13|
Barak|4|Judges 4:14|
Joel, son of Samuel|5|1 Samuel 8:2|joel
Abijah, son of Samuel|5|1 Samuel 8:2|abijah, abiah
Bedan|5|1 Samuel 12:11|` },
{ id: "waters", kind: "where", themes: "places,nature", prompt: "Name a river, sea, lake, pool or spring in the Bible", answers: `
Jordan River|1|Matthew 3:13|jordan, river jordan
Red Sea|1|Exodus 13:18|sea of reeds, reed sea, yam suph, red sea crossing
Sea of Galilee|1|Matthew 4:18|galilee, lake galilee, sea of tiberias, lake gennesaret, lake of gennesaret, chinnereth, tiberias, kinnereth, sea of kinnereth, sea of chinneroth, lake tiberias, lake of galilee, gennesaret, lake kinneret, lake of tiberias, galilee sea
Nile|1|Isaiah 23:10|nile river, river nile, shihor, river of egypt
Dead Sea|2|Genesis 14:3|salt sea, sea of the arabah, eastern sea, sea of the plain, sea of salt
Euphrates|2|Genesis 2:14|euphrates river, river euphrates
Tigris|3|Genesis 2:14|hiddekel, tigris river, river tigris
Mediterranean Sea|3|Numbers 34:6|mediterranean, great sea, western sea, sea of the philistines, big sea
Pool of Bethesda|3|John 5:2|bethesda, bethzatha, pool of bethzatha, bethsaida pool
Pool of Siloam|3|John 9:7|siloam, waters of shiloah, pool of shelah
Marah|3|Exodus 15:23|waters of marah, bitter water, bitter waters
Meribah|4|Numbers 20:13|massah, waters of meribah, massah and meribah
Elim|4|Exodus 15:27|springs of elim
Gihon|4|Genesis 2:13|gihon spring, gihon river, spring of gihon
Kidron|4|John 18:1|cedron, brook kidron, kidron brook, kidron valley
Jabbok|4|Genesis 32:22|jabbok river, river jabbok
Chebar|4|Ezekiel 1:1|kebar, chebar river, river chebar, kebar river, chebar canal
Adriatic Sea|4|Acts 27:27|adria, adriatic
En Gedi|4|1 Samuel 24:1|engedi, springs of en gedi
Pishon|5|Genesis 2:11|pison, pishon river
Arnon|5|Numbers 21:13|arnon river, river arnon
Kishon|5|Judges 4:7|kishon river, river kishon, brook kishon, kison
Cherith|5|1 Kings 17:3|kerith, brook cherith, kerith ravine, kerith brook
Abana|5|2 Kings 5:12|abanah, amana, abana river, rivers of damascus
Pharpar|5|2 Kings 5:12|pharpar river
Ulai|5|Daniel 8:2|ulai river, river ulai
Ahava|5|Ezra 8:21|ahava river, river ahava
Besor|5|1 Samuel 30:9|brook besor, besor brook
Habor|5|2 Kings 17:6|river habor
Merom|5|Joshua 11:5|waters of merom, lake merom
Zered|5|Deuteronomy 2:13|brook zered, zered brook
Jacob's Well|3|John 4:6|well at sychar, jacobs spring
River of life|3|Revelation 22:1|river of the water of life, river of water of life
Lake of fire|3|Revelation 20:15|
Sea of glass|4|Revelation 4:6|glass sea, crystal sea
Rivers of Babylon|3|Psalm 137:1|waters of babylon, babylon rivers
River of Eden|4|Genesis 2:10|eden river
Spring of Harod|5|Judges 7:1|harod spring, well of harod, ein harod
En Rogel|5|1 Kings 1:9|rogel
En Hakkore|5|Judges 15:19|samsons spring
Beer Lahai Roi|5|Genesis 16:14|hagars well, hagars spring
Brook of Egypt|5|Joshua 15:4|wadi of egypt, wadi el arish
Kanah|5|Joshua 16:8|brook of kanah, kanah brook, kanah ravine
Eshcol|5|Numbers 13:23|brook of eshcol, eshcol brook, valley of eshcol
Gozan|5|2 Kings 17:6|river of gozan, gozan river
Pool of Gibeon|5|2 Samuel 2:13|gibeon
Pool of Samaria|5|1 Kings 22:38|
Pool of Hebron|5|2 Samuel 4:12|
Pools of Heshbon|5|Song of Solomon 7:4|
The King's Pool|5|Nehemiah 2:14|kings pool, pool of the king
The upper pool|5|Isaiah 7:3|upper pool, lower pool
Solomon's pools|5|Ecclesiastes 2:6|pool of solomon
Nephtoah|5|Joshua 15:9|waters of nephtoah
En Shemesh|5|Joshua 15:7|waters of en shemesh
Nimrim|5|Isaiah 15:6|waters of nimrim
Dimon|5|Isaiah 15:9|waters of dimon
Waters of Megiddo|5|Judges 5:19|
Aenon|5|John 3:23|aenon near salim, enon
The river at Philippi|5|Acts 16:13|philippi river, lydias river
Sea of Cilicia|5|Acts 27:5|cilician sea, sea of cilicia and pamphylia
Sea of Jazer|5|Jeremiah 48:32|jazer
Well of Sirah|5|2 Samuel 3:26|sirah
Beer|5|Numbers 21:16|` },
{ id: "law", kind: "book", themes: "books,moses", prompt: "Name one of the first five books of the Bible", answers: `
Genesis|1|Genesis 1:1|gen, bereshit, book of genesis
Exodus|1|Exodus 1:1|exod, shemot, book of exodus
Leviticus|3|Leviticus 1:1|lev, vayikra, book of leviticus
Numbers|4|Numbers 1:1|num, bamidbar, book of numbers
Deuteronomy|5|Deuteronomy 1:1|deut, devarim, book of deuteronomy` },
// ---------------------------------------------------------------- Day 3
{ id: "beatitudes", kind: "phrase", themes: "teaching,jesus", prompt: "Finish a beatitude: \u201cBlessed are the\u2026\u201d", hint: "Matthew 5", answers: `
Meek|1|Matthew 5:5|gentle, humble, lowly
Peacemakers|1|Matthew 5:9|peacemaker, peacekeepers, those who work for peace, those who make peace
Poor in spirit|2|Matthew 5:3|poor, spiritually poor
Those who mourn|3|Matthew 5:4|mourn, mourners, they that mourn, they who mourn, mourning, those that mourn, sad, sorrowful, grieving, who mourn, mourner, those who weep, weep, those who cry, crying, those who grieve
Merciful|3|Matthew 5:7|mercy, those who are merciful, those who show mercy
Pure in heart|3|Matthew 5:8|pure, pure of heart, clean of heart, pure hearted
Those who hunger and thirst for righteousness|4|Matthew 5:6|hungry, hunger and thirst, hunger, those who hunger and thirst, those who hunger, thirsty, hunger and thirst for righteousness, hunger and thirst after righteousness, those who thirst, thirst, they which do hunger and thirst after righteousness, hungry and thirsty, those who hunger and thirst after righteousness, righteous
Persecuted|4|Matthew 5:10|those who are persecuted,those who are persecuted for righteousness,those who are persecuted for righteousness sake,persecuted for righteousness,they which are persecuted,persecution,those persecuted,those who are persecuted because of righteousness,persecuted for righteousness sake,which are persecuted for righteousness sake
Insulted for Jesus' sake|5|Matthew 5:11|insulted, reviled, those who are insulted, when people insult you, you when people insult you, you when men revile you, falsely accused, hated, slandered` },
{ id: "letters", kind: "book", themes: "books,letters", prompt: "Name a New Testament letter", hint: "Any from Romans to Jude", answers: `
Romans|1|Romans 1:1|letter to the romans
1 Corinthians|1|1 Corinthians 1:1|corinthians, 1 cor
Ephesians|1|Ephesians 1:1|
Philippians|1|Philippians 1:1|
2 Corinthians|2|2 Corinthians 1:1|2 cor
Galatians|2|Galatians 1:1|
Colossians|2|Colossians 1:1|
Hebrews|2|Hebrews 1:1|letter to the hebrews
James|2|James 1:1|letter of james
1 Timothy|2|1 Timothy 1:1|timothy, 1 tim
1 Peter|2|1 Peter 1:1|peter, 1 pet
1 Thessalonians|3|1 Thessalonians 1:1|thessalonians, 1 thess
2 Timothy|3|2 Timothy 1:1|2 tim
2 Peter|3|2 Peter 1:1|2 pet
1 John|3|1 John 1:1|john
2 Thessalonians|4|2 Thessalonians 1:1|2 thess
Titus|4|Titus 1:1|
Jude|4|Jude 1:1|
Philemon|5|Philemon 1:1|
2 John|5|2 John 1:1|
3 John|5|3 John 1:1|` },
{ id: "nations", kind: "who", themes: "places,conquest", prompt: "Name a people or nation in the Old Testament, other than Israel", answers: `
Philistines|1|1 Samuel 17:1|philistine, philistia
Egyptians|1|Exodus 1:13|egypt, egyptian, mizraim
Babylonians|1|2 Kings 25:1|babylon, babylonian, chaldeans, chaldean, shinar, chaldea
Assyrians|2|2 Kings 17:6|assyria, assyrian
Canaanites|2|Genesis 12:6|canaan, canaanite
Moabites|2|Ruth 1:4|moab, moabite
Persians|2|Ezra 1:1|persia, persian
Amalekites|3|Exodus 17:8|amalek, amalekite
Ammonites|3|1 Samuel 11:1|ammon, ammonite
Edomites|3|Numbers 20:14|edom, edomite, idumea, seir
Midianites|3|Judges 6:1|midian, midianite
Hittites|3|Genesis 23:10|hittite
Amorites|3|Numbers 21:21|amorite
Jebusites|3|2 Samuel 5:6|jebusite
Medes|4|Daniel 5:28|media, mede
Syrians|4|2 Kings 5:1|syria, aram, arameans, aramean, syrian, damascus
Perizzites|4|Genesis 13:7|perizzite
Hivites|4|Joshua 9:7|hivite
Ishmaelites|4|Genesis 37:25|ishmaelite,ishmael,ishmeelites
Cushites|4|2 Chronicles 14:9|cush, ethiopia, ethiopians, cushite, ethiopian, nubians, kush, cushi
Greeks|4|Joel 3:6|greece,javan,greek,grecians
Sidonians|4|1 Kings 11:1|sidon,sidonian,zidon,zidonians
Tyre|4|1 Kings 5:1|tyrians, tyrian, phoenicia
Gibeonites|4|Joshua 9:3|gibeon, gibeonite
Nephilim|4|Numbers 13:33|giants
Girgashites|5|Joshua 3:10|girgashite
Kenites|5|Judges 4:11|kenite
Horites|5|Genesis 14:6|horite, horim, hurrians
Rephaim|5|Genesis 14:5|rephaites
Emim|5|Genesis 14:5|emites
Anakim|5|Numbers 13:33|anak, anakites, sons of anak
Kenizzites|5|Genesis 15:19|kenizzite
Kadmonites|5|Genesis 15:19|kadmonite
Geshurites|5|1 Samuel 27:8|geshur
Libyans|5|2 Chronicles 16:8|libya, lubim, put
Arabians|5|2 Chronicles 17:11|arabs, arabia, arab
Elamites|5|Genesis 14:1|elam, elamite
Sabeans|5|Job 1:15|sabean, seba
Sheba|3|Psalm 72:10|people of sheba, queen of shebas people
Ninevites|3|Jonah 3:5|nineveh, people of nineveh
Samaritans|3|2 Kings 17:29|samaritan
Mesopotamians|4|Judges 3:8|mesopotamia, aram naharaim
Magog|4|Ezekiel 38:2|gog, gog and magog
Tarshish|4|Isaiah 23:6|
Cherethites|5|1 Samuel 30:14|kerethite
Pelethites|5|2 Samuel 8:18|
Gittites|5|2 Samuel 15:18|gittite, people of gath
Avvim|5|Deuteronomy 2:23|avites, avims
Caphtorim|5|Deuteronomy 2:23|caphtor, caphtorites
Zamzummim|5|Deuteronomy 2:20|zamzummites
Zuzim|5|Genesis 14:5|zuzites
Maacathites|5|Joshua 13:13|maacah,maachathites
Arkites|5|Genesis 10:17|
Sinites|5|Genesis 10:17|
Arvadites|5|Genesis 10:18|arvad
Zemarites|5|Genesis 10:18|
Hamathites|5|Genesis 10:18|hamath
Gebalites|5|Joshua 13:5|gebal, giblites, byblos
Dedanites|5|Isaiah 21:13|dedan,dedanim
Kedar|5|Isaiah 21:17|kedarites, people of kedar
Tema|5|Isaiah 21:14|
Meunim|5|2 Chronicles 26:7|meunites,mehunims
Hagrites|5|1 Chronicles 5:10|hagarenes,hagarites
Girzites|5|1 Samuel 27:8|gezrites
Gezer|5|Joshua 16:10|people of gezer
Ashdodites|5|Nehemiah 4:7|ashdod
Meshech|5|Ezekiel 38:2|
Tubal|5|Ezekiel 38:2|
Gomer|5|Ezekiel 38:6|cimmerians
Togarmah|5|Ezekiel 38:6|beth togarmah
Lud|5|Ezekiel 27:10|ludim, lydians, lydia
Kittim|5|Numbers 24:24|cyprus,chittim
Ararat|5|Jeremiah 51:27|urartu
Minni|5|Jeremiah 51:27|mannaeans
Ashkenaz|5|Jeremiah 51:27|scythians,ashchenaz
Pathrusim|5|Genesis 10:14|pathros, pathrusites
Casluhim|5|Genesis 10:14|casluhites
Naphtuhim|5|Genesis 10:13|naphtuhites
Anamim|5|Genesis 10:13|anamites
Lehabim|5|Genesis 10:13|lehabites
Asshurim|5|Genesis 25:3|ashurites
Letushim|5|Genesis 25:3|letushites
Leummim|5|Genesis 25:3|leummites
India|5|Esther 1:1|indians
Sukkiim|5|2 Chronicles 12:3|sukkites
Zobah|5|1 Samuel 14:47|
Pekod|5|Ezekiel 23:23|
Cuthah|5|2 Kings 17:24|cuth, cuthites, cutheans
Sepharvaim|5|2 Kings 17:24|sepharvites
Temanites|5|Job 2:11|teman, temanite
Shuhites|5|Job 2:11|shuhite, shuah
Judah|3|2 Kings 17:18|jews, judeans, jewish people, people of judah
Rechabites|5|Jeremiah 35:2|
Carites|5|2 Kings 11:4|carians
Ophir|5|1 Kings 9:28|
Uz|5|Jeremiah 25:20|` },
{ id: "nt-women", kind: "who", themes: "women,jesus,church", prompt: "Name a woman named in the New Testament", answers: `
Mary, mother of Jesus|1|Matthew 1:18|mary, virgin mary, the virgin mary, mother mary, jesus mother, mother of jesus
Mary Magdalene|1|John 20:1|magdalene, mary magdalen
Martha|1|Luke 10:38|
Mary of Bethany|2|Luke 10:39|mary sister of martha, marthas sister, mary sister of lazarus
Elizabeth|2|Luke 1:5|elisabeth
Priscilla|2|Acts 18:2|prisca
Anna|3|Luke 2:36|
Lydia|3|Acts 16:14|
Phoebe|3|Romans 16:1|phebe
Tabitha|3|Acts 9:36|dorcas
Sapphira|3|Acts 5:1|
Sarah|3|Hebrews 11:11|
Rahab|3|Matthew 1:5|
Ruth|3|Matthew 1:5|
Eve|3|2 Corinthians 11:3|
Joanna|4|Luke 8:3|
Salome|4|Mark 15:40|
Herodias|4|Mark 6:17|
Rhoda|4|Acts 12:13|
Eunice|4|2 Timothy 1:5|
Lois|4|2 Timothy 1:5|
Jezebel|4|Revelation 2:20|
Tamar|4|Matthew 1:3|
Rachel|4|Matthew 2:18|
Susanna|5|Luke 8:3|susannah
Drusilla|5|Acts 24:24|
Bernice|5|Acts 25:13|berenice
Damaris|5|Acts 17:34|
Chloe|5|1 Corinthians 1:11|
Euodia|5|Philippians 4:2|euodias
Syntyche|5|Philippians 4:2|
Junia|5|Romans 16:7|junias
Julia|5|Romans 16:15|
Persis|5|Romans 16:12|
Tryphaena|5|Romans 16:12|tryphena
Tryphosa|5|Romans 16:12|
Apphia|5|Philemon 1:2|
Claudia|5|2 Timothy 4:21|
Nympha|5|Colossians 4:15|nymphas
Mary of Clopas|5|John 19:25|mary wife of clopas, mary wife of cleophas, mary of cleophas
Hagar|5|Galatians 4:24|agar
Rebekah|5|Romans 9:10|rebecca
Mary, mother of James and Joses|4|Mark 15:40|mary mother of james, the other mary, mary mother of joses, mary the mother of james the less
Mary, mother of John Mark|4|Acts 12:12|mary mother of mark, john marks mother, mary mother of john mark
Mary of Rome|5|Romans 16:6|mary in romans 16
Bathsheba|4|Matthew 1:6|wife of uriah, uriahs wife
Candace|5|Acts 8:27|kandake, queen of the ethiopians` },
{ id: "judah-kings", kind: "who", themes: "kings", prompt: "Name a king or queen of Judah after the kingdom split", answers: `
Hezekiah|1|2 Kings 18:1|ezekias
Josiah|1|2 Kings 22:1|
Rehoboam|2|1 Kings 14:21|roboam
Jehoshaphat|2|1 Kings 22:41|josaphat
Manasseh|2|2 Kings 21:1|manasses
Asa|3|1 Kings 15:9|
Joash|3|2 Kings 12:1|jehoash
Uzziah|3|2 Kings 15:13|azariah, ozias
Ahaz|3|2 Kings 16:1|
Zedekiah|3|2 Kings 24:18|mattaniah
Abijah|4|1 Kings 15:1|abijam, abia, abiah
Jehoram|4|2 Kings 8:16|joram
Ahaziah|4|2 Kings 8:25|
Athaliah|4|2 Kings 11:3|
Jehoiakim|4|2 Kings 23:36|eliakim
Jehoiachin|4|2 Kings 24:8|jeconiah, coniah, jechonias, jechoniah
Amaziah|5|2 Kings 14:1|
Jotham|5|2 Kings 15:32|
Amon|5|2 Kings 21:19|
Jehoahaz|5|2 Kings 23:31|shallum` },
{ id: "churches", kind: "where", themes: "revelation,places", prompt: "Name one of the seven churches in Revelation", answers: `
Ephesus|1|Revelation 2:1|church of ephesus
Laodicea|2|Revelation 3:14|church of laodicea
Philadelphia|2|Revelation 3:7|church of philadelphia
Smyrna|4|Revelation 2:8|
Pergamum|4|Revelation 2:12|pergamos, pergamon
Sardis|4|Revelation 3:1|
Thyatira|5|Revelation 2:18|` },
{ id: "raised", kind: "who", themes: "miracles,easter,jesus", prompt: "Name someone who was raised from the dead", answers: `
Jesus|1|Acts 2:32|christ, jesus christ, jesus of nazareth, our lord, lord jesus
Lazarus|1|John 11:43|lazarus of bethany
Jairus' daughter|2|Mark 5:41|jairus daughter, daughter of jairus, jairuss daughter, the little girl, talitha, little girl, girl, synagogue rulers daughter, ruler of the synagogues daughter
Tabitha|3|Acts 9:40|dorcas
The widow's son at Nain|3|Luke 7:14|widow of nains son, widows son, son of the widow of nain, widows son of nain, boy at nain, boy from nain, young man of nain, widow of nain son, son of the widow, man from nain, nain widows son
Eutychus|4|Acts 20:9|young man who fell out of the window, boy who fell out of the window, man who fell asleep in church
The son of the widow of Zarephath|4|1 Kings 17:22|widow of zarephaths son, zarephath widows son, elijah widows son, son of the widow of sarepta, zarephath boy, zarephaths son, boy elijah raised, widows son elijah raised, widows son at zarephath, son of widow of zarephath
The Shunammite woman's son|5|2 Kings 4:35|shunammites son, shunammite son, son of the shunammite woman, boy elisha raised, shunammite boy, son of the shunammite
The man in Elisha's tomb|5|2 Kings 13:21|man who touched elishas bones, elishas bones, man thrown in elishas tomb, man buried with elisha, dead man in elishas tomb, dead man who touched elishas bones, man in elishas grave, elishas bones man, man who touched elisha
The saints in Jerusalem|5|Matthew 27:52|saints, many saints, dead people in jerusalem, saints who had fallen asleep, holy people, dead saints, people in the tombs, people in jerusalem
The two witnesses|5|Revelation 11:11|two witnesses, 2 witnesses, witnesses` },
// ---------------------------------------------------------------- Day 4
{ id: "minor-prophets", kind: "book", themes: "prophets,books", prompt: "Name one of the twelve minor prophets", hint: "The short prophet books, Hosea to Malachi", answers: `
Jonah|1|Jonah 1:1|jonas, book of jonah
Micah|2|Micah 1:1|micheas
Malachi|2|Malachi 1:1|malachias
Hosea|3|Hosea 1:1|osee
Joel|3|Joel 1:1|
Amos|3|Amos 1:1|
Zechariah|3|Zechariah 1:1|zacharias, zachariah
Nahum|4|Nahum 1:1|
Habakkuk|4|Habakkuk 1:1|habacuc
Obadiah|5|Obadiah 1:1|abdias
Zephaniah|5|Zephaniah 1:1|sophonias
Haggai|5|Haggai 1:1|aggeus` },
{ id: "hebrews-11", kind: "who", themes: "letters,courage", prompt: "Name someone praised for their faith in Hebrews 11", answers: `
Abraham|1|Hebrews 11:8|abram, father abraham
Noah|1|Hebrews 11:7|
Moses|1|Hebrews 11:24|
Sarah|2|Hebrews 11:11|sarai
Isaac|2|Hebrews 11:20|
Jacob|2|Hebrews 11:21|
Joseph|2|Hebrews 11:22|
Abel|2|Hebrews 11:4|
David|2|Hebrews 11:32|
Enoch|3|Hebrews 11:5|
Rahab|3|Hebrews 11:31|rahab the prostitute, rahab the harlot
Samson|3|Hebrews 11:32|
Samuel|3|Hebrews 11:32|samuel the prophet
Gideon|4|Hebrews 11:32|gedeon
Barak|5|Hebrews 11:32|
Jephthah|5|Hebrews 11:32|
Moses' parents|4|Hebrews 11:23|moses parents, amram, jochebed, moses mother, moses father, amram and jochebed, moses mother and father
The prophets|3|Hebrews 11:32|prophet
The people who crossed the Red Sea|4|Hebrews 11:29|israelites, israel, people of israel, children of israel, people who crossed the red sea, hebrews
The women whose dead were raised|5|Hebrews 11:35|women who received their dead raised to life, women
The martyrs|5|Hebrews 11:37|martyrs, those who were stoned, those who were sawn in two, people who were persecuted
The elders|5|Hebrews 11:2|ancients, ancestors, people of old` },
{ id: "rulers", kind: "who", themes: "kings,exile", prompt: "Name a ruler in the Bible who was not a king of Israel or Judah", hint: "Kings, queens, emperors and governors all count, but not judges", answers: `
Pharaoh|1|Exodus 5:1|pharoah, pharaohs, king of egypt
Nebuchadnezzar|1|Daniel 1:1|nebuchadrezzar, king of babylon
Herod|1|Matthew 2:1|king herod, herod the great
Pontius Pilate|2|Matthew 27:2|pilate, governor pilate
Cyrus|2|Ezra 1:1|cyrus the great, king of persia
Darius|2|Daniel 6:1|darius the mede
Ahasuerus|2|Esther 1:1|xerxes, assuerus
Esther|2|Esther 2:17|queen esther
Queen of Sheba|2|1 Kings 10:1|sheba, queen of the south
Caesar Augustus|2|Luke 2:1|augustus, caesar, caesar augustus emperor, emperor augustus
Belshazzar|3|Daniel 5:1|
Sennacherib|3|2 Kings 18:13|king of assyria
Melchizedek|3|Genesis 14:18|melchisedec, king of salem
Vashti|3|Esther 1:9|
Herod Antipas|3|Luke 3:1|antipas
Tiberius|4|Luke 3:1|tiberius caesar, emperor tiberius
Herod Agrippa|4|Acts 25:13|agrippa, agrippa i, agrippa ii, herod agrippa ii
Felix|4|Acts 24:24|governor felix
Festus|4|Acts 24:27|porcius festus
Artaxerxes|4|Ezra 7:1|
Joseph|4|Genesis 42:6|
Nehemiah|4|Nehemiah 5:14|
Og|4|Numbers 21:33|og of bashan, king of bashan
Sihon|4|Numbers 21:21|king of the amorites
Balak|4|Numbers 22:4|
Eglon|4|Judges 3:12|king of moab
Agag|4|1 Samuel 15:8|king of the amalekites
Hiram|4|1 Kings 5:1|huram, hiram of tyre, king of tyre
Abimelech|4|Genesis 20:2|
Claudius|5|Acts 18:2|claudius caesar, emperor claudius
Quirinius|5|Luke 2:2|cyrenius
Archelaus|5|Matthew 2:22|herod archelaus
Gallio|5|Acts 18:12|
Sergius Paulus|5|Acts 13:7|
Zerubbabel|5|Haggai 1:1|zorobabel
Achish|5|1 Samuel 21:10|king of gath
Shishak|5|1 Kings 14:25|
Tiglath-Pileser|5|2 Kings 15:29|pul, tilgath pilneser, tiglath pileser iii
Shalmaneser|5|2 Kings 17:3|
Sargon|5|Isaiah 20:1|
Esarhaddon|5|2 Kings 19:37|esar haddon
Necho|5|2 Kings 23:29|necoh, pharaoh necoh, neco, pharaoh necho, pharaoh neco
Tirhakah|5|2 Kings 19:9|
Ben-Hadad|5|1 Kings 20:1|benhadad, ben hadad ii
Hazael|5|2 Kings 8:15|
Evil-Merodach|5|2 Kings 25:27|evilmerodach, amel marduk
Merodach-Baladan|5|Isaiah 39:1|berodach baladan
Mesha|5|2 Kings 3:4|
Chedorlaomer|5|Genesis 14:1|kedorlaomer, king of elam
Bera|5|Genesis 14:2|king of sodom
Jabin|5|Judges 4:2|
Adoni-Zedek|5|Joshua 10:1|
Adoni-Bezek|5|Judges 1:5|
Nahash|5|1 Samuel 12:12|
Hanun|5|2 Samuel 10:1|
Hadadezer|5|2 Samuel 8:3|
Toi|5|2 Samuel 8:9|tou
Rezin|5|2 Kings 16:5|king of syria
Candace|5|Acts 8:27|kandake
Aretas|5|2 Corinthians 11:32|
Herod Philip|5|Luke 3:1|philip, philip the tetrarch
Lysanias|5|Luke 3:1|
Jezebel|3|1 Kings 16:31|
Athaliah|4|2 Kings 11:3|
Daniel|4|Daniel 2:48|belteshazzar
Mordecai|4|Esther 10:3|
Gedaliah|5|2 Kings 25:22|
Sheshbazzar|5|Ezra 5:14|
Tattenai|5|Ezra 5:3|tatnai
Sanballat|5|Nehemiah 4:1|
Publius|5|Acts 28:7|
Bernice|5|Acts 25:13|berenice
King of Nineveh|4|Jonah 3:6|nineveh king
King of Jericho|4|Joshua 2:2|jericho king
King of Ai|5|Joshua 8:1|
King of Edom|5|Numbers 20:14|
Nimrod|4|Genesis 10:9|
Amraphel|5|Genesis 14:1|king of shinar
Arioch|5|Genesis 14:1|king of ellasar
Tidal|5|Genesis 14:1|king of goiim
Birsha|5|Genesis 14:2|king of gomorrah
Shinab|5|Genesis 14:2|king of admah
Shemeber|5|Genesis 14:2|king of zeboiim
Hamor|5|Genesis 34:2|
King of Arad|5|Numbers 21:1|
Hoham|5|Joshua 10:3|king of hebron
Piram|5|Joshua 10:3|king of jarmuth
Japhia|5|Joshua 10:3|king of lachish
Debir|5|Joshua 10:3|king of eglon
Horam|5|Joshua 10:33|king of gezer
Jobab|5|Joshua 11:1|king of madon
Cushan-Rishathaim|5|Judges 3:8|cushan, king of mesopotamia
Zebah|5|Judges 8:5|
Zalmunna|5|Judges 8:5|
Oreb|5|Judges 7:25|
Zeeb|5|Judges 7:25|
Evi|5|Numbers 31:8|
Rekem|5|Numbers 31:8|
Zur|5|Numbers 31:8|
Hur|5|Numbers 31:8|
Reba|5|Numbers 31:8|
Bela|5|Genesis 36:32|
Husham|5|Genesis 36:34|
Hadad|5|Genesis 36:35|
Samlah|5|Genesis 36:36|
Shaul|5|Genesis 36:37|
Baal-Hanan|5|Genesis 36:38|
Hadar|5|Genesis 36:39|
Talmai|5|2 Samuel 13:37|king of geshur
Rezon|5|1 Kings 11:23|
Tabrimmon|5|1 Kings 15:18|tabrimon
Tahpenes|5|1 Kings 11:19|
So|5|2 Kings 17:4|
Hophra|5|Jeremiah 44:30|pharaoh hophra, apries
Baalis|5|Jeremiah 40:14|king of ammon, king of the ammonites
Osnappar|5|Ezra 4:10|ashurbanipal,asnappar
Lemuel|5|Proverbs 31:1|
Gog|5|Ezekiel 38:2|
Ethbaal|5|1 Kings 16:31|king of the sidonians
Haman|4|Esther 3:1|
Moses|5|Acts 7:35|
Lords of the Philistines|5|Judges 16:5|philistine lords, philistine rulers, rulers of the philistines` },
{ id: "companions", kind: "who", themes: "church,letters", prompt: "Name a friend or co-worker of Paul", answers: `
Timothy|1|Acts 16:1|timotheus
Barnabas|1|Acts 13:2|
Silas|1|Acts 15:40|silvanus, sylvanus
Luke|1|2 Timothy 4:11|doctor luke, dr luke, luke the physician, luke the doctor
Mark|2|Acts 12:25|john mark
Titus|2|Galatians 2:1|
Priscilla|2|Acts 18:2|prisca
Aquila|2|Acts 18:2|
Apollos|3|1 Corinthians 16:12|
Lydia|3|Acts 16:14|
Phoebe|3|Romans 16:1|phebe
Philemon|3|Philemon 1:1|
Onesimus|3|Philemon 1:10|
Demas|3|Philemon 1:24|
Epaphroditus|4|Philippians 2:25|
Epaphras|4|Colossians 1:7|
Tychicus|4|Acts 20:4|
Aristarchus|4|Acts 20:4|
Jason|4|Acts 17:7|
Junia|4|Romans 16:7|junias
Andronicus|5|Romans 16:7|
Trophimus|5|Acts 20:4|
Gaius|5|Acts 20:4|
Sopater|5|Acts 20:4|sopatros
Secundus|5|Acts 20:4|
Erastus|5|Acts 19:22|
Clement|5|Philippians 4:3|
Euodia|5|Philippians 4:2|euodias
Syntyche|5|Philippians 4:2|
Archippus|5|Philemon 1:2|
Apphia|5|Philemon 1:2|
Urbanus|5|Romans 16:9|urbane
Stachys|5|Romans 16:9|
Persis|5|Romans 16:12|
Tryphaena|5|Romans 16:12|tryphena
Tryphosa|5|Romans 16:12|
Epaenetus|5|Romans 16:5|
Ampliatus|5|Romans 16:8|amplias
Rufus|5|Romans 16:13|
Jesus Justus|5|Colossians 4:11|justus, jesus called justus
Crescens|5|2 Timothy 4:10|
Onesiphorus|5|2 Timothy 1:16|
Carpus|5|2 Timothy 4:13|
Sosthenes|5|1 Corinthians 1:1|brother sosthenes
Tertius|5|Romans 16:22|
Artemas|5|Titus 3:12|
Zenas|5|Titus 3:13|
Stephanas|5|1 Corinthians 16:17|
Fortunatus|5|1 Corinthians 16:17|
Achaicus|5|1 Corinthians 16:17|
Peter|3|Galatians 2:9|cephas, simon peter
James|4|Galatians 2:9|james brother of jesus, james the lords brother
John|4|Galatians 2:9|
Ananias of Damascus|4|Acts 9:17|ananias
Philip the evangelist|4|Acts 21:8|philip
Mary of Rome|5|Romans 16:6|mary
Herodion|5|Romans 16:11|
Apelles|5|Romans 16:10|
Aristobulus|5|Romans 16:10|
Narcissus|5|Romans 16:11|
Asyncritus|5|Romans 16:14|
Phlegon|5|Romans 16:14|
Hermes|5|Romans 16:14|
Patrobas|5|Romans 16:14|
Hermas|5|Romans 16:14|
Philologus|5|Romans 16:15|
Julia|5|Romans 16:15|
Nereus|5|Romans 16:15|
Olympas|5|Romans 16:15|
Lucius|5|Romans 16:21|
Quartus|5|Romans 16:23|
Rufus' mother|5|Romans 16:13|mother of rufus
Eubulus|5|2 Timothy 4:21|
Pudens|5|2 Timothy 4:21|
Linus|5|2 Timothy 4:21|
Claudia|5|2 Timothy 4:21|
Nympha|5|Colossians 4:15|nymphas
Chloe|5|1 Corinthians 1:11|
Crispus|5|1 Corinthians 1:14|
Titius Justus|5|Acts 18:7|titus justus
Mnason|5|Acts 21:16|
Judas Barsabbas|5|Acts 15:22|judas called barsabbas, barsabbas
Agabus|5|Acts 21:10|
Eunice|5|2 Timothy 1:5|
Lois|5|2 Timothy 1:5|
Philippian jailer|4|Acts 16:33|jailer, jailor
Publius|5|Acts 28:8|
Julius|5|Acts 27:3|centurion, julius the centurion
Simeon Niger|5|Acts 13:1|simeon called niger, niger
Manaen|5|Acts 13:1|
Lucius of Cyrene|5|Acts 13:1|
The loyal companion|5|Philippians 4:3|true yokefellow, yokefellow, true companion, loyal yokefellow, syzygus
Dionysius|5|Acts 17:34|
Damaris|5|Acts 17:34|` },
{ id: "israel-kings", kind: "who", themes: "kings", prompt: "Name a king of Israel", hint: "Saul, David and Solomon count, and so do the northern kings", answers: `
David|1|2 Samuel 5:3|
Saul|1|1 Samuel 11:15|
Solomon|1|1 Kings 1:39|
Ahab|1|1 Kings 16:29|achab
Jeroboam|2|1 Kings 12:20|jeroboam i, jeroboam 1, jeroboam the first, jeroboam son of nebat, jeroboam the 1st
Jehu|2|2 Kings 10:36|
Omri|3|1 Kings 16:23|
Hoshea|3|2 Kings 17:1|
Ahaziah|4|1 Kings 22:51|
Joram|4|2 Kings 3:1|jehoram
Jehoash|4|2 Kings 13:10|joash
Jeroboam II|4|2 Kings 14:23|jeroboam 2, jeroboam the second, jeroboam the 2nd
Ish-Bosheth|4|2 Samuel 2:10|ishbaal, eshbaal, ishbosheth
Nadab|5|1 Kings 15:25|
Baasha|5|1 Kings 15:33|
Elah|5|1 Kings 16:8|
Zimri|5|1 Kings 16:15|
Tibni|5|1 Kings 16:21|
Jehoahaz|5|2 Kings 13:1|
Zechariah|5|2 Kings 15:8|zachariah
Shallum|5|2 Kings 15:13|
Menahem|5|2 Kings 15:17|
Pekahiah|5|2 Kings 15:23|
Pekah|5|2 Kings 15:27|
Rehoboam|3|1 Kings 12:1|roboam
Jesus|3|John 1:49|jesus christ, christ
God|4|Isaiah 44:6|lord, yahweh, jehovah` },
{ id: "tabernacle", kind: "thing", themes: "moses,worship", prompt: "Name something kept in or used to build the tabernacle", answers: `
Ark of the covenant|1|Exodus 25:10|ark, ark of the testimony, the ark of the covenant of the lord
Golden lampstand|2|Exodus 25:31|lampstand, menorah, candlestick, golden candlestick, lamp, candles, gold lampstand, candelabra, lamp stand, lampstands, oil lamps, lamps, oil lamp
Veil|2|Exodus 26:31|curtain, curtains, inner curtain, curtain of the holy of holies, vail
Stone tablets|2|Deuteronomy 10:5|ten commandments, tablets, tablets of stone, commandments, tables of stone, 10 commandments, the law, tablet, commandment
Mercy seat|3|Exodus 25:17|atonement cover, ark cover, lid of the ark, place of atonement, atonement seat
Cherubim|3|Exodus 25:18|cherubs, cherub, angels, golden cherubim, angel, gold angels
Showbread|3|Exodus 25:30|shewbread, bread of the presence, bread, holy bread, consecrated bread
Table of showbread|3|Exodus 25:23|table, table of shewbread, table for the bread, gold table, table of the bread of the presence, table for the showbread
Altar of incense|3|Exodus 35:15|incense altar, golden altar, gold altar
Bronze altar|3|Exodus 27:1|altar, altar of burnt offering, brazen altar, altar of brass, altar of bronze, altars
Incense|3|Exodus 30:34|sweet incense, frankincense
Bronze basin|4|Exodus 30:18|laver, basin, bronze laver, wash basin, brass basin, bronze bowl, bowl for washing, washbasin, lavers, brazen laver, sink, bronze basins, basins
Anointing oil|4|Exodus 30:25|oil, holy oil, holy anointing oil
Aaron's rod|4|Numbers 17:10|aarons staff, rod, staff, aarons rod that budded, budded rod, aarons budding rod, budding staff, staffs
Jar of manna|4|Exodus 16:33|manna, pot of manna, golden pot of manna, bowl of manna
Acacia wood|4|Exodus 26:15|wood, wooden frames, boards, frames, shittim wood, acacia, acacia wood boards, board, frame, planks
Goats' hair|5|Exodus 26:7|goat hair, goat hair curtains
Ram skins|5|Exodus 26:14|rams skins, ram skin, animal skins, skins, red ram skins, rams skins dyed red, animal skin, skin
Tent pegs|5|Exodus 27:19|pegs, pins, tent stakes, tent peg, peg, pin
Wick snuffers|5|Exodus 25:38|snuffers, tongs, wick trimmers
Silver sockets|5|Exodus 26:19|silver bases, sockets, bases, base
Gold|2|Exodus 25:3|pure gold
Silver|3|Exodus 25:3|
Bronze|3|Exodus 25:3|brass, copper
Fine linen|3|Exodus 26:1|linen, linen curtains, linen cloth, woven curtains
Blue, purple and scarlet yarn|3|Exodus 25:4|yarn, blue purple and scarlet, purple cloth, blue cloth, scarlet, purple, blue, colored thread, blue yarn, purple yarn, scarlet yarn, thread, cloth, fabric
Sea cow hides|5|Exodus 25:5|sea cow skins, dolphin skins, porpoise skins, leather, goatskins, badgers skins
Precious stones|4|Exodus 25:7|onyx, onyx stones, gems, gemstones, jewels, stones, onyx stone, stone
Spices|4|Exodus 25:6|spice
Poles|4|Exodus 25:13|pole, carrying poles, staves
Rings|5|Exodus 25:12|ring, gold rings, golden rings, gold ring
Hooks|5|Exodus 26:32|hook, gold hooks, silver hooks
Clasps|5|Exodus 26:6|clasp, gold clasps
Crossbars|5|Exodus 26:26|bars, bar
Pillars|4|Exodus 26:32|pillar, posts, post, columns
Ropes|5|Exodus 39:40|cords, cord, rope
The entrance screen|5|Exodus 26:36|screen, entrance curtain, door, gate, screen for the door, doors, gates
Courtyard hangings|5|Exodus 27:9|hangings, courtyard curtains, court, courtyard, hanging, courts
Dishes and bowls|4|Exodus 25:29|dishes, bowls, plates, pitchers, bowl, spoons, cups, jars, gold dishes, ladles, dish, plate, pitcher, spoon, cup
Shovels and pots|5|Exodus 27:3|shovels, pots, meat hooks, forks, firepans, fire pans, pans, shovel, fork, pot, pan
Bronze grating|5|Exodus 27:4|grating, grate, network of bronze
Olive oil for the lamps|4|Exodus 27:20|olive oil, lamp oil, oil for the light
Bronze mirrors|5|Exodus 38:8|mirrors, mirror
Priests' garments|4|Exodus 39:41|priestly garments, ephod, breastplate, priests clothes, priestly robes, holy garments, robes, robe
Censer|5|Leviticus 16:12|golden censer, gold censer, censers
Fire|4|Leviticus 6:13|
Water|4|Exodus 30:18|
The glory of the Lord|4|Exodus 40:34|glory, glory of god, cloud, presence of god, god
The Book of the Law|5|Deuteronomy 31:26|book of the law, scroll of the law
Tent covering|4|Exodus 40:19|tent, covering, roof, coverings, tents` },
{ id: "david-children", kind: "who", themes: "david", prompt: "Name a son or daughter of King David", answers: `
Solomon|1|2 Samuel 12:24|jedidiah
Absalom|1|2 Samuel 3:3|
Amnon|3|2 Samuel 3:2|
Adonijah|3|2 Samuel 3:4|
Tamar|3|2 Samuel 13:1|
Nathan|4|2 Samuel 5:14|
Chileab|5|2 Samuel 3:3|kileab, daniel
Shephatiah|5|2 Samuel 3:4|
Ithream|5|2 Samuel 3:5|
Shammua|5|2 Samuel 5:14|shimea, shimeah
Shobab|5|2 Samuel 5:14|
Ibhar|5|2 Samuel 5:15|
Elishua|5|2 Samuel 5:15|
Nepheg|5|2 Samuel 5:15|
Japhia|5|2 Samuel 5:15|
Elishama|5|2 Samuel 5:16|
Eliada|5|2 Samuel 5:16|beeliada
Eliphelet|5|2 Samuel 5:16|elpelet,eliphalet
Nogah|5|1 Chronicles 3:7|
Jerimoth|5|2 Chronicles 11:18|
Bathsheba's first baby|3|2 Samuel 12:18|baby who died, bathshebas baby, davids baby, child who died, first son of bathsheba, baby, infant son` },
];
