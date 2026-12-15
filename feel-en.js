/* Experience Together · English pack (loaded by feel-en.html before the page script).
   Korean is the source. Each block below overrides the Korean text by id. */
var FEEL_EN = window.FEEL_EN = { ui: {}, seasons: {}, art: {}, make: {}, places: {}, feel: {}, captions: {},
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };

FEEL_EN.seasons = {
  advent: { name: "Advent", color: "purple", label: "Advent", line: "Four weeks of waiting. One more candle each week, and we watch the light grow in the dark." },
  christmas: { name: "Christmas", color: "white and gold", label: "Christmas", line: "The child who came as light. The feast lasts twelve days from Christmas Day." },
  lent: { name: "Lent", color: "purple", label: "Lent", line: "Forty days before Easter. A time to let go, look back, and come home." },
  easter: { name: "Easter", color: "white and gold", label: "Easter", line: "The morning of the empty tomb. We rejoice for fifty days." },
  pentecost: { name: "Pentecost", color: "red", label: "Pentecost", line: "The Spirit came like fire. Some call it the church's birthday." },
  ordinary: { name: "Ordinary Time", color: "green", label: "Ordinary", line: "A season for growing. Thankfulness grows in everyday life." }
};

FEEL_EN.art = {
  thomas: {
    title: "The Incredulity of Saint Thomas", artist: "Caravaggio", year: "1601–1602", where: "Picture Gallery of Sanssouci Palace, Potsdam, Germany",
    line: "To the disciple who needed to be sure, Jesus held out his hand first.",
    q: "I'm not sure God is real.",
    story: ["When the risen Jesus came to his disciples, Thomas wasn't there.", "Thomas said he couldn't believe unless he saw with his own eyes and touched with his own hands.", "Eight days later Jesus came again. He didn't scold Thomas. He held out his hands first and invited him to see for himself."],
    look: ["Find all the hands in the painting. Whose hand is holding whose?", "Look at the lines on Thomas's forehead. What might he be feeling?", "Four faces are gathered close together. What are they all looking at?"],
    ask: "If you were Thomas, what would you want to check?",
    root: "Jesus came close to the doubting disciple instead of scolding him. Doubt can be a way of drawing nearer to faith, not a way out of it.",
    care: "The finger touching the wound is very realistic, so warn younger children first. The Bible never says Thomas actually touched it. Telling children this is the painter's imagination helps them learn to read paintings.",
    credit: "Caravaggio, The Incredulity of Saint Thomas, c. 1601–1602, Picture Gallery of Sanssouci, Potsdam. Photo: Wikimedia Commons (public domain).",
    alt: "Caravaggio's painting. Thomas leans in and puts his finger into the wound in Jesus' side, while Jesus guides his hand."
  },
  prodigal: {
    title: "The Return of the Prodigal Son", artist: "Rembrandt", year: "late 1660s", where: "Hermitage Museum, Saint Petersburg, Russia",
    line: "Look at the father's two hands around his returning son. Don't they look different from each other?",
    q: "Does God get angry if I don't go to church?",
    story: ["The younger son took his share of his father's money early, left home, and lost everything.", "He came back meaning to beg to be taken in as a servant, but his father saw him from far away, ran to him, and held him.", "Rembrandt painted this not long before he died."],
    look: ["Look at the father's two hands. Are they the same?", "Look at the son's feet and shoes. What kind of road has he walked?", "Who is the man standing on the right? How does his face look?"],
    ask: "Who in this painting are you most like? The younger son, the older son, or the father?",
    root: "A father who runs to embrace the one coming home. This is how Jesus showed us what God is like (Luke 15).",
    care: "Don't use this painting to call someone who has left the church a 'prodigal.' A child might think of themselves or their family and be hurt.",
    more: "Henri Nouwen wrote a whole book, The Return of the Prodigal Son, after spending a long time with this one painting. It's a good read for teachers first.",
    credit: "Rembrandt, The Return of the Prodigal Son, late 1660s, Hermitage Museum, Saint Petersburg. Photo: Wikimedia Commons (public domain).",
    alt: "Rembrandt's painting. An old father wraps both hands around the back of his kneeling son, while the older brother looks down from the right."
  },
  isenheim: {
    title: "The Isenheim Altarpiece", artist: "Matthias Grünewald", year: "1512–1516", where: "Unterlinden Museum, Colmar, France",
    line: "This painting once hung in a hospital where sick people stayed. It can open like a door.",
    q: "Why doesn't God heal sick people?",
    story: ["Five hundred years ago, a monastery hospital cared for people with a disease that covered their skin in sores.", "For the hospital's altar, the painter gave Jesus' body sores like the patients' own. The patients prayed in front of this painting.", "The painting has wings. On feast days they were opened like a door to show a bright resurrection scene."],
    look: ["Look at Jesus' fingers. What shape are they?", "Find the lamb at the bottom right of the cross.", "In the open painting, what color is the round light behind Jesus? What are the soldiers doing?"],
    ask: "When you're sick, who would you like to have beside you?",
    root: "We believe God did not watch our pain from far away but came to be with those who suffer. And we hope, because pain is not the end.",
    care: "The crucifixion is very realistic. Show younger children the open side (the resurrection) first. With a child whose family is ill or grieving, take it more slowly.",
    credit: "Matthias Grünewald, Isenheim Altarpiece, The Crucifixion and The Resurrection, 1512–1516, Unterlinden Museum, Colmar. Photo: Wikimedia Commons (public domain).",
    alt: "The crucifixion from Grünewald's Isenheim Altarpiece. Jesus' body is covered in wounds, with grieving people beside him.",
    alt2: "The resurrection from the Isenheim Altarpiece. Jesus rises with raised arms inside a round light, while the soldiers guarding the tomb tumble to the ground."
  },
  angelico: {
    title: "The Annunciation", artist: "Fra Angelico", year: "c. 1425–1426", where: "Museo del Prado, Madrid, Spain",
    line: "The angel kneels, and Mary bows too. It's a silent painting, yet you can almost hear it.",
    q: "How does God speak?",
    story: ["One day the angel Gabriel came to Mary, a young woman in Nazareth, and told her she would give birth to the Son of God.", "Fra Angelico painted this for the altar of a convent church. In the garden on the left, Adam and Eve are being sent out of Eden. It is news that the One who will restore what was lost is coming.", "Facing this astonishing news, Mary said yes and asked that it happen just as God had said."],
    look: ["Who is bowing lower, the angel or Mary?", "Follow the beam of light from the top left. What is flying down along it?", "Find the little bird hidden in the painting."],
    ask: "If someone brought you amazing news, what would your face look like?",
    root: "Waiting begins with God speaking to us first.",
    care: "Catholics and Protestants understand the honor given to Mary differently. Introduce it as the story of God coming to people first.",
    credit: "Fra Angelico, The Annunciation, c. 1425–1426, Museo del Prado, Madrid. Photo: Wikimedia Commons (public domain).",
    alt: "Fra Angelico's painting. An angel with golden wings bows, and Mary in a blue robe folds her arms and bows her head. In the garden on the left, Adam and Eve are sent away."
  },
  latour: {
    title: "The Newborn", artist: "Georges de La Tour", year: "1640s", where: "Museum of Fine Arts, Rennes, France",
    line: "A single candle lights the baby's face. The mother and the woman shielding the candle both seem to hold their breath.",
    q: "Why did Jesus come as a baby?",
    story: ["In a dark room, a mother holds a newborn baby, and the woman beside her shields a candle with her hand.", "The title doesn't name Mary or Jesus, but many people think of Christmas when they see it.", "La Tour loved to paint faces lit by a single candle in the dark."],
    look: ["Where does the light come from? Can you see the candle?", "How do the two women look at the baby?", "Find the brightest and the darkest places in the painting."],
    ask: "Have you ever held a newborn baby? How did you feel?",
    root: "The Christmas story: God came to us as the smallest and most fragile of all.",
    credit: "Georges de La Tour, The Newborn, 1640s, Museum of Fine Arts, Rennes. Photo: Wikimedia Commons (public domain).",
    alt: "Georges de La Tour's painting. In a dark room a woman holds a newborn baby, while the woman beside her shields a candle with her hand."
  },
  elgreco: {
    title: "Pentecost", artist: "El Greco", year: "around 1600", where: "Prado Museum, Madrid, Spain",
    line: "A small flame above every head. Startled faces, lifted hands. That day the church was born.",
    q: "What does the Holy Spirit feel like?",
    story: ["After Jesus went up to heaven, the disciples were gathered in one place, praying.", "Suddenly there was a sound like a rushing wind, and tongues like fire came to rest on each of them (Acts 2).", "El Greco painted the people startled, raising their hands and looking up, with long, stretched bodies."],
    look: ["Count the flames above their heads. How many are there?", "Find the white bird at the very top. What might it mean?", "Look at the people's hands. What are they feeling?"],
    ask: "What are some things you can't see but can feel?",
    root: "The Holy Spirit is God's breath, moving us even though we can't see it.",
    care: "Churches understand the gifts of the Spirit differently. Introduce it as the story of the day the first church began.",
    credit: "El Greco, Pentecost, around 1600, Prado Museum, Madrid. Photo: Wikimedia Commons (public domain).",
    alt: "El Greco's painting. People raise their hands and look up, a small flame above each head, with a white dove at the very top."
  },
  millet: {
    title: "The Angelus", artist: "Jean-François Millet", year: "1857–1859", where: "Musée d'Orsay, Paris, France",
    line: "A field at sunset. When a bell rings in the distance, a husband and wife stop working and bow their heads.",
    q: "Why do we pray?",
    story: ["A couple digging potatoes in a field at sunset hear a church bell far away and stop working.", "They bow their heads for evening prayer. The basket, the barrow, and the fork are left where they are.", "Millet said he painted it remembering his grandmother, who always had the family stop work and pray when the bell rang."],
    look: ["Find the church tower in the distance.", "What might be in the basket?", "Where are the two of them looking? Why?"],
    ask: "Is there a moment in your day when you'd like to stop and give thanks?",
    root: "Stopping in the middle of a busy day to give thanks.",
    credit: "Jean-François Millet, The Angelus, 1857–1859, Musée d'Orsay, Paris. Photo: Wikimedia Commons (public domain).",
    alt: "Millet's painting. A farming couple bows in prayer in a field at sunset, with a basket of potatoes and a barrow at their feet."
  }
};

Object.assign(FEEL_EN.make, {
  wreath: {
    name: "Advent wreath", title: "Waiting, one candle at a time", branch: "Protestant", origin: "Began in the Lutheran church · Hamburg, Germany, 1839",
    when: "Make it the week before the first Sunday of Advent", time: "40 minutes", keep: "A small wreath to take home",
    story: ["In Hamburg, Germany, in 1839, Pastor Johann Wichern put candles on a wooden wreath as big as a cartwheel, in a home where children in need lived together.", "They lit one red candle each day and one white candle each Sunday as they waited for Christmas.", "Today's Advent wreath with four candles began there."],
    root: "A waiting in which light grows a little more each day in the dark.",
    need: ["Paper plates or a round wreath frame", "Pine cones, leaves, colored paper", "4 child-safe LED candles", "Double-sided tape"],
    steps: ["Cut out the middle of a paper plate to make a ring.", "Decorate the wreath with pine cones and leaves.", "Stand up four candles and decide the order for lighting one more each week.", "Take it home and light it with the family every Sunday in Advent."],
    church: "If children make it the week before Advent and take it home, home and church light the same candle every Sunday.",
    care: "An adult lights and puts out the flame. Young children should always use LED candles.",
    home: "Every Sunday evening, light one more candle as a family and have each person name one thing they are waiting for.",
    src: [["Hamburg Tourism: the story of the Advent wreath", "https://hamburg-travel.com/blog/the-advent-wreath-four-candles-conquer-the-world"]]
  },
  christingle: {
    name: "Christingle", title: "A small light on an orange", branch: "Protestant", origin: "Moravian Church · Germany, 1747",
    when: "A candlelight service in Advent or on Christmas Eve", time: "30 minutes", keep: "The Christingle I made",
    story: ["In 1747, at a children's service in Marienborn, Germany, Moravian bishop Johannes de Watteville gave the children candles wrapped in red ribbon.", "Today it has spread through churches in Britain as a candle set in an orange.", "The orange is the world, the red ribbon is the love of Christ, the fruit and sweets are everything God made, and the candle is light in the darkness."],
    root: "Love wrapped around the world, with a light shining on top.",
    need: ["One orange each", "Red ribbon or red tape", "4 cocktail sticks each", "Small sweets such as jelly sweets or raisins", "LED candles or small candles"],
    steps: ["Wrap a red ribbon once around the middle of the orange.", "Put sweets on four cocktail sticks and push them into the orange.", "Set a candle on top of the orange.", "Turn off the lights, light the candles together, and sing."],
    church: "In Britain it goes with an offering for children in need. Try collecting a small offering for children in your neighborhood too.",
    care: "An adult lights and puts out every flame. Tie back long hair and avoid wide sleeves or nativity costumes. Fix the candle firmly in the orange, and don't walk around with it lit. Keep water and a fire extinguisher nearby, and use LED candles with young children. Watch the sharp ends of the sticks and check for food allergies.",
    home: "Put the Christingle on the dinner table at home and let your child explain to the family what the orange and the ribbon mean.",
    src: [["The Children's Society: What is Christingle?", "https://www.childrenssociety.org.uk/how-you-can-help/fundraise-and-events/christingle/what-is-christingle"]]
  },
  star: {
    name: "Moravian star", title: "A paper star for the window", branch: "Protestant", origin: "Moravian Church · Germany",
    when: "First Sunday of Advent", time: "1 hour", keep: "A paper star to hang in the window",
    story: ["This star began at a Moravian church school and is also called the Herrnhut star.", "From Advent on, a three-dimensional star with many points hangs in the window.", "It remembers the star of Bethlehem that lit the way to the baby Jesus."],
    root: "The star that lit the way and led people to the baby Jesus.",
    need: ["Colored paper or Korean hanji paper", "Glue", "String"],
    steps: ["Fold several cones of the same size.", "Glue the cones together into a ball.", "Tie on a string and hang it in a classroom or home window."],
    church: "Make it in the first week of Advent and hang it in the church windows. It will shine for a whole month until Christmas."
  },
  manger: {
    name: "Building a nativity scene", title: "The baby in the feeding trough", branch: "Catholic", origin: "Catholic · Greccio, Italy, 1223",
    when: "From the first Sunday of Advent until Epiphany", time: "1 hour", keep: "A small figure each child made",
    story: ["On Christmas Eve in 1223, in the small Italian town of Greccio, Francis set up a manger with an ox and a donkey in a cave and invited people to come.", "He wanted them to see the Bethlehem they had only heard about.", "After that, setting up a nativity scene spread to churches all over the world."],
    root: "The story of God coming to the lowest place, a feeding trough.",
    need: ["A cardboard box", "Straw or yellow paper", "Toilet paper tubes, scraps of cloth, markers"],
    steps: ["Turn the box on its side to make a stable.", "Make Mary, Joseph, and the shepherds from paper tubes.", "Lay the baby Jesus in the manger on Christmas morning.", "Let the wise men arrive on Epiphany, January 6."],
    church: "Put out an empty stable in the first week of Advent and add one figure each week to learn how to wait. Many Protestant churches do this too."
  },
  nicholas: {
    name: "Saint Nicholas Day", title: "The bishop who gave in secret", branch: "Many churches", origin: "Catholic, Orthodox, Lutheran · December 6",
    when: "December 6", time: "20 minutes", keep: "An encouraging note in a shoe",
    story: ["The roots of the Santa Claus story go back to Nicholas, a bishop who lived in what is now Türkiye.", "The story goes that he secretly threw bags of gold into the house of three daughters too poor to marry.", "So in many European countries, children find small gifts on the morning of December 6 in the shoes they put out the night before."],
    root: "Love that gives quietly, without showing off.",
    need: ["Shoe-shaped paper cards", "Small snacks", "Notes of encouragement"],
    steps: ["Each child writes their name on a paper shoe.", "The teacher secretly slips in a snack and a line of encouragement.", "The next week, each child secretly does something kind for another friend."],
    church: "When a child asks, 'Is Santa real?', you can answer with the real story of Nicholas.",
    care: "Make sure no child is left without a gift."
  },
  lucia: {
    name: "Saint Lucia Day", title: "A candle procession on the darkest day", branch: "Protestant", origin: "Church of Sweden (Lutheran) · December 13",
    when: "Around December 13", time: "40 minutes", keep: "A paper crown of candles",
    story: ["When the days are shortest, children in Sweden walk in white robes, carrying candles and singing.", "Lucia, at the front, wears a crown of candles on her head.", "It is a day of waiting for the light that comes when the darkness is longest."],
    root: "A light that shines in the darkest time.",
    need: ["White robes (large white T-shirts)", "Red sashes", "LED candles", "Card stock and green paper"],
    steps: ["Make crowns by attaching green leaves and LED candles to a paper band.", "Turn off the lights, walk in a line, and sing carols.", "When the song ends, share bread together."],
    church: "A lovely opening for an Advent evening gathering or a Christmas program.",
    care: "Never wear real candles on anyone's head."
  },
  dawn: {
    name: "Saebyeok-song (dawn carols)", title: "Carols at an elder's door", branch: "Korean churches", origin: "Korean churches · Christmas",
    when: "The Sunday afternoon before Christmas (a daytime version)", time: "Half a day", keep: "A blessing from an elder",
    story: ["In Korea, young people and children used to go from house to house before dawn on Christmas morning, singing carols for church members. It is called saebyeok-song, the dawn song.", "Many older members remember families opening their doors and bringing out snacks.", "Because of noise concerns, it has nearly disappeared."],
    root: "Steps that go out first to share good news.",
    need: ["Carol sheet music", "LED lanterns", "Christmas cards the children wrote"],
    steps: ["Ask ahead and choose the homes of elders who live alone or members who find it hard to get out.", "On the Sunday afternoon before Christmas, sing one or two carols at the door.", "Give the cards the children wrote and listen to the elders' blessings."],
    church: "Ask the elders to tell the children about the dawn carols of the old days. It becomes a time when generations meet.",
    care: "Get permission ahead of time, and always go with at least two adults.",
    home: "Ask grandparents about Christmas mornings long ago, and draw one picture of the story you heard."
  },
  vasilopita: {
    name: "Vasilopita", title: "New Year bread with the first slice to share", branch: "Orthodox", origin: "Greek Orthodox Church · January 1",
    when: "First Sunday of the new year", time: "30 minutes", keep: "The star sticker found under a plate",
    story: ["In the Greek Orthodox Church, families share a bread baked with a coin hidden inside on New Year's Day.", "The first slice is set aside for Jesus, and then slices are shared with family and guests in turn.", "The bread carries the story of Saint Basil, who helped poor neighbors."],
    root: "Beginning the new year by sharing.",
    need: ["A large loaf or pound cake", "One star sticker", "Plates"],
    steps: ["Without the children seeing, stick a star under one plate.", "Cut the first slice for Jesus and put it in a basket to send to a neighbor.", "Share the bread in turn, and bless the child who finds the star together."],
    church: "Good for snack time on the first Sunday of the year. Give Jesus' slice to an elder of the church or a neighbor.",
    care: "A coin or small object inside the bread is a choking hazard. Use a sticker under a plate instead."
  },
  starsingers: {
    name: "Star singers", title: "Dressed as the wise men, house to house", branch: "Catholic", origin: "German Catholic Church · Epiphany, January 6",
    when: "The Sunday nearest Epiphany (January 6)", time: "Half a day", keep: "A paper crown and star",
    story: ["In Germany, around the new year, children dress as the wise men and carry a star from house to house.", "They sing, bless the home, and collect an offering for children in need around the world.", "They chalk the year and C+M+B on the door frame, the first letters of the Latin for 'May Christ bless this house.'"],
    root: "Children helping other children, carrying joy as they go.",
    need: ["Paper crowns", "A gold star on a stick", "Chalk", "A small offering box"],
    steps: ["Make crowns and a star, and practice one carol.", "Visit the homes of elders or neighborhood shops that have agreed ahead of time.", "Sing and share a one-line blessing.", "Decide together with the children where the offering will go."],
    church: "It fits well with the daytime version of the dawn carols.",
    care: "Arrange visits ahead of time, and always go with at least two adults."
  },
  questions: {
    name: "The four questions", title: "A meal that begins with a child's question", branch: "Jewish tradition", origin: "Jewish tradition · Passover",
    when: "Around the week before Easter", time: "20 minutes", keep: "A card with the question I asked today",
    story: ["In Jewish families, the Passover evening meal begins with a child's question.", "When the youngest child asks, 'Why is this night different from all other nights?', the adults answer with the story of leaving Egypt.", "The order of service even teaches different answers for a wise child, a defiant child, a simple child, and a child who doesn't yet know how to ask."],
    root: "The wisdom that questions are not to be stopped. They are doors that open the story.",
    need: ["Question cards", "Pencils"],
    steps: ["At snack time, one child begins: 'Why is today different from other days?'", "Briefly tell how Jesus also shared the Passover meal with his disciples.", "Each child writes one thing they wonder about on a card and asks it, and you look for answers together."],
    church: "In Holy Week, connect it with the story that the Last Supper was a Passover meal.",
    care: "Many Jewish people are uncomfortable when churches reenact the Passover meal (the seder). Don't copy the food or the order of service. Bring back only the wisdom of treasuring questions. In Korea, some groups teach that keeping Old Testament feasts like Passover is needed for salvation, so don't use 'Passover' as the name of a church event. Share it only as a story."
  },
  eggs: {
    name: "Easter eggs", title: "An Easter greeting with tapping eggs", branch: "Orthodox", origin: "From the red eggs of the Orthodox Church · Easter",
    when: "Easter morning", time: "40 minutes", keep: "The egg I dyed",
    story: ["In the Orthodox Church, eggs are dyed red and shared at Easter.", "Two people tap their eggs together. One says 'Christ is risen!' and the other answers 'He is risen indeed!'", "The egg that doesn't crack wins."],
    root: "As new life breaks out of a hard shell, Jesus opened the tomb and rose.",
    need: ["Hard-boiled eggs", "Onion skins or food coloring", "A little vinegar"],
    steps: ["Add a little vinegar to water boiled with onion skins.", "Put in the boiled eggs and let them dye for about 20 minutes.", "In pairs, share the Easter greeting and tap your eggs together.", "Winning eggs and cracked eggs alike are shared and eaten together."],
    church: "Great in the churchyard after the Easter service. It connects naturally with sharing Easter eggs in Protestant churches. You could also hide plastic eggs, each holding a small object that recalls the story of the cross and resurrection (a coin, a small cross, a stone), and leave the last one empty: an 'empty tomb egg hunt.'",
    care: "Watch for egg allergies and hot water. When children take eggs to neighbors, an adult goes with them.",
    home: "Share the Easter greeting as a family with the leftover eggs, and listen to your child's story of the winning egg."
  },
  honey: {
    name: "Honey on the first letters", title: "The first taste of learning is sweet", branch: "Jewish tradition", origin: "Jewish tradition · arayn-firenish, the first day of study in medieval Europe",
    when: "The first Sunday of a new school term, or Pentecost", time: "15 minutes", keep: "A gold card with my name and 'the Word'",
    story: ["In Jewish communities in medieval Europe, when a child of about five began studying the Scriptures, the teacher welcomed the child with an embrace.", "Honey was spread on a board with letters for the child to taste, and the child was given cakes and eggs with Bible verses written on them.", "They hoped the first taste of learning would be sweet. This took place at the Jewish Feast of Weeks (Shavuot)."],
    root: "A tradition of tasting with your mouth the confession of Psalm 119, that God's word is sweeter than honey.",
    need: ["Thick cards", "Gold pens", "Honey or rice syrup", "Small crackers", "Wet wipes"],
    steps: ["With a gold pen, write the child's name and 'the Word' in big letters on a card.", "Dip a small cracker in honey and take a bite each.", "Say together, 'God's word is sweeter than honey.'", "Tuck the card into a Bible to take home."],
    church: "Good for the first week of a new Sunday school term. You can also explain that Pentecost and the Korean summer harvest thanksgiving both have roots in this Feast of Weeks.",
    care: "Never give honey to babies under one year old. Check for allergies first. Rather than imitating a Jewish ceremony, come to it in the spirit of 'Here's a tradition people have.'",
    home: "Put the Bible verse card your child brought home where everyone can see it, and read the verse together now and then.",
    src: [["My Jewish Learning: Jewish education in Christian countries", "https://www.myjewishlearning.com/article/jewish-education-in-christian-countries/"]]
  },
  animals: {
    name: "Blessing of the animals", title: "A day when dogs and cats come too", branch: "Catholic", origin: "Catholic and Anglican · October 4",
    when: "Around October 4", time: "30 minutes", keep: "A pet name tag and a blessing card",
    story: ["Francis of Assisi loved every living thing, so much that stories say he even preached to the birds.", "So around October 4, when he is remembered, many churches bring their pets to be blessed.", "Dogs, cats, even goldfish gather in the churchyard on this happy day."],
    root: "The confession that every life God made is precious.",
    need: ["Pet photos (if pets come, a guardian comes too)", "Name tags", "A short prayer of blessing"],
    steps: ["Children bring photos of their pets or favorite animals.", "One by one, they introduce their animal.", "The teacher says a short prayer of blessing."],
    church: "Children without pets can join with a drawing of a favorite animal.",
    care: "Check ahead for animal allergies and for children who are afraid of animals."
  },
  martin: {
    name: "Lantern walk of sharing", title: "The soldier who cut his cloak in half", branch: "Many churches", origin: "German Catholic and Lutheran churches · November 11",
    when: "Evening of November 11", time: "1 hour", keep: "The lantern I made",
    story: ["One cold winter, a Roman soldier named Martin saw a man shivering by the road. He cut his own cloak in half with his sword and covered the man with it.", "In Germany, on the evening of his day, children walk through the neighborhood singing and carrying lanterns they made themselves.", "It means that sharing brings light to the dark.", "Martin Luther, who led the Reformation, was baptized on this saint's day, November 11, 1483, and received the name Martin."],
    root: "Love that shares half of what it has.",
    need: ["Clear cups or paper", "Hanji (Korean paper)", "LED candles", "Sticks"],
    steps: ["Make lanterns by gluing on hanji paper.", "Put an LED candle inside.", "In the evening, walk around the churchyard singing.", "Collect winter clothes or blankets to share with neighbors."],
    church: "It goes well with a sharing event around Thanksgiving in November.",
    home: "Take the winter clothes you collected to their new owners together with your child, and hang the lantern in a window."
  },
  thanks: {
    name: "Thanksgiving fruit basket", title: "Fruit with a thank-you on each one", branch: "Korean churches", origin: "Korean churches · third Sunday of November",
    when: "Thanksgiving Sunday", time: "20 minutes", keep: "A photo of our thank-you notes",
    story: ["Most Korean Protestant churches keep Thanksgiving on the third Sunday of November, a date passed on by American missionaries.", "They decorate the front of the sanctuary with fruit and grain and give thanks for the year.", "Some churches now keep thanksgiving at Chuseok, the Korean harvest holiday."],
    root: "A day to count, one by one, what we received this year.",
    need: ["A small basket", "One piece of fruit per child", "Thank-you notes and tape"],
    steps: ["Tape a note with one thing you are thankful for onto a piece of fruit.", "Gather the fruit in a basket and place it at the front of the sanctuary.", "After the service, share the fruit with neighbors."],
    church: "Take a photo of the thank-you notes. It's lovely to look at them again next year.",
    care: "Check for fruit allergies.",
    q: "We do ancestral rites at Chuseok. Is it okay for me to bow?"
  }
});

Object.assign(FEEL_EN.make, {
  lentbox: {
    name: "Lenten sharing box", title: "What we give up goes to our neighbors", branch: "Many churches", origin: "Many churches · the forty days of Lent",
    when: "From Ash Wednesday to Easter", time: "20 minutes to make, 40 days to fill", keep: "A box we open together at Easter",
    story: ["Lent is the forty days before Easter, a time to give things up and look back.", "For a long time the church has spent these days fasting, praying, and helping neighbors in need.", "When children put into a box what they saved by skipping one snack, they learn that giving up can become giving."],
    root: "Forty days of making room for our neighbors in the space we cleared.",
    need: ["A small box or empty container", "Colored paper and stickers", "A 40-day calendar sheet"],
    steps: ["Decorate the box and decide together whom to help.", "Each day, put in a little of the money saved on snacks and mark the calendar.", "At Easter, open the box together and deliver it where you decided."],
    church: "When children choose where it goes, their hearts stay with it longer. A place with real faces, like a local children's center or an elder nearby, works best.",
    care: "Use one box for the whole class so no one compares amounts.",
    home: "Keep a small box at home too. Collect what the family gives up and add it to the church box at Easter."
  },
  pretzel: {
    name: "Baking pretzels", title: "Bread shaped like praying arms", branch: "Catholic", origin: "A story passed down from medieval European monasteries · Lent",
    when: "One Sunday in Lent", time: "1 hour", keep: "The pretzel I twisted",
    story: ["People say the pretzel looks like arms folded across the chest in prayer.", "In old Europe, it's said, people ate no butter or eggs during Lent and baked bread like this from flour, water, and salt.", "No one knows exactly how it began, but it's a happy tradition of shaping a prayer with your hands."],
    root: "The shape of prayer, learned with the body.",
    need: ["Store-bought bread dough or a flour dough", "A little coarse salt", "An oven or air fryer"],
    steps: ["Roll the dough out into a long rope.", "Twist the two ends into the middle to make folded arms.", "Sprinkle with salt and bake.", "Before eating, fold your arms and say a short prayer."],
    church: "You can share the baked pretzels with neighbors along with the Lenten sharing box.",
    care: "An adult handles the oven. Check for wheat allergies."
  },
  palm: {
    name: "Palm procession", title: "Waving branches to welcome the king", branch: "Many churches", origin: "Many churches · Palm Sunday",
    when: "The Sunday a week before Easter (Palm Sunday)", time: "30 minutes", keep: "A paper palm branch",
    story: ["When Jesus rode into Jerusalem on a donkey, people waved palm branches and welcomed him, shouting 'Hosanna!'", "So many churches carry branches into the sanctuary on the Sunday before Easter.", "Talk together, too, about how this king came riding a donkey, not a horse."],
    root: "A king who came in humility, not in power.",
    need: ["Green colored paper or card stock", "Scissors, tape", "Wooden chopsticks"],
    steps: ["Fold green paper lengthwise and cut it into a leaf shape.", "Tape it to a chopstick to make a branch.", "At the start of worship, walk in together shouting 'Hosanna!'"],
    church: "This is the day Holy Week begins. Share the story of how the welcoming crowd turned away a few days later in a way that fits the children's age."
  },
  handwash: {
    name: "Washing each other's hands", title: "The night he washed the disciples' feet", branch: "Many churches", origin: "Many churches · Maundy Thursday",
    when: "The Thursday before Easter", time: "30 minutes", keep: "A thank-you note from my partner",
    story: ["On the night of the Last Supper, Jesus wrapped a towel around his waist and washed his disciples' feet himself.", "In those days, washing feet was a job for the lowest person in the house.", "So many churches wash each other's feet on this day. With children, washing hands is plenty."],
    root: "The highest one did the lowest work.",
    need: ["A basin and warm water", "Towels", "Small notes"],
    steps: ["Sit down in pairs.", "One person pours water over their partner's hands, washes them, and dries them with a towel.", "Switch roles.", "Write a note saying what you are thankful for about your partner, and give it to them."],
    church: "Pair children with each other and do it with the whole group together in one room. The teacher brings water and towels and stays close by.",
    care: "Children who are uncomfortable being touched can join by writing notes only."
  },
  alleluia: {
    name: "Burying the alleluia", title: "Bury it for Lent, bring it out at Easter", branch: "Many churches", origin: "Began in the medieval church · Lent and Easter",
    when: "Bury it the Sunday before Lent begins, and bring it out at Easter", time: "20 minutes, twice", keep: "The alleluia banner we brought back out",
    story: ["The early church did not sing 'Alleluia' during Lent.", "So before Lent began, some churches put a banner with 'Alleluia' on it into a box and buried it.", "Then on Easter morning they brought it out again and shouted it loudly."],
    root: "Easter joy that bursts out all the bigger for the waiting.",
    need: ["A cloth or paper banner", "Paints or colored pencils", "A box"],
    steps: ["The children decorate an 'Alleluia' banner together.", "On the Sunday before Lent, put it in the box and set it in a corner of the church.", "On Easter morning, open the box, lift up the banner, and shout 'Alleluia!'"],
    church: "During Lent, if you say 'We're saving our alleluias right now,' the waiting becomes a game.",
    home: "During Lent, save the 'alleluia' at the end of mealtime prayers at home too, then shout it together on Easter morning."
  },
  garden: {
    name: "Easter garden", title: "A morning when the stone rolls away", branch: "Protestant", origin: "A tradition common in British churches · Holy Week",
    when: "Make it in Holy Week and open it on Easter morning", time: "1 hour", keep: "A small garden in a pot",
    story: ["In British churches and schools, people make small gardens of soil, moss, and stones during Holy Week.", "In one corner they make a tomb and close its entrance with a round stone.", "On Easter morning, the children roll the stone away and open the empty tomb."],
    root: "The morning the closed tomb was opened.",
    need: ["A wide pot or tray", "Soil, moss or sprouting seeds", "A small pot (the tomb) and a round stone", "Three twigs"],
    steps: ["Spread soil on the tray and plant moss or seeds.", "Lay a small pot on its side to make the tomb and close it with a round stone.", "Stand three twig crosses on the hill.", "On Easter morning, roll away the stone and add flowers."],
    church: "Keep it at the church entrance during Holy Week, and let the children roll away the stone together before the Easter service."
  },
  sunrise: {
    name: "Easter sunrise service", title: "Meeting the resurrection at dawn", branch: "Protestant", origin: "Moravian Church · Herrnhut, Germany, 1732",
    when: "Easter at dawn", time: "1 hour", keep: "A group photo in front of the sunrise",
    story: ["When the women went to the tomb very early in the morning, it was empty.", "In 1732, young people of the Moravian church in Herrnhut, Germany, gathered in the cemetery at dawn on Easter and worshiped as they watched the sun rise.", "The tradition of gathering for worship at dawn on Easter then spread to churches around the world."],
    root: "Meeting the resurrection at dawn, as the darkness gives way.",
    need: ["Warm clothes and blankets", "Flashlights", "Hot tea and snacks"],
    steps: ["Check the sunrise time ahead and choose a place open to the east.", "Gather while it's still dark and wait quietly.", "When the sun comes up, shout together, 'Christ is risen!' and sing.", "Eat breakfast together."],
    church: "Great to do with the youth group or young adults. With young children, a short time in the churchyard is plenty.",
    care: "For early-morning travel, arrange guardian consent and transportation ahead of time.",
    home: "Look up the sunrise time for Easter morning together, and watch the sunrise and pray briefly, even if only from a window."
  },
  birthday: {
    name: "Church birthday party", title: "The day we come dressed in red", branch: "Many churches", origin: "Many churches · Pentecost",
    when: "Pentecost Sunday", time: "30 minutes", keep: "A group photo with the birthday cake",
    story: ["After Jesus went up to heaven, at the Feast of Pentecost, tongues like fire came to rest on the disciples as they prayed.", "Because the church went out into the world that day, Pentecost is also called the church's birthday.", "So many churches come dressed in red that day and share a birthday cake."],
    root: "The church is not a club people made. It is life breathed into it by the Spirit.",
    need: ["Red clothes or something red", "A cake and candles", "A birthday song"],
    steps: ["A week before, announce 'Come dressed in red.'", "Put candles on the cake and count together the years since our church began.", "Sing a birthday song for the church and pray for it."],
    church: "It's even better to hear from elders the story and photos of the day your church began. You can carry on with a picnic in the churchyard after worship, everyone sharing food they brought.",
    home: "Tell your child about the day your family first came to this church, and look for church photos together in the family album.",
    q: "I'm the only one who didn't get the gift of tongues. Does that mean I didn't receive the Holy Spirit?"
  },
  pinwheel: {
    name: "Holy Spirit pinwheels", title: "A wind you can't see but can feel", branch: "Many churches", origin: "A Sunday school activity · Pentecost",
    when: "Around Pentecost", time: "30 minutes", keep: "The pinwheel I made",
    story: ["The Bible says that on the day the Spirit came, there was a sound from heaven like a rushing wind (Acts 2).", "Jesus also compared the Spirit to the wind. You can't see the wind, but you can feel it.", "It's a time to run around the churchyard with pinwheels and feel what you can't see."],
    root: "The One who moves us, though we cannot see him.",
    need: ["Square colored paper", "Paper fasteners or pins", "Chopsticks or straws"],
    steps: ["Cut slits from the four corners of the paper toward the middle.", "Fold every other corner into the center and fasten them with a pin.", "Attach it to a stick, go outside, and catch the wind."],
    church: "As the pinwheels spin, read together Jesus' words that no one knows where the wind comes from or where it goes (John 3).",
    care: "Watch out for pin points. Use paper fasteners with young children."
  },
  tongues: {
    name: "Greetings in many languages", title: "The day everyone heard in their own language", branch: "Many churches", origin: "Many churches · Pentecost",
    when: "Around Pentecost", time: "20 minutes", keep: "A greeting card in another language",
    story: ["On the day the Spirit came, the disciples told about what God had done in many languages.", "People from many countries gathered in Jerusalem each heard it in their own language.", "It's the story of people with different languages and faces becoming one church."],
    root: "A community where difference does not become a wall.",
    need: ["Greeting cards written in many languages", "A world map"],
    steps: ["Hand out cards with 'God loves you' written in many languages.", "Each person reads a card and finds that country on the map.", "Pray together for friends from other countries who live in your neighborhood."],
    church: "If people from other countries are part of your church, learn a greeting in their language.",
    care: "Talk beforehand about not mimicking other languages' accents to tease."
  },
  illum: {
    name: "Illuminated first letters", title: "Decorating the first letter of a verse, as in a monastery", branch: "Catholic", origin: "Handwritten Bibles of medieval monasteries",
    when: "Any time", time: "40 minutes", keep: "A Bible verse I decorated",
    story: ["Before there were printing presses, monks copied the Bible by hand.", "They wrote the first letter of each chapter large and decorated it with gold and vines, so readers would open the Word with joy.", "Korean churches have a tradition of copying the Bible by hand, too."],
    root: "Hands that honor the Word with beauty.",
    need: ["Drawing paper", "Gold and silver pens", "Colored pencils or paints"],
    steps: ["Choose a favorite Bible verse.", "Write its first letter large and decorate it with a border and patterns.", "Carefully write out the rest of the verse."],
    church: "If an elder in your church has copied the Bible by hand, ask them to show their notebook."
  },
  creation: {
    name: "Walk through creation", title: "Giving thanks with leaves we picked up", branch: "Many churches", origin: "Many churches · Season of Creation in September",
    when: "Around the first Sunday of September", time: "1 hour", keep: "A leaf thank-you card",
    story: ["Many churches keep September 1 to October 4 as a time to care for the world God made.", "Walk slowly through a park near the church and look for things God made, one by one.", "Make thank-you cards with the leaves you pick up."],
    root: "Caring together for a world that God saw was good.",
    need: ["Envelopes", "Drawing paper and glue", "Magnifying glasses (if you have them)", "Trash bags"],
    steps: ["Walk slowly through the park and each pick up your favorite leaf.", "Look at the veins of the leaf through a magnifying glass.", "Glue it on paper and write one line of thanks.", "On the way back, pick up a bag of trash together."],
    church: "Linked with the October 4 blessing of the animals, the Season of Creation can run all month.",
    care: "Take care when crossing roads and near water."
  },
  treasure: {
    name: "Treasure hunt in our church", title: "A close look at the communion set, the baptismal bowl, and the bell", branch: "Our church", origin: "Our church · any time",
    when: "Any time, especially the week before a baptism or communion", time: "40 minutes", keep: "My drawing of a church treasure",
    story: ["Churches have many things that have been used for a long time: the communion set, the baptismal bowl, the bell, the pulpit, an old Bible.", "Each one carries stories: who made it, the day it was first used, the people baptized in front of it.", "Look at these things up close with the children and listen to the pastor's stories."],
    root: "The belief that God meets us even through ordinary things like bread, cup, and water.",
    need: ["Ask the pastor ahead of time", "Question cards", "Drawing paper and colored pencils"],
    steps: ["Ask the pastor ahead of time whether they could show things like the communion set and the baptismal bowl.", "Look at the objects up close with the children. Explain first what can and can't be touched.", "Ask questions like 'How long has it been used? Who made it?'", "Draw your favorite object."],
    church: "Doing this the week before a baptism or communion service makes the service feel much closer.",
    care: "Precious items should be held and shown by an adult."
  },
  livenativity: {
    name: "Living nativity", title: "Christmas with real sheep", branch: "Many churches", origin: "Many churches · around Christmas",
    when: "The Sunday afternoon before Christmas", time: "Half a day", keep: "A group photo dressed as shepherds",
    story: ["Ever since Francis showed Christmas with a real ox and donkey in a cave in 1223, many churches have set up nativity scenes with people and animals.", "The children become shepherds and wise men, and sheep or rabbits join them in the yard.", "It's a Christmas that opens outward, where passing neighbors stop to watch."],
    root: "Seeing Christmas right before our eyes: the Word became flesh and came to live among us.",
    need: ["Shepherd and wise men costumes (cloth and string are enough)", "A small stable backdrop and straw", "An animal petting farm booking (optional)", "Hot tea and snacks"],
    steps: ["Assign roles and read Luke 2 together.", "Set up a stable in the churchyard.", "At set times, act out a short scene and hand neighbors a cup of hot tea.", "At the end, sing carols all together."],
    church: "For animals, try a nearby petting farm or a mobile zoo. Even without animals, the children in their roles are beautiful enough.",
    care: "Watch for the cold and for hygiene around animals (hand washing). Share photos of children's faces only with guardian consent.",
    home: "Make a small nativity at home with dolls or toys, and listen to your child talk about the role they played."
  },
  sukkot: {
    name: "Thanksgiving shelter camp", title: "Under a roof where you can see the stars", branch: "Sunday school activity", origin: "From the Bible's wilderness story · around Thanksgiving",
    when: "Autumn, around Thanksgiving", time: "Half a day (or overnight)", keep: "A group photo in front of the shelter, and thanksgiving fruit",
    story: ["The Bible tells how, at the autumn harvest, the people of Israel stayed in shelters made of branches and remembered how God was with them in the wilderness (Leviticus 23).", "They covered the roof loosely so the stars showed through, and they ate and talked inside.", "We are not trying to keep that feast. We borrow the story to thank God for being with us all year, at Thanksgiving. Build a shelter in the churchyard and spend an evening there, or even a night."],
    root: "The joy of remembering God, who was with them even in the wilderness, where they had little.",
    need: ["Bamboo poles or lumber, string", "Branches, leaves, straw (for the roof)", "Mats and lanterns", "Harvest fruit and snacks"],
    steps: ["In the daytime, put up the frame together and cover the roof with branches, loosely so you can see the stars!", "Decorate the shelter with fruit and drawings.", "In the evening, eat inside the shelter and share the wilderness story and things you are thankful for.", "If you stay overnight, make sure there are plenty of adults and that guardians have agreed."],
    church: "As a Thanksgiving event, it connects naturally with giving thanks for the year. Don't use the name of the Old Testament feast for the event. Call it a 'Thanksgiving camp.' Explain, too, that the Old Testament feasts are shadows pointing to Christ, not rules to keep in order to be saved (Colossians 2).",
    care: "Some groups teach that keeping Old Testament feasts is needed for salvation, so an event named after the feast can be misunderstood. An overnight stay needs guardian consent and adults present. Use lanterns, not fire, inside the shelter. If you light a fire in the yard, an adult stays close and keeps a fire extinguisher at hand.",
    home: "Make a little shelter with blankets in the living room, and take turns telling one thing each of you was thankful for this year."
  }
});

FEEL_EN.places = {
  ganghwa: {
    name: "Ganghwa Anglican Church", region: "Incheon & Gyeonggi", area: "Ganghwa, Incheon", line: "A church built as a hanok",
    addr: "10 Gwancheong-gil 27beon-gil, Ganghwa-eup, Ganghwa-gun, Incheon",
    feel: "This church was consecrated in 1900. Outside it is a traditional Korean hanok; inside it runs long like a Western church.",
    kids: "'It looks like a temple, but it's a church!' Find the cross on the tiled roof.",
    how: "10:00–18:00, open every day, free · Phone 032-934-6171",
    with: "Onsu-ri Church in Gilsang-myeon, on the same island, is also a hanok church.",
    keep: "A group photo under the eaves",
    care: "Avoid times of worship and events, and look around quietly inside.",
    q: "My mom goes to the Catholic church. Does that mean she won't be saved?"
  },
  yanghwajin: {
    name: "Yanghwajin Foreign Missionary Cemetery", region: "Seoul", area: "Mapo, Seoul", line: "A hill where missionaries who loved Korea rest",
    addr: "46 Yanghwajin-gil, Mapo-gu, Seoul",
    feel: "Missionaries such as Hulbert and Underwood and their families are buried here. There is also a memorial stone for Appenzeller, who died at sea.",
    kids: "Find and read the line carved on each gravestone.",
    how: "Mon–Sat 10:00–17:00, closed Sundays, free · Guided tours by online booking (by 9 p.m. the day before, no same-day booking) · Phone 02-332-9174",
    keep: "One line from a gravestone that stayed with you",
    care: "This is a cemetery. With young children, talk about death and remembering before you go.",
    q: "My grandma didn't go to church, and she died. Is she in hell?"
  },
  jeongdong: {
    name: "Jeongdong-gil", region: "Seoul", area: "Jung-gu, Seoul", line: "A red-brick chapel and a stone cathedral on one street",
    addr: "Around Jeongdong-gil, Jung-gu, Seoul",
    feel: "Chungdong First Methodist Church's Bethel Chapel, the Pai Chai Hakdang History Museum, and the Anglican Cathedral of Seoul stand together on one street.",
    kids: "As you walk, find the different shapes of the crosses on each building.",
    how: "Opening hours differ for each building, so check ahead.",
    with: "It connects with the stone-wall road of Deoksugung Palace.",
    keep: "A group photo in front of a building",
    care: "Cars use this street. Have adults walk at the front and the back."
  },
  stnicholas: {
    name: "St. Nicholas Orthodox Cathedral", region: "Seoul", area: "Mapo, Seoul", line: "A Byzantine cathedral with golden icons",
    addr: "Ahyeon-dong, Mapo-gu, Seoul",
    feel: "A Byzantine-style cathedral completed in 1968. It keeps two icons brought by Russian missionaries.",
    kids: "The wonder of seeing a domed roof and golden paintings for the first time. The Orthodox Church describes icons as 'windows into heaven.'",
    how: "It is a place of worship, so contact them ahead to ask when you can visit.",
    keep: "One word that came to mind after looking at an icon for a long time",
    care: "Explain Orthodox etiquette beforehand: be quiet, and take photos only with permission."
  },
  cheongna: {
    name: "Dongsan Cheongna Hill", region: "Yeongnam (southeast)", area: "Jung-gu, Daegu", line: "Missionary houses and Daegu's first Western apple tree",
    addr: "2029 Dalgubeol-daero, Jung-gu, Daegu",
    feel: "Three Western-style houses where missionaries lived, when Christianity first came to Daegu, still stand here.",
    kids: "Find Daegu's first Western apple tree and share apples under it. The foundation stones of a house came from the Daegu city wall, torn down in 1907. Look for them. In May, the fringe trees bloom like bowls of white rice.",
    how: "Always open, free · Daegu Tourist Information Center 053-627-1337",
    with: "Eunhye Garden, the cemetery of the missionaries and their families, is here too.",
    keep: "An apple and a group photo",
    care: "The Switzer House is listed as not open inside. Call before you go to check whether you can visit the other houses."
  },
  kwon: {
    name: "Kwon Jeong-saeng Children's Story Land", region: "Yeongnam (southeast)", area: "Andong, North Gyeongsang", line: "The village where the author of 'Doggy Poo' lived as a church bell-ringer",
    addr: "119 Seongnam-gil, Iljik-myeon, Andong, North Gyeongsang",
    feel: "Kwon Jeong-saeng, who wrote 'Doggy Poo' and 'Mongsil,' lived from 1967 as the bell-ringer of a village church in Andong.",
    kids: "Explore the world of his stories, and read 'Doggy Poo' together to talk about how even the smallest thing has a purpose. Look for the model of the church bell full of his memories, too.",
    how: "Tue–Sun 10:00–17:00, closed Mondays, January 1, and the days of Seollal and Chuseok, free · Group lodging and a hall · Phone 054-858-0808",
    keep: "A line from 'Doggy Poo'"
  },
  geumsan: {
    name: "Geumsan Church, Gimje", region: "Honam (southwest)", area: "Gimje, North Jeolla", line: "A hanok chapel built in an L shape",
    addr: "Geumsan-myeon, Gimje, North Jeolla",
    feel: "The church began in 1904 when missionary Tate stayed in the village. Its L-shaped hanok chapel is a North Jeolla cultural heritage site.",
    kids: "Tell the story of how, when the servant Yi Ja-ik became an elder first, his master Jo Deok-sam knelt to listen to his sermons.",
    how: "It is still a worshiping church, so contact the church before you visit.",
    keep: "A drawing of the L-shaped chapel",
    care: "The L shape is a trace of the days when men and women sat separately. Talk about those times too."
  },
  yangnim: {
    name: "Yangnim-dong Missionary Cemetery, Gwangju", region: "Honam (southwest)", area: "Nam-gu, Gwangju", line: "A hill where 23 missionaries rest, and the old missionary village",
    addr: "77 Jejung-ro, Nam-gu, Gwangju",
    feel: "Twenty-three missionaries who brought Christianity to Gwangju and South Jeolla are buried here. Old buildings such as the Owen Memorial Hall stand nearby.",
    kids: "Walk the lanes of the old missionary village and look for old buildings.",
    how: "Phone 062-607-2333",
    keep: "Mark the places you visited on a village map"
  },
  macau: {
    name: "Ruins of St. Paul's, Macau", region: "Overseas", area: "Macau", line: "The city where Father Kim Dae-geon studied",
    feel: "Only the front wall of this church survived a fire in 1835. St. Anthony's Church keeps a wooden statue and part of the relics of Father Kim Dae-geon, Korea's first Catholic priest.",
    kids: "In Camões Garden, find the statue of Father Kim Dae-geon put up by the Korean Catholic Church.",
    how: "Good for a family trip or a young adults' trip. Check your government's travel safety advice before you go.",
    keep: "A photo in front of the statue of Father Kim Dae-geon"
  },
  colmar: {
    name: "Unterlinden Museum, Colmar", region: "Overseas", area: "France", line: "Where you can see the Isenheim Altarpiece for real",
    feel: "The museum that holds the Isenheim Altarpiece from the painting cards.",
    kids: "Stand in front of the painting and feel how big it really is.",
    how: "On a trip to Europe. Check your government's travel safety advice before you go."
  },
  potsdam: {
    name: "Sanssouci Picture Gallery, Potsdam", region: "Overseas", area: "Germany", line: "Where 'The Incredulity of Saint Thomas' hangs",
    feel: "The palace gallery where 'The Incredulity of Saint Thomas' from the painting cards hangs.",
    how: "Opening seasons change through the year, so check ahead."
  },
  sagrada: {
    name: "Sagrada Família", region: "Overseas", area: "Barcelona, Spain", line: "The tallest church in the world",
    feel: "In February 2026, the cross was raised on top of the central Tower of Jesus Christ, bringing it to 172.5 m. It is the tallest church in the world.",
    kids: "Look up at the columns that look like a forest and the light through the colored glass.",
    how: "Book tickets ahead."
  }
};

FEEL_EN.feel = {
  wreath: ["One candle each week", "On a dark evening, light one candle on the green wreath. Next week two, then three. When the fourth is lit, Christmas comes."],
  christingle: ["Orange candlelight service", "The sanctuary lights go off, and every child holds an orange. As the candles are lit one by one, the scent of citrus spreads and dozens of small lights rise in the dark."],
  manger: ["The baby in the feeding trough", "Set out an empty stable in the first week of Advent and fill it a little each week, all for the moment on Christmas morning when a child lays the baby Jesus down."],
  dawn: ["Carols at an elder's door", "The song of Christmas dawn, once sung by people knocking on gates with frozen hands. Now, at the doors of the elders who remember it, the children sing it back to them."],
  lentbox: ["What we give up goes to our neighbors", "A day without a snack means one coin in the box. When the box opens after forty days, someone's day grows warmer by what our class gave up."],
  palm: ["Waving branches, Hosanna", "Waving green branches, we open the sanctuary doors, just like the day they welcomed the king who came riding a donkey."],
  eggs: ["Tap! An Easter greeting", "Tap the red-dyed eggs together. 'Christ is risen!' 'He is risen indeed!' The egg that doesn't crack wins."],
  sunrise: ["Easter at dawn", "In the dark before dawn, wrapped in blankets, we face east. The moment the sun comes up, someone shouts first: Christ is risen!"],
  honey: ["Honey on the first letters", "The first lesson should be sweet, said Jewish teachers of old, and they let children taste letters spread with honey. That day was Shavuot, the Feast of Weeks."],
  birthday: ["The church's birthday party", "A Sunday when everyone comes in red. We put candles on a cake and count how old our church is. In the yard, pinwheels spin."],
  thanks: ["Fruit with a thank-you", "A line of thanks on every piece of fruit. The basket at the front fills up with the stories of the year."],
  treasure: ["Treasure hunt in our church", "A close look at the old communion set and the baptismal bowl. 'How old is this cup?' And the pastor's story begins."],
  livenativity: ["Living nativity", "A stable goes up in the churchyard, and the children become shepherds and wise men. Neighbors passing by stop to watch Christmas with a cup of hot tea."],
  alleluia: ["The day we bury the alleluia", "Before Lent begins, the children put the 'Alleluia' banner they decorated into a box and bury it. On Easter morning, as the box is opened, the whole church shouts: Alleluia!"],
  sukkot: ["Thanksgiving shelter camp", "Stars show through the roof of woven branches. Hearing the story of the shelters in the wilderness, children eat dinner in the shelter and share the year's thanks."],
  martin: ["Lantern walk of sharing", "On a November evening, children walk the lanes singing and carrying lanterns they made. Like the soldier who cut his cloak in half, we share the winter clothes we collected."],
  star: ["A paper star in the window", "In the first week of Advent, the spiky paper stars the children folded go up in the windows. For a whole month until Christmas, they light the way to Bethlehem."],
  nicholas: ["A small gift in a shoe", "On Sunday morning, children find a snack and a note of encouragement that someone slipped into their paper shoe. Next week, it's their turn to give in secret."],
  lucia: ["A candle on the darkest day", "In the darkened sanctuary, a song begins at the back. Children in white walk in one by one, each carrying a small light."],
  vasilopita: ["The first slice is for Jesus", "On the first Sunday of the year, before the big loaf is shared, the first slice goes into a basket for a neighbor. Whose plate hides the star sticker?"],
  starsingers: ["Little wise men carrying a star", "Children in paper crowns carry a golden star and knock on an elder's door. They leave behind a carol and a one-line blessing."],
  questions: ["A table that opens with a question", "At snack time, the youngest child asks, 'Why is today different from other days?' Instead of an answer, the adults begin a story."],
  animals: ["A day when dogs and cats come too", "Children bring photos of their pets and introduce them one by one: dogs, cats, even goldfish. The teacher blesses each one."],
  pretzel: ["Bread with folded arms", "Roll the dough long and twist it into folded arms, and it becomes a picture of prayer. Soon a warm, toasty smell fills the room."],
  handwash: ["A night of washing each other's hands", "Pour warm water over your partner's hands, wash them, and dry them with a towel. Even the chattiest children grow quiet."],
  garden: ["A morning when the stone rolls away", "A little tomb, closed all week. On Easter morning a child rolls the round stone away, and inside it is empty."],
  pinwheel: ["The wind you can't see", "Children run around the churchyard holding pinwheels. You can't see the wind, but the pinwheels never stop turning."],
  tongues: ["'I love you' in many languages", "Read 'God loves you' aloud in many languages. Every time you find a country on the map, the church grows a little wider."],
  illum: ["A golden first letter", "Write the first letter of a favorite verse large and wrap it in golden vines. Slowly, one stroke at a time, like the monks of old."],
  creation: ["Thanks for a single leaf", "Walk slowly through the park and each pick up your favorite leaf. Under a magnifying glass, its veins spread out like roads."]
};

FEEL_EN.captions = {
  "wreath-1": "The children hold their breath at the scratch of the match.",
  "wreath-2": "One more each week, and the waiting grows a little brighter.",
  "wreath-3": "On the fourth Sunday evening, all four candles are lit on the table at home too.",
  "christingle-4": "A single light on a small orange.",
  "christingle-3": "Getting one ready for every child, for the Christmas Eve service.",
  "christingle-1": "The orange is the world, the sweets are the things God made, and the candle is the light.",
  "christingle-2": "One small candle, and a face glowing in its light.",
  "carol-3": "At an elder's front door. Take a breath, and start the first line.",
  "carol-1": "In some towns, people dress in old-fashioned clothes and sing carols in the street.",
  "carol-2": "One candle each, and our voices together.",
  "eggs-1": "A basket of dyed eggs in the spring sun.",
  "eggs-2": "Each child colors their own egg.",
  "eggs-4": "Some go to a neighbor's door, with the good news of Easter left there too.",
  "eggs-3": "The last egg is empty, just as the tomb was empty.",
  "honey-1": "A drop of honey on the letters.",
  "honey-2": "Long ago, children also got honey cakes with Bible verses written on them. We share honey cookies together.",
  "lantern-1": "In the dark, even a small lantern can be seen from far away.",
  "lantern-3": "Hang the lantern up high. Even one small light brightens everything around it.",
  "lantern-2": "A small light in everyone's hands.",
  "lentbox-1": "Forty days of collecting, one coin at a time, with small hands.",
  "lentbox-2": "Families fill one at home, too.",
  "lentbox-3": "Gathered together after forty days, it warms someone's day.",
  "alleluia-1": "On the Sunday before Lent, the children decorate 'Alleluia' as much as they like.",
  "alleluia-2": "The banner goes into the box. Alleluia sleeps until Easter morning.",
  "alleluia-3": "On Easter morning, when the box opens, everyone shouts together: Alleluia!",
  "sunrise-1": "A beach or a hill behind the church, anywhere open to the east.",
  "sunrise-2": "The hour when the birds wake first and take flight.",
  "sunrise-3": "Morning light spreads behind the empty cross.",
  "birthday-1": "Red balloons floating in the sanctuary. Today is the church's birthday.",
  "birthday-2": "No birthday is complete without a cake.",
  "birthday-3": "After worship, we spread mats in the churchyard.",
  "birthday-4": "When everyone sets out what they brought, it becomes a feast.",
  "pinwheel-1": "A wind you can't see but can feel. The pinwheel turns.",
  "birthday-5": "At sunset, the evening glow settles over the birthday church.",
  "nativity-1": "That night, a baby was born in a stable.",
  "nativity-2": "Under the straw roof, this time we step in instead of the figures.",
  "nativity-3": "A child lingers a long time in front of the baby Jesus.",
  "sukkot-4": "A starry night, sitting in a circle and telling the wilderness story.",
  "sukkot-1": "In the daytime we put up the shelter together and get dinner ready.",
  "sukkot-3": "A table wrapped in green leaves, set with a year's thanks.",
  "sukkot-2": "When the sun goes down, lights come on one by one along the roof.",
  "ganghwa-1": "A cross on the tiled roof, and a sign reading 天主聖殿, 'the holy house of God.'",
  "ganghwa-2": "You come in through a hanok gate at the top of stone steps. Its sign reads 'Ganghwa Anglican Church' in Chinese characters.",
  "ganghwa-3": "Painted eaves, and a cross standing at the very top of the roof.",
  "ganghwa-4": "The grounds follow the shape of a ship, a picture of the ark that saves the world. The church has stood here since 1900.",
  "ganghwa-5": "The stone font is carved with 修己洗心 去惡爲善: 'Cultivate yourself and wash your heart; put away evil and do good.'",
  "ganghwa-6": "Inside, it runs long like a Western church, and the hanok pillars and beams set by palace carpenters are in plain view.",
  "ganghwa-7": "Above the altar hangs 萬有眞原, 'the true source of all things,' a confession that God is the origin of everything.",
  "yanghwajin-1": "The gravestone of Rev. Underwood's wife, carved in Chinese characters with the Korean name Won Du-u.",
  "yanghwajin-2": "In the shade of the trees rest people who loved this land.",
  "yanghwajin-3": "The chapel beside the cemetery, with its tall, narrow stained glass.",
  "cheongna-1": "A missionary house of red brick under a Korean tiled roof, with church spires behind it.",
  "cheongna-2": "Follow the stone path to missionary homes more than a hundred years old.",
  "cheongna-3": "A sunny glassed-in room in the house where a missionary family lived.",
  "cheongna-4": "The March 1st Movement Road by the ivy wall, where students walked to join the 1919 protests.",
  "cheongna-5": "Eunhye ('Grace') Garden, where missionaries and their families rest. Read the names and verses on the stones.",
  "kwon-1": "Mongsil, stepped out of the book, greets you at the door.",
  "kwon-2": "Rubber shoes in front of a small house. The exhibit tells the life of the author, who wrote stories while serving as a church bell-ringer.",
  "kwon-3": "'To every doggy poo in the world, a dandelion seed.' A hall that follows his life.",
  "kwon-4": "Next to the bookshelves there's a space for children to play."
};

/* Lines added after the first translation: home lines for the more traditions, practice-room questions, and place details. */
{
const addTo = (sec, id, o) => Object.assign(FEEL_EN[sec][id] = FEEL_EN[sec][id] || {}, o);

addTo("make", "star", { home: "Hang a star in a window at home too, and each day until Christmas, look at it and pray briefly for someone." });
addTo("make", "manger", { home: "Set out an empty stable at home too, and lay the baby Jesus in it together as a family on Christmas morning." });
addTo("make", "nicholas", { home: "Draw names in the family and do small kindnesses for each other in secret until Christmas." });
addTo("make", "lucia", { home: "On the evening of the shortest day, turn off the lights, keep one small lamp on, and pray together as a family.", q: "I've been feeling down for a long time. Is it because my faith is weak?" });
addTo("make", "vasilopita", { home: "At the first meal of the new year, set aside the first portion and decide together whom to share it with." });
addTo("make", "starsingers", { home: "Put the new year and a one-line blessing on the inside of your front door, and pray for everyone who comes and goes through it." });
addTo("make", "questions", { home: "At dinner, let your child ask one thing they wonder about, and before answering, ask them first, 'What do you think?'" });
addTo("make", "animals", { home: "Say a short prayer of thanks together for your pet or a favorite animal.", q: "My dog died. Did my dog go to heaven?" });
addTo("make", "thanks", { home: "For a week, at every dinner, have each person share one thing they were thankful for that day." });
addTo("make", "pretzel", { home: "Bake or buy pretzels at home, and before eating, fold your arms and say a short prayer.", q: "I prayed every day, but Mom and Dad fought again. Doesn't God listen to my prayers?" });
addTo("make", "palm", { home: "Hang the palm branch by the front door, and during Holy Week read one part of the story of Jesus' last week each day." });
addTo("make", "handwash", { home: "In the evening, wash each other's hands as a family and each share one thing you were thankful for today." });
addTo("make", "garden", { home: "Plant sprouting seeds in a pot and watch them come up together until Easter." });
addTo("make", "pinwheel", { home: "On a windy day, take a walk with the pinwheel and talk about God, who is with us though we can't see him." });
addTo("make", "tongues", { home: "Think of a neighbor from another country, and learn a greeting in their language together as a family.", q: "My best friend is Muslim. Will my friend go to hell?" });
addTo("make", "illum", { home: "Put the verse your child decorated where everyone can see it, and read it aloud together.", q: "Second Samuel and First Chronicles tell the same story with different numbers. So is the Bible wrong?" });
addTo("make", "creation", { home: "Take a walk near home and have each person find one thing God made and take a photo of it.", q: "They say the earth is 4.6 billion years old. So is the Bible wrong about the six days?" });
addTo("make", "treasure", { home: "Bring out one old thing at home (a family Bible, a wedding album) and tell your child its story." });

addTo("places", "ganghwa", {
  feel: "Consecrated in 1900 by Charles John Corfe, the first Anglican bishop in Korea, as the Church of St. Peter and St. Paul. A master carpenter who built royal palaces led the work. Outside it is a traditional Korean hanok; inside it runs long like a Western church. It became a national Historic Site in 2001.",
  kids: "'It looks like a temple, but it's a church!' Find the cross on the tiled roof. The grounds follow the shape of a ship, a picture of the ark that saves the world. Where is the bow? Look for the eight Chinese characters carved on the stone font, too.",
  care: "Avoid times of worship and events, and look around quietly inside. Inside this Anglican church are a cross with the figure of Jesus and statues of saints. If children ask, explain that church buildings look a little different from church to church."
});
addTo("places", "yangnim", { with: "Walk the lanes of Yangnim-dong, where old missionary houses still stand.", care: "This is a cemetery. With young children, talk about death and remembering before you go.", q: "My grandma didn't go to church, and she died. Is she in hell?" });
addTo("places", "macau", { with: "St. Anthony's Church, with the wooden statue of Father Kim Dae-geon, and Camões Garden are within walking distance.", q: "My mom goes to the Catholic church. Does that mean she won't be saved?" });
addTo("places", "colmar", { keep: "The one part of the altarpiece you looked at longest", with: "The 'Little Venice' quarter, with old houses along the canal, is close by.", q: "Why doesn't God heal sick people?" });
addTo("places", "potsdam", { kids: "In front of the painting, find Thomas's finger and the lines on his forehead for yourself.", keep: "A photo of the painting card next to the real painting", with: "Sanssouci Palace and its large park are right there." });
addTo("places", "sagrada", { keep: "A group photo in the light from the colored glass", care: "Construction is still going on, so the areas open to visitors may change." });
}

/* Screen text. Keys are the Korean text exactly as written in feel.html. */
FEEL_EN.ui = {
  "복사했어요. 단톡방이나 문서에 붙여 넣으세요.": "Copied. Paste it into a group chat or a document.",
  "복사할 내용": "Text to copy",
  "자동 복사가 막혀 있어요. 아래 글을 길게 눌러 모두 선택한 뒤 복사해 주세요.": "Automatic copying is blocked. Press and hold the text below, select all, and copy it.",
  "교회의 한 해. 오늘은 {now}, {next}까지 {n}일.": "The church year. Today is {now}; {n} days until {next}.",
  "{name}까지": "Until {name}",
  "{n}일": "{n} days",
  "{name}까지 {n}일 · 지금 준비하면 좋은 장면": "{n} days until {name} · Scenes to prepare now",
  "곧 다가와요 · 온 교회가 함께": "Coming soon · The whole church together",
  "곧 다가와요 · 우리 반에서": "Coming soon · In our class",
  "미리 보는 중": "Previewing",
  "오늘로 돌아가기": "Back to today",
  "지금은": "Now it's",
  "이번 교회력의": "In this church year",
  "{color}의 계절": "The {color} season",
  "눌러서 그림 이야기 보기": "Tap to see the story of the painting",
  "이 그림이 여는 질문": "The question this painting opens",
  "사진 {n}장. 옆으로 넘기거나 사진을 누르면 다음 사진이 나와요.": "{n} photos. Swipe sideways or tap a photo to see the next one.",
  "우리 교회": "Our church",
  "이전 사진": "Previous photo",
  "다음 사진": "Next photo",
  "선생님 준비 노트 보기": "See the teacher's prep notes",
  "{name}에 해 볼 장면": "Scenes to try in {name}",
  "온 교회가 함께": "The whole church together",
  "우리 반에서": "In our class",
  "또 한 점의 그림": "One more painting",
  "그림 이야기 보기": "See the story of the painting",
  "지금": "now",
  "더 알아보기": "Learn more",
  "제단화 펼치기": "Open the altarpiece",
  "열린 날 · 부활": "Open · Resurrection",
  "닫힌 날 · 십자가": "Closed · Crucifixion",
  "이야기": "The story",
  "그림 속에서 찾아보기": "Things to find in the painting",
  "아이에게 물어볼 것": "A question to ask the child",
  "아이가 “{q}” 하고 물으면 · 질문과 대화에서 보기": "If a child asks, “{q}” · Open in Questions & Dialogue",
  "조심할 점": "Take care",
  "선생님이 더 읽을 것": "For teachers to read further",
  "아이에게 보여 주기": "Show it to the children",
  "[교회학교 활동]": "[Sunday school activity]",
  "어디서 온 전통": "Where the tradition comes from",
  "언제": "When",
  "걸리는 시간": "Time needed",
  "준비물": "What you need",
  "순서": "Steps",
  "아이가 가져갈 것": "What the child takes home",
  "담긴 뜻": "What it means",
  "가정에 보내는 한 줄": "A line to send home",
  "조심할 것": "Take care",
  "절기와 그림 · 그림과 질문 노트에서 옮김": "From Seasons & Art · Art & Question Notes",
  "Unsplash 무료 사진": "free photos from Unsplash",
  "AI로 만든 그림": "an AI-generated image",
  "AI 그림": "AI image",
  "위키미디어 공용": "Wikimedia Commons ",
  "저작자와 이용 조건은 링크에서": "see the links for authors and terms of use",
  "사진": "Photos",
  "분위기를 보여 주는 예시예요.": "They are examples to show the feel of the scene.",
  "사진: 한국관광공사(TourAPI·포토코리아, 공공누리). 받은 사진을 자르거나 고치지 않고 크기만 줄여 실었습니다.": "Photos: Korea Tourism Organization (TourAPI and Photo Korea, Korea Open Government License). Not cropped or edited, only resized.",
  "위키미디어 공용 원본": "the original on Wikimedia Commons",
  "사진: Unsplash 무료 사진.": "Photos: free photos from Unsplash.",
  "(저작자와 이용 조건은 링크에서. 크기를 줄여 실었습니다.)": "(See the link for the author and terms of use. Resized for this page.)",
  "선생님 준비 노트": "Teacher's prep notes",
  "다음은 {date}": "next: {date}",
  "시간": "Time",
  "손에 남는 것": "Keepsake",
  "이렇게 해요": "How to do it",
  "우리 교회에서 할 때": "When your church does it",
  "집에서 이어 가기": "Keep it going at home",
  "준비물과 순서 복사": "Copy the supplies and steps",
  "도장 찍었어요": "Stamped",
  "해 봤어요 · 도장 찍기": "We did it · Stamp it",
  "[교회학교 나들이 안내]": "[Sunday school outing]",
  "어디로": "Where",
  "언제:   월   일(   )   시 교회 출발 ·   시 도착 예정": "When: ___ / ___ (___day), leaving church at ___, back around ___",
  "무엇을": "What",
  "준비물: 편한 신발, 물, 간식": "What to bring: comfortable shoes, water, snacks",
  "관람 정보": "Visiting info",
  "보호자 연락처를 꼭 알려 주세요.": "Please be sure to give us a guardian's phone number.",
  "사진은 보호자께서 동의하신 아이만 찍어 나눕니다.": "We only take and share photos of children whose guardians have agreed.",
  "문의: 담당 선생님 (                )": "Questions: teacher in charge (                )",
  "아이들이 좋아할 것": "What children will love",
  "가는 법": "Getting there",
  "함께 들를 곳": "Nearby",
  "손에 남길 것": "Something to take home",
  "단체로 갈 때": "When going as a group",
  "보호자 안내문 복사": "Copy the note for guardians",
  "다녀왔어요 · 도장 찍기": "We went · Stamp it",
  "우리 교회 사진": "Our church photos",
  "이 브라우저에서는 사진을 저장할 수 없어요. 다른 브라우저로 열거나 사생활 보호 모드를 꺼 주세요.": "This browser can't save photos. Open the page in another browser, or turn off private browsing.",
  "우리 교회 사진이 예시 사진 대신 보여요. 사진은 이 기기의 이 브라우저에만 저장돼요.": "Your church's photos are shown instead of the example photos. They are saved only in this browser on this device.",
  "행사를 마치고 우리 교회 사진을 넣으면 예시 사진 대신 보여요. 사진은 이 기기의 이 브라우저에만 저장되고, 어디에도 올라가지 않아요.": "After your event, add your church's photos and they'll appear instead of the example photos. They are saved only in this browser on this device and are never uploaded anywhere.",
  "사진 아래 한 줄 (선택)": "A line under the photo (optional)",
  "사진 아래 한 줄": "A line under the photo",
  "앞으로": "Move up",
  "다른 사진으로 바꾸기": "Replace with another photo",
  "지우기": "Delete",
  "예시 사진도 함께 보기": "Also show the example photos",
  "아이 얼굴이 나온 사진인가요?": "Does the photo show a child's face?",
  "보호자에게 동의를 받은 사진만 넣어 주세요. 만 14세 미만 아이의 사진은 보호자 동의가 꼭 필요해요.": "Please add only photos that guardians have agreed to. Photos of children under 14 always need a guardian's consent.",
  "확인했어요 · 사진 고르기": "Checked · Choose photos",
  "취소": "Cancel",
  "사진 더 넣기": "Add more photos",
  "우리 교회 사진 넣기": "Add our church's photos",
  "행사를 마친 뒤, 장면이나 장소의 선생님 준비 노트에서 예시 사진을 우리 교회 사진으로 바꿀 수 있어요. 사진은 이 기기의 이 브라우저에만 저장되고, 다른 사람에게는 보이지 않아요.": "After an event, you can replace the example photos with your church's own in the teacher's prep notes for any scene or place. Photos are saved only in this browser on this device, and no one else can see them.",
  "지금 이 기기에 우리 교회 사진 {n}장이 있어요.": "Church photos on this device: {n}.",
  "아직 넣은 사진이 없어요.": "No photos added yet.",
  "다른 선생님과 나누려면 '사진 묶음 내보내기'로 파일을 만들어 보내고, 받은 분은 '사진 묶음 가져오기'를 누르면 돼요. 아이 얼굴이 나온 사진 묶음은 보호자 동의를 받은 분들끼리만 나눠 주세요.": "To share with other teachers, use 'Export photo bundle' to make a file and send it; they press 'Import photo bundle.' If a bundle shows children's faces, share it only within what the guardians agreed to.",
  "사진 묶음 내보내기": "Export photo bundle",
  "사진 묶음 가져오기": "Import photo bundle",
  "우리 교회 사진 모두 지우기": "Delete all our church photos",
  "사진을 넣는 중이에요…": "Adding photos…",
  "사진을 바꿨어요.": "Photo replaced.",
  "사진 {n}장을 넣었어요.": "Photos added: {n}.",
  "사진을 넣지 못했어요. JPG나 PNG 사진으로 다시 해 보세요.": "Couldn't add the photo. Please try again with a JPG or PNG.",
  "사진 묶음 파일을 만들었어요. 다른 선생님께 보내 주세요.": "Photo bundle created. Send it to the other teachers.",
  "사진 묶음 파일을 만들지 못했어요.": "Couldn't create the photo bundle.",
  "사진 {n}장을 가져왔어요.": "Photos imported: {n}.",
  "새로 가져올 사진이 없어요.": "No new photos to import.",
  "사진 묶음 파일을 읽지 못했어요.": "Couldn't read the photo bundle.",
  "한 줄을 저장했어요.": "Line saved.",
  "한 번 더 누르면 지워져요": "Press again to delete",
  "사진을 지웠어요.": "Photo deleted.",
  "한 번 더 누르면 모두 지워져요": "Press again to delete them all",
  "우리 교회 사진을 모두 지웠어요.": "All church photos deleted.",
  "닫기": "Close",
  "열린 날": "Open",
  "닫힌 날": "Closed",
  "이전": "Previous",
  "처음으로": "Start over",
  "다음 질문": "Next question",
  "우리 반 순례 수첩": "Our class pilgrim stamp book",
  "이름": "Name",
  "교회": "Church",
  "날짜": "Date",
  "순례 수첩에 도장을 찍었어요.": "Stamped in the pilgrim stamp book.",
  "도장 모두 지우기": "Clear all stamps",
  "도장을 모두 지웠어요.": "All stamps cleared.",
  "글자 작게": "Smaller text",
  "글자 크게": "Larger text",
  "펼치기": "Show",
  "접기": "Hide",
  "그림과 질문 노트": "Art & Question Notes",
  "질문과 대화": "Questions & Dialogue",
  "절기와 그림": "Seasons & Art",
  "절기와 그림 · 그림과 질문 노트": "Seasons & Art · Art & Question Notes",
  "탭 고르기": "Choose a section",
  "온 교회가 함께하는 장면 하나, 우리 반에서 해 볼 것 하나. 사진은 옆으로 넘겨 보고, 글을 누르면 선생님 준비 노트가 열려요. 노트에서 예시 사진을 우리 교회 사진으로 바꿀 수 있어요.": "One scene for the whole church, one thing to try in your class. Swipe through the photos, and tap the text to open the teacher's prep notes. In the notes you can replace the example photos with your church's own.",
  "교회의 한 해": "The church year",
  "절기마다 방의 색과 장면이 바뀝니다. 눌러서 미리 보세요. 교회력을 따로 지키지 않는 교회라면 성탄, 부활, 추수감사 장면부터 시작해도 충분해요.": "The colors and scenes change with each season. Tap to preview. If your church doesn't follow the church year, starting with Christmas, Easter, and Thanksgiving is plenty.",
  "함께 가 볼 곳": "Places to visit together",
  "반 아이들과 하루 다녀오기 좋은 곳. 다녀오면 수첩에 도장을 찍어 주세요.": "Good places for a day out with your class. When you come back, add a stamp to the stamp book.",
  "더 많은 곳": "More places",
  "더 많은 전통과 활동": "More traditions and activities",
  "정교회, 가톨릭, 루터교, 유대 전통에도 아름다운 것이 많아요. 흉내 내기보다 \"이런 이야기가 있대\" 하고 들려주는 데서 시작하세요. 우리 교회에서 해도 될지는 목사님과 먼저 이야기해 보세요.": "The Orthodox, Catholic, Lutheran, and Jewish traditions hold many beautiful things too. Rather than imitating them, start by telling them as \"Here's a story people tell.\" Talk with your pastor first about whether to do them in your church.",
  "아이가 “엄마는 성당에 다니세요. 그럼 엄마는 구원 못 받아요?” 하고 물으면 · 질문과 대화에서 보기": "If a child asks, “My mom goes to the Catholic church. Does that mean she won't be saved?” · Open in Questions & Dialogue",
  "절기마다 해 본 것, 다녀온 곳마다 도장 하나. 한 해가 끝나면 아이 손에 한 해의 기억이 남습니다. 눌러서 도장을 찍어 보세요. 이 기기에만 저장됩니다.": "One stamp for each thing you tried in a season and each place you visited. At the end of the year, the child holds a year of memories. Tap to stamp. Saved only on this device.",
  "수첩 인쇄하기": "Print the stamp book",
  "이 노트의 약속": "Notes & Promises",
  "그림은 창문입니다. 예배의 대상이 아니라 이야기를 여는 창으로 보여 줍니다.": "Paintings are windows. We show them not as objects of worship but as windows that open a story.",
  "전통마다 어디서 왔는지 밝히고, 신앙의 무엇을 보여 주는지 한 줄을 붙입니다.": "For every tradition, we say where it comes from and add one line on what it shows about faith.",
  "활동마다 아이 손에 남는 것이 하나씩 있습니다.": "Every activity leaves something in the child's hands.",
  "구약의 절기나 다른 교회의 전통은 이야기로 배웁니다. 지켜야 구원받는 규칙으로 가르치지 않습니다.": "We learn Old Testament feasts and other churches' traditions as stories. We never teach them as rules to keep in order to be saved.",
  "교회마다 절기의 이름과 색이 조금씩 다릅니다. 우리 교회 방식이 먼저입니다.": "Churches name and color the seasons a little differently. Your church's way comes first.",
  "<b style=\"color:var(--practice)\">두 탭은 한 쌍입니다.</b> 아름다운 경험은 질문을 열고, ‘질문과 대화’는 그 질문을 정직하게 받는 법을 돕습니다.": "<b style=\"color:var(--practice)\">The two tabs belong together.</b> Art and seasons open questions, and ‘Questions & Dialogue’ helps keep those conversations honest and open.",
  "어려운 질문을 만났을 때 · 질문과 대화 열기": "When a hard question comes up · Open Questions & Dialogue",
  "이 노트는 그림과 질문으로 대화의 물꼬를 트는 작은 참고 자료이며, 신앙 지도의 중심과 기준은 언제나 각 교회의 목회자와 공동체에 있습니다.": "These notes are a small reference to help start conversations through art and questions; the heart and standard of faith guidance always rest with each church's pastor and community.",
  "<b>감수 전 체험판입니다.</b> 이야기와 해설은 전문가 검토 전이에요. 교회에서 쓰기 전에 목사님과 함께 살펴봐 주세요.": "<b>This is a trial version, not yet reviewed.</b> The stories and notes haven't been checked by experts yet. Please look them over with your pastor before using them at church.",
  "그림은 모두 저작권이 끝난 작품입니다. 장면 사진은 Unsplash 무료 사진과 위키미디어 공용 사진으로, 분위기를 보여 주는 예시일 뿐 우리 교회 행사 사진이 아닙니다. 장소 사진은 한국관광공사(공공누리)와 위키미디어 공용 사진입니다. 위키미디어 공용 사진의 저작자와 이용 조건은 각 사진 아래 출처 링크에서 볼 수 있습니다.": "All the paintings are out of copyright. Scene photos are free photos from Unsplash and Wikimedia Commons; they only show the feel of a scene and are not photos of our church's events. Place photos come from the Korea Tourism Organization (Korea Open Government License) and Wikimedia Commons. For Wikimedia Commons photos, the source link under each photo gives the author and terms of use.",
  "방 고르기": "Choose a room",
  "보호자 동의서에 행선지, 시간, 연락처, 사진 촬영 여부를 적어 받습니다.": "Get a guardian consent form listing the destination, times, phone numbers, and whether photos will be taken.",
  "어른 두 명 이상이 함께 다니고, 아이와 어른이 단둘이 떨어지지 않게 합니다.": "Go with at least two adults, and never leave a child alone with just one adult.",
  "관람 시간은 바뀔 수 있어요. 떠나기 전에 전화로 한 번 더 확인합니다.": "Visiting hours can change. Call once more before you leave.",
  "돌아와서 가장 기억에 남은 것 한 가지씩 나눕니다.": "When you come back, have everyone share the one thing they remember most.",
  "주현절 후": "After Epiphany",
  "성령강림절 후": "After Pentecost",
  "마시멜로 크리스팅글": "Christingle with marshmallows",
  "상자에 담긴 크리스팅글": "Christingles in a box",
  "한국관광공사 정보(K-Trip Tips)": "Korea Tourism Organization info (K-Trip Tips, in Korean)",
  "위키백과: St. Nicholas Cathedral (Seoul)": "Wikipedia: St. Nicholas Cathedral (Seoul)",
  "아주경제: 머슴에게 무릎 꿇은 조덕삼": "Aju Business Daily: Jo Deok-sam, who knelt before his servant (Korean)",
  "서울신문: 마카오, 성 안토니오와 동서양의 조우": "Seoul Shinmun: Macau, St. Anthony, and East meets West (Korean)",
  "Catalan News: 172.5m에 이른 사그라다 파밀리아": "Catalan News: Sagrada Família reaches 172.5 m"
};

Object.assign(FEEL_EN.captions, {
  "jeongdong-1": "Jeongdong-gil runs along Deoksugung Palace's stone wall. In autumn, ginkgo leaves turn it yellow.",
  "jeongdong-2": "The Jeongdong-gil sign. This road leads to the red-brick chapel and Pai Chai Hakdang.",
  "macau-1": "St. Paul's lost everything but its front wall to a fire in 1835. Today it is the best-known sight in Macau.",
  "macau-2": "Climb the wide stone steps, and the facade stands alone against the sky.",
  "macau-3": "Up close, the stone is full of carvings, where the skills of East and West come together.",
  "macau-4": "From above you can see that only one wall is left. Beyond it lie Macau's old town and the sea.",
  "colmar-1": "'Little Venice,' with colorful houses along the canal, in Colmar's old town.",
  "colmar-2": "You can even ride a small boat along the canal.",
  "colmar-3": "Half-timbered houses of Alsace. The Unterlinden Museum, home of the Isenheim Altarpiece, is in this old town.",
  "colmar-4": "Stroll slowly down an old street lined with shops under the arches.",
  "potsdam-1": "Sanssouci, the yellow palace on the hill. Its name is French for 'without worries.'",
  "potsdam-2": "Climb the vineyard terraces to the palace. The Picture Gallery with 'The Incredulity of Saint Thomas' is right next to it.",
  "potsdam-3": "At the western end of the large park stands the red New Palace.",
  "potsdam-4": "Arches and flower beds go on all through the park. Allow a whole day to walk it.",
  "jeongdong-3": "A long ginkgo-lined road beside the stone wall, good for walking slowly and talking.",
  "geumsan-1": "An L-shaped hanok chapel, built in the days when men and women sat apart.",
  "geumsan-2": "A wooden bell tower and a cross in the yard, with the new church beside the old chapel.",
  "geumsan-3": "Inside the old chapel, Bibles and records from those days lie under the heavy beams.",
  "geumsan-4": "Three faces on the wall. The story of the people who built this church lives on here.",
  "yangnim-1": "A hill where the missionaries who brought the gospel to Gwangju and South Jeolla rest.",
  "yangnim-2": "Missionary Owen's gravestone, carved 吳牧師 ('Pastor O'), and the gravestone of Eugene Bell.",
  "yangnim-3": "A memorial wall carved with years and faces. You can walk along the history of the mission here.",
  "yangnim-4": "A gravestone carved with words from Psalm 116: God counts the death of his faithful people as precious.",
  "yangnim-5": "A round memorial space in the woods. Sit on a bench and rest for a while.",
  "yangnim-6": "Brick houses where missionaries once lived still stand in the old village near the cemetery."
});

Object.assign(FEEL_EN.captions, {
  "star-1": "A Herrnhut star, its points reaching out in every direction. This Advent star began in the Moravian church.",
  "star-2": "A paper star hung in a window. When the light shines through, it glows softly through the paper.",
  "star-3": "Remembering the star of Bethlehem that led the wise men, we put a star on top of the Christmas tree too.",
  "manger-1": "A lit stable on Christmas night. The waiting, filled one piece at a time, is complete.",
  "manger-2": "Sheep, a shepherd, and the little family in the stable. The closer you look, the more of the story you see.",
  "manger-3": "In the south of France, the whole village, even the baker, comes to the manger as little figures.",
  "manger-4": "A nativity scene with colored lights and a flock of sheep. Every home and every church makes it a little differently.",
  "handwash-1": "Hands full of water. Pour it slowly over your partner's hands.",
  "sagrada-1": "The Sagrada Família reflected in a pond. Building began in 1882, and it is still going on.",
  "sagrada-2": "People from all over the world tip their heads back to look up.",
  "sagrada-3": "The Passion facade on the west side. The story of Jesus on the cross is carved in the stone.",
  "sagrada-4": "At sunset, evening light pours over the Passion facade."
});
Object.assign(FEEL_EN.captions, {
  "eggs-5": "Eggs dyed red, as in the Orthodox Church. Tap them together and share the Easter greeting.",
  "eggs-6": "Hide eggs all through the grass,",
  "eggs-7": "and children with baskets set out to find them.",
  "handwash-2": "Water runs between the fingers. Everyone grows quiet while washing each other's hands.",
  "tongues-1": "Spin the globe and choose which language to read 'God loves you' in.",
  "tongues-2": "Found it! Now say hello in that country's language.",
  "tongues-3": "On each country on the map, write 'I love you' in its own language."
});
Object.assign(FEEL_EN.captions, {
  "thanks-1": "A basket filled with what we received this year.",
  "thanks-2": "One piece of fruit for each thing we're thankful for. Little by little, the basket fills.",
  "thanks-3": "After worship, we share the fruit from the basket with our neighbors.",
  "illum-1": "A page from an old handwritten service book. The first letter is touched with gold.",
  "illum-2": "Each chapter's first letter is large and red, so you can see at a glance where a new story begins.",
  "illum-3": "Before printing presses, every single book was copied by hand.",
  "illum-4": "One letter at a time with a quill. Let's carefully write out a favorite verse, too.",
  "treasure-1": "The Bible on the lectern and the communion plates. What words are carved on your church's communion table?",
  "treasure-2": "Silver communion plates and a cup with their lids on. How many communions have they served?",
  "treasure-3": "On a cup used for many years, every scratch has a story.",
  "treasure-4": "Even a candlestick at the front has a story of who gave it and when. Ask your pastor.",
  "treasure-5": "Hands filling the little cups one by one. Listen to the stories of the people who serve where no one sees."
});
Object.assign(FEEL_EN.captions, {
  "creation-1": "On a carpet of leaves, each child picks a favorite.",
  "creation-2": "Branches of red maple. Who painted such beautiful colors?",
  "creation-3": "Look up and you see sky and trees; look down and you see fallen leaves.",
  "creation-4": "The slower you walk, the more you see.",
  "pretzel-1": "Look at the middle. Can you see arms folded across the chest?",
  "pretzel-2": "Pretzels baked at home. It's okay if the shape is a little crooked.",
  "pretzel-3": "Bake a basketful and share them with neighbors.",
  "palm-1": "A procession in costume, carrying palm branches, just like the day Jesus entered Jerusalem.",
  "palm-2": "A palm branch on a pew. It's the first day of Holy Week.",
  "palm-3": "A cross folded from a palm leaf. 'Hosanna' means 'Save us now.'",
  "palm-4": "In northern countries where palms don't grow, people carry pussy willow branches instead."
});

/* 11월 14일 추가: 새 사진 이야기, '우리 교회식으로 빌려 오기', 취향 칩과 한 해 계획표 */
FEEL_EN.wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

Object.assign(FEEL_EN.captions, {
  "vasilopita-1": "A vasilopita coated in chocolate, with the year's number in colored candies. Every home's looks a little different.",
  "vasilopita-2": "A vasilopita marked '2016 Wikipedia School.' In Greece, schools, workplaces, and clubs cut a New Year's bread together.",
  "vasilopita-3": "Coins baked into the bread. We use a star sticker under a plate instead, so no one can choke.",
  "vasilopita-5": "Grandpa traces a cross over the bread with the tip of the knife, then cuts it. The first piece is for Jesus.",
  "vasilopita-6": "A star under the plate! Everyone claps together.",
  "lucia-1": "A church in Sweden. Children in white sing as they follow Lucia in her crown of candles.",
  "lucia-2": "In a darkened hall, a procession carrying candles walks slowly in.",
  "lucia-3": "White robes with red sashes, a small light in every hand. A little one stands with them too.",
  "lucia-4": "In front of a packed church, children in white hold candles and sing.",
  "lucia-5": "Lussekatter, buns baked golden with saffron. After the procession, everyone shares them.",
  "nicholas-1": "A Christmas stamp from Ukraine (2006). Saint Nicholas, carrying a sack of gifts, flies to the singing children.",
  "nicholas-2": "Sinterklaas in the Netherlands. They say Nicholas, in his bishop's hat, brings gifts on the night of December 5.",
  "nicholas-3": "This story crossed the sea to America and later became Santa Claus.",
  "nicholas-4": "A small hand-painted ornament. A secret gift can be this small and still be enough.",
  "starsingers-1": "Pymonenko's painting 'Koliadky' (1880s). Children carrying a star come into a home to sing Christmas carols.",
  "starsingers-2": "A Christmas stamp from Moldova (1996). Children going out to sing, carrying a big star.",
  "animals-1": "The sanctuary is busy with families who came with their dogs.",
  "animals-2": "A dog waits in the aisle between the pews. Its name will be called soon.",
  "animals-3": "Chairs set in a circle outside, and a gentle pat to say hello to each animal.",
  "animals-4": "Friends of every size and shape, all in a row. God made every one of them.",
  "animals-5": "Children without a pet can bring a favorite stuffed animal or a drawing.",
  "questions-1": "Hand up! There's something to ask.",
  "questions-2": "Every question matters. Start with the youngest child's question.",
  "questions-3": "Questions begin with looking closely."
});

FEEL_EN.borrow = {
  nicholas: ["Secret Angel Sunday", "Love that gives quietly without drawing attention to itself. Jesus taught that when we give, our left hand shouldn't know what our right hand is doing.", "Keeping it as a saint's day, dressing up in a bishop's robes, the Santa story that only good children get presents", "On the first Sunday of Advent, draw names, and until Christmas give the friend you drew secret notes of encouragement and small snacks. On Christmas Sunday, reveal your 'secret angels,' and introduce Nicholas briefly as an early church leader whose story became the root of Santa."],
  lucia: ["Light Service on the Longest Night", "The light that comes when the darkness is longest. John's Gospel introduces Jesus as the light that shines in the darkness.", "Keeping it as a saint's day, crowns of candles worn on the head, choosing just one child to be Lucia", "On an evening near the winter solstice, children walk into the darkened sanctuary carrying LED candles and singing songs about light. Everyone becomes a light-bearer, and afterward you share yellow buns or tangerines."],
  vasilopita: ["First Bread of the New Year", "Giving the first share of the new year to your neighbors first", "The idea that finding the coin brings good luck for the year (it can look like a game of wishing for fortune), coins baked into the bread", "At snack time on the first Sunday of the year, break off the first piece of a big loaf for your neighbors and put it in a basket. The child who finds the star sticker under a plate becomes the 'sharing messenger' who takes the basket to an elder."],
  starsingers: ["Children's New Year Visit Songs", "Footsteps that carry good news to neighbors, and children helping other children", "Writing on doorframes in chalk (it can look like a charm), going house to house collecting money", "When the church makes its New Year home visits, children come along with paper stars and offer a song and a handwritten blessing card with a Bible verse. Instead of collecting offerings, decide together where to send the pocket money the children have saved."],
  questions: ["The Question Table", "The wisdom of treating questions as doors that open a story, not things to shut down", "Reenacting the Passover meal (seder), calling the event 'Passover,' setting out Jewish foods", "At snack time during Holy Week, start with 'Why is today special?' and tell the story of the Last Supper. Each child writes one question on a card, and before answering, the teacher first asks, 'What do you think?'"],
  animals: ["Thanks for Living Things Sunday", "The confession that every living thing God made is precious", "Keeping it as the feast day of a saint (Francis of Assisi), a blessing ritual for the animals themselves", "On a Sunday in autumn, children bring photos of their pets or favorite animals to introduce, and together you thank God, who made all living things. Listen, too, to children whose pets have died."],
  martin: ["Lantern Walk of Sharing", "Like the story of the cloak cut in half: sharing lights up the darkness", "Keeping it as a saint's day", "On a November evening, walk around the church with handmade lanterns, then deliver the winter clothes you collected. Add the story of Martin Luther, who was baptized on this day and named after the saint, and it connects to Reformation Sunday."],
  manger: ["Filling the Empty Manger", "Waiting for the baby Jesus by filling the empty space week by week", "A baby Jesus figure (some churches don't make images of Christ)", "Set out an empty manger on the first Sunday of Advent, and each week add straw, sheep, and shepherds. On Christmas morning, in the baby Jesus' place you can lay a card with the words that a Savior has been born, or a small light, instead of a figure."],
  honey: ["The Day the Word Is Sweet", "The memory that the first step of learning God's word is sweet. The Psalms sing that God's word is sweeter than honey.", "Copying a Jewish ritual as it is", "On the first Sunday of a new school term, each child gets a card with the first Bible verse to memorize and tastes a drop of honey on its first letter, along with the psalm that calls God's word sweeter than honey."],
  alleluia: ["The Alleluia Box", "The restraint of Lent and the joy that bursts out on Easter morning", "The liturgical rule of leaving 'alleluia' out of worship during Lent", "On the Sunday before Lent, children put the 'Alleluia' banners they decorated into a box and keep it in the classroom. On Easter morning, open the box and shout together. Keep your order of worship the way your church does it."],
  sukkot: ["Thanksgiving Shelter Camp", "Thanks to God, who was with his people even in the wilderness", "The name of the Feast of Tabernacles and the idea of keeping the feast", "Around Thanksgiving, build a shelter in the churchyard, eat dinner in it, and share the year's thanks. Talk together, too, about how the Old Testament feasts are shadows that point to Christ."]
};

Object.assign(FEEL_EN.ui, {
  "만들기·공예": "Crafts",
  "굽기·음식": "Baking & food",
  "노래·소리": "Songs & sound",
  "나들이·자연": "Outings & nature",
  "나눔·섬김": "Sharing & serving",
  "말씀·이야기": "Word & story",
  "온 교회": "Whole church",
  "우리 반": "Our class",
  "{name}에서 빌려 옴": "borrowed from {name}",
  "전체": "All",
  "{taste} {n}가지 보기": "See {n}: {taste}",
  "행사 {n}가지 모두 보기": "See all {n} activities",
  "이번 달 교회 행사": "This month at church",
  "다가오는 교회 행사": "Coming up at church",
  "{month}에 {n}가지": "{n} in {month}",
  "{month}부터": "From {month}",
  "날짜가 가까운 것부터 모았어요. 사진이나 제목을 누르면 선생님 준비 노트가 열리고, ＋ 계획을 누르면 우리 교회 한 해 계획표에 담겨요.": "Nearest dates first. Tap a photo or a title to open the teacher's prep notes, and tap ＋ Plan to add it to your church's year plan.",
  "준비 노트 열기": "Open the prep notes",
  "{n}번째 사진 보기": "Show photo {n}",
  "{month}에 {n}가지 더": "{n} more in {month}",
  "그다음 행사": "After that",
  "＋ 계획으로 고른 행사는 한 해 계획표에 날짜순으로 모여요.": "Activities you add with ＋ Plan line up by date in your year plan.",
  "한 해 행사 {n}가지 더 보기": "See all {n} activities of the year",
  "절기와 그림으로": "Back to Seasons & Art",
  "한 해 교회 행사 · {n}가지": "The church year · {n} activities",
  "한 해, 교회에서 함께할 일": "A year of things to do together at church",
  "만들기, 굽기, 노래, 나들이… 좋아하는 것부터 골라 보세요. ＋ 계획을 누르면 계획표에 날짜순으로 모여요. 다른 나라 교회의 전통은 그대로 따라 하기보다 뜻을 빌려 오세요. 그런 활동에는 '우리 교회식'이 함께 적혀 있어요.": "Crafts, baking, songs, outings… start with what you love. Tap ＋ Plan and it lines up by date in your plan. Borrow the meaning of other churches' traditions rather than copying them; those activities come with 'our church's way' written beside them.",
  "아직 고른 행사가 없어요. 행사마다 ＋ 계획을 누르거나, 묶음으로 시작해 보세요.": "Nothing chosen yet. Tap ＋ Plan on any activity, or start with a set.",
  "한 해 교회 행사 · 그림과 질문 노트": "The church year · Art & Question Notes",
  "달 바로 가기": "Jump to a month",
  "지난 행사": "Already past",
  "국내": "Korea",
  "해외": "Overseas",
  "국내 {a}곳, 해외 {b}곳이에요. 사진이나 이름을 누르면 선생님 준비 노트가 열려요.": "{a} places in Korea and {b} overseas. Tap a photo or a name to open the teacher's prep notes.",
  "국내 {n}곳 더": "{n} more in Korea",
  "해외 {n}곳 더": "{n} more overseas",
  "언제든": "Anytime",
  "우리 교회식 '{as}'": "our church's way: '{as}'",
  "{name} 계획표에서 빼기": "Remove {name} from the plan",
  "{name} 계획표에 넣기": "Add {name} to the plan",
  "✓ 넣음": "✓ Added",
  "＋ 계획": "＋ Plan",
  "우리 교회 한 해 계획표": "Our church's year plan",
  "{n}개": "{n} chosen",
  "빼기": "Remove",
  "고른 행사는 이 기기에만 저장돼요. 계획표를 복사해 교사 회의 자료나 단톡방에 붙여 넣으세요.": "Your picks are saved only on this device. Copy the plan and paste it into your teachers' meeting notes or group chat.",
  "계획표 복사": "Copy the plan",
  "모두 빼기": "Remove all",
  "아직 고른 행사가 없어요. 위 목록에서 ＋를 누르거나, 묶음으로 시작해 보세요.": "Nothing chosen yet. Tap ＋ in the list above, or start with a set.",
  "교회력 장면 12가지": "The 12 church-year scenes",
  "성탄·부활·추수감사 5가지": "5 for Christmas, Easter & Thanksgiving",
  "[우리 교회 한 해 행사 계획]": "[Our church's year of events]",
  "다른 나라 교회의 전통은 뜻을 빌려 우리 교회에 맞게 바꿔 하세요.": "For traditions from churches in other countries, borrow the meaning and adapt it to fit your church.",
  "우리 교회식으로": "Our church's way",
  "가져올 것": "Keep",
  "덜어 낼 것": "Leave out",
  "이렇게": "Try this",
  "퍼블릭 도메인": "public domain",
  "크기를 줄여 실었어요.": "Shown at reduced size.",
  "분위기를 보여 주는 예시 사진이에요. 그대로 따라 하기보다 아래 '우리 교회식으로 빌려 오기'를 참고하세요.": "These example photos show the mood. Rather than copying them as they are, see 'Borrow it for your church' below.",
  "우리 교회식으로 빌려 오기": "Borrow it for your church",
  "계획표에 넣었어요 · 빼기": "In the plan · Remove",
  "＋ 한 해 계획표에 넣기": "＋ Add to the year plan",
  "계획표에 넣었어요.": "Added to the plan.",
  "계획표에서 뺐어요.": "Removed from the plan.",
  "계획표를 비웠어요.": "The plan is now empty.",
  "한 번 더 누르면 모두 빠져요": "Tap again to remove all",
  "취향대로 고르는 한 해 행사": "A Year of Activities, Chosen Your Way",
  "만들기, 굽기, 노래, 나들이… 좋아하는 것부터 골라 보세요. ＋를 누르면 아래 계획표에 날짜순으로 모여요. 다른 나라 교회의 전통은 그대로 따라 하기보다 뜻을 빌려 오세요. 그런 활동의 노트에는 '우리 교회식으로 빌려 오기'가 있어요.": "Crafts, baking, singing, outings… start with what you love. Tap ＋ and your picks gather in date order in the plan below. For traditions from churches in other countries, borrow the meaning rather than copying them as they are. Notes for those activities include a 'Borrow it for your church' section.",
  "취향으로 고르기": "Choose by what you love",
  "우크라이나 성탄 우표": "Christmas stamp of Ukraine",
  "신터클라스": "Sinterklaas",
  "스웨덴 교회의 루치아 축제": "Lucia in a Swedish church",
  "루치아 행렬": "Lucia procession",
  "빈의 루치아 축제": "Lucia in Vienna",
  "보리홀름 교회의 루치아 축제": "Lucia in Borgholm church",
  "루세카트 빵": "Lussekatter",
  "초콜릿 바실로피타": "Chocolate vasilopita",
  "위키백과 학교의 바실로피타": "Wikipedia School vasilopita",
  "빵에 넣는 동전": "Coins for the bread",
  "피모넨코 「콜랴드키」": "Pymonenko, 'Koliadky'",
  "몰도바 성탄 우표": "Christmas stamp of Moldova"
});

/* 11월 15일 추가: 아몬드 바실로피타, 서울 성 니콜라스 대성당 사진 */
Object.assign(FEEL_EN.captions, {
  "vasilopita-4": "A vasilopita decorated with almonds. It's baked at home and cut together as the new year begins.",
  "stnicholas-1": "A large chandelier hangs beneath the dome, and at the front stands a wall filled with icons, called the iconostasis.",
  "stnicholas-2": "Paintings fill the walls. At the very top is the scene of Jesus' birth. In this church, you read Bible stories in pictures.",
  "stnicholas-3": "A golden mosaic above the door. It says 'Saint Nicholas' in Greek and in Korean. The Santa Claus story began with him, too.",
  "stnicholas-4": "At the end of the courtyard, beyond the trees, you can see a green dome and a cross."
});

Object.assign(FEEL_EN.ui, {
  "아몬드 바실로피타": "Almond vasilopita",
  "성 니콜라스 대성당 안": "Inside St. Nicholas Cathedral",
  "벽을 채운 그림": "Painted walls",
  "성 니콜라스 모자이크": "St. Nicholas mosaic",
  "마당과 둥근 지붕": "Courtyard and dome",
  "크게 보기": "Expand",
  "작게 보기": "Shrink"
});

/* 11월 15일 더한 장면·장소 사진(Unsplash)과 바꾼 사진의 영어 설명 */
Object.assign(FEEL_EN.captions, {
  "christingle-5": "In the dark sanctuary, a small flame is lit on the orange in someone's palm.",
  "christingle-6": "When the lights go out, small lights rise all through the sanctuary.",
  "christingle-7": "When the small lights gather, the sanctuary grows bright. Beyond them, you can see the cross.",
  "wreath-4": "On a blue evening, once the candles are lit, the waiting feels warm too.",
  "wreath-5": "Purple candles are lit. Purple is the color of Advent, a season of waiting and getting ready.",
  "wreath-6": "Put a wreath of pinecones and ribbons on the table at home, too. For now, all four candles are still unlit.",
  "starsingers-3": "Children in traditional dress sing Christmas songs. Can you see the star hanging behind them?",
  "carol-5": "In the cold early morning, a small lantern in hand lights up a face.",
  "carol-6": "Each holding a songbook, they sing with one voice.",
  "carol-7": "Early on Christmas morning, a single star hangs above the church outlined in lights.",
  "sunrise-4": "We spread out blankets on the hill and sit together, waiting for the sun.",
  "sunrise-5": "The first rays spread over the ridge.",
  "sunrise-6": "The sun rises at the edge of the fields. That morning, the tomb was empty.",
  "eggs-8": "Each holds an egg and taps. 'Christ is risen!' 'He is risen indeed!'",
  "lantern-4": "On a cloudy evening, lanterns gather one by one in the field. Now we walk together, singing.",
  "sukkot-5": "Tables joined end to end, and everyone sits together. It's an evening for sharing the year's harvest.",
  "sukkot-6": "A campfire burns in a yard strung with lights. Benches are set out for everyone to gather.",
  "sukkot-7": "Late at night, the sky fills with stars. Were the stars Abraham counted like these?",
  "lentbox-4": "On a day we buy one less snack, the leftover coins go into the jar.",
  "lentbox-5": "We hold out the jar we filled little by little. What we set aside goes to our neighbors.",
  "lentbox-6": "Pour out the jar and count it together. Then decide together who to share it with.",
  "birthday-1": "A cross on the sanctuary wall, washed in red light. Today is the church's birthday.",
  "birthday-6": "Remembering the day the Holy Spirit came, the whole church sings praise together.",
  "star-4": "A Herrnhut star glowing red and yellow. It has twenty-five points.",
  "star-5": "Hang several white paper stars in the window, and people walking by at night can see them too.",
  "star-6": "Rows of star lanterns strung overhead. The darker it gets, the brighter they glow.",
  "star-7": "A single star hung at sunset. Did the wise men set out following a star like this?",
  "manger-5": "An angel, a shepherd, even the ox and the sheep. Everyone is looking at the baby in the manger.",
  "manger-6": "Inside a stable built of wood, Mary and Joseph gaze at the baby beneath a lantern.",
  "manger-7": "A large nativity scene set among Christmas trees. Visitors from far away kneel before the baby.",
  "handwash-3": "You can even hear the water falling into your palms.",
  "handwash-4": "As Jesus washed his disciples' feet, we serve one another too.",
  "thanks-4": "Fruit gathered under the sun. One basket holds a year of hard work and grace.",
  "thanks-5": "A basket full of red apples. On each one, we attach a note about something we're thankful for.",
  "thanks-6": "A basket of pears beside sunflowers. Autumn has come into the basket.",
  "thanks-7": "Two small pumpkins and a simple basket. A thankful heart matters more than size.",
  "illum-5": "An old book written by hand, page by page. Every stroke of the pen still shows the care.",
  "treasure-6": "A golden cup and a bread plate beside an open Bible. Look closely at the communion table, and you'll notice things you never saw before.",
  "treasure-7": "A white cloth laid over an engraved silver cup. The embroidery on the cloth has meaning, too.",
  "creation-5": "Crunch, crunch. The sound of leaves underfoot makes us laugh.",
  "creation-6": "Get down low, and you can see the color and pattern of every leaf.",
  "creation-7": "Armfuls of leaves tossed into the sky! We feel God's autumn with our whole bodies.",
  "pretzel-4": "Even little pretzel snacks have the same shape. Each time you pick one up, think of arms folded in prayer.",
  "pretzel-5": "Freshly baked pretzels piled high on a plate.",
  "pretzel-6": "A bakery case full of pretzels. They were a favorite bread during Lent.",
  "palm-5": "Waving branches high, we shout: Hosanna!",
  "palm-6": "Palm branches set before the cross. A few days later, the road of cheering led to the cross.",
  "honey-3": "Honey runs off the dipper in a long ribbon, just like the psalm that sings God's words are sweeter than honey.",
  "honey-4": "Honey still in the comb. A sweetness the bees gathered for a long time.",
  "honey-5": "A tiny visitor has come to the little honey pot.",
  "nicholas-5": "A Nicholas figure with a bishop's hat and staff. This is how he looked before Santa.",
  "animals-6": "A dog sitting in the pew with its family. Today we worship together.",
  "animals-7": "A dog wearing a colorful necklace. Today, everyone is an honored guest.",
  "colmar-5": "Blue, pink, yellow: half-timbered houses line up like a storybook.",
  "potsdam-5": "Up close, you can see the words 'SANS SOUCI' beneath the roof. It was the palace where the king spent his summers.",
  "macau-4": "Seen from above, the lone facade stands in the middle of the crowded city.",
  "sagrada-5": "It's still being built, so cranes stand alongside it. When it's finished, it will have eighteen towers."
});

/* 11월 15일 저녁: 여러 나라 말로 인사하기·부활절 정원 사진 영어 설명 */
Object.assign(FEEL_EN.captions, {
  "tongues-4": "Clap hands together to say hello. Even if the words come out clumsy, smiles get through.",
  "tongues-5": "Different hands laid together on a world map. The Holy Spirit came to everyone in their own language.",
  "garden-1": "A village green in England. At Easter, people decorate the bench with knitted flowers and chicks. The Easter garden is also a tradition many English churches keep.",
  "garden-3": "A wide bowl filled with soil holds three wooden crosses, a tomb with its stone rolled away, and spring flowers. This is an Easter garden.",
  "garden-4": "Under a handmade 'EASTER GARDEN' sign, a path of colorful stones leads to a little tomb.",
  "garden-5": "Inside an old church, an Easter garden laid out on green cloth. A white stone path winds through it.",
  "garden-6": "Beside a cathedral wall, there is even a large Easter garden with a tomb built from big stones."
});
Object.assign(FEEL_EN.ui, {
  "피크커크 성 페가 교회의 작은 부활절 정원": "St. Pega's Church, Peakirk: a miniature Easter garden",
  "프레던 교회의 부활절 정원": "Easter garden at Fretherne",
  "크라이스트처치 수도원 교회의 부활절 정원": "The Easter garden at Christchurch Priory",
  "솔즈베리 대성당의 부활절 정원": "Easter garden at Salisbury Cathedral"
});

/* Season courses (advent.html, christmas.html, after-epiphany.html, lent.html, easter.html, after-pentecost.html) */
Object.assign(FEEL_EN.ui, {
  "대림절 4주 코스": "Advent in Four Weeks",
  "성탄절 코스": "Christmas Course",
  "성탄과 그 뒤 세 주일, 그림 한 점에 질문 하나": "Christmas Day and the three Sundays after it: one picture, one question",
  "주일마다 그림 한 점, 질문 하나 · 누가복음 1~2장": "One picture, one question each Sunday · Luke 1–2",
  "사순절 코스": "Lent Course",
  "사순절 여섯 주일, 그림 한 점에 질문 하나": "The six Sundays of Lent: one picture, one question",
  "부활절 코스": "Easter Course",
  "부활절부터 성령강림절까지, 그림 한 점에 질문 하나": "From Easter Day to Pentecost: one picture, one question",
  "주현절 후 코스": "After Epiphany Course",
  "주님의 세례에서 변화산까지, 그림 한 점에 질문 하나": "From the Baptism of the Lord to the Transfiguration: one picture, one question",
  "성령강림절 후 코스": "After Pentecost Course",
  "삼위일체 주일에서 왕이신 그리스도 주일까지, 그림 한 점에 질문 하나": "From Trinity Sunday to Christ the King: one picture, one question"
});

/* 12월 6일: 바실로피타 화면 정면을 AI 그림으로 바꾸고, 실물 사진은 '실제 사진 보기'로 옮김 */
Object.assign(FEEL_EN.captions, {
  "vasilopita-7": "Vasilopita baked for the new year. Some are braided loaves, some are cakes dusted with white sugar. Every home's looks a little different.",
  "vasilopita-8": "On New Year's Day, a vasilopita in the middle of the table. In Greece, not only families but also schools, workplaces, and clubs cut a New Year's bread together.",
  "vasilopita-9": "Before sharing, the first slice is cut and set aside. At our church, it goes into the basket for our neighbors.",
  "vasilopita-10": "In Greece, a coin is baked inside the bread. We use a star sticker under a plate instead, so no one can choke."
});
Object.assign(FEEL_EN.ui, {
  "실제 사진 보기": "See the real photos"
});

/* 2026-12-15: '함께 가 볼 곳' 지도 · 새로 더한 19곳 · 정동길 하루 길의 영어 (지훈님 요청 15:06 — 새 화면에 한글이 섞여 보이지 않게).
   한국어 자료는 feel-places.js예요. 거기서 글을 고치면 같은 이름의 영어도 여기서 고쳐 주세요. */
Object.assign(FEEL_EN.ui, {
  "지역을 누르면 그곳에 있는 교회와 성지, 박물관이 나와요. 곳마다 먼저 만나 볼 그림 카드가 있어요. 카드로 만난 다음 직접 가 보세요.": "Tap a region to see its churches, holy sites, and museums. Every place has a picture card to meet first. Meet it on the card, then go and see it yourself.",
  "가기 전에 먼저 만나 볼 카드": "Meet it on a card before you go",
  "카드 보기": "Open the card (in Korean)",
  "함께 이어지는 카드": "More cards that lead here",
  "먼저 만나 볼 카드": "Cards to meet first",
  "카드 먼저 보기": "See the card first",
  "가서 아이와 함께": "There, with the children",
  "다녀와서 나눌 물음": "A question for after the visit",
  "가기 전에 볼 카드": "Card to see before we go",
  "카드 그림의 출처는 각 카드에 적혀 있어요.": "Credits for the card pictures are on each card.",
  "모두": "All", "주일 오후에": "Sunday afternoon", "어린이와": "With children",
  "장소 고르기": "Choose places", "지역 고르기": "Choose a region", "들르는 곳 고르기": "Choose a stop",
  "서울": "Seoul", "인천": "Incheon", "경기": "Gyeonggi", "강원": "Gangwon", "충북": "Chungbuk", "대전·세종": "Daejeon·Sejong", "충남": "Chungnam", "전북": "Jeonbuk",
  "전남광주": "Jeonnam-Gwangju", "경북": "Gyeongbuk", "대구": "Daegu", "경남": "Gyeongnam", "부산": "Busan", "울산": "Ulsan", "제주": "Jeju", "울릉도·독도": "Ulleungdo · Dokdo",
  "이름만 적힌 곳은 지금 조사하고 있어요.": "We are still researching the regions shown by name only.",
  "{n}곳": "{n} places", "{name} {n}곳": "{name}, {n} places", "{n}곳 더 보기": "Show {n} more", "해외 {n}곳": "{n} places overseas",
  "주일 오후에 갈 수 있어요": "open on Sunday afternoons", "어린이와 가기 좋아요": "good with children", "고른 조건에 맞는 곳이 없어요": "No places match this filter",
  "여는 때는 바뀔 수 있어요. 떠나기 전에 한 번 더 확인해 주세요.": "Opening hours can change. Please check once more before you leave.",
  "하루 길": "Day walk", "준비 노트 보기": "Open the prep notes",
  "실제 거리와 달라요. 색이 있는 곳에 교회 이야기가 있어요.": "Not to scale. Shaded stops have a church story.",
  "가기 전 · 가서 · 다녀와서": "Before, there, and after", "가기 전 3분": "Before (3 min)", "가서": "There", "다녀와서": "After",
  "아이들과 찾아볼 것 셋": "Three things to find together", "돌아오는 길에 물음 하나": "One question for the way home",
  "미리 챙길 것": "Arrange ahead", "확인표": "What we checked", "{a}가지 확인 · {b}가지는 전화로": "{a} checked · {b} by phone", "전화로 확인": "Check by phone", "확인함": "Checked",
  "{when}에 살펴봤어요.": "Checked in {when}.", "{when}에 확인했어요.": "Checked in {when}.",
  "확인한 지 오래됐거나 공식 안내를 찾지 못했어요. 가기 전에 꼭 확인해 주세요.": "Our information is old, or we could not find an official notice. Please be sure to check before you go.",
  "단톡방에 보낼 글 복사": "Copy a message for your group chat", "언제:   월   일(   )   시 · 만나는 곳:": "When:                · Meet at:",
  "가기 전 3분 이야기와 찾아볼 것": "The 3-minute story and things to find",
  "처음 만나는 기독교 문화": "A First Encounter with Christian Culture (in Korean)",
  /* 사진과 출처 이름 */
  "정동제일교회 벧엘예배당": "Bethel Chapel, Chungdong First Methodist Church", "명동대성당": "Myeongdong Cathedral", "언더우드 타자기": "Underwood typewriter", "대한성공회 서울주교좌성당": "Anglican Cathedral of Seoul",
  "서소문역사공원 추모비": "Memorial at Seosomun Historic Park", "절두산 순교성지": "Jeoldusan Martyrs' Shrine", "숭실대학교 정문": "Main gate of Soongsil University", "『신약젼셔』(1904) 첫 쪽": "First page of the 1904 Korean New Testament",
  "공세리성당": "Gongseri Church", "솔뫼성지 생가(일부)": "The birthplace at Solmoe (detail)", "해미국제성지": "Haemi International Shrine", "전동성당": "Jeondong Cathedral", "치명자산 성지": "Chimyeongjasan Shrine",
  "두동교회 옛 예배당": "The old chapel of Dudong Church", "소록도 바닷가": "The shore of Sorokdo", "여수 애양원": "Aeyangwon, Yeosu", "목포 유달산": "Yudalsan, Mokpo", "계산성당": "Gyesan Cathedral", "맥그린치 신부의 무덤": "The grave of Father McGlinchey",
  "성경번역자회": "Bible Committee of Korea", "전한(코리아넷)": "Jeon Han (Korea.net)", "기여자": "Wikimedia contributor", "저작자 표시": "Attribution",
  "한국관광공사": "Korea Tourism Organization", "한국관광공사 정지훈": "Korea Tourism Organization, Jeong Ji-hun", "공공누리 제1유형": "KOGL Type 1",
  "서울시 미디어허브: 명동성당, 알고 보면 더 새롭다": "Seoul Media Hub: Myeongdong Cathedral (Korean)", "서울 중구청: 순례역사길": "Jung-gu Office, Seoul: Pilgrimage History Walk (Korean)", "서울시 미디어허브: 한국기독교역사문화관": "Seoul Media Hub: Korea Christian History and Culture Museum (Korean)",
  "명동대성당: 미사 시간과 사무실 안내": "Myeongdong Cathedral: Mass times and office hours (Korean)", "1898 광장: 이용 안내": "1898 Plaza: visitor information (Korean)", "서울대교구: 가톨릭미술이야기 해설": "Archdiocese of Seoul: Catholic Art Story tour (Korean)", "배재학당역사박물관: 관람 안내": "Pai Chai Hakdang History Museum: visiting (Korean)",
  "한국정교회 대교구: 지역 성당 안내": "Orthodox Metropolis of Korea: our parishes (Korean)", "서울관광재단: 서울주교좌성당": "Seoul Tourism Organization: Anglican Cathedral (Korean)",
  "서울시 미디어허브: 서울대성당": "Seoul Media Hub: Anglican Cathedral (Korean)", "서울시 미디어허브: 서소문성지역사박물관": "Seoul Media Hub: Seosomun Shrine History Museum (Korean)", "서울시 미디어허브: 절두산": "Seoul Media Hub: Jeoldusan (Korean)",
  "대한성서공회: 전시실 소개": "Korean Bible Society: the exhibition room (Korean)", "연세대학교 박물관: 관람 안내": "Yonsei University Museum: visiting (Korean)", "서울신문: 공세리성당": "Seoul Shinmun: Gongseri Church (Korean)",
  "아주경제: 교황이 찾은 성지": "Aju Business Daily: shrines the Pope visited (Korean)", "파이낸셜뉴스: 해미국제성지": "Financial News: Haemi International Shrine (Korean)", "서울신문: 전동성당": "Seoul Shinmun: Jeondong Cathedral (Korean)",
  "한국민족문화대백과사전: 천주교 순교자 묘": "Encyclopedia of Korean Culture: tomb of Catholic martyrs (Korean)", "한국학중앙연구원: 두동교회 구 본당": "Academy of Korean Studies: the old chapel of Dudong Church (Korean)",
  "위키백과: 소록도": "Wikipedia: Sorokdo (Korean)", "위키백과: 마가렛 피사렉": "Wikipedia: Margaritha Pissarek (Korean)", "다음 뉴스: 윤기 이사장 이야기(2025)": "Daum News: the story of her son Yun Ki, 2025 (Korean)", "서울신문: 계산성당": "Seoul Shinmun: Gyesan Cathedral (Korean)",
  "서울 중구청: 정동 한바퀴 해설": "Jung-gu Office, Seoul: guided loop of Jeongdong (Korean)", "서울시 미디어허브: 배재학당역사박물관": "Seoul Media Hub: Pai Chai Hakdang History Museum (Korean)", "한국관광공사 정보: 중명전": "Korea Tourism Organization info: Jungmyeongjeon (Korean)", "한국관광공사 정보: 정동교회": "Korea Tourism Organization info: Chungdong Church (Korean)"
});
Object.assign(FEEL_EN.captions, {
  "go-bethel": "Bethel Chapel, built of red brick, with a round window in its square bell tower.", "go-myeongdong": "A red-brick cathedral among tall buildings, with its clock tower on the left.", "go-history": "An Underwood typewriter (1945 model). This is not the museum itself, but a typewriter by the same company as one on display.",
  "go-anglican": "A cathedral of stone and red brick, with Korean roof tiles on top.", "go-seosomun": "The martyrs' memorial in Seosomun Historic Park. The museum lies under this park.", "go-jeoldusan": "Jeoldusan seen from across the frozen Han River.", "go-soongsil": "The main gate of Soongsil University, where the museum is. This is not the museum itself.",
  "go-bskorea": "The first page of the Korean New Testament printed in 1904. This is not a photo of the exhibition room.", "go-gongseri": "A red-brick church on a hill among great leafless trees.", "go-solmoe": "The rebuilt birthplace of Father Kim Dae-geon, with white flowers at the end of the porch (2014).", "go-haemi": "The domed church and its tall tower, with a great rock and a pavilion in the yard.",
  "go-jeondong": "A cathedral of red brick and gray stone, with a round dome on each tower.", "go-chimyeong": "The round grave where the family rests together, with a stone cross behind it.", "go-dudong": "A small hanok chapel with a tiled roof.", "go-sorokdo": "A low island across a calm sea: the shore of Sorokdo (2018).", "go-aeyang": "The stone chapel of Aeyangwon, where Rev. Son Yang-won lived among the people.",
  "go-gongsaeng": "A misty morning on Yudalsan in Mokpo, the hill where Gongsaengwon stands.", "go-gyesan": "Pointed bell towers and a round window behind the trees.", "go-isidore": "The grave of Father McGlinchey by a stone wall beside the ranch."
});
(function () {
  var P = FEEL_EN.places, Q = { catholic: "My mom goes to the Catholic church. Does that mean she won't be saved?", jesa: "We do ancestral rites at Chuseok. Is it okay for me to bow?", suffer: "Why doesn't God heal sick people?" };
  function set(id, o) { P[id] = Object.assign(P[id] || {}, o); }
  /* 원래 있던 여덟 곳 */
  set("ganghwa", { visit: "10:00–18:00 · open daily · free", asof: "November 2026" });
  set("yanghwajin", { visit: "Mon–Sat 10:00–17:00 · closed Sundays · free", asof: "November 2026", how: "Mon–Sat 10:00–17:00, closed Sundays, free · Guided tours on weekdays at 10:00, 11:30, and 14:00, and on Saturdays at 10:00, 11:30, 13:30, and 15:00 (book online by 9 p.m. the day before) · Phone 02-332-9174", with: "Jeoldusan Martyrs' Shrine is right next door. Walk both and you meet the first stories of Catholics and Protestants in Korea together." });
  set("jeongdong", { name: "Chungdong First Methodist Church and Jeongdong-gil", addr: "46 Jeongdong-gil, Jung-gu, Seoul", visit: "The street is always open · free", asof: "December 2026", mapq: "Chungdong First Methodist Church Seoul",
    feel: "In 1885 the American missionary Appenzeller bought a small hanok and began a church here. In 1897 it consecrated this red-brick chapel, now a national Historic Site. The Pai Chai Hakdang History Museum and the Anglican Cathedral of Seoul stand on the same street.",
    how: "You can walk the street at any time. To see inside Bethel Chapel, please ask the church (02-753-0001~3)." });
  set("stnicholas", { addr: "43 Mapo-daero 18-gil, Mapo-gu, Seoul", visit: "9:00–18:00 · outside worship times", asof: "December 2026", how: "The official hours are 9:00–18:00. Worship is at 8:45 and 10:00 on Sundays, and at 9:00 and 17:00 on weekdays. It is a place of worship, so please call before you go · Phone 02-362-7005" });
  set("cheongna", { cardNote: "This card is about Gyesan Cathedral across the road. You can walk to both.", visit: "Always open · free", with: "Eunhye Garden, the cemetery of the missionaries and their families, is here too. Gyesan Cathedral is across the road." });
  set("kwon", { visit: "10:00–17:00 · closed Mondays · free", asof: "November 2026" });
  set("geumsan", { addr: "407 Moak-ro, Geumsan-myeon, Gimje, North Jeolla", visit: "Outside worship times · free", asof: "November 2026", how: "It is listed as always open and free. People still worship here, so avoid worship times and contact the church before you go · Phone 063-548-4055", with: "Geumsansa Temple and Suryu Church are nearby, below Mount Moaksan." });
  set("yangnim", { addr: "77 Jejung-ro, Nam-gu, Jeonnam-Gwangju", name: "Yangnim-dong Missionary Village and Cemetery, Gwangju", visit: "The lanes are always open · ask about the buildings", asof: "November 2026", how: "You can walk the village lanes at any time. Ask the Yangnim-dong tourist information center whether you can see inside the buildings (062-676-4486)." });
  /* 새로 더한 열아홉 곳 */
  set("myeongdong", { name: "Myeongdong Cathedral", area: "Jung-gu, Seoul", line: "Twenty kinds of brick in the middle of the city", addr: "74 Myeongdong-gil, Jung-gu, Seoul", visit: "Outside Mass times · free", asof: "December 2026", q: Q.catholic,
    feel: "The cornerstone was laid in 1892 and this Gothic cathedral was consecrated in 1898. It was built with twenty kinds of red and gray brick fired in Korea. In the 1970s and 80s, people working for democracy took shelter here. It is a national Historic Site.",
    kids: "The clock tower is 45 m high, about as tall as a 15-story building. Tip your heads back to look up, and see how many colors of brick you can find.",
    how: "We could not find official visiting hours for the inside. There is Mass every day; on Sundays the next Mass after noon is at 4 p.m. The office is open Tue–Sat 9:00–19:00 and Sun 7:00–21:00 · Free · Please call before you go 02-774-1784",
    with: "The Jung-gu Office's free Pilgrimage History Walk starts here on Wednesdays, Fridays, and Saturdays. It rests in July–August and December–February (02-3396-4643). In some seasons the cathedral also offers a 'Catholic Art Story' tour (in autumn 2026 it ran from September to November, 02-727-2455).",
    keep: "A group photo in front of the cathedral", care: "Please be quiet during Mass. The way up is steep and there are steps at the main door. Strollers and wheelchairs can use the ramp at the side door on the left. Cars park in the 1898 Plaza underground parking (3,000 won for the first 30 minutes)." });
  set("history", { name: "Korea Christian History and Culture Museum", area: "Eunpyeong-gu, Seoul", line: "140 years of Protestant Korea in one place", addr: "94 Jingwan 1-ro, Eunpyeong-gu, Seoul", visit: "10:00–17:00 · closed Mondays · check the fee", mapq: "한국기독교역사문화관",
    feel: "This museum opened in August 2025 at the foot of Bukhansan. It tells the story of Protestant Christianity in Korea in order, from the late 19th century to today. A Korean New Testament from 1887 and an early Korean–English dictionary have been on display.",
    kids: "Look for the old typewriter. It was made by the company founded by the missionary Underwood's elder brother. Guess how people typed with it.",
    how: "Tue–Sun 10:00–17:00 (last entry 16:30), closed Mondays · Adult admission was once announced as 3,000 won. Please check the current fee before you go.",
    keep: "A drawing of one thing of yours that might be in a museum in 100 years", care: "The museum focuses on Protestant history. For the Catholic story, go on to Jeoldusan or Seosomun. Displays can change." });
  set("anglican", { name: "Anglican Cathedral of Seoul", area: "Jung-gu, Seoul", line: "A cathedral that waited 70 years to be finished", addr: "15 Sejong-daero 21-gil, Jung-gu, Seoul", visit: "Weekdays 11:00–16:00 · check Saturdays", asof: "December 2026",
    feel: "Building began in 1922, but the money ran out, and in 1926 the work stopped with only about half finished. It waited almost 70 years and was completed in 1996. Korean roof tiles rest on a Western building with round arches.",
    kids: "Find the Korean roof tiles on top of the Western walls. Talk about how it would feel to wait 70 years.",
    how: "You can see inside on weekdays 11:00–16:00 (the Seoul Tourism Organization says from 10:00). Some sources say it is open on Saturdays and others say it is closed, so please call before you go. On Sundays it is open for worship only · Near City Hall Station, exit 3 · No parking · Phone 02-730-6611",
    with: "Follow the stone wall of Deoksugung Palace and you reach Jeongdong-gil.", keep: "One thing you have not finished yet, written down", care: "Avoid worship times, and look around quietly inside." });
  set("seosomun", { name: "Seosomun Shrine History Museum", area: "Jung-gu, Seoul", line: "Looking up at the sky from under the ground", addr: "5 Chilpae-ro, Jung-gu, Seoul", visit: "9:30–17:30 · closed Mondays · free", asof: "November 2026",
    feel: "The crossroads outside Seosomun, the West Small Gate, was a busy market and also an execution ground of the Joseon dynasty. Many Catholics lost their lives here in the persecutions of 1801, 1839, and 1866. Today there is a museum under the park, and on its third basement level a plaza opens to the sky.",
    kids: "Look up at the sky from the sunken Sky Plaza, and say how it feels in one word.",
    how: "9:30–17:30 (last entry 17:00), closed Mondays, January 1, and the days of Seollal and Chuseok, free",
    with: "Jeongdong-gil and Myeongdong Cathedral are in the same district.", keep: "One word that came to you in the Sky Plaza", care: "This was an execution ground. With young children, please explain before you go." });
  set("jeoldusan", { name: "Jeoldusan Martyrs' Shrine", area: "Mapo-gu, Seoul", line: "A church on a rocky hill by the Han River", addr: "6 Tojeong-ro, Mapo-gu, Seoul", visit: "9:30–17:00 · closed Mondays · free", asof: "November 2026",
    feel: "This hill was once called Jamdubong, 'silkworm-head peak,' for its shape. Many Catholics lost their lives here in the persecution of 1866, and it came to be called Jeoldusan. A memorial church and a museum were built in 1966, one hundred years later.",
    kids: "Look together and see whether the hill really looks like a silkworm.",
    how: "9:30–17:00, closed Mondays, free · Near Hapjeong Station · Please check the museum's hours separately",
    with: "Yanghwajin Foreign Missionary Cemetery is right next door. Walk both and you meet the first stories of Catholics and Protestants in Korea together.", keep: "A photo looking down on the Han River", care: "The story includes executions and martyrdom. Please explain to young children beforehand." });
  set("soongsil", { name: "Korean Christian Museum at Soongsil University", area: "Dongjak-gu, Seoul", line: "Old Bibles and books one man gathered all his life", addr: "369 Sangdo-ro, Dongjak-gu, Seoul", visit: "Mon–Fri 10:00–16:30 · closed Sundays · free",
    feel: "Professor Kim Yang-seon spent his life collecting materials on Korean Christianity, and his family donated them to make this museum. It holds the 1895 Korean 'Pilgrim's Progress,' whose pilgrims wear Korean horsehair hats.",
    kids: "Look for the pilgrim in a Korean hat. It helps to ask ahead whether it is on display.",
    how: "Mon–Fri 10:00–16:30; 2nd and 4th Saturdays in term time 10:00–15:00; closed Sundays and public holidays (and Saturdays in school vacations), free · Near Soongsil University Station, Line 7 · Groups please call ahead 02-820-0752",
    keep: "One thing you would like to collect all your life, written down" });
  set("bskorea", { name: "Bible Exhibition Room, Korean Bible Society", area: "Seocho-gu, Seoul", line: "The road the Korean Bible has traveled", addr: "2569 Nambusunhwan-ro, Seocho-gu, Seoul", visit: "Weekdays 9:00–17:00 · please call first", asof: "November 2026",
    feel: "See how the Korean Bible changed, from the first Gospel of Luke in 1882 and the whole Bible of 1911 to the translation read today. There are also copies of very old Bibles such as the Dead Sea Scrolls.",
    kids: "Find words in the old Bibles that are spelled differently today.",
    how: "2nd floor of the Seocho building. Weekdays 9:00–17:00 (lunch break 12:00–13:00), closed Sundays and public holidays · Please call to check before you go 02-2103-8700", keep: "One old letter you like, copied by hand" });
  set("underwood", { name: "Underwood Family Memorial, Yonsei University", area: "Seodaemun-gu, Seoul", line: "A house kept by three generations of missionaries", addr: "On the Yonsei University campus, Seodaemun-gu, Seoul", visit: "Please check before you go",
    feel: "The son of Underwood, the missionary who laid the roots of Yonsei University, built this house in 1927. It was badly damaged in the Korean War. His grandson rebuilt it using the old stone walls, and gave it to the university in 1974. It became a registered cultural heritage site in 2021.",
    kids: "Find the old stone walls laid in 1927.", how: "It is on Yonsei's Sinchon campus. Please check visiting hours on the Yonsei University Museum website.",
    with: "Walk on to the Yun Dong-ju Memorial Hall on the same campus. The Underwood family rests at Yanghwajin Foreign Missionary Cemetery.", keep: "A story about one thing your family has handed down" });
  set("gongseri", { name: "Gongseri Church, Asan", area: "Asan, South Chungcheong", line: "A red church that has grown old with its trees", addr: "Gongse-ri, Inju-myeon, Asan, South Chungcheong", visit: "Open daily · free · parking",
    feel: "In the Joseon dynasty, grain paid as tax was stored on this site. The French priest Devise came in 1895 and stayed 34 years. The church was completed in 1922. Several films and dramas were shot here.",
    kids: "Pick the biggest tree and look up at the church from under it.", how: "Open daily, free, parking available · Phone 041-533-8181",
    with: "The old rectory is now a museum about the Catholic story of this area.", keep: "A drawing of the big trees and the church", care: "Please look around quietly during Mass." });
  set("solmoe", { name: "Solmoe Shrine, Dangjin", area: "Dangjin, South Chungcheong", line: "The pine hill where Father Kim Dae-geon was born", addr: "132 Solmoe-ro, Ugang-myeon, Dangjin, South Chungcheong", visit: "10:00–17:00 · open daily", asof: "November 2026",
    feel: "Kim Dae-geon, the first Korean Catholic priest, was born here in 1821. Four generations of his family, from his great-grandfather on, included martyrs. In 2014 Pope Francis came to pray at the rebuilt house.",
    kids: "'Solmoe' means pines that make a mountain. Walk the pine path and notice what it smells like.", how: "Listed as 10:00–17:00, open every day. Please check the memorial hall's hours and fee separately.",
    keep: "A photo on the pine path", care: "The story includes martyrdom. Please explain to young children beforehand." });
  set("haemi", { name: "Haemi International Shrine, Seosan", area: "Seosan, South Chungcheong", line: "A field that remembers people without names", addr: "13 Seongji 1-ro, Haemi-myeon, Seosan, South Chungcheong", visit: "Open daily · free · parking", asof: "November 2026",
    feel: "In the persecutions of the late Joseon dynasty, many Catholics were brought to Haemi and lost their lives. More than a thousand are said to have died, most of them farmers whose names were not kept. In 2020 the Holy See approved it as an international shrine.",
    kids: "Talk about how we can remember people whose names were lost.", how: "Open daily, free, free parking · Sources differ about the hours, so please check before you go · Phone 041-688-3183",
    with: "Haemieupseong Fortress is close by.", keep: "A one-line prayer for the people without names", care: "The story includes frightening executions. Please tell it carefully to young children. Pets are not allowed in the shrine." });
  set("jeondong", { name: "Jeondong Cathedral, Jeonju", area: "Jeonju, North Jeolla", line: "A cathedral where Korea's first Catholic martyrs died", addr: "51 Taejo-ro, Wansan-gu, Jeonju, North Jeolla", visit: "9:00–17:00 · open daily · free", asof: "November 2026", q: Q.jesa,
    feel: "In 1791 Yun Ji-chung and Kwon Sang-yeon were executed outside Jeonju's Pungnammun Gate for refusing ancestral rites. They are recorded as the first Catholic martyrs of Korea. About a hundred years later the land was bought, and the outside of the cathedral was finished in 1914.",
    kids: "Count the round domes on the towers. The foundation is said to hold stones from the old city wall.", how: "9:00–17:00, open daily, free · No photos inside · Hard to see inside during Mass",
    with: "It stands at the entrance to Jeonju Hanok Village. Chimyeongjasan Shrine goes well with it.", keep: "A drawing of the round domes", care: "The story includes an execution, so children will need an explanation. Please dress neatly." });
  set("chimyeong", { name: "Chimyeongjasan Shrine, Jeonju", area: "Jeonju, North Jeolla", line: "A hill where seven of one family rest", addr: "120 Baramssoeneun-gil, Wansan-gu, Jeonju, North Jeolla", visit: "Always open · free · hill path",
    feel: "Seven members of the family of Yu Hang-geom, who lost his life in the persecution of 1801, rest in one grave at the top of this hill. His eldest son Yu Jung-cheol and daughter-in-law Yi Sun-i are remembered as a couple who promised to live as brother and sister.",
    kids: "From the top you can look down on Jeonju. Find the way you came.", how: "Listed as always open and free. Please check once before you go. You walk up to the memorial church on the hill. Parking available.",
    with: "Jeondong Cathedral and Jeonju Hanok Village are nearby.", keep: "One promise you want to keep, written down", care: "It is a hill path, so wear comfortable shoes and bring water. Adults should explain the story of persecution and execution." });
  set("dudong", { name: "The Old Chapel of Dudong Church, Iksan", area: "Iksan, North Jeolla", line: "An L-shaped chapel built of driftwood pine", addr: "17-1 Dudong-gil, Seongdang-myeon, Iksan, North Jeolla", visit: "Please ask the church before you go",
    feel: "This L-shaped chapel was built in 1929. The members, most of them tenant farmers, found a site in a vegetable field and are said to have bought pine logs cheaply after a ship carrying them sank. Men sat on one side and women on the other.",
    kids: "Find the corner where the building bends. That is where the preacher stood.", how: "People still worship here. Please ask the church when you can visit.",
    with: "Geumsan Church in Gimje also has an L-shaped chapel. They are good to see together.", keep: "An L-shaped paper chapel", care: "The L shape is a trace of the days when men and women sat apart. Talk about that time together, too." });
  set("sorokdo", { name: "Hansen's Disease Museum, Sorokdo", area: "Goheung, South Jeolla", line: "The island where Marianne and Margaritha lived", addr: "82 Sorokhaean-gil, Doyang-eup, Goheung, Jeonnam-Gwangju", visit: "9:30–16:30 · closed Mondays · free", asof: "November 2026", q: Q.suffer,
    feel: "People with Hansen's disease once had to live together on this island. Marianne and Margaritha, nurses from Austria, cleaned wounds with their bare hands and grew old here without pay. In 2005 they left quietly, leaving one letter.",
    kids: "Their letter said they did not want to be a burden. Talk about how those who leave and those who stay might feel.", how: "Tue–Sun 9:30–16:30, closed Mondays, free, free parking · No booking, enter on the day · Phone 061-840-0693",
    keep: "A short letter to someone you are thankful for", care: "Patients here were confined and operated on against their will. People still live on the island, so please keep to the open areas and the photo rules." });
  set("aeyang", { name: "Rev. Son Yang-won Martyrdom Memorial, Yeosu", area: "Yeosu, South Jeolla", line: "He lost two sons and still chose forgiveness", addr: "70-62 Sandol-gil, Yeosu, Jeonnam-Gwangju", visit: "9:00–17:00 · closed Wednesdays and Sundays · free", asof: "November 2026",
    feel: "Rev. Son Yang-won lived at Aeyangwon among people with Hansen's disease. In 1948 he lost two sons, yet he pleaded for the life of a student who had taken part, and took him in as an adopted son.",
    kids: "Why is it hard to forgive? Don't look for the right answer; let everyone share a thought.", how: "October–March 9:00–17:00, April–September 9:00–18:00, closed Wednesdays and Sundays, free · Phone 061-682-9534",
    keep: "One thing you would like to forgive, written down and kept to yourself", care: "The story includes killings, so be careful with young children. Many people died in the Yeosu–Suncheon events, so please don't tell it from one side only." });
  set("gongsaeng", { name: "Gongsaengwon, Mokpo", area: "Mokpo, South Jeolla", line: "Yun Hak-ja, the mother who never left the children", addr: "At the foot of Yudalsan, Mokpo, Jeonnam-Gwangju", visit: "Children live here · always contact them first", asof: "November 2026", mapq: "목포 공생원",
    feel: "The young evangelist Yun Chi-ho founded this orphanage in 1928. When he did not come home during the war, his Japanese-born wife Yun Hak-ja (Tauchi Chizuko) stayed with the children. When she died in 1968, Mokpo held its first citizens' funeral.",
    kids: "Talk about what it would mean to become someone's home in a place where you were not born.", how: "Children still live here. Please contact them first and ask whether there is anything you may visit.",
    keep: "One thing to say first to a new friend", care: "This is the children's home. Please don't go in or take photos without permission." });
  set("gyesan", { name: "Gyesan Cathedral, Daegu", area: "Jung-gu, Daegu", line: "Twin towers that rose again after a fire", addr: "10 Seoseong-ro, Jung-gu, Daegu", visit: "Outside Mass times · free", asof: "November 2026",
    feel: "The first church here, a hanok built in 1899, burned down after only 40 days. People gathered money and in 1902 raised the present church, with two pointed bell towers and a round rose window. It is a national Historic Site.",
    kids: "Find the two towers side by side and the round, flower-shaped window.", how: "Free · You cannot look around inside or take photos during Mass. Please call to check Mass times 053-254-2300 · Public parking nearby is easier",
    with: "Dongsan Cheongna Hill is across the road. The cathedral and the missionary village face each other.", keep: "A round window cut from colored paper", care: "Please be quiet during Mass." });
  set("isidore", { name: "Saemi Eunchong Garden, Jeju", area: "Hallim, Jeju", line: "A garden inside the ranch of the 'pig priest'", addr: "15 Saemiso-gil, Hallim-eup, Jeju", visit: "Open all day · free · parking", asof: "November 2026",
    feel: "From 1954 Father McGlinchey, who came from Ireland, built a ranch with the poor people of the village and opened a hospital that treated them for free. The garden inside the ranch is always open for prayer.",
    kids: "Walk the wide grassland and find the old arched building called Tesiphon.", how: "Open all day, every day, free, with parking and restrooms · Phone 064-796-4181 (St. Isidore Retreat House)",
    keep: "A group photo on the grass", care: "This is a place of prayer, so please walk quietly. Check first whether you may enter Tesiphon and other parts of the ranch." });
})();
FEEL_EN.walks = {
  jeongdong: { name: "A loop around Jeongdong-gil", alt: "Jeongdong-gil lined with golden ginkgo trees", meta: "An hour and a half on foot · free · City Hall Station, Seoul", best: "Saturday is best.", why: "The Pai Chai Hakdang History Museum is closed on Sundays, Mondays, and public holidays.", park: "Deoksugung", exit: "To City Hall Stn.", asof: "December 2026", mapq: "National Jeongdong Theater Seoul",
    stops: [["Jeongdong Theater", "Start here. The Jung-gu Office's free guided walk also starts here (it rests in July–August and December–February)."], ["Jungmyeongjeon", "The Eulsa Treaty was forced on Korea here in 1905. Open Tue–Sun 9:30–17:30."], ["Old Russian Legation", "King Gojong moved here in 1896. Its tower still stands on the hill."], ["Ewha Girls' High", "The site of Ewha Hakdang, the school the missionary Mary Scranton began in 1886."], ["Chungdong Church", "A red-brick chapel consecrated in 1897. To see inside, please call first."], ["Pai Chai Museum", "Tue–Sat 10:00–17:00, free. See an old classroom and try on the school uniform of the time. The museum keeps the woodblocks that printed the 1895 Pilgrim's Progress. No photos inside."], ["Museum of Art", "The end of the loop. It leads on to the stone-wall road of Deoksugung."]],
    before: { h: "A church that began in a small hanok", p: "In 1885 the missionary Appenzeller bought a hanok and began the church. Twelve years later it consecrated a red-brick chapel." },
    look: ["The different crosses on each building", "The round window in the chapel's bell tower", "The old school uniforms in the museum"], after: "Have you ever seen something small, begun by one person, go on for a long time?",
    check: [["Who runs it?", "Chungdong First Methodist Church and the Pai Chai Hakdang History Museum."], ["Can we go now?", "The street is always open, and the museum opens Tue–Sat 10:00–17:00. To see inside the chapel, please call 02-753-0001."], ["Is the story on record?", "Yes. But say only that Korea's first pipe organ 'is said to have' come to this church."], ["Is it officially designated?", "Bethel Chapel is national Historic Site No. 277."], ["Is it good with children?", "Good for children and up. Cars use this street, so have adults at the front and the back."], ["Is there something nearby?", "The stone-wall road of Deoksugung and the Seoul Museum of Art are close."]],
    tips: ["Groups of 10 or more book the Pai Chai Hakdang History Museum online by the day before. There are no guided tours inside. Phone 02-319-5578", "The Jung-gu Office's guided walk runs on Tuesdays, Thursdays, and Saturdays at 10:00 and 14:00, for 4 people or more. Apply at least five days ahead. Phone 02-3396-4643"] }
};
/* 먼저 만나 볼 카드의 영어 (2026-12-15 지훈님 요청 15:28). t 제목 · q 물음 · ask 다녀와서 나눌 물음. 카드 자체는 한국어예요. */
FEEL_EN.cards = {
  "kp-jeongdong": { t: "Bethel Chapel, Chungdong First Methodist Church", q: "In 1885 an American missionary bought a small hanok and began a church. Twelve years later it consecrated this red-brick chapel. What 'first in Korea' came into it?", ask: "Have you ever seen something small, begun by one person, go on for a long time?" },
  "art-kisan": { t: "The 1895 'Pilgrim's Progress' in Korean hats, drawn by Kisan Kim Jun-geun" },
  "kp-anglican": { t: "Anglican Cathedral of Seoul", q: "This cathedral beside Deoksugung Palace took more than 70 years to finish. Why so long?", ask: "Do you have a half-finished plan of your own that has been waiting a long time?" },
  "kc-myeongdong": { t: "Myeongdong Cathedral", q: "In 1898 a Gothic cathedral, built of brick fired in this land, rose in the middle of Seoul. How many kinds of brick did it take?", ask: "Is there a place or a person that was a shelter for you in a hard time?" },
  "aa-leenamgyu": { t: "The stained glass of Lee Nam-kyu" },
  "km-history": { t: "Korea Christian History and Culture Museum", q: "In the summer of 2025 a new museum opened at the foot of Bukhansan. What story does the old typewriter there hold?", ask: "Which of the things you use every day might be in a museum in 100 years?" },
  "kb-ross": { t: "The first Korean Bible, made in Manchuria" },
  "kor-hulbert": { t: "Homer Hulbert", q: "A young American came to Joseon at 23, came back again at 86, and was buried in this land. What is written on his gravestone?", ask: "Is there a place you have given your heart to so much that you would want to be buried there?" },
  "kl-seal": { t: "Christmas seals" },
  "kch-underwood": { t: "Underwood Family Memorial, Yonsei University", q: "A missionary's son built this house, and the grandson rebuilt it after the war and lived in it. It still stands on a university campus. What did the grandson do with it?", ask: "If you pass on something that was given to you, what would you like it to be?" },
  "ks-seosomun": { t: "Seosomun Historic Park", q: "The crossroads outside Seosomun was a busy market and also the official execution ground of Joseon. What is under that ground now?", ask: "Like the sky seen from deep under the ground, have you ever seen a light in the dark?" },
  "ks-jeoldusan": { t: "Jeoldusan Martyrs' Shrine", q: "This rocky hill by the Han River was first named for a silkworm's head. Why was it renamed 'the hill where heads were cut off'?", ask: "Have you ever learned of a painful story hidden in a beautiful view?" },
  "km-soongsil": { t: "Korean Christian Museum at Soongsil University", q: "A professor spent his whole life gathering the old books and objects of Korean Christianity. Where did his collection go?", ask: "What would you like to collect and keep all your life? Who might it go to one day?" },
  "dis-pilgrim": { t: "The Pilgrim's Progress" },
  "km-bskorea": { t: "Bible Exhibition Room, Korean Bible Society", q: "In one room you can see Korean Bibles from the first Gospel of Luke, made in Manchuria in 1882, to the one read today. What did the old letters look like?", ask: "Is there a spelling or a word you learned as a child that is different now?" },
  "kb-lee": { t: "Yi Su-jeong's Gospel of Mark" },
  "kb2-1911": { t: "The whole Korean Bible of 1911" },
  "ic-iconostasis": { t: "The iconostasis", q: "Step into an Orthodox church and the front is closed off by a wall full of pictures. What does this wall hide, and what does it show?", ask: "If your life had a wall like this, which scenes would you hang on it, row by row?" },
  "song-byzantine": { t: "Byzantine chant" },
  "adv-nicholas": { t: "Saint Nicholas" },
  "el-yundongju": { t: "'The Cross' and 'The Beatitudes,' poems by Yun Dong-ju" },
  "kp-ganghwa": { t: "Ganghwa Anglican Church", q: "Built on Ganghwa Island in 1900, this church looks just like an old temple or a hanok. Why was it built this way?", ask: "When you share something unfamiliar, have you ever dressed it in clothes the other person already knows?" },
  "aa-kimkichang": { t: "Kim Ki-chang's 'Life of Jesus' paintings" },
  "kc-gongseri": { t: "Gongseri Church, Asan", q: "In the Joseon dynasty, grain paid as tax was gathered and stored here. What stands on the site now?", ask: "Is there someone near you who has kept one place for a long time, like an old tree?" },
  "ks-solmoe": { t: "Solmoe Shrine, Dangjin", q: "'Solmoe' means pines that make a mountain. What did the child born on this hill in 1821 grow up to be?", ask: "What scenery is in the name of the place where you grew up?" },
  "ms-macau": { t: "The Ruins of St. Paul's, Macau", q: "Only the front wall of this church in Macau is left. Where did the rest go?", ask: "After much was lost, is there a 'front wall' in your life, too, that stayed to the end?" },
  "ks-haemi": { t: "Haemi International Shrine", q: "Most of those who lost their lives at Haemi in the persecutions of the late Joseon dynasty did not even leave a name. Who were they?", ask: "How can I remember people who vanished without a name?" },
  "kc-jeondong": { t: "Jeondong Cathedral, Jeonju", q: "In 1791 two scholars were executed outside Jeonju's city gate for refusing ancestral rites. What rose on that spot about 100 years later?", ask: "Has something you wanted to keep ever clashed with what others told you to keep?" },
  "kl-chimyeong": { t: "Chimyeongjasan Shrine, Jeonju", q: "A young couple married but promised to live as brother and sister all their lives. What happened to them three years later?", ask: "Have you ever kept a hard promise to the end? What held you up?" },
  "kch-geumsan": { t: "Geumsan Church, Gimje", q: "On the day an elder was chosen in 1907, the rich man of the village and the groom who kept his horses were both candidates. Who got more votes?", ask: "Have you ever gladly given someone else the place at the front that you thought was yours?" },
  "kch-dudong": { t: "The Old Chapel of Dudong Church, Iksan", q: "The members were tenant farmers with no money for a chapel. In 1929 unexpected news came from the sea. What was it?", ask: "Have you ever left where you were and started again? What gave you strength then?" },
  "kl-seoseopyeong": { t: "Elisabeth Shepping (Seo Seo-pyeong) and Yangnim-dong, Gwangju", q: "In the summer of 1934 a funeral was held in Gwangju for a Western woman. A newspaper called her 'Jesus born again.' What did she leave behind?", ask: "When you leave, what would you like to leave behind: things, or people?" },
  "kor-sorokdo": { t: "Marianne and Margaritha", q: "Two women who had cared for this island for 40 years left one morning, leaving only a letter. Why?", ask: "What does love look like when it knows when to leave, and steps back quietly?" },
  "kl-sonyangwon": { t: "Rev. Son Yang-won and Aeyangwon, Yeosu", q: "A young man who had taken part in killing his two sons was about to be executed. What did the father do?", ask: "Facing something that seems impossible to forgive, how far could I walk?" },
  "kl-yunhakja": { t: "Yun Hak-ja and Gongsaengwon, Mokpo", q: "A woman born in Japan married the head of a Korean orphanage. When her husband did not come back during the war, what did she do?", ask: "In a place where I was not born, could I become someone's home?" },
  "kc-gyesan": { t: "Gyesan Cathedral, Daegu", q: "A hanok church built in Daegu in 1899 burned down only 40 days after it was finished. What did its people do next?", ask: "Have you ever built something up again where it had fallen?" },
  "kor-kwon": { t: "Kwon Jeong-saeng", q: "Dog droppings that everyone called dirty helped a dandelion bloom. Where did the man who wrote this story live?", ask: "Could something I thought was useless, or the part of me I feel is useless, have a precious place too?" },
  "kor-mcglinchey": { t: "Father McGlinchey and the Isidore Ranch", q: "A young priest from Ireland raised pigs on Jeju. Why?", ask: "If someone's faith came into your life as food and work, would it be stronger than any words?" },
  "ren-isenheim": { t: "Grünewald, The Isenheim Altarpiece", q: "This altarpiece hung in the chapel of a hospital for people with a terrible disease. What did the patients see in it?", ask: "What picture or words would you want beside you in your most painful hour?" },
  "bq-thomas": { t: "Caravaggio, The Incredulity of Saint Thomas", q: "One disciple could not believe that Jesus had risen. Did Jesus scold him, or do something else?", ask: "What is something you believed only after you touched it yourself?" },
  "sf-sagrada": { t: "Sagrada Família", q: "An architect gave his whole life to this church and never saw it finished. Who has been building it for the more than 140 years since?", ask: "Is there something you want to begin even if you never see it finished? Who would you like to build it with?" }
};

/* 곳마다의 갈래 — 도우미(feel-ask.js)가 읽어요. 한국어는 feel-places.js의 kind (2026-12-15) */
FEEL_EN.kind = {
  ganghwa: "Anglican church", yanghwajin: "Protestant missionary cemetery", jeongdong: "Protestant (Methodist) church and a street of early mission schools", stnicholas: "Orthodox cathedral", cheongna: "Protestant missionary houses", kwon: "museum of a children's author (he rang the bell at a Protestant church)", geumsan: "Protestant church", yangnim: "Protestant missionary village and cemetery",
  myeongdong: "Catholic cathedral", history: "Protestant museum", anglican: "Anglican cathedral", seosomun: "museum at a Catholic martyrs' site", jeoldusan: "Catholic martyrs' shrine", soongsil: "university museum (Protestant)", bskorea: "Bible exhibition (run by many denominations together)", underwood: "memorial house on a university campus (Protestant missionary family)",
  gongseri: "Catholic church", solmoe: "Catholic shrine", haemi: "Catholic martyrs' shrine", jeondong: "Catholic church", chimyeong: "Catholic martyrs' shrine", dudong: "Protestant church", sorokdo: "national hospital museum (story of two Catholic nurses)", aeyang: "Protestant memorial hall", gongsaeng: "home where children live (founded by a Protestant evangelist)",
  gyesan: "Catholic cathedral", isidore: "Catholic prayer garden", macau: "ruins of a Catholic church", colmar: "art museum", potsdam: "art museum", sagrada: "Catholic basilica"
};
Object.assign(FEEL_EN.ui, { "공식 안내": "Official site" });
