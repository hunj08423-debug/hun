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
    story: ["In Hamburg, Germany, in 1839, Johann Wichern, who had founded a home for children in need, put candles on a wooden cartwheel.", "They lit one candle a day as they waited for Christmas, red on weekdays and white on Sundays.", "Today's Advent wreath with four candles began there."],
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
    story: ["On December 13, the longest night of the year by the old calendar, children in Sweden walk in white robes, carrying candles and singing.", "Lucia, at the front, wears a crown of candles on her head.", "It is a day of waiting for the light that comes when the darkness is longest."],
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
    story: ["In the Greek Orthodox Church, families share a bread baked with a coin hidden inside on New Year's Day.", "The first slice is for Jesus. Slices for Mary, for Saint Basil, and for the poor are set aside next, and then everyone gathered gets one.", "The bread carries the story of Saint Basil, who helped poor neighbors."],
    root: "Beginning the new year by sharing.",
    need: ["A large loaf or pound cake", "One star sticker", "Plates"],
    steps: ["Without the children seeing, stick a star under one plate.", "Cut the first slice for Jesus and put it in a basket to send to a neighbor.", "Share the bread in turn, and bless the child who finds the star together."],
    church: "Good for snack time on the first Sunday of the year. Give Jesus' slice to an elder of the church or a neighbor.",
    care: "A coin or small object inside the bread is a choking hazard. Use a sticker under a plate instead."
  },
  starsingers: {
    name: "Star singers", title: "Dressed as the wise men, house to house", branch: "Catholic", origin: "German Catholic Church · Epiphany, January 6",
    when: "The Sunday nearest Epiphany (January 6)", time: "Half a day", keep: "A paper crown and star",
    story: ["In Germany, around the new year, children dress as the wise men and carry a star from house to house.", "They sing, bless the home, and collect an offering for children in need around the world.", "They chalk the year and C+M+B on the door frame. The letters first stood for the names of the three wise men. Today they are read as the Latin for 'May Christ bless this house.'"],
    root: "Children helping other children, carrying joy as they go.",
    need: ["Paper crowns", "A gold star on a stick", "Chalk", "A small offering box"],
    steps: ["Make crowns and a star, and practice one carol.", "Visit the homes of elders or neighborhood shops that have agreed ahead of time.", "Sing and share a one-line blessing.", "Decide together with the children where the offering will go."],
    church: "It fits well with the daytime version of the dawn carols.",
    care: "Arrange visits ahead of time, and always go with at least two adults."
  },
  questions: {
    name: "The four questions", title: "A meal that begins with a child's question", branch: "Jewish tradition", origin: "Jewish tradition · Passover",
    when: "Around the week before Easter", time: "20 minutes", keep: "A card with the question I asked today",
    story: ["On Passover evening in Jewish families, the telling of the old story begins with a child's question.", "When the youngest child asks, 'Why is this night different from all other nights?', the adults answer with the story of leaving Egypt.", "The order of service even teaches different answers for a wise child, a defiant child, a simple child, and a child who doesn't yet know how to ask."],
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
    story: ["Most Korean Protestant churches keep Thanksgiving on the third Sunday of November. In 1914 the Presbyterian assembly chose November, recalling the day missionaries first came to Korea, and churches discussed the date several times after that.", "They decorate the front of the sanctuary with fruit and grain and give thanks for the year.", "Some churches now keep thanksgiving at Chuseok, the Korean harvest holiday."],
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
    story: ["On the night of the Last Supper, Jesus wrapped a towel around his waist and washed his disciples' feet himself.", "In those days, washing feet was a job for the lowest person in the house.", "So many churches hold a foot washing on this day. With children, washing hands is plenty."],
    root: "The highest one did the lowest work.",
    need: ["A basin and warm water", "Towels", "Small notes"],
    steps: ["Sit down in pairs.", "One person pours water over their partner's hands, washes them, and dries them with a towel.", "Switch roles.", "Write a note saying what you are thankful for about your partner, and give it to them."],
    church: "Pair children with each other and do it with the whole group together in one room. The teacher brings water and towels and stays close by.",
    care: "Children who are uncomfortable being touched can join by writing notes only."
  },
  alleluia: {
    name: "Burying the alleluia", title: "Bury it for Lent, bring it out at Easter", branch: "Many churches", origin: "Began in the medieval church · Lent and Easter",
    when: "Bury it the Sunday before Lent begins, and bring it out at Easter", time: "20 minutes, twice", keep: "The alleluia banner we brought back out",
    story: ["Long ago, churches in Western Europe did not sing 'Alleluia' during Lent.", "So as Lent drew near, some churches wrote 'Alleluia' on a board or a piece of parchment and buried it in the churchyard.", "Then at Easter they dug it up and carried it back into the church."],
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
    story: ["Before there were printing presses, monks copied the Bible by hand.", "They wrote the first letter of each chapter large and decorated it with care, in gold and with vines.", "Korean churches have a tradition of copying the Bible by hand, too."],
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
    story: ["Ever since Francis showed Christmas with a real ox and donkey in a cave in 1223, churches have set up nativity scenes with figures, or with people and animals together.", "The children become shepherds and wise men, and sheep or rabbits join them in the yard.", "It's a Christmas that opens outward, where passing neighbors stop to watch."],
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
    story: ["The Bible tells how, at the autumn harvest, the people of Israel stayed in shelters made of branches and remembered how God was with them in the wilderness (Leviticus 23).", "In later times Jewish families covered the roof loosely so the stars showed through, and they ate and talked inside.", "We are not trying to keep that feast. We borrow the story to thank God for being with us all year, at Thanksgiving. Build a shelter in the churchyard and spend an evening there, or even a night."],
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
  "지금부터 {date}까지 할 수 있어요": "you can do it any time until {date}",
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
  "서울": "Seoul", "인천": "Incheon", "경기": "Gyeonggi", "강원": "Gangwon", "충북": "Chungbuk", "대전·세종": "Daejeon·\u200BSejong", "충남": "Chungnam", "전북": "Jeonbuk",
  "전남광주": "Jeonnam-\u200BGwangju", "경북": "Gyeongbuk", "대구": "Daegu", "경남": "Gyeongnam", "부산": "Busan", "울산": "Ulsan", "제주": "Jeju", "울릉도·독도": "Ulleungdo · Dokdo",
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
  "한국관광공사": "Korea Tourism Organization", "한국관광공사 정지훈": "Korea Tourism Organization, Jeong Ji-hun", "공공누리 제1유형": "KOGL Type 1", "한국관광콘텐츠랩": "Korea Tourism Content Lab", "손정원": "Son Jeong-won", "윤석운": "Yun Seok-un", "한국관광공사 송재근": "Korea Tourism Organization, Song Jae-geun", "한국관광공사 박은경": "Korea Tourism Organization, Park Eun-gyeong", "김형민": "Kim Hyeong-min", "박장용": "Park Jang-yong", "이범수": "Lee Beom-su", "김지호": "Kim Ji-ho", "김찬영": "Kim Chan-yeong", "천건엽": "Cheon Geon-yeop", "이창훈": "Lee Chang-hun",
  "서울시 미디어허브: 명동성당, 알고 보면 더 새롭다": "Seoul Media Hub: Myeongdong Cathedral (Korean)", "서울 중구청: 순례역사길": "Jung-gu Office, Seoul: Pilgrimage History Walk (Korean)", "서울시 미디어허브: 한국기독교역사문화관": "Seoul Media Hub: Korea Christian History and Culture Museum (Korean)",
  "명동대성당: 미사 시간과 사무실 안내": "Myeongdong Cathedral: Mass times and office hours (Korean)", "1898 광장: 이용 안내": "1898 Plaza: visitor information (Korean)", "서울대교구: 가톨릭미술이야기 해설": "Archdiocese of Seoul: Catholic Art Story tour (Korean)", "배재학당역사박물관: 관람 안내": "Pai Chai Hakdang History Museum: visiting (Korean)",
  "한국정교회 대교구: 지역 성당 안내": "Orthodox Metropolis of Korea: our parishes (Korean)", "서울관광재단: 서울주교좌성당": "Seoul Tourism Organization: Anglican Cathedral (Korean)",
  "서울시 미디어허브: 서울대성당": "Seoul Media Hub: Anglican Cathedral (Korean)", "서울시 미디어허브: 서소문성지역사박물관": "Seoul Media Hub: Seosomun Shrine History Museum (Korean)", "서울시 미디어허브: 절두산": "Seoul Media Hub: Jeoldusan (Korean)",
  "대한성서공회: 전시실 소개": "Korean Bible Society: the exhibition room (Korean)", "연세대학교 박물관: 관람 안내": "Yonsei University Museum: visiting (Korean)", "서울신문: 공세리성당": "Seoul Shinmun: Gongseri Church (Korean)",
  "아주경제: 교황이 찾은 성지": "Aju Business Daily: shrines the Pope visited (Korean)", "파이낸셜뉴스: 해미국제성지": "Financial News: Haemi International Shrine (Korean)", "서울신문: 전동성당": "Seoul Shinmun: Jeondong Cathedral (Korean)",
  "한국민족문화대백과사전: 천주교 순교자 묘": "Encyclopedia of Korean Culture: tomb of Catholic martyrs (Korean)", "한국학중앙연구원: 두동교회 구 본당": "Academy of Korean Studies: the old chapel of Dudong Church (Korean)",
  "위키백과: 소록도": "Wikipedia: Sorokdo (Korean)", "위키백과: 마가렛 피사렉": "Wikipedia: Margaritha Pissarek (Korean)", "다음 뉴스: 윤기 이사장 이야기(2025)": "Daum News: the story of her son Yun Ki, 2025 (Korean)", "서울신문: 계산성당": "Seoul Shinmun: Gyesan Cathedral (Korean)",
  "한국관광공사 열린관광: 한국기독교역사박물관": "Korea Tourism Organization accessible travel: Korean Christian History Museum (Korean)", "경기관광공사: 한국기독교역사박물관": "Gyeonggi Tourism Organization: Korean Christian History Museum (Korean)", "안산시: 최용신기념관": "Ansan City: Choi Yong-sin Memorial Hall (Korean)", "한국민족문화대백과사전: 샘골교회": "Encyclopedia of Korean Culture: Saemgol Church (Korean)", "화성시독립운동기념관": "Hwaseong Independence Movement Memorial (Korean)", "한국관광공사 열린관광: 화성시독립운동기념관": "Korea Tourism Organization accessible travel: Hwaseong Independence Movement Memorial (Korean)", "한국민족문화대백과사전: 수원 제암리 참변": "Encyclopedia of Korean Culture: the Jeam-ri massacre (Korean)", "홍천군: 한서남궁억기념관": "Hongcheon County: Hanseo Namgung Eok Memorial (Korean)", "한국민족문화대백과사전: 모곡학교": "Encyclopedia of Korean Culture: Mogok School (Korean)", "한국관광공사 열린관광: 풍수원성당": "Korea Tourism Organization accessible travel: Pungsuwon Church (Korean)", "한국민족문화대백과사전: 횡성 풍수원성당": "Encyclopedia of Korean Culture: Pungsuwon Church (Korean)", "충청북도 어울리길: 탑동 양관": "North Chungcheong Province: Tap-dong missionary houses (Korean)", "한국민족문화대백과사전: 청주 탑동 양관": "Encyclopedia of Korean Culture: Tap-dong missionary houses (Korean)", "배론성지": "Baeron Shrine (Korean)", "한국관광공사 열린관광: 배론성지": "Korea Tourism Organization accessible travel: Baeron Shrine (Korean)", "대전관광공사: 오정동 선교사촌": "Daejeon Tourism Organization: Ojeong-dong missionary village (Korean)", "인돈학술원": "The Linton Academy, Hannam University (Korean)", "천주교 청주교구: 부강 성당": "Diocese of Cheongju: Bugang Church (Korean)", "세종시 소식지: 부강성당": "Sejong City news: Bugang Church (Korean)", "손양원 목사 기념관": "Rev. Son Yang-won Memorial (Korean)", "한국민족문화대백과사전: 손양원": "Encyclopedia of Korean Culture: Son Yang-won (Korean)", "국가유산청: 진주 문산성당": "Korea Heritage Service: Munsan Church, Jinju (Korean)", "한국기독교선교박물관": "Korean Christian Mission Museum (Korean)", "한국관광공사 열린관광: 한국기독교선교박물관": "Korea Tourism Organization accessible travel: Korean Christian Mission Museum (Korean)", "국가유산청: 울산 언양성당과 사제관": "Korea Heritage Service: Eonyang Church and rectory, Ulsan (Korean)", "대구제일교회: 대구기독교역사관": "Daegu Jeil Church: Daegu Christian History Museum (Korean)", "한국관광공사 열린관광: 대구기독교역사관": "Korea Tourism Organization accessible travel: Daegu Christian History Museum (Korean)", "제주관광공사: 방주교회": "Jeju Tourism Organization: Bangju Church (Korean)",
  "서울 중구청: 정동 한바퀴 해설": "Jung-gu Office, Seoul: guided loop of Jeongdong (Korean)", "서울시 미디어허브: 배재학당역사박물관": "Seoul Media Hub: Pai Chai Hakdang History Museum (Korean)", "한국관광공사 정보: 중명전": "Korea Tourism Organization info: Jungmyeongjeon (Korean)", "한국관광공사 정보: 정동교회": "Korea Tourism Organization info: Chungdong Church (Korean)"
});
Object.assign(FEEL_EN.captions, {
  "go-bethel": "Bethel Chapel, built of red brick, with a round window in its square bell tower.", "go-myeongdong": "A red-brick cathedral among tall buildings, with its clock tower on the left.", "go-myeongdong-2": "The cathedral on its hill. Even among tall buildings, the pointed tower catches your eye first.", "go-myeongdong-3": "A tall window in the brick wall. Count the flowers in the coloured glass.", "go-myeongdong-4": "The cathedral at night. The tower comes closer as you climb the steps.", "go-gyesan-2": "Inside. The arched ceiling runs all the way to the altar.", "go-gyesan-3": "A stained-glass window of a saint holding a book and an axe.", "go-jeoldusan-2": "The museum is on the left, and the church is up the steps, with a square tower above it.", "go-jeoldusan-3": "A tree-lined path at the shrine, good for a slow walk and a talk.", "go-haemi-2": "A round church with eaves like a traditional Korean house. Above the door, Jesus stands with open arms.", "go-haemi-3": "The Haemi Martyrs' Tower and the round grave in front of it.", "go-solmoe-2": "The rebuilt house where Father Kim Dae-geon was born. A statue sits in prayer in the yard.", "go-solmoe-3": "A path through the pines. 'Solmoe' means a small hill covered with pine trees.", "go-solmoe-4": "Red light from the stained glass fills the church.", "go-jeondong-2": "Looking up at three towers, a tall one in the middle and a small one on each side.", "go-jeondong-3": "Jeondong Cathedral from above at dusk, with the city of Jeonju behind it (2018).", "go-jeongdong-5": "The old classroom building of Pai Chai Hakdang, now the Pai Chai Hakdang History Museum (2013).", "go-jeongdong-6": "Simpson Memorial Hall at Ewha Girls' High School, a red-brick building from 1915 (2013).", "go-jeongdong-7": "Inside Jungmyeongjeon, where the Protectorate Treaty was forced on Korea in 1905 (2014).", "go-yangnim-5": "The Wilson house at the top of the steps, home to a missionary family about a hundred years ago.", "go-gongseri-2": "Gongseri Cathedral in summer. The door is at the top of the steps.", "go-gongseri-3": "A huge tree in the church yard. How many people would it take to hug it?", "go-gongseri-4": "A stable with a Korean lattice window. Can you find who is standing around baby Jesus? (January 2013)", "go-anglican-2": "Rows of arched windows behind the autumn leaves (2013).", "go-anglican-3": "The golden mosaic at the front, with Jesus at the top (2013).", "go-isidore-2": "Horses grazing in the wide pasture.", "go-isidore-3": "The St. Isidore farm, spread out below a small volcanic hill.", "go-sorokdo-2": "A wooden path between the pines and the sea (2012).", "go-sorokdo-3": "A monument in Central Park. The words on its base say that Hansen's disease can be cured (2012).", "go-pungsuwon": "A brick church in a mountain village, with a round window in the middle of its bell tower.", "go-pungsuwon-2": "The church at the end of a path of spring flowers. A great tree half hides the bell tower.", "go-baeron": "A garden in the valley, with a tiled-roof house beyond the little bridge.", "go-baeron-2": "A church building of bare concrete. What does its curved wall remind you of?", "go-baeron-3": "Long tables in the shade of the trees, in front of a two-story building with a tiled roof.", "go-daegujeil": "A red-brick chapel with a white steeple. The windows change shape on each floor.", "go-daegujeil-2": "The old chapel is on the left. Through the stone gate on the right is the Yangnyeongsi Museum of Oriental Medicine.", "go-bangju": "A church that seems to float on the water, with silver triangles covering its roof.", "go-bangju-2": "Inside the chapel, where wooden pillars line up like the ribs of a ship.", "go-history": "An Underwood typewriter (1945 model). This is not the museum itself, but a typewriter by the same company as one on display.",
  "go-anglican": "A cathedral of stone and red brick, with Korean roof tiles on top.", "go-seosomun": "The martyrs' memorial in Seosomun Historic Park. The museum lies under this park.", "go-jeoldusan": "Jeoldusan seen from across the frozen Han River.", "go-soongsil": "The main gate of Soongsil University, where the museum is. This is not the museum itself.",
  "go-bskorea": "The first page of the Korean New Testament printed in 1904. This is not a photo of the exhibition room.", "go-gongseri": "A red-brick church on a hill among great leafless trees.", "go-solmoe": "The rebuilt birthplace of Father Kim Dae-geon, with white flowers at the end of the porch (2014).", "go-haemi": "The domed church and its tall tower, with a great rock and a pavilion in the yard.",
  "go-jeondong": "A cathedral of red brick and gray stone, with a round dome on each tower.", "go-chimyeong": "The round grave where the family rests together, with a stone cross behind it.", "go-dudong": "A small hanok chapel with a tiled roof.", "go-sorokdo": "A low island across a calm sea: the shore of Sorokdo (2018).", "go-aeyang": "The stone chapel of Aeyangwon, where Rev. Son Yang-won lived among the people.",
  "go-gongsaeng": "A misty morning on Yudalsan in Mokpo, the hill where Gongsaengwon stands.", "go-gyesan": "Pointed bell towers and a round window behind the trees.", "go-isidore": "The grave of Father McGlinchey by a stone wall beside the ranch."
});
(function () {
  var P = FEEL_EN.places, Q = { catholic: "My mom goes to the Catholic church. Does that mean she won't be saved?", jesa: "We do ancestral rites at Chuseok. Is it okay for me to bow?", suffer: "Why doesn't God heal sick people?" };
  function set(id, o) { P[id] = Object.assign(P[id] || {}, o); }
  /* 원래 있던 여덟 곳 */
  set("ganghwa", { visit: "10:00–18:00 · check Mondays · free", asof: "December 2026", how: "10:00–18:00, free · The Korea Tourism Organization lists it as open every day, but Ganghwa County lists it as closed on Mondays. If you plan to go on a Monday, please call first · Phone 032-934-6171" });
  set("yanghwajin", { visit: "Mon–Sat 10:00–17:00 · closed Sundays · free", asof: "December 2026", how: "Mon–Sat 10:00–17:00, closed Sundays, free · Guided tours on weekdays at 10:00, 11:30, and 14:00, and on Saturdays at 10:00, 11:30, 13:30, and 15:00 (book online by 9 p.m. the day before) · Phone 02-332-9174", with: "Jeoldusan Martyrs' Shrine is right next door. Walk both and you meet the first stories of Catholics and Protestants in Korea together." });
  set("jeongdong", { name: "Chungdong First Methodist Church and Jeongdong-gil", addr: "46 Jeongdong-gil, Jung-gu, Seoul", visit: "The street is always open · free", asof: "December 2026", mapq: "Chungdong First Methodist Church Seoul",
    feel: "In 1885 the American missionary Appenzeller bought a small hanok and began a church here. In 1897 it consecrated this red-brick chapel, now a national Historic Site. The Pai Chai Hakdang History Museum and the Anglican Cathedral of Seoul stand on the same street.",
    how: "You can walk the street at any time. To see inside Bethel Chapel, please ask the church (02-753-0001~3). The church's history room is listed as open Tue–Fri 10:00–17:00 and Sat 10:00–14:00, by reservation only (Jung-gu Office, Seoul)." });
  set("stnicholas", { addr: "43 Mapo-daero 18-gil, Mapo-gu, Seoul", visit: "9:00–18:00 · outside worship times", asof: "December 2026", how: "The official hours are 9:00–18:00. Worship is at 8:45 and 10:00 on Sundays, and at 9:00 and 17:00 on weekdays. It is a place of worship, so please call before you go · Phone 02-362-7005" });
  set("cheongna", { cardNote: "This card is about Gyesan Cathedral across the road. You can walk to both.", visit: "The hill is always open · houses closed for repair · free", asof: "December 2026", how: "The hill and its lanes are always open and free. The three missionary houses (the medical mission museum) have been closed for repairs since April 2023, and no reopening date has been set (museum 053-250-8881) · For a guided tour, call the Cheongna Hill guide house 053-424-6407", care: "You cannot go inside the houses now. Missionaries and their families rest in Eunhye Garden, so please walk quietly and do not run.", with: "Eunhye Garden, the cemetery of the missionaries and their families, is here too. Gyesan Cathedral is across the road." });
  set("kwon", { visit: "10:00–17:00 · closed Mondays · free", asof: "December 2026", how: "Tue–Sun 10:00–17:00, closed Mondays, January 1, and the days of Seollal and Chuseok, free · It takes 30 to 40 minutes to look around · Groups, please call first 054-858-0808" });
  set("geumsan", { addr: "407 Moak-ro, Geumsan-myeon, Gimje, North Jeolla", visit: "Outside worship times · free", asof: "November 2026", how: "It is listed as always open and free. People still worship here, so avoid worship times and contact the church before you go · Phone 063-548-4055", with: "Geumsansa Temple and Suryu Church are nearby, below Mount Moaksan." });
  set("yangnim", { addr: "77 Jejung-ro, Nam-gu, Jeonnam-Gwangju", name: "Yangnim-dong Missionary Village and Cemetery, Gwangju", visit: "The lanes are always open · ask about the buildings", asof: "December 2026", how: "You can walk the village lanes at any time. The district office offers a free guided walk for groups of five or more; apply at least a week ahead (062-607-2322). Course A includes the missionary cemetery. Ask the tourist information center whether you can see inside the buildings (062-676-4486)." });
  /* 새로 더한 열아홉 곳 */
  set("myeongdong", { name: "Myeongdong Cathedral", area: "Jung-gu, Seoul", line: "Twenty kinds of brick in the middle of the city", addr: "74 Myeongdong-gil, Jung-gu, Seoul", visit: "Outside Mass times · free", asof: "December 2026", q: Q.catholic,
    feel: "The cornerstone was laid in 1892 and this Gothic cathedral was consecrated in 1898. It was built with twenty kinds of red and gray brick fired in Korea. In the 1970s and 80s, people working for democracy took shelter here. It is a national Historic Site.",
    kids: "The clock tower is 45 m high, about as tall as a 15-story building. Tip your heads back to look up, and see how many colors of brick you can find.",
    how: "We could not find official visiting hours for the inside. There is Mass every day; on Sundays the next Mass after noon is at 4 p.m. The office is open Tue–Sat 9:00–19:00 and Sun 7:00–21:00 · Free · Please call before you go 02-774-1784",
    with: "The Jung-gu Office's free Pilgrimage History Walk starts here on Wednesdays, Fridays, and Saturdays. It rests in July–August and December–February (02-3396-4643). In some seasons the cathedral also offers a 'Catholic Art Story' tour (in autumn 2026 it ran from September to November, 02-727-2455).",
    keep: "A group photo in front of the cathedral", care: "Please be quiet during Mass. The way up is steep and there are steps at the main door. Strollers and wheelchairs can use the ramp at the side door on the left. Cars park in the 1898 Plaza underground parking (3,000 won for the first 30 minutes)." });
  set("history", { name: "Korea Christian History and Culture Museum", area: "Eunpyeong-gu, Seoul", line: "140 years of Protestant Korea in one place", addr: "94 Jingwan 1-ro, Eunpyeong-gu, Seoul", visit: "Tue–Sat 10:00–17:00 · Sunday afternoons · closed Mondays", asof: "December 2026", mapq: "한국기독교역사문화관",
    feel: "This museum opened in August 2025 at the foot of Bukhansan. It tells the story of Protestant Christianity in Korea in order, from the late 19th century to today. A Korean New Testament from 1887 and an early Korean–English dictionary have been on display.",
    kids: "Look for the old typewriter. It was made by the company founded by the missionary Underwood's elder brother. Guess how people typed with it.",
    how: "Tue–Sat 10:00–17:00 (last entry 16:30), Sun 13:30–17:30 (last entry 17:00), closed Mondays and public holidays · Children up to 13 free, teenagers 2,000 won, adults 3,000 won · Groups of 10 or more can book a guided tour ahead",
    keep: "A drawing of one thing of yours that might be in a museum in 100 years", care: "The museum focuses on Protestant history. For the Catholic story, go on to Jeoldusan or Seosomun. Displays can change." });
  set("anglican", { name: "Anglican Cathedral of Seoul", area: "Jung-gu, Seoul", line: "A cathedral that waited 70 years to be finished", addr: "15 Sejong-daero 21-gil, Jung-gu, Seoul", visit: "Weekdays 11:00–16:00 · check Saturdays", asof: "December 2026",
    feel: "Building began in 1922, but the money ran out, and in 1926 the work stopped with only about half finished. It waited almost 70 years and was completed in 1996. Korean roof tiles rest on a Western building with round arches.",
    kids: "Find the Korean roof tiles on top of the Western walls. Talk about how it would feel to wait 70 years.",
    how: "You can see inside on weekdays 11:00–16:00 (the Seoul Tourism Organization says from 10:00). Some sources say it is open on Saturdays and others say it is closed, so please call before you go. On Sundays it is open for worship only · Near City Hall Station, exit 3 · No parking · Phone 02-730-6611",
    with: "Follow the stone wall of Deoksugung Palace and you reach Jeongdong-gil.", keep: "One thing you have not finished yet, written down", care: "Avoid worship times, and look around quietly inside." });
  set("seosomun", { name: "Seosomun Shrine History Museum", area: "Jung-gu, Seoul", line: "Looking up at the sky from under the ground", addr: "5 Chilpae-ro, Jung-gu, Seoul", visit: "9:30–17:30 · closed Mondays · free", asof: "December 2026",
    feel: "The crossroads outside Seosomun, the West Small Gate, was a busy market and also an execution ground of the Joseon dynasty. Many Catholics lost their lives here in the persecutions of 1801, 1839, and 1866. Today there is a museum under the park, and on its third basement level a plaza opens to the sky.",
    kids: "Look up at the sky from the sunken Sky Plaza, and say how it feels in one word.",
    how: "9:30–17:30 (last entry 17:00), closed Mondays, January 1, and the days of Seollal and Chuseok, free · Groups book ahead on the website · Phone 02-3147-2401",
    with: "Jeongdong-gil and Myeongdong Cathedral are in the same district.", keep: "One word that came to you in the Sky Plaza", care: "This was an execution ground. With young children, please explain before you go." });
  set("jeoldusan", { name: "Jeoldusan Martyrs' Shrine", area: "Mapo-gu, Seoul", line: "A church on a rocky hill by the Han River", addr: "6 Tojeong-ro, Mapo-gu, Seoul", visit: "9:30–17:00 · closed Mondays · free", asof: "December 2026",
    feel: "This hill was once called Jamdubong, 'silkworm-head peak,' for its shape. Many Catholics lost their lives here in the persecution of 1866, and it came to be called Jeoldusan. A memorial church and a museum were built in 1966, one hundred years later.",
    kids: "Look together and see whether the hill really looks like a silkworm.",
    how: "The museum is open 9:30–17:00, closed Mondays; offerings are accepted instead of a fee · Near Hapjeong Station · If you come as a group or by large bus, please talk with them first · Phone 02-3142-4434",
    with: "Yanghwajin Foreign Missionary Cemetery is right next door. Walk both and you meet the first stories of Catholics and Protestants in Korea together.", keep: "A photo looking down on the Han River", care: "The story includes executions and martyrdom. Please explain to young children beforehand." });
  set("soongsil", { name: "Korean Christian Museum at Soongsil University", area: "Dongjak-gu, Seoul", line: "Old Bibles and books one man gathered all his life", addr: "369 Sangdo-ro, Dongjak-gu, Seoul", visit: "Mon–Fri 10:00–16:30 · closed Sundays · free", asof: "December 2026",
    feel: "Professor Kim Yang-seon spent his life collecting materials on Korean Christianity, and his family donated them to make this museum. It holds the 1895 Korean 'Pilgrim's Progress,' whose pilgrims wear Korean horsehair hats.",
    kids: "Look for the pilgrim in a Korean hat. It helps to ask ahead whether it is on display.",
    how: "Mon–Fri 10:00–16:30; 2nd and 4th Saturdays in term time 10:00–15:00; closed Sundays and public holidays (and Saturdays in school vacations), free · Some afternoons are closed, so check the notices on the website first · Near Soongsil University Station, Line 7 · Groups please call ahead 02-820-0752",
    keep: "One thing you would like to collect all your life, written down" });
  set("bskorea", { name: "Bible Exhibition Room, Korean Bible Society", area: "Seocho-gu, Seoul", line: "The road the Korean Bible has traveled", addr: "2569 Nambusunhwan-ro, Seocho-gu, Seoul", visit: "Weekdays 9:00–17:00 · please call first", asof: "November 2026",
    feel: "See how the Korean Bible changed, from the first Gospel of Luke in 1882 and the whole Bible of 1911 to the translation read today. There are also copies of very old Bibles such as the Dead Sea Scrolls.",
    kids: "Find words in the old Bibles that are spelled differently today.",
    how: "2nd floor of the Seocho building. Weekdays 9:00–17:00 (lunch break 12:00–13:00), closed Sundays and public holidays · Please call to check before you go 02-2103-8700", keep: "One old letter you like, copied by hand" });
  set("underwood", { name: "Underwood Family Memorial, Yonsei University", area: "Seodaemun-gu, Seoul", line: "Built by a missionary's son, given away by his own son", addr: "On the Yonsei University campus, Seodaemun-gu, Seoul", visit: "Mon–Sat 9:30–17:00 · closed Sundays", asof: "December 2026",
    feel: "The son of Underwood, the missionary who laid the roots of Yonsei University, built this house in 1927. It was badly damaged in the Korean War. His grandson rebuilt it using the old stone walls, and gave it to the university in 1974. It became a registered cultural heritage site in 2021.",
    kids: "Find the old stone walls laid in 1927.", how: "It is on Yonsei's Sinchon campus. Mon–Sat 9:30–17:00, closed Sundays and public holidays · Groups book ahead 02-2123-3338",
    with: "Walk on to the Yun Dong-ju Memorial Hall on the same campus. The Underwood family rests at Yanghwajin Foreign Missionary Cemetery.", keep: "A story about one thing your family has handed down" });
  set("gongseri", { name: "Gongseri Church, Asan", area: "Asan, South Chungcheong", line: "A red church that has grown old with its trees", addr: "10 Gongseriseongdang-gil, Inju-myeon, Asan, South Chungcheong", visit: "Open daily · free · parking", asof: "December 2026",
    feel: "In the Joseon dynasty, grain paid as tax was stored on this site. The French priest Devise came in 1895 and stayed 34 years. The church was completed in 1922. Several films and dramas were shot here.",
    kids: "Pick the biggest tree and look up at the church from under it.", how: "Open daily, free, parking available · Pilgrims' Mass is at 11:00 Mon–Sat and 11:30 on Sundays · Ask the church office (9:00–16:00) about the museum first · Phone 041-533-8181",
    with: "The old rectory is now a museum about the Catholic story of this area. Around Christmas the grounds are lit up in the evenings as a 'Christmas Village' (the dates change every year).", keep: "A drawing of the big trees and the church", care: "Please look around quietly during Mass. The second floor of the museum tells of persecution and holds martyrs' relics, so please explain to young children beforehand." });
  set("solmoe", { name: "Solmoe Shrine, Dangjin", area: "Dangjin, South Chungcheong", line: "The pine hill where Father Kim Dae-geon was born", addr: "132 Solmoe-ro, Ugang-myeon, Dangjin, South Chungcheong", visit: "Open daily · free", asof: "December 2026",
    feel: "Kim Dae-geon, the first Korean Catholic priest, was born here in 1821. Four generations of his family, from his great-grandfather on, included martyrs. In 2014 Pope Francis came to pray at the rebuilt house.",
    kids: "'Solmoe' means pines that make a mountain. Walk the pine path and notice what it smells like.", how: "Open every day, with no entrance fee. Mass is at 7:00 and 11:00 every day. Please call first to ask the memorial hall's hours · Phone 041-362-5021",
    keep: "A photo on the pine path", care: "The story includes martyrdom. Please explain to young children beforehand." });
  set("haemi", { name: "Haemi International Shrine, Seosan", area: "Seosan, South Chungcheong", line: "A field that remembers people without names", addr: "13 Seongji 1-ro, Haemi-myeon, Seosan, South Chungcheong", visit: "Always open · free · parking", asof: "December 2026",
    feel: "In the persecutions of the late Joseon dynasty, many Catholics were brought to Haemi and lost their lives. More than a thousand are said to have died, most of them farmers whose names were not kept. In 2020 the Holy See approved it as an international shrine.",
    kids: "Talk about how we can remember people whose names were lost.", how: "Listed as always open, every day. Free, with free parking · Please ask first when the buildings are open · Phone 041-688-3183",
    with: "Haemieupseong Fortress is close by.", keep: "A one-line prayer for the people without names", care: "The story includes frightening executions. Please tell it carefully to young children. Pets are not allowed in the shrine." });
  set("jeondong", { name: "Jeondong Cathedral, Jeonju", area: "Jeonju, North Jeolla", line: "A cathedral where Korea's first Catholic martyrs died", addr: "51 Taejo-ro, Wansan-gu, Jeonju, North Jeolla", visit: "9:00–17:00 · open daily · free", asof: "December 2026", q: Q.jesa,
    feel: "In 1791 Yun Ji-chung and Kwon Sang-yeon were executed outside Jeonju's Pungnammun Gate for refusing ancestral rites. They are recorded as the first Catholic martyrs of Korea. About a hundred years later the land was bought, and the outside of the cathedral was finished in 1914.",
    kids: "Count the round domes on the towers. The foundation is said to hold stones from the old city wall.", how: "9:00–17:00, open daily, free · Hard to see inside during Mass · Please follow the cathedral's rules on photos · Phone 063-284-3222",
    with: "It stands at the entrance to Jeonju Hanok Village. Chimyeongjasan Shrine goes well with it.", keep: "A drawing of the round domes", care: "The story includes an execution, so children will need an explanation. Please dress neatly." });
  set("chimyeong", { name: "Chimyeongjasan Shrine, Jeonju", area: "Jeonju, North Jeolla", line: "A hill where seven of one family rest", addr: "120 Baramssoeneun-gil, Wansan-gu, Jeonju, North Jeolla", visit: "Always open · free · hill path", asof: "December 2026",
    feel: "Seven members of the family of Yu Hang-geom, who lost his life in the persecution of 1801, rest in one grave at the top of this hill. His eldest son Yu Jung-cheol and daughter-in-law Yi Sun-i are remembered as a couple who promised to live as brother and sister.",
    kids: "From the top you can look down on Jeonju. Find the way you came.", how: "Always open, every day. Walking up to the tomb and the memorial church and back down takes 2 to 2.5 hours. There is a pilgrims' Mass at 11:00 every day. Parking available · Groups, please call ahead 063-285-5755",
    with: "Jeondong Cathedral and Jeonju Hanok Village are nearby.", keep: "One promise you want to keep, written down", care: "It is a hill path, so wear comfortable shoes and bring water. Adults should explain the story of persecution and execution." });
  set("dudong", { name: "The Old Chapel of Dudong Church, Iksan", area: "Iksan, North Jeolla", line: "An L-shaped chapel built of driftwood pine", addr: "17-1 Dudong-gil, Seongdang-myeon, Iksan, North Jeolla", visit: "Please ask the church before you go",
    feel: "This L-shaped chapel was built in 1929. The members, most of them tenant farmers, found a site in a vegetable field and are said to have bought pine logs cheaply after a ship carrying them sank. Men sat on one side and women on the other.",
    kids: "Find the corner where the building bends. That is where the preacher stood.", how: "People still worship here. Please ask the church when you can visit.",
    with: "Geumsan Church in Gimje also has an L-shaped chapel. They are good to see together.", keep: "An L-shaped paper chapel", care: "The L shape is a trace of the days when men and women sat apart. Talk about that time together, too." });
  set("sorokdo", { name: "Hansen's Disease Museum, Sorokdo", area: "Goheung, South Jeolla", line: "The island where Marianne and Margaritha lived", addr: "82 Sorokhaean-gil, Doyang-eup, Goheung, Jeonnam-Gwangju", visit: "9:30–16:30 · closed Mondays · free", asof: "December 2026", q: Q.suffer,
    feel: "People with Hansen's disease once had to live together on this island. Marianne and Margaritha, nurses from Austria, cleaned wounds with their bare hands and grew old here without pay. In 2005 they left quietly, leaving one letter.",
    kids: "Their letter said they did not want to be a burden. Talk about how those who leave and those who stay might feel.", how: "Tue–Sun 9:30–16:30, closed Mondays, January 1, and the Seollal and Chuseok holidays, free · The whole island is a hospital, so you can see only the open areas, such as the museum and Central Park · Groups of 10 or more can book a guide (061-840-0696) · Phone 061-840-0693",
    keep: "A short letter to someone you are thankful for", care: "Patients here were confined and operated on against their will. People still live on the island, so please keep to the open areas and the photo rules." });
  set("aeyang", { name: "Rev. Son Yang-won Martyrdom Memorial, Yeosu", area: "Yeosu, South Jeolla", line: "He lost two sons and still chose forgiveness", addr: "70-62 Sandol-gil, Yeosu, Jeonnam-Gwangju", visit: "9:00–17:00 · closed Wednesdays and Sundays · free", asof: "November 2026",
    feel: "Rev. Son Yang-won lived at Aeyangwon among people with Hansen's disease. In 1948 he lost two sons, yet he pleaded for the life of a student who had taken part, and took him in as an adopted son.",
    kids: "Why is it hard to forgive? Don't look for the right answer; let everyone share a thought.", how: "October–March 9:00–17:00, April–September 9:00–18:00, closed Wednesdays and Sundays, free · Sources differ a little about closed days, so please call before you go · Phone 061-682-9534",
    keep: "One thing you would like to forgive, written down and kept to yourself", care: "The story includes killings, so be careful with young children. Many people died in the Yeosu–Suncheon events, so please don't tell it from one side only." });
  set("gongsaeng", { name: "Gongsaengwon, Mokpo", area: "Mokpo, South Jeolla", line: "Yun Hak-ja, the mother who never left the children", addr: "At the foot of Yudalsan, Mokpo, Jeonnam-Gwangju", visit: "Children live here · always contact them first", asof: "November 2026", mapq: "목포 공생원",
    feel: "The young evangelist Yun Chi-ho founded this orphanage in 1928. When he did not come home during the war, his Japanese-born wife Yun Hak-ja (Tauchi Chizuko) stayed with the children. When she died in 1968, Mokpo held its first citizens' funeral.",
    kids: "Talk about what it would mean to become someone's home in a place where you were not born.", how: "Children still live here. Please contact them first and ask whether there is anything you may visit.",
    keep: "One thing to say first to a new friend", care: "This is the children's home. Please don't go in or take photos without permission." });
  set("gyesan", { name: "Gyesan Cathedral, Daegu", area: "Jung-gu, Daegu", line: "Twin towers that rose again after a fire", addr: "10 Seoseong-ro, Jung-gu, Daegu", visit: "Outside Mass times · free", asof: "December 2026",
    feel: "The first church here, a hanok built in 1899, burned down after only 40 days. People gathered money and in 1902 raised the present church, with two pointed bell towers and a round rose window. It is a national Historic Site.",
    kids: "Find the two towers side by side and the round, flower-shaped window.", how: "Free · You cannot look around inside or take photos during Mass. There are eight Masses on Sundays, from 6:30 until night, so weekdays are easier (Tue–Fri Mass is at 6:30, 11:30, and 19:30) · Phone 053-254-2300 · Public parking nearby is easier",
    with: "Dongsan Cheongna Hill is across the road. The cathedral and the missionary village face each other.", keep: "A round window cut from colored paper", care: "Please be quiet during Mass." });
  set("isidore", { name: "Saemi Eunchong Garden, Jeju", area: "Hallim, Jeju", line: "A garden inside the ranch of the 'pig priest'", addr: "15 Saemiso-gil, Hallim-eup, Jeju", visit: "Open all day · free · parking", asof: "December 2026",
    feel: "From 1954 Father McGlinchey, who came from Ireland, built a ranch with the poor people of the village and opened a hospital that treated them for free. The garden inside the ranch is always open for prayer.",
    kids: "Walk the wide grassland and find the old arched building called Tesiphon.", how: "Open all day, every day, free, with parking and restrooms · Phone 064-796-4181 (St. Isidore Retreat House)",
    keep: "A group photo on the grass", care: "This is a place of prayer, so please walk quietly. Check first whether you may enter Tesiphon and other parts of the ranch." });
  /* 2026-12-15 더한 열다섯 곳 (한국어는 feel-places.js의 add 끝쪽) */
  set("icheon", { name: "Korean Christian History Museum, Icheon", area: "Icheon, Gyeonggi", line: "Pyongyang's Jangdaehyeon Church, rebuilt small in the yard", addr: "10-13 Daepyeong-ro 214beon-gil, Daewol-myeon, Icheon, Gyeonggi", visit: "Tue–Fri 10:00–17:00 · Sat 10:00–15:30 · free", asof: "December 2026",
    feel: "This museum opened in 2001 with more than 100,000 old Bibles, books, and photographs gathered by Elder Han Yeong-je, a Christian publisher. In the yard stands a one-fifth-size copy of Jangdaehyeon Church in Pyongyang, a place we cannot visit today.",
    kids: "Look in the old Korean Bibles for letters that are written differently today. Then walk once around the small chapel in the yard and see what shape it is.",
    how: "Tue–Fri 10:00–17:00, Sat 10:00–15:30 (last entry 14:30), closed for lunch 12:00–13:00 · Closed Sundays, Mondays, January 1, Seollal, Chuseok, Children's Day, and Christmas · Free · Guided tours five times a day, booked ahead · About 40 people can go in at a time · Phone 031-632-1391",
    keep: "One letter copied from an old Bible", after: "Is there something you would like to collect for a long time? Who would you like to show it to?",
    care: "The women's restroom is small, so the museum asks groups to stop at a rest area on the way.", cardNote: "The museum is said to hold another Gospel that Yi Su-jeong translated, Matthew, from 1884." });
  set("choiyongshin", { name: "Choi Yong-sin Memorial Hall, Ansan", area: "Ansan, Gyeonggi", line: "The village where the teacher in the novel 'Evergreen' really taught", addr: "64 Saemgolseo-gil, Sangnok-gu, Ansan, Gyeonggi", visit: "9:00–18:00 · closed Mondays · free", asof: "December 2026",
    feel: "In 1931 Choi Yong-sin, a seminary student, came to this village as a teacher sent by the YWCA. She borrowed the chapel and taught children and villagers Korean letters, the Bible, and sewing. She died of illness in January 1935, asking to be buried where she could see the school and hear its bell. The heroine of the novel 'Evergreen' (Sangnoksu) was modeled on her.",
    kids: "Find the 1936 copy of 'Evergreen' in the gallery, then read the words on the back of her gravestone outside.",
    how: "Tue–Sun 9:00–18:00 (last entry 17:30), closed Mondays, January 1, and the Seollal and Chuseok holidays, free · About 10 minutes on foot from Sangnoksu Station, Line 4 · Groups book ahead on the Ansan city website · Phone 031-481-3040",
    with: "Her grave is in the same park, and Saemgol Church, where she taught, is right beside it.", keep: "One thing you could teach someone, written down", after: "Of all the things you know, what would you most like to teach someone?",
    care: "This is the story of a young teacher who died of illness. Please walk quietly by the grave.", cardNote: "This card is about Namgung Eok, who opened a school in a Gangwon village at about the same time." });
  set("jeamri", { name: "Jeam-ri and the Hwaseong Independence Movement Memorial", area: "Hwaseong, Gyeonggi", line: "A village that remembers its burned chapel", addr: "34 Jeamgoju-ro, Hyangnam-eup, Hwaseong, Gyeonggi", visit: "Memorial hall 10:00–18:00 · closed Mondays · free", asof: "December 2026",
    feel: "On April 15, 1919, Japanese soldiers gathered some twenty men of the village in the chapel, shot them, and set it on fire. It was soon after people had called for independence at a nearby market. Christians and followers of Cheondogyo died together. From the next day, missionaries such as H. H. Underwood and Frank Schofield came and told the world in photographs and reports. It is a national Historic Site.",
    kids: "Find the statue of Schofield with his bicycle and camera. Beside it is a Canadian sugar maple planted by his granddaughter.",
    how: "Memorial hall 10:00–18:00 (last entry 17:00), closed Mondays, January 1, and the days of Seollal and Chuseok, free. The site itself is always open · Groups of 20 or more book ahead (groups 031-5189-6523 · guided tours 031-5189-6537) · The children's gallery for ages 3–7 takes group bookings on weekdays only · Phone 031-5189-1950",
    with: "Across the road are the historic site and Jeam Church, where people still worship. Balan Manse Market is nearby.", keep: "One name you want to remember, written down", after: "Some people saw a wrong and told the world with photos and words. What could I do?",
    care: "People lost their lives here. Tell young children first that 'this is a place to remember neighbors who suffered.' The main gallery is dark, with sounds of gunfire and films of flames. Sources differ on how many people died." });
  set("namgung", { name: "Hanseo Namgung Eok Memorial, Hongcheon", area: "Hongcheon, Gangwon", line: "A school that hid roses of Sharon among the mulberry trees", addr: "667 Hanseo-ro, Seo-myeon, Hongcheon, Gangwon", visit: "9:00–18:00 · closed Mondays · free", asof: "December 2026",
    feel: "In 1919 Namgung Eok, once a newspaper publisher, built a small tiled chapel in this mountain village and began a school inside it. In the school field he hid seedlings of mugunghwa, Korea's national flower, among mulberry seedlings and sent them to schools and churches across the country. After he was arrested in 1933, the school was closed and the chapel was torn down. The chapel you see was rebuilt in 2004.",
    kids: "Find the embroidered map of Korea filled with mugunghwa. Inside the rebuilt chapel are a reed organ and the white cloth that once divided the men's and women's seats.",
    how: "9:00–18:00, closed Mondays, January 1, and the Seollal and Chuseok holidays, free, with parking (Korea Tourism Organization). Another guide says 10:00–17:00, so please call first · Phone 033-430-4488",
    with: "Hanseo Church next door is still a place of worship. The village has a mugunghwa garden, and Namgung's grave is on the hill behind Hanseo Elementary School (stone steps).", keep: "A drawing of one mugunghwa name tag",
    care: "One model shows the police questioning people they had arrested. Please tell young children about it first." });
  set("pungsuwon", { name: "Pungsuwon Catholic Church, Hoengseong", area: "Hoengseong, Gangwon", line: "A brick church in the hills, built by people who had been in hiding", addr: "30 Gyeonggang-ro Yuhyeon 1-gil, Seowon-myeon, Hoengseong, Gangwon", visit: "The yard is always open · outside Mass times", asof: "December 2026",
    feel: "Catholics fleeing persecution came into these hills, cleared fields, baked pottery, and made a village. In 1888 it became the first parish in Gangwon. Father Jeong Gyu-ha stayed for 47 years and built this brick church with the people. Sources give different years for its completion, between 1907 and 1910.",
    kids: "Find the thatched house and the great zelkova tree in the yard. Inside the church, the wooden pillars are painted with lines to look like brick.",
    how: "The yard is always open. Mass is at 11:00 on Sundays and Tue–Sat, 19:00 on Saturdays, and 7:00 on Mondays · Please call first about the old rectory and the museum on the hill (church 033-342-0035 · museum 033-342-7024)",
    with: "The old brick rectory is behind the church. Look for two chimneys of its heated floor on the back wall.", keep: "A group photo under the great tree", after: "Is there a place where you feel safe? What makes it so?",
    care: "Please wait in the yard during Mass. Tell the story of the persecution in a way that fits the children's age.", cardNote: "This card is about a book that believers copied by hand in the years of persecution." });
  set("tapdong", { name: "Tap-dong Missionary Houses, Cheongju", area: "Cheongju, North Chungcheong", line: "Korean tiles on red-brick houses", addr: "9 Tapdongyanggwan-gil, Sangdang-gu, Cheongju", visit: "House 2: Wed, Fri, Sat · call ahead for the school grounds", asof: "December 2026",
    feel: "American missionaries built these houses to live and work in about a hundred years ago. Six built by 1932 still stand, with Korean roof tiles on Western red-brick walls. House 2 remembers Jason Purdy, a missionary who fell ill and died here. His wife built it with Christmas offerings from churches and Sunday schools in America.",
    kids: "Compare the houses with tiled roofs and the one with a metal roof. Only House 2 has metal.",
    how: "House 2 (Cheongju Bible seminary) is open on Wed, Fri, and Sat, and on Mon, Tue, and Thu mornings only (043-253-6414) · Houses 3–6 are inside Ilshin Girls' Middle and High Schools, so contact the school first (high school 043-257-7560 · middle school 043-256-7322) · Guided tours 043-223-1259",
    with: "House 4, inside the school, is a museum of Christian history in North Chungcheong. Missionaries' gravestones stand in front of it.", keep: "A drawing of the tiled roof and the metal roof side by side", after: "If you built a house in a faraway country, what would you want to learn from the people there?",
    care: "House 1 is someone's home, so please do not go there. This is a working school: do not photograph students, and look around quietly. There is no parking.", cardNote: "This card is about another building with Korean tiles on Western walls." });
  set("baeron", { name: "Baeron Shrine, Jecheon", area: "Jecheon, North Chungcheong", line: "A thatched school in a valley shaped like the bottom of a boat", addr: "296 Baeronseongji-gil, Bongyang-eup, Jecheon", visit: "9:00–17:00 · Mass daily at 11:00 · parking", asof: "December 2026",
    feel: "In the persecution of 1801 Hwang Sa-yeong hid for eight months in a cave for baking pottery and wrote a long letter on silk, 122 lines in tiny letters. In 1855 a school to train priests opened in a three-room thatched house in this valley. Father Choe Yang-eop, who walked to believers' villages all over the country, is buried here too.",
    kids: "Find the copy of the silk letter in the cave. How small are the letters? Then compare the thatched school with your own classroom.",
    how: "9:00–17:00 (one page says until 18:00) · Mass daily at 11:00 · Groups and guided tours: apply at the office first · Parking · No pets · Phone 043-651-4527",
    with: "The cave, the thatched house, a church shaped like a boat, and a sculpture park are all here together.", keep: "A one-line letter in the tiniest handwriting you can manage", after: "Is there something you want to say but find hard to say? Who would you tell, and how?",
    care: "The letter also asked for foreign soldiers to come and stop the persecution, and people still disagree about it. There are stories of executions, so choose what to tell young children. The cave and the thatched house were rebuilt later.", cardNote: "Hwang Sa-yeong, who wrote the letter, was put to death outside Seosomun in Seoul. This card is about that place." });
  set("ojeong", { name: "Ojeong-dong Missionary Village, Daejeon", area: "Daedeok-gu, Daejeon", line: "A missionary village left in the woods of a university", addr: "70 Hannam-ro, Daedeok-gu, Daejeon", visit: "Walk the woods · call a day ahead to see inside", asof: "December 2026",
    feel: "Missionaries of the Southern Presbyterian Church in the United States lived in these houses from 1955 while they were founding a college. The red-brick walls carry Korean tiled roofs. Inside, the beams show as in a hanok, but the bathrooms and boilers were Western. Today an academy that remembers William Linton, the college's founder, uses them.",
    kids: "Find a brick house with a tiled roof. Then close your eyes and count how many kinds of birdsong you hear.",
    how: "To see inside, call the Linton Academy by the day before (042-629-7929 · 9:00–18:00, closed for lunch 12:00–13:00) · If you plan to go on a Saturday or Sunday, please ask first whether you can look around",
    with: "The university's central museum (042-629-7696) and natural history museum are on the same campus.", keep: "A birdsong written down in letters", after: "What in your home would you like to show a friend from another country?",
    care: "People study and do research here. Please do not touch the buildings, and walk quietly.", cardNote: "This card is about another building with Korean tiles on Western walls." });
  set("bugang", { name: "Bugang Catholic Church, Sejong", area: "Bugang-myeon, Sejong", line: "A hanok church and a stone church side by side in one yard", addr: "33 Bugang 4-gil, Bugang-myeon, Sejong", visit: "9:00–21:00 · open every day · free", asof: "December 2026",
    feel: "A hanok built in 1934 and a stone church built in 1962 stand on either side of a zelkova tree. After the war, they say, a bell rang at three in the afternoon and villagers came with bowls to receive powdered milk and corn porridge. It is a Registered Cultural Heritage of Korea.",
    kids: "How are the roofs and windows of the two churches different? Is anything the same?",
    how: "9:00–21:00, open every day, free, with parking (Korea Tourism Organization) · Sunday Mass is at 10:30 · A little over 10 minutes on foot from Bugang Station · Phone 044-275-4132",
    keep: "One snack to share together next week, chosen by everyone", after: "If a bell rang in your neighborhood to share something, what would you like it to be?",
    care: "People still celebrate Mass here. Please wait in the yard during Mass.", cardNote: "This card is about another church built as a hanok (Anglican)." });
  set("haman", { name: "Rev. Son Yang-won Memorial, Haman", area: "Haman, South Gyeongsang", line: "A memorial beside the thatched house where he was born", addr: "39 Deoksan 4-gil, Chirwon-eup, Haman, South Gyeongsang", visit: "Mon–Sat 9:00–18:00 · closed Sundays", asof: "December 2026",
    feel: "Rev. Son Yang-won, who lived with people with Hansen's disease at Aeyangwon in Yeosu, was born here in 1902. He was imprisoned for refusing to worship at Japanese shrines. After liberation, he pleaded for the life of a young man who had taken part in killing his two sons, and took him in as a son.",
    kids: "Find the rebuilt thatched house beside the memorial. Then say how the three galleries feel different from one another.",
    how: "Mon–Sat 9:00–18:00, closed Sundays · Please call first to ask about public holidays and guided tours for groups · Phone 055-587-7770",
    with: "There is also a memorial to Rev. Son in Yeosu. The names are alike, so check that your map says Haman.", keep: "One word that stayed with you",
    care: "It tells how his two sons and Rev. Son himself lost their lives, and there is a dark passage, so it suits ages 11 and up. People still see the Yeosu–Suncheon Incident in different ways, so please do not explain it from one side only." });
  set("munsan", { name: "Munsan Catholic Church, Jinju", area: "Jinju, South Gyeongsang", line: "A church with a steeple beside the older tiled church", addr: "9-4 Somun-gil 67beon-gil, Munsan-eup, Jinju", visit: "Tue–Sat · Sunday mornings only · closed Mondays", asof: "December 2026",
    feel: "A tiled hanok church built in 1923 and a Western-style church built in 1937 share one yard. When the congregation grew they built the new church but did not pull down the old one, so you can see at a glance how churches changed. It is a Registered Cultural Heritage of Korea.",
    kids: "Find one thing that is the same in both churches and three that are different.",
    how: "Tue 14:00–19:30, Wed–Fri 9:00–17:30, Sat 9:00–21:00, Sun 8:00–12:00, closed Mondays · Closed 12:00–14:00 from Wed to Sat · Free, with parking · Phone 055-761-5453",
    keep: "A group photo in front of both churches", after: "Is there something you would like to keep even after you make something new?",
    care: "Please do not go in during Mass. Ask at the office before you look inside.", cardNote: "This card is about another church built as a hanok (Anglican)." });
  set("busanmuseum", { name: "Korean Christian Mission Museum, Busan", area: "Dongnae-gu, Busan", line: "A small museum of old Korean Bibles and Bibles of the world", addr: "13 Chungnyeol-daero 202beonga-gil, Dongnae-gu, Busan", visit: "Tue–Sat 10:00–17:00 · free · book online", asof: "December 2026",
    feel: "Dongnae Jungang Church opened this museum in 2009. It has about 1,000 Bibles, magazines, and photographs from the early Korean church, along with Bibles and hymnals from many countries and household things of the past.",
    kids: "Count how many Bibles you can find in the letters of other countries.",
    how: "Tue–Sat 10:00–17:00, closed Sundays, Mondays, and public holidays, free · Check the booking calendar on the website and apply · It sometimes closes to change exhibitions, so read the notices first · About 2 minutes on foot from Suan Station (Line 4), exit 2 · Parking for two cars · Phone 051-555-3096",
    keep: "The most surprising letter you saw, copied down", after: "How would it feel if every book were in a language you could not read?",
    care: "Many of the books are very old. Promise first not to tap on the glass cases." });
  set("eonyang", { name: "Eonyang Catholic Church and Museum, Ulsan", area: "Ulju-gun, Ulsan", line: "A church that keeps books copied by hand", addr: "11 Gugyodong 1-gil, Eonyang-eup, Ulju-gun, Ulsan", visit: "Church always open · call about the museum · free", asof: "December 2026",
    feel: "Built in 1936, this is the first Catholic church in Ulsan. Its old rectory is now a museum with 696 objects, such as Korean catechisms that believers copied by hand in the years of persecution and a 1910 catechism told in 68 pictures. It is a Registered Cultural Heritage of Korea.",
    kids: "Look for the catechism that taught with pictures. Can you find one you understand without reading?",
    how: "The church is always open and free. Please call first about the museum (church 052-262-5312 · shrine 052-262-5313) · Sunday Mass is at 6:30, 9:00, 11:00, and 18:00",
    keep: "One line of Scripture you like, copied by hand", after: "If there were only one copy of a book, which sentence would you copy and keep?",
    care: "Please be quiet during Mass. Displays can change.", cardNote: "A hand-copied version of this book is said to be in the museum at Eonyang." });
  set("daegujeil", { name: "Daegu Christian History Museum (Old Jeil Church)", area: "Jung-gu, Daegu", line: "A chapel built one brick at a time", addr: "23 Namseong-ro, Jung-gu, Daegu", visit: "Tue–Sat 10:00–17:00 · closed Sundays and Mondays", asof: "December 2026",
    feel: "Church members raised this red-brick chapel in 1933 with 'buy one brick' offerings, and a few years later added a bell tower 33 m high. After the church moved to a new building, the old chapel became a museum with early Korean Bibles and the old church bell.",
    kids: "Look up at the bell tower and see how the windows change on each floor. Inside, find the old church bell.",
    how: "Tue–Sat 10:00–17:00, closed Sundays and Mondays · This is not where Jeil Church worships now (Dongsan-dong), so search for '23 Namseong-ro' · Phone 053-256-5441",
    with: "The Yangnyeongsi Museum of Oriental Medicine is next door. You can also walk to Gyesan Cathedral and Cheongna Hill.", keep: "A drawing of the 'one brick' you would like to give", after: "If you gave one brick to a house built together, what would yours be?",
    care: "A wall scorched by a fire in 1950 is kept as it was. There are also stories of people arrested for calling for independence.", cardNote: "This card is about Gyesan Cathedral, which you can walk to." });
  set("bangju", { name: "Bangju Church, Jeju", area: "Seogwipo, Jeju", line: "A church like an ark on the water", addr: "113 Sallongnam-ro 762beon-gil, Andeok-myeon, Seogwipo, Jeju", visit: "Outside always open · call to see inside", asof: "December 2026",
    feel: "This church was built with Noah's ark in mind. Shallow water runs around it, so the building seems to float. It was designed by Itami Jun (Yoo Dong-ryong), a Korean architect born and raised in Japan.",
    kids: "Watch how the church's reflection changes when the wind blows. Look for the triangles that cover the roof, too.",
    how: "You can see the outside at any time, but the lawn is closed during worship (Sundays 9:30, 11:00, 13:00, and Wednesdays 11:00) · Guides give different hours for the inside, so please call first · No parking for vehicles with 14 or more seats · Use the restroom in the café across from the parking lot · Phone 064-794-0611",
    keep: "One photo of the church reflected in the water", after: "If you could choose one thing to take on the ark, what would it be?",
    care: "The water is right beside the building. Hold young children's hands, and take photos from the wide lawn. People still worship here, so please look around quietly.", cardNote: "This card is about a monastery that looks toward Mount Ararat, known for the story of Noah's ark." });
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
  "kb-lee": { t: "Yi Su-jeong's Gospel of Mark", q: "When the first American missionaries came to Joseon in 1885, they already carried a Gospel in Korean. Who had translated it?" },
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
  "kor-namgung": { t: "Namgung Eok and the Mugunghwa School", q: "An old man made a bed of flower seedlings in the yard of a village school. Why were the seedlings burned?", ask: "What 'small seedling' could I plant now, so that one day it blooms in someone's yard?" },
  "kb-jikhae": { t: "Seonggyeong Jikhae, the Gospels explained in Korean", q: "Before there was a Korean Bible, how did the Catholics of Joseon read the Gospels in their own language?" },
  "ksg-first": { t: "Korea's first hymnals", q: "Korea's first hymnal had 27 songs, but something you would expect was missing. What was it?" },
  "arm-khorvirap": { t: "Khor Virap Monastery, Armenia", q: "They say a man was shut in a deep pit for 13 years because of his faith. How did he survive, and how did the country change?" },
  "art-monreale": { t: "The golden mosaics of Monreale Cathedral" },
  "ren-isenheim": { t: "Grünewald, The Isenheim Altarpiece", q: "This altarpiece hung in the chapel of a hospital for people with a terrible disease. What did the patients see in it?", ask: "What picture or words would you want beside you in your most painful hour?" },
  "bq-thomas": { t: "Caravaggio, The Incredulity of Saint Thomas", q: "One disciple could not believe that Jesus had risen. Did Jesus scold him, or do something else?", ask: "What is something you believed only after you touched it yourself?" },
  "sf-sagrada": { t: "Sagrada Família", q: "An architect gave his whole life to this church and never saw it finished. Who has been building it for the more than 140 years since?", ask: "Is there something you want to begin even if you never see it finished? Who would you like to build it with?" }
};

/* 곳마다의 갈래 — 도우미(feel-ask.js)가 읽어요. 한국어는 feel-places.js의 kind (2026-12-15) */
FEEL_EN.kind = {
  ganghwa: "Anglican church", yanghwajin: "Protestant missionary cemetery", jeongdong: "Protestant (Methodist) church and a street of early mission schools", stnicholas: "Orthodox cathedral", cheongna: "Protestant missionary houses", kwon: "museum of a children's author (he rang the bell at a Protestant church)", geumsan: "Protestant church", yangnim: "Protestant missionary village and cemetery",
  myeongdong: "Catholic cathedral", history: "Protestant museum", anglican: "Anglican cathedral", seosomun: "museum at a Catholic martyrs' site", jeoldusan: "Catholic martyrs' shrine", soongsil: "university museum (Protestant)", bskorea: "Bible exhibition (run by many denominations together)", underwood: "memorial house on a university campus (Protestant missionary family)",
  gongseri: "Catholic church", solmoe: "Catholic shrine", haemi: "Catholic martyrs' shrine", jeondong: "Catholic church", chimyeong: "Catholic martyrs' shrine", dudong: "Protestant church", sorokdo: "national hospital museum (story of two Catholic nurses)", aeyang: "Protestant memorial hall", gongsaeng: "home where children live (founded by a Protestant evangelist)",
  icheon: "Protestant museum", choiyongshin: "memorial hall (a Protestant village teacher)", jeamri: "site and memorial of the 1919 independence movement (a Protestant church stood here)", namgung: "memorial hall (a Protestant educator)", pungsuwon: "Catholic church", tapdong: "Protestant missionary houses", baeron: "Catholic shrine", ojeong: "Protestant missionary houses",
  bugang: "Catholic church", haman: "Protestant memorial hall", munsan: "Catholic church", busanmuseum: "Protestant museum", eonyang: "Catholic church and museum", daegujeil: "Protestant history museum", bangju: "Protestant church",
  gyesan: "Catholic cathedral", isidore: "Catholic prayer garden", macau: "ruins of a Catholic church", colmar: "art museum", potsdam: "art museum", sagrada: "Catholic basilica"
};
Object.assign(FEEL_EN.ui, { "공식 안내": "Official site", "휠체어와 유모차": "Wheelchairs and strollers", "나이": "Ages", "휠체어 · 유모차로": "Wheelchair or stroller", "들어가는 길에 턱이 없거나 경사로가 있어요": "step-free or with a ramp at the entrance", "한국관광공사 열린관광에 적힌 안내예요(2026년 12월에 확인).": "From the Korea Tourism Organization's accessible travel guide (checked December 2026).", "열린관광에서 보기": "See the guide (in Korean)", "가기 전에 전화로 한 번 더 확인해 주세요.": "Please call to check once more before you go." });

/* 휠체어 · 유모차 안내 (feel-places.js의 step과 짝 · 2026-12-15) */
FEEL_EN.step = {
  jeongdong: "No step at the church entrance, with an elevator and an accessible restroom.",
  myeongdong: "The way up is steep. The main door has steps, so use the ramp at the side door on the left; inside is flat. One wheelchair can be borrowed.",
  seosomun: "Wheelchairs and strollers can be borrowed. There is an elevator and an accessible restroom with a changing table, but no nursing room.",
  yanghwajin: "No step at the entrance, but some paths inside are dirt and some parts cannot be reached by wheelchair.",
  jeoldusan: "A ramp runs from the parking lot to the museum entrance, and a wheelchair can be borrowed.",
  soongsil: "There are ramps at the entrance and in the galleries, and an elevator.",
  ganghwa: "There is a ramp on the way in. Wheelchairs and strollers are not available to borrow.",
  gongseri: "No step at the entrance, and wheelchairs can go inside the church. Wheelchairs and strollers can be borrowed.",
  solmoe: "Level paths lead to the restroom, the statue of Father Kim Dae-geon, and his birthplace. Two wheelchairs can be borrowed.",
  haemi: "Three wheelchairs can be borrowed and there is an accessible restroom. The guide does not say whether there are steps on the way in, so please call first.",
  jeondong: "There is a ramp to the cathedral entrance. The guide says nothing about the inside, so please call first.",
  chimyeong: "You have to walk up a hill path to the tomb and the memorial church. It is hard with a wheelchair or a stroller.",
  yangnim: "The village lanes are listed as step-free for wheelchairs. The missionary cemetery is up on a hill.",
  gyesan: "The main door has steps, so use the ramp at the side door on the left. A wheelchair can be borrowed.",
  kwon: "No step at the entrance, with an elevator, an accessible restroom, and a playroom for toddlers.",
  isidore: "No step at the garden entrance. There is no accessible restroom, according to the guide.",
  icheon: "There is a ramp and no step at the entrance. There is no elevator or accessible restroom, and wheelchairs are not available to borrow.",
  jeamri: "The memorial hall has an elevator and accessible restrooms, and wheelchairs can be borrowed. There is a ramp on the way into the historic site.",
  pungsuwon: "There is a ramp on the way in and an accessible restroom.",
  baeron: "There is an accessible restroom at the parking lot. The guide says nothing about the paths inside, so please call first.",
  busanmuseum: "No step at the entrance, with an elevator and an accessible restroom. The door opens by hand.",
  daegujeil: "There is a ramp on the way in and an accessible restroom.",
  bangju: "One guide says there is no step at the entrance, but the Jeju Tourism Organization marks it 'very difficult.' Please call first."
};

/* 2026-12-15 더한 행사 열세 가지의 영어 (한국어는 feel-data.js의 MAKE 끝쪽) */
Object.assign(FEEL_EN.make, {
  emmaus: {
    name: "The Emmaus walk", title: "Walk in pairs, then break bread and share it", branch: "Many churches", origin: "Churches in southern Germany and Austria · Easter Monday",
    when: "Around the third Sunday of Easter (in Europe, Easter Monday)", time: "1.5 hours", keep: "A card with the story you heard on the way",
    bible: "Luke 24:13–35", since: "It is an Easter Monday custom in Austria and southern Germany. Lutheran churches in Bavaria also walk 'Emmaus ways' together on this day.",
    story: ["After Jesus died, two disciples were walking sadly to a village called Emmaus.", "A stranger they met on the road walked with them and told them stories from Scripture.", "Only when he broke bread that evening did they see that he was the risen Jesus."],
    root: "The one who walked the sad road with them was Jesus.",
    need: ["Story cards (one each)", "A few round loaves", "Water and wet wipes", "A first-aid kit"],
    steps: ["Set out in pairs, asking each other, 'What stayed with you most this week?'", "Walk slowly for about 1 km. Stop in two places and read half of the Emmaus story at each.", "When you arrive, sit in a circle, tear the bread by hand, and give a piece to the person next to you.", "Share in a few words when your heart felt warm. Walk back a little faster, like the disciples with good news."],
    church: "Pair an older person who came alone with a child. On a rainy or dusty day, a few laps of the church hallway work too.",
    care: "Have an adult walk the route beforehand, and put one adult at the front and one at the back. Avoid crossing roads. Tell the children this bread is a snack, not Communion. Check for wheat, milk, and egg allergies.",
    home: "After dinner, walk once around the neighborhood and share one moment today when your heart felt warm.",
    src: [["University of Innsbruck: Easter Monday customs (German)", "https://www.uibk.ac.at/de/geschichte-ekw/datenbanken/feste-und-braeuche/ostermontag/"], ["Lutheran Church in Bavaria: materials for Emmaus walks (German)", "https://www.bayern-evangelisch.de/downloads/ELKB_emmauspilgern2023.pdf"]]
  },
  galilee: {
    name: "Breakfast by the Sea of Galilee", title: "A morning meal beside an empty net", branch: "Many churches", origin: "From the story in John 21",
    when: "A warm morning around the fourth Sunday of Easter", time: "1 hour", keep: "A paper fish with the name of someone you are thankful for",
    bible: "John 21:1–17", since: "A spring 2022 lesson from Abingdon Press, a United Methodist publisher, is called 'Breakfast on the Beach.' The net game and the breakfast table are our own suggestion.",
    story: ["The disciples threw their nets all night and caught nothing.", "At dawn Jesus was on the shore with fish and bread over a charcoal fire, and he called them to come and have breakfast.", "Peter, who had said he did not know Jesus, ate that breakfast too, and was asked to 'feed my sheep.'"],
    root: "Before any scolding, Jesus made breakfast for a disciple who had failed.",
    need: ["A blue cloth and a large wrapping cloth (the net)", "Paper fish", "Rice balls or bread, and warm tea", "A food box for neighbors"],
    steps: ["Spread the blue cloth. Hold the net together and lift up the paper fish.", "Sit in a circle on the floor and serve one another breakfast.", "Talk about a time you made a mistake and someone was kind to you again.", "Write the name of someone you are thankful for on a paper fish, and put a packet or a can of food in the box for neighbors."],
    church: "Try it before the Sunday morning service. You will also learn which children come without breakfast.",
    care: "Do not use a real charcoal fire. If you serve fish, take out every bone, and check for fish, wheat, and egg allergies.",
    home: "Tomorrow morning, serve one another a spoonful of rice and call, 'Come and have breakfast!'",
    src: [["Abingdon Press: Breakfast on the Beach, spring 2022 lesson", "https://www.sharingtheheart.org/hp_wordpress/wp-content/uploads/2022/03/apr-24.pdf"]]
  },
  ruth: {
    name: "Gleaning with Ruth", title: "Leaving a little more than you have to", branch: "Many churches", origin: "From the Book of Ruth · June, when barley is cut in Korea",
    when: "The first or second Sunday of June, at the barley harvest", time: "1.5 hours", keep: "A grain of barley rubbed out by hand",
    bible: "Ruth 2; Leviticus 19:9–10", since: "Since 1979 the Society of St. Andrew in the United States has gathered vegetables and fruit left in the fields with volunteers and sent them to neighbors. The church-school activity is our own suggestion.",
    story: ["The law in the Bible says not to cut the corners of the field and to leave the fallen grain for the poor and for strangers.", "Ruth, who came from another country, gathered grain in Boaz's field so that she and her mother-in-law could eat.", "Boaz told his workers to pull out a little grain on purpose and leave it for Ruth."],
    root: "A love that leaves a little more than the rule asks.",
    need: ["Barley ears, or a photo of them", "Fruit and vegetables with odd shapes", "Paper bags", "Barley tea and barley cakes"],
    steps: ["Listen to Ruth's story, then rub a barley ear in your hands to get one grain.", "Buy fruit and vegetables left unsold at the market because of their shape, and let the children pack them in bags. If your church has a field nearby, ask the owner first and gather what is left.", "Put 'a little more,' one extra piece, into each bag.", "Take the bags to neighbors with an adult, then share barley tea and barley cakes."],
    church: "In Korea barley was cut by around June 6. Ruth, too, gathered grain in the barley harvest. The activity also suits Early Harvest Thanksgiving, the first Sunday of July in many Korean churches.",
    care: "Keep the sharp barley beards away from eyes and hands. Never enter someone's field without permission. Do not photograph the people who receive the bags, and check for grain allergies.",
    home: "When you cook dinner, make a little extra and think together about whom to share it with.",
    src: [["Alliance to End Hunger: the Society of St. Andrew", "https://alliancetoendhunger.org/society-of-st-andrew-growing-to-so-much-more-than-food-rescue/"], ["Encyclopedia of Korean Folk Culture: Mangjong, the barley harvest (Korean)", "https://folkency.nfm.go.kr/topic/detail/3736"]]
  },
  john: {
    name: "A Christmas story in summer", title: "The moment he wrote the name, he could speak", branch: "Many churches", origin: "Catholic, Orthodox, Anglican, Lutheran · June 24, the birth of John the Baptist",
    when: "The Sunday nearest June 24", time: "50 minutes", keep: "A name board with its meaning, and a 'six months to Christmas' calendar",
    bible: "Luke 1:5–25, 57–66", since: "Many churches remember the birth of John the Baptist on June 24, six months before Christmas. The activity below is our own suggestion.",
    story: ["Old Zechariah could not believe the angel who told him he would have a son, so he could not speak until the baby was born.", "When the baby came, Zechariah wrote on a tablet, 'His name is John.' At once he could speak, and he praised God.", "John was born six months before Jesus, and he got the way ready for him."],
    root: "Someone who does not take the center, but points to the one who is coming.",
    need: ["Small blackboards or paper boards", "Chalk or markers", "A 'six months to Christmas' calendar sheet", "Cool fruit"],
    steps: ["For ten minutes no one speaks. Talk only by writing and drawing on the boards.", "Write your name on your board, with its meaning or a nickname you would like.", "Lift the boards together and break the silence: 'My name is…!'", "On the calendar, write one thing for each month that will help a friend shine."],
    church: "Ask the children to find out at home who gave them their names. The stories will be much richer.",
    care: "Some countries light bonfires on this day, but do not use fire. Find out beforehand if a child has been teased about a name, and help a child who does not know its meaning to choose a nickname that blesses.",
    home: "Tell your child who chose their name, and why.",
    src: [["EWTN News: why the Church celebrates the birthday of John the Baptist", "https://www.ewtnnews.com/vatican/summer-christmas-why-does-the-catholic-church-celebrate-the-birthday-of-st-john-the-baptist"]]
  },
  elders: {
    name: "Holding hands with grandparents", title: "Stories from those who have lived long", branch: "Many churches", origin: "Catholic 'Day for Grandparents and the Elderly' · fourth Sunday of July",
    when: "The fourth Sunday of July", time: "1 hour", keep: "One line from a story an older person told you",
    bible: "2 Timothy 1:5; Luke 2:25–38", since: "The Catholic Church has kept the fourth Sunday of July as a day for grandparents and the elderly since 2021. In some churches grandparents and grandchildren pray and sing together.",
    story: ["It was two older people, Simeon and Anna, who knew who the baby Jesus was in the temple.", "Paul wrote to Timothy that his faith had first lived in his grandmother Lois and his mother Eunice.", "That is how faith has come down, hand to hand, from those who have lived long to those who are young."],
    root: "Thankful that the stories of older people have reached us.",
    need: ["Paper fans", "Markers", "A cool drink or tea", "Rice cakes or fruit, cut small"],
    steps: ["Invite one or two older members and listen to 'the summer I remember most from childhood.'", "Let each child ask one question.", "Draw and write thanks on a paper fan and give it to them.", "Sit face to face, hold hands, and pray one sentence for each other."],
    church: "Many children have no grandparents nearby. Make it a day for 'all the older people of our church,' and have teachers choose the pairs beforehand.",
    care: "Use a cool room so the July heat is not hard on older guests. Cut rice cakes small so no one chokes, and serve them with tea.",
    home: "Call a grandparent and ask what they played in the summer when they were small.",
    src: [["Daily Missal of Korea: Day for Grandparents and the Elderly (Korean)", "https://missa.cbck.or.kr/DailyMissa/20250727"], ["Vatican: Angelus, January 31, 2021", "https://www.vatican.va/content/francesco/en/angelus/2021/documents/papa-francesco_angelus_20210131.html"], ["Catholic Times: a Mass with grandparents and grandchildren, 2026 (Korean)", "https://www.catholictimes.org/article/20260727500096"]]
  },
  potato: {
    name: "New potatoes and how to grow them", title: "Summer 1832: a note from an unexpected guest", branch: "Korean churches", origin: "The day the missionary Gützlaff planted potatoes in Korea · July 30, 1832",
    when: "Late July, when new potatoes come in", time: "50 minutes", keep: "A note on how to grow potatoes",
    bible: "1 Corinthians 3:6–9", since: "Godaedo Island in Boryeong holds an event in memory of Gützlaff every July. The activity below is our own suggestion.",
    story: ["In the summer of 1832 a British ship carrying the missionary Karl Gützlaff stopped near the islands of Korea's west coast.", "On July 30 he went ashore, planted potatoes, and wrote down how to grow them. At first, he says, the people told him not to.", "Potatoes had already come to Korea from the north a few years earlier. Still, that summer day, when food and the way to grow it were handed over together, is on record."],
    root: "One plants, another waters, and God makes it grow.",
    need: ["New potatoes", "Paper bags", "Colored pencils and note paper", "Steamed potatoes (cooked and cooled ahead)"],
    steps: ["Find Godaedo, off Boryeong, on a map and tell the story of the summer of 1832.", "Wash the potatoes and put three in each paper bag.", "Write and draw 'how to steam them well' or 'how to plant and grow them,' and stick it on the bag.", "Eat steamed potatoes and talk: what would you give first to a friend whose language you don't speak?", "Take the bags to neighbors or older church members."],
    church: "If your church has a garden, plant potatoes together in spring and dig them in June or July. The story will last a whole season.",
    care: "Potato sprouts and green skin are poisonous, so cut them away, and do not let children eat raw potato. Let hot potatoes cool before sharing. It is not true that he was the first to bring potatoes to Korea. The ship was looking for trade, and he is also criticized because he later interpreted on a ship that sold opium.",
    home: "Steam some potatoes for dinner and tell about a time a stranger helped you.",
    src: [["Gützlaff's journal: the part on Korea", "http://anthony.sogang.ac.kr/GutzlaffCorea.html"], ["Kukinews: the Gützlaff event on Godaedo, Boryeong (Korean)", "https://www.kukinews.com/article/view/kuk202207230020"], ["Encyclopedia of Korean Culture: potato (Korean)", "https://encykorea.aks.ac.kr/Article/E0000815"]]
  },
  vbs100: {
    name: "A day at summer Bible school, 100 years ago", title: "A summer of exercise, songs, and making things by hand", branch: "Korean churches", origin: "Korea's first vacation Bible schools · Jeongdong, Seoul, around 1922",
    when: "One Saturday in the July–August school vacation", time: "4 hours", keep: "A name tag written with a brush pen, and something made of clay",
    bible: "Deuteronomy 6:6–7; Mark 10:13–16", since: "It began around 1922 at Chungdong Church in Seoul with five teachers and a hundred children, and spread to churches all over the country. Another record tells of one in Seoncheon, in the north, the same year. Re-creating one of those days is our own suggestion.",
    story: ["About a hundred years ago, when summer vacation came, churches opened their doors and called in the children of the neighborhood.", "It began in Jeongdong, Seoul, in 1922 or 1923 and spread all over the country.", "Children did not only hear Bible stories. They exercised, sang, made things by hand, and learned how to keep clean."],
    root: "A summer classroom open wide to the children of the neighborhood.",
    need: ["Brush pens and drawing paper", "Colored paper and clay", "A handkerchief", "Rice balls and watermelon"],
    steps: ["At nine in the morning, write name tags with a brush pen and do warm-up exercises together.", "Sing 'Jesus Loves Me' and listen to a Bible story.", "Make a scene from the story with clay or folded paper.", "Play drop-the-handkerchief, wash your hands well, and have lunch.", "Sweep the street in front of the church together and finish."],
    church: "Ask older members what songs they sang and what presents they got at summer Bible school. If they have old photos, put them on the wall.",
    care: "Stay indoors in the midday heat and give plenty of water. Serve lunch made that day, and hand each child to a guardian at the end. Never press faith on children who do not go to church.",
    home: "Tell your child about the summer Bible school or the summer vacations of your own childhood.",
    src: [["iGoodNews: the history of summer Bible school in Korea (Korean)", "https://www.igoodnews.net/news/articleView.html?idxno=2908"], ["Encyclopedia of Korean Culture: Chungdong First Methodist Church (Korean)", "https://encykorea.aks.ac.kr/Article/E0050108"]]
  },
  lammas: {
    name: "Sharing the first loaf", title: "Half to eat, half for a neighbor", branch: "Many churches", origin: "Lammas in the churches of England · August 1",
    when: "Around the first Sunday of August", time: "1 hour", keep: "Half a loaf to take to a neighbor",
    bible: "Leviticus 23:9–14; John 6:35", since: "In old England, people brought bread made from the summer's first wheat to church on this day. An organization that supports rural churches in Britain still publishes worship resources for it.",
    story: ["The Bible says to give the first sheaf of the harvest to God.", "On August 1, people in old England brought bread made from the year's first wheat to church and gave thanks.", "The name Lammas comes from old words that mean 'loaf mass.'"],
    root: "Thanks that shares the first of everything.",
    need: ["Bread made from local wheat (or dough, if you have an oven)", "A bread knife (for adults)", "Paper bags and ribbon", "Rice cakes for children who cannot eat wheat"],
    steps: ["Name, one by one, the people who worked to bring this loaf to the table.", "Read about the first sheaf in Leviticus and give thanks.", "An adult cuts the loaf in half. Eat one half together now.", "Put the other half in a bag, tie a ribbon, and decide together whom to give it to."],
    church: "Without an oven, a loaf from the local bakery is enough. Ask the baker where the wheat came from.",
    care: "Check for wheat, milk, and egg allergies and have rice cakes ready. In hot weather avoid bread with cream. Tell the children this is a thank-you snack, not Communion.",
    home: "Before dinner tonight, name one by one the people who worked to bring this meal to you.",
    src: [["The Arthur Rank Centre: Lammas", "https://arthurrankcentre.org.uk/lammas/"]]
  },
  grape: {
    name: "The first grapes of the year", title: "Save the first taste and share it together", branch: "Orthodox", origin: "Orthodox Church · August 6, the Transfiguration",
    when: "The Sunday nearest August 6", time: "40 minutes", keep: "A small bunch of grapes for a neighbor",
    bible: "Mark 9:2–8", since: "On this day Orthodox churches bring the first grapes to be blessed. The Orthodox Church in Korea blesses grapes at its monastery in Gapyeong, and in 2024 the children sang songs they had learned at camp.",
    story: ["When Jesus went up a high mountain with three disciples, his clothes became dazzling white and shone.", "The Orthodox Church remembers this on August 6, and people bring the first grapes, ripened in the summer sun, to church and give thanks.", "They say that fruit made sweet by the light makes them think of the day when the whole world will be made beautiful."],
    root: "Thankful for everything that is changed by light.",
    need: ["Grapes (or any fruit you are eating for the first time this year)", "Scissors", "Plates and wet wipes", "Thank-you stickers"],
    steps: ["A week ahead, agree: 'Let's save the first grapes of the year and eat them together next week.'", "Darken the room a little, then turn on the light and tell how Jesus shone on the mountain.", "With the grapes in front of you, say thanks for the sun, the rain, and the people who grew them, and pray.", "Put the first grape in your mouth all together and say how it tastes. Put a sticker on small bunches and send them to neighbors."],
    church: "If grapes are not in season yet, peaches or plums are fine. If a church member grows fruit, ask them to tell about it.",
    care: "For young children, cut each grape lengthwise into four. A whole grape can block the throat. Check for fruit allergies and keep the fruit cold until you eat it.",
    home: "When you eat a fruit for the first time this year, say one thing you are thankful for before the first bite.",
    src: [["Orthodox Metropolis of Korea: the feast at the Monastery of the Transfiguration, 2024 (Korean)", "https://orthodoxkorea.org/%EA%B5%AC%EC%84%B8%EC%A3%BC-%EB%B3%80%EB%AA%A8-%EC%88%98%EB%8F%84%EC%9B%90-%EC%B6%95%EC%9D%BC/"], ["Saint Andrew Greek Orthodox Church: the tradition of blessing fruit on the Transfiguration", "https://saintandrewgoc.org/blog/2019/8/6/the-tradition-of-blessing-fruit-on-the-transfiguration"]]
  },
  lovefeast: {
    name: "Lovefeast", title: "Bread shared by a village that used to quarrel", branch: "Protestant", origin: "Moravian Church · Herrnhut, Germany, 1727",
    when: "The Sunday nearest August 13, or at the end of summer events", time: "50 minutes", keep: "A word of thanks from the person next to you",
    bible: "Acts 2:46–47; John 17:21", since: "Moravian churches still keep this service. They share slightly sweet buns and a drink, and they sing.",
    story: ["People who had fled from many places lived in the little village of Herrnhut in Germany, and they often quarreled because they thought differently.", "On August 13, 1727, hearts softened as they worshiped together. It is said that on that day they 'learned to love one another.'", "Ever since, Moravian churches have kept the 'lovefeast,' singing and sharing bread and a drink."],
    root: "A love that sits at the same table even when we think differently.",
    need: ["Soft rolls", "Cool juice or barley tea", "Paper cups", "Two easy songs"],
    steps: ["Listen to the story of Herrnhut and sing an easy song together.", "While everyone sings, older children quietly pass out the rolls and drinks.", "Wait until everyone has been served, give thanks, and eat together.", "Tell the person next to you one thing you are thankful for or sorry about."],
    church: "Try it when summer events end, or when groups feel shy with each other. It also works well in a service with adults. In Korean it is called aechan.",
    care: "Explain that this is 'a service with a snack,' not Communion. Do not force anyone to make up. Tell children who do not want to speak that a nod is enough. Check for wheat, milk, and egg allergies.",
    home: "Tonight, let each person say one thing they are thankful for before picking up a spoon.",
    src: [["A Moravian church in the United States: lovefeasts", "https://www.khmoravian.org/lovefeasts"], ["Wikipedia: Moravian Church", "https://en.wikipedia.org/wiki/Moravian_Church"]]
  },
  worldbread: {
    name: "Breads of many countries", title: "A table laid on a map of the world", branch: "Many churches", origin: "World Communion Sunday · Pittsburgh, United States, 1933",
    when: "The first Sunday of October", time: "1 hour", keep: "The flag of the country you prayed for",
    bible: "1 Corinthians 10:16–17", since: "It began at a Presbyterian church in Pittsburgh in 1933, and churches in many countries now keep it on the first Sunday of October.",
    story: ["In 1933 a church in Pittsburgh suggested that churches share Communion on the same day to remember that they are one.", "That day became World Communion Sunday, the first Sunday of October.", "Bread looks different in every country, but Paul wrote that because there is one bread, and we all share it, we are one body."],
    root: "Many shapes, one table.",
    need: ["A world map on a large sheet of paper", "Three or four kinds of bread and rice cake from different countries", "Toothpick flags", "Plates and wet wipes"],
    steps: ["Spread out the map and set each bread on its country.", "Mark each bread with a flag showing the country and what the bread is called.", "Tear off a little of each to taste. What tastes alike, and what tastes different?", "Choose one country and pray one sentence each for its children and churches."],
    church: "Ask a neighbor from another country, or a bakery they run, to make the bread. The stories will come with it.",
    care: "This table is a shared meal, not Communion. Churches differ on who takes part in Communion. Check for wheat, nut, and milk allergies, and agree not to make fun of any country's food.",
    home: "Find out which countries the food in your kitchen came from, and say a short prayer for one of them.",
    src: [["The United Methodist Church: What is World Communion Sunday?", "https://www.umc.org/content/what-is-world-communion-sunday"]]
  },
  stones: {
    name: "Twelve story stones", title: "What do these stones mean?", branch: "Church school activity", origin: "From the story in Joshua 4",
    when: "Your church's anniversary Sunday, or any time", time: "1.5 hours", keep: "The stone you painted (keep a photo)",
    bible: "Joshua 4:1–9", since: "A new suggestion made from the Bible story. We have not yet found a church that has done it.",
    story: ["On the day Israel walked across the dry bed of the Jordan, Joshua had twelve stones carried out of the middle of the river.", "They piled up the stones so that when children later asked, 'What do these stones mean?' they could tell them the story.", "They were stones that waited for a child's question."],
    root: "A story kept for the day a child asks.",
    need: ["Twelve stones the size of your palm", "Permanent markers or acrylic paint", "A notebook for the stories"],
    steps: ["Choose twelve people who have been in the church a long time. Two children visit each one.", "Ask, 'What day at our church will you never forget?' and write down the answer.", "Paint one picture or word on each stone to recall that story.", "Pile up the twelve stones together. When someone asks what a stone means, the child who painted it tells the story."],
    church: "It suits your church's anniversary. If you cannot find twelve people, one person can tell two stories. Tell the stories again whenever a new friend asks.",
    care: "Do not take stones from rivers or mountains; use stones sold at garden or craft shops. Pile them low so none falls on a foot. Hard memories may come up, so teachers should talk with the storytellers beforehand.",
    home: "Is there a day your family will never forget? Paint it on a stone and keep it by the front door."
  },
  samaritan: {
    name: "Good Samaritan day", title: "Practice in stopping", branch: "Church school activity", origin: "From the story in Luke 10",
    when: "Any time", time: "1 hour", keep: "A card on what to say when you call for help",
    bible: "Luke 10:25–37", since: "A new suggestion made from the Bible story. The city of Seoul lends CPR practice dolls to groups for free.",
    story: ["A man was robbed and lay on the road. Two people saw him and passed by on the other side.", "Then a Samaritan, whom people did not think of as a neighbor, stopped, bandaged his wounds, put him on his own animal, and took him to an inn.", "Jesus asked which of the three had become a neighbor to the man."],
    root: "Not asking who my neighbor is, but becoming one.",
    need: ["Bandages and gauze", "A first-aid kit", "A CPR practice doll (borrowed)", "Cards for practicing an emergency call"],
    steps: ["Listen to the story and talk: why did they pass by? Why did he stop?", "In pairs, practice wrapping a bandage.", "Without making a call, practice what you would say to 119: where, what happened, and who.", "Learn CPR with an adult who has been trained.", "Write down one place in your neighborhood where someone might need you to stop."],
    church: "If a nurse or a firefighter belongs to your church, invite them to teach.",
    care: "CPR should be taught by a trained adult and practiced only on a doll. Never call 119 for practice. Teach children to get an adult or call 119 first when a stranger needs help. Look out for children who have been hurt before.",
    home: "Check together where the first-aid kit is, and practice saying your home address clearly.",
    src: [["Seoul City: free loan of CPR training equipment (Korean)", "https://news.seoul.go.kr/safe/?p=513731"]]
  }
});
Object.assign(FEEL_EN.feel, {
  emmaus: ["A road walked together", "A Sunday afternoon after Easter. Two by two, you walk slowly and talk about what made you sad this week. Before you know it you have arrived, and you sit in a circle and break bread."],
  galilee: ["Breakfast on the shore", "Sunday morning, sitting around a blue cloth. You lift the empty net together, then put breakfast into your friend's bowl."],
  ruth: ["Grain dropped on purpose", "In the first heat of June, you rub an ear of barley in your palms and a grain or two come out. One more thing goes into every bag before you take them to your neighbors."],
  john: ["Writing instead of words", "Late June. For ten minutes no one speaks. Then everyone lifts a board with a name on it, and the silence breaks all at once."],
  elders: ["Hand over hand", "A cool room in midsummer. A wrinkled hand and a small hand hold each other. 'Grandma, what did you play in the summer?'"],
  potato: ["Potatoes with a note", "Three new potatoes go into a bag, with a drawing of how to steam them well. Like the guest on the shore nearly two hundred years ago."],
  vbs100: ["A summer classroom, 100 years ago", "Nine in the morning, and you start with exercises in the yard. You write your name with a brush, shape some clay, and share a watermelon."],
  lammas: ["The first loaf, cut in half", "The first Sunday of August smells of fresh bread. You eat one half together, and tie a ribbon around the other half for a neighbor."],
  grape: ["The first grape, all together", "You waited a whole week for the first grapes. On a Sunday in August, one, two, three, everyone puts the first one in their mouth."],
  lovefeast: ["Until everyone is served", "While the singing goes on, rolls and cool drinks pass from hand to hand. When the last person has theirs, you eat together."],
  worldbread: ["A table on the map", "Naan, baguette, and rice cake sit on a huge map of the world. You tear off a bite and think of a friend in that country."],
  stones: ["Stones that wait for a question", "You paint the story a grandmother told you and set the stone on the pile. When someone asks, 'What does this one mean?' it is time to tell it."],
  samaritan: ["The one who stopped", "You sit face to face and wrap a bandage, gently but firmly. Becoming a neighbor begins with your hands."]
});
Object.assign(FEEL_EN.borrow, {
  john: ["Six months to Christmas", "Not taking the center, but pointing to Jesus who is coming", "Keeping it as a saint's day, and the bonfire", "On the last Sunday of June, read the story of Zechariah in Luke 1, write names on boards, and fill a calendar with one small task for each month until Christmas. Children's eyes light up when they hear that Jesus' birthday is exactly six months away."],
  elders: ["A Sunday of older people's stories", "The story in 2 Timothy of faith passed from a grandmother and a mother to Timothy", "The name of the Catholic day and the order of its Mass", "It does not have to be the fourth Sunday of July. Around Parents' Day in May, or at a summer event, invite older members, listen to their childhood summers, then hold hands and pray for one another."],
  grape: ["First-fruit thanksgiving", "Giving thanks first, with the first taste of the year in front of you", "The rite of blessing the fruit, and keeping the feast day", "With the year's first fruit in front of you, read how Jesus shone in Mark 9, say thanks for the sun, the rain, and the people who grew it, and taste the first piece all together."],
  lammas: ["First-bread thanksgiving", "Offering the first of everything and sharing it with neighbors", "The old name that means 'loaf mass,' and the rite of blessing the bread", "Set one loaf of locally grown wheat in front and read about the first sheaf in Leviticus. Eat half together and take half to a neighbor. It also suits Early Harvest Thanksgiving, the first Sunday of July in many Korean churches."]
});
Object.assign(FEEL_EN.captions, {
  "east3-caravaggio": "Caravaggio, The Supper at Emmaus (1601). As he blesses the bread, the two disciples start in surprise.",
  "east4-witz": "Konrad Witz, The Miraculous Draft of Fishes (1444). Peter wades through the water toward Jesus.",
  "advent2-visitation": "The Visitation, a wood carving from Constance (about 1310–1320). Elizabeth, expecting John, and Mary, expecting Jesus, hold hands.",
  "xmas2-rembrandt": "Rembrandt, Simeon's Song of Praise (1631). In the dark temple one beam of light falls on Simeon holding the baby.",
  "ep4-bellini": "Giovanni Bellini, Transfiguration of Christ (about 1480). Jesus stands in white with Moses and Elijah beside him.",
  "pt4-tintoretto": "Tintoretto, The Miracle of the Loaves and Fishes (about 1545–50). A great crowd sits in groups and eats together.",
  "pt3-vangogh": "Van Gogh, The Good Samaritan (1890). He strains to lift the wounded man onto the animal's back."
});
Object.assign(FEEL_EN.ui, {
  "성경": "Bible", "해 온 곳": "Who does it", "이 그림으로 이야기 나누기": "Talk about this picture", "행사 사진이 아니라, 같은 성경 이야기를 그린 그림이에요.": "This is not a photo of the activity but a painting of the same Bible story.",
  "카라바조 「엠마오의 저녁 식사」": "Caravaggio, The Supper at Emmaus", "콘라트 비츠 「놀라운 고기잡이」": "Konrad Witz, The Miraculous Draft of Fishes", "「방문」 나무 조각": "The Visitation, wood carving", "렘브란트 「시므온의 찬송」": "Rembrandt, Simeon's Song of Praise", "벨리니 「그리스도의 변모」": "Bellini, Transfiguration of Christ", "틴토레토 「빵과 물고기의 기적」": "Tintoretto, The Miracle of the Loaves and Fishes", "반 고흐 「선한 사마리아인」": "Van Gogh, The Good Samaritan"
});

/* 먼저 있던 행사의 근거 (2026-12-15 — feel-data.js의 SRC30과 짝) */
Object.entries({wreath: [["Protestant Church in Germany (EKD): 170 years of the Advent wreath (German)", "https://www.ekd.de/news_2009_11_27_2_wichern_adventskranz.htm"]],
  star: [["Herrnhuter Sterne: how the star began", "https://www.herrnhuter-sterne.de/en/Entstehungsgeschichte.html"]],
  manger: [["Korean Catholic Encyclopedia: the manger (Korean)", "https://encyclopedia.catholic.or.kr/entry/653"], ["Vatican: a letter on the nativity scene, 2019", "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20191201_admirabile-signum.html"]],
  nicholas: [["Korean Catholic Encyclopedia: Saint Nicholas (Korean)", "https://encyclopedia.catholic.or.kr/entry/1166"], ["Britannica: Saint Nicholas Day", "https://www.britannica.com/topic/Saint-Nicholas-Day"]],
  lucia: [["Church of Sweden: Lucia (Swedish)", "https://www.svenskakyrkan.se/jul/lucia"]],
  dawn: [["Gospel Today: the dawn song, 2018 (Korean)", "https://www.gospeltoday.co.kr/news/articleView.html?idxno=2580"]],
  vasilopita: [["Saint Andrew Greek Orthodox Church: the tradition of the vasilopita", "https://saintandrewgoc.org/blog/2015/1/5/the-orthodox-tradition-of-the-vasilopita.html"]],
  starsingers: [["Die Sternsinger: questions and answers (German)", "https://www.sternsinger.de/sternsingen/faq/"]],
  questions: [["Mishnah Pesachim 10:4, the child's questions", "https://en.wikisource.org/wiki/Translation:Mishnah/Seder_Moed/Tractate_Pesachim/Chapter_10/4"]],
  eggs: [["Wikipedia: Egg tapping", "https://en.wikipedia.org/wiki/Egg_tapping"]],
  animals: [["Catholic Times: the blessing of animals, 2026 (Korean)", "https://www.catholictimes.org/article/20260102500036"]],
  martin: [["Sulpitius Severus: the life of Saint Martin", "https://www.newadvent.org/fathers/3501.htm"], ["Wikipedia: St. Martin's Day", "https://en.wikipedia.org/wiki/St._Martin%27s_Day"]],
  thanks: [["Encyclopedia of Korean Culture: Thanksgiving (Korean)", "https://encykorea.aks.ac.kr/Article/E0057868"]],
  lentbox: [["U.S. Catholic Bishops: What is Lent?", "https://www.usccb.org/prayer-worship/liturgical-year/lent"]],
  pretzel: [["Wikipedia: Pretzel", "https://en.wikipedia.org/wiki/Pretzel"]],
  palm: [["Britannica: Palm Sunday", "https://www.britannica.com/topic/Palm-Sunday"]],
  handwash: [["Korean Catholic Encyclopedia: the washing of feet (Korean)", "https://encyclopedia.catholic.or.kr/entry/2366"]],
  alleluia: [["Korean Catholic Encyclopedia: Alleluia (Korean)", "https://encyclopedia.catholic.or.kr/entry/4228"], ["New Liturgical Movement: Burying the Alleluia", "https://www.newliturgicalmovement.org/2019/02/burying-alleluia-2019.html"]],
  garden: [["The Church of England: things to do with children in spring", "https://www.churchofengland.org/faith/children-and-families/things-do-children-through-seasons-0/things-do-children-spring"]],
  sunrise: [["Salem Congregation: Easter Sunrise Service", "https://www.salemcongregation.org/salem-congregation-ministries/easter-sunrise-service-2/"]],
  birthday: [["Korean Catholic Encyclopedia: Pentecost (Korean)", "https://encyclopedia.catholic.or.kr/entry/3309"]],
  illum: [["Britannica: Illuminated manuscript", "https://www.britannica.com/art/illuminated-manuscript"]],
  creation: [["World Council of Churches: Season of Creation", "https://www.oikoumene.org/events/season-of-creation"]],
  livenativity: [["Vatican: a letter on the nativity scene, 2019", "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20191201_admirabile-signum.html"]],
  sukkot: [["Wikipedia: Sukkah", "https://en.wikipedia.org/wiki/Sukkah"]]}).forEach(([id, s]) => { const m = FEEL_EN.make[id] = FEEL_EN.make[id] || {}; m.src = (m.src || []).concat(s); });

/* 2026-12-15 지훈님이 받아 주신 행사 그림의 한 줄과 출처 이름 (19:38 '프로그램 만들어주시면 제가 다운 받으면 되니까요') */
Object.assign(FEEL_EN.captions, {
  "emmaus-1": "A path for walking in pairs. Talk a little, then walk in silence.",
  "emmaus-2": "Tear the bread and pass it on. It was then that the two disciples knew Jesus.",
  "galilee-1": "A fire on the shore in the early morning. Was it like this that day?",
  "ruth-1": "Ripe ears of barley. Rub one in your palms and the grains come out.",
  "ruth-2": "The Gleaners, an etching by Millet (about 1855–56). Ruth, too, bent down like this to gather grain.",
  "ruth-3": "Grain in two hands. Every grain becomes part of someone’s supper.",
  "john-1": "Juan de Flandes, The Birth and Naming of John the Baptist (1496–99). Zechariah, who cannot speak, writes the baby’s name.",
  "john-2": "Wooden writing tablets from Egypt, about 1,400 years old. People wrote in the wax inside. Zechariah may have used one like this.",
  "john-3": "Writing instead of words. Today the board does the talking.",
  "elders-1": "Wrinkled hands and a small hand. These hands have carried our stories.",
  "potato-1": "Freshly boiled new potatoes. Share them once the steam is gone.",
  "potato-2": "Hands digging potatoes out of the soil.",
  "potato-3": "Islanders of Korea’s west coast, from a book by the doctor of a British ship that came in 1816 (printed in 1819). Gützlaff came to these waters sixteen years later.",
  "potato-4": "Karl Gützlaff (1803–1851) in the clothes of a Chinese sailor.",
  "vbs100-1": "A Sunday school in Korea about 100 years ago (around 1908–1922). Each class sat in its own circle. The photo was colored by hand.",
  "vbs100-2": "Children of Yeonghwa School exercising with dumbbells in front of Naeri Church, Incheon.",
  "vbs100-3": "1914: the Sunday schools of Seoul gather on the old palace grounds.",
  "lammas-1": "A thanksgiving loaf in a church in Ellingen, Germany, with ears of wheat shaped from dough.",
  "lammas-2": "A big thanksgiving loaf marked with ears of wheat (Zwönitz, Germany).",
  "lammas-3": "A wheat field in Devon, England. The cut sheaves stand up to dry.",
  "lammas-4": "Half to eat, half for a neighbor.",
  "grape-1": "The first grapes in a basket.",
  "grape-2": "Blessing of grapes in an Armenian church, August 2016. Many Eastern churches give thanks for the first grapes in August.",
  "lovefeast-1": "A Moravian church in Bethania, North Carolina. Servers in white bring baskets of buns.",
  "lovefeast-2": "The church hall in Herrnhut, Germany, the village where the story of 1727 began.",
  "worldbread-1": "Naan baked in a tandoor in Meerut, India.",
  "worldbread-2": "Injera from Ethiopia. The bread is both plate and spoon.",
  "worldbread-3": "Sirutteok, a Korean steamed rice cake. It belongs on the table of breads, too.",
  "stones-1": "A sailboat painted on a stone. One stone for each story.",
  "stones-2": "People carrying stones out of the bed of the Jordan, a Dutch print from the 1500s.",
  "stones-3": "Stones the size of your palm are enough.",
  "samaritan-1": "What is inside a first-aid kit?",
  "samaritan-2": "CPR is always practiced on a doll.",
  "samaritan-3": "Wadi Qelt, the valley that runs down from Jerusalem to Jericho."
});
Object.assign(FEEL_EN.ui, {
  "숲길 산책": "A walk in the woods",
  "빵을 떼는 손": "Hands breaking bread",
  "보리 이삭": "Ears of barley",
  "밀레 「이삭 줍는 사람들」": "Millet, The Gleaners",
  "두 손에 담은 낟알": "Hands holding grain",
  "후안 데 플란데스 「세례 요한의 탄생과 이름 짓기」": "Juan de Flandes, The Birth and Naming of John the Baptist",
  "이집트의 나무 서판": "Wooden writing tablets, Egypt",
  "분필을 쥔 손": "A hand with chalk",
  "할머니와 아이의 손": "Grandmother and child, hand in hand",
  "갓 삶은 감자": "Freshly boiled potatoes",
  "감자를 캐는 손": "Digging potatoes by hand",
  "서해안의 섬사람들(1819)": "Islanders of the west coast, 1819",
  "칼 귀츨라프의 초상": "Portrait of Karl Gützlaff",
  "우리나라의 주일학교": "A Sunday school class, Korea",
  "내리교회 앞의 아령 체조": "Dumbbell exercise at Naeri Church",
  "서울 주일학교 연합 모임(1914)": "Sunday schools of Seoul, 1914",
  "엘링겐 성당의 감사 빵": "Thanksgiving loaf, Ellingen",
  "츠뵈니츠의 감사 빵": "Thanksgiving loaf, Zwönitz",
  "데번의 밀단": "Sheaves in Devon",
  "빵을 나누는 손": "Hands dividing a loaf",
  "바구니의 포도": "Grapes in a basket",
  "아르메니아 교회의 포도 축복": "Blessing of grapes, Armenia",
  "베서니아의 사랑의 만찬": "A lovefeast in Bethania",
  "헤른후트의 예배당": "The church hall in Herrnhut",
  "화덕에서 구운 난": "Naan from a tandoor",
  "에티오피아의 인제라": "Injera, Ethiopia",
  "시루떡": "Sirutteok, steamed rice cake",
  "그림을 그린 돌": "Painted stones",
  "「요단강을 건너다」 판화": "Crossing the Jordan, print",
  "손에 쥔 둥근 돌": "Holding round stones",
  "구급상자": "First-aid kit",
  "심폐 소생술 연습": "Practicing CPR",
  "와디 켈트 골짜기": "Wadi Qelt",
  "메트로폴리탄 미술관": "The Metropolitan Museum of Art",
  "클리블랜드 미술관": "The Cleveland Museum of Art",
  "콥트": "Coptic",
  "웨일스 국립도서관": "National Library of Wales",
  "내리역사편찬위원회": "Naeri History Committee",
  "국립국어원": "National Institute of Korean Language"
});
Object.assign(FEEL_EN.captions, {"go-ojeong": "A red-brick house with a tiled roof, its front garden full of flowers (2005).", "go-ojeong-2": "A low brick house among the trees. Walk here and listen for birds.", "go-choiyongshin": "The grave of Choi Yong-shin, in the park beside the memorial hall (2023)."});
Object.assign(FEEL_EN.ui, {"최용신 묘": "The grave of Choi Yong-shin", "한남대 선교사촌": "Missionary village, Hannam University"});

/* 2026-12-15 한국관광콘텐츠랩에서 더한 가 볼 곳 사진의 한 줄 (지훈님 18:17 '그곳 사진들도 필요하다면 얼마든지 쓸 수 있습니다') */
Object.assign(FEEL_EN.captions, {
  "go-icheon": "A brick building with climbing ivy, and a small red-roofed bell tower in front.",
  "go-icheon-2": "A small-scale rebuilding of Pyongyang’s Jangdaehyeon Church in the yard: a tiled house with a right-angle bend.",
  "go-icheon-3": "Old Bibles, books and photographs fill the glass cases.",
  "go-icheon-4": "A wind-up gramophone and some old vessels.",
  "go-jeamri": "A monument to the people of this village who lost their lives in 1919.",
  "go-jeamri-2": "A statue of Frank Schofield holding his camera, with his bicycle behind him.",
  "go-jeamri-3": "A round grave at the end of a stone path, where the victims rest together.",
  "go-jeamri-4": "The sky is reflected in a shallow pool in the courtyard of the memorial hall.",
  "go-namgung": "The memorial hall and its garden of mugunghwa, the Korean rose of Sharon. Beyond the statue of Namgung Eok is the tiled roof of the chapel.",
  "go-namgung-2": "Inside the rebuilt chapel. An old reed organ stands by the left wall.",
  "go-namgung-3": "The exhibition room, which follows the life of Namgung Eok.",
  "go-tapdong": "A two-story house of red brick under a Korean tiled roof.",
  "go-tapdong-2": "Green window frames under the eaves. Another brick house stands across the yard.",
  "go-tapdong-3": "Light from outside falls on the wooden floor of an empty room.",
  "go-bugang": "The church built in 1962, with three arched doors and a brick bell tower on the right.",
  "go-bugang-2": "Inside. Thick beams hold up the roof, and lamps with round shades hang from them.",
  "go-munsan": "The tiled house in front is the old church of 1923. The spire behind it belongs to the newer church of 1937.",
  "go-munsan-2": "The newer church has white walls and a square tower. You go in up the steps.",
  "go-munsan-3": "Inside the newer church, light through the colored glass falls on the wooden pews.",
  "go-busanmuseum": "Glass cases around a round pillar hold old Bibles and books.",
  "go-busanmuseum-2": "Bible commentaries from 1912 and 1913, written almost entirely in the Korean alphabet.",
  "go-busanmuseum-3": "A loom for weaving cloth, and baskets. The museum also keeps everyday things from the past.",
  "go-busanmuseum-4": "The building that houses the museum. Look for the big clock at the top.",
  "go-eonyang": "Eonyang Church, built of stone, with a pointed bell tower in the middle.",
  "go-eonyang-2": "Inside. The arched ceiling runs all the way to the altar, and light comes in through yellow windows.",
  "go-eonyang-3": "Inside the museum of faith relics, where things kept for many years sit in glass cases.",
  "go-underwood": "Underwood Hall, on the same campus as the memorial house, with a statue of Underwood in front.",
  "go-choiyongshin-2": "The memorial hall seen through spring flowers. Its roof is covered with Korean tiles.",
  "go-choiyongshin-3": "A room with a bookcase shaped like a tree. You can sit and read here.",
  "go-choiyongshin-4": "Inside the exhibition. Look closely at the old photographs on the wall.",
  "go-aeyang-2": "The memorial hall, with a big cross on its roof.",
  "go-aeyang-3": "A statue of two people holding each other tight. What might they be saying?"
});
Object.assign(FEEL_EN.ui, {
  "공공누리 제3유형": "KOGL Type 3",
  "청주시 공식 블로그": "Cheongju City official blog",
  "세종특별자치시 공식 블로그": "Sejong City official blog",
  "자르거나 고치지 않고 크기만 줄여 실었어요.": "Shown whole and unedited; only the size was reduced."
});

/* 2026-12-15 밤에 더한 행사 열세 가지(둘째 묶음)의 영어 (한국어는 feel-data.js의 MAKE 끝쪽) */
Object.assign(FEEL_EN.make, {
  water: {
    name: "The baptism story with water", title: "Hear your name with your hands in the water", branch: "Many churches", origin: "January, when churches remember the baptism of Jesus",
    when: "Around the second Sunday of January", time: "40 minutes", keep: "A name card to post by the sink",
    bible: "Mark 1:9–11", since: "Orthodox churches remember the baptism of Jesus on January 6 and bless water, at St. Nicholas Cathedral in Seoul too. The United Methodist Church has a service for remembering your own baptism near water. The pebble activity is our own suggestion.",
    story: ["Jesus went into the Jordan River just like everyone else, and John baptized him.", "As he came up out of the water, a voice from heaven said, 'You are my Son, whom I love.'", "In Mark's Gospel this comes before Jesus has done any of his work. He heard that he was loved first."],
    root: "A story about being loved first, not loved for doing well.",
    need: ["A wide bowl and clean water", "Smooth pebbles (one per child)", "Towels", "Name cards in plastic sleeves"],
    steps: ["Sit quietly and pour the water into the bowl slowly, so everyone can hear it.", "Read Mark 1:9–11 and say, 'We are not baptizing anyone today. We are remembering this story.'", "One at a time, the children put a hand in and lift out a pebble. The teacher says each child's name and, 'God loves you.'", "Dry hands, and write the words you heard on the name card."],
    church: "Children who have been baptized can ask about that day at home first. A photo makes it even better. Churches differ on when and how they baptize, so if a child asks, go and ask your pastor together.",
    care: "Do not pour water on heads or touch foreheads with it. It can look like a second baptism. Say the same words to children who have not been baptized. Wipe up spills at once, and choose pebbles too big to swallow.",
    home: "Look at a photo from the day your child was born or baptized, and tell them the first words you said that day.",
    src: [["United Methodist Church: using water when baptism is reaffirmed", "https://www.umc.org/en/content/how-should-water-be-used-when-baptism-is-being-reaffirmed"], ["Orthodox Metropolis of Korea: the Theophany service, 2025 (Korean)", "https://orthodoxkorea.org/%EC%8B%A0%ED%98%84%EC%B6%95%EC%9D%BC-%EC%98%88%EB%B0%B0-%EC%84%B1-%EB%8B%88%EC%BD%9C%EB%9D%BC%EC%8A%A4-%EB%8C%80%EC%84%B1%EB%8B%B9/"]]
  },
  dongju: {
    name: "A night of singing about stars", title: "Five lines with the poet Yun Dong-ju", branch: "Korean churches", origin: "The day the poet Yun Dong-ju died · February 16, 1945",
    when: "An evening around February 16", time: "50 minutes", keep: "Your own five-line poem on black paper",
    bible: "Psalm 8:3–4", since: "At Rikkyo University in Tokyo, where Yun once studied, people have met since 2008 to worship and to read his poems in Korean and Japanese. The church-school activity is our own suggestion.",
    story: ["Yun Dong-ju was born in 1917 in Myeongdong, a Christian village in northern Manchuria. As a student in Seoul he wrote poems about the sky, the wind, and the stars.", "While studying in Japan he was arrested for taking part in the independence movement. He died in prison on February 16, 1945, six months before Korea was free.", "No book of his poems came out while he lived. Friends who loved him gathered the poems he left and published them in 1948, and we still read them today."],
    root: "A heart that wanted to live without shame, even in a dark time.",
    need: ["Black paper", "White and gold pens", "A flashlight", "A book of Yun Dong-ju's poems (from the library)"],
    steps: ["Dim the lights, turn on one flashlight, and slowly read 'Prologue' and 'Counting the Stars at Night' aloud.", "Read Psalm 8:3–4 and ask, 'What do you think about when you look at the night sky?'", "On black paper write 'For one star…' with a person or a thing that comes to mind, and go on until you have five lines.", "Those who want to may read their poems. At the end, turn off the flashlight and sit quietly for a moment."],
    church: "With teenagers, talk about why the poet so often wrote that he felt ashamed. At Yonsei University in Seoul, the dormitory where he lived is now the Yun Dong-ju Memorial Hall. You need to book ahead.",
    care: "There are many stories about why he died in prison, but the cause has not been proven, so do not present them as fact. Do not compare or grade the poems. If you finish after dark, hand each child over to a parent.",
    home: "Before bed, turn off the lights, look out the window, and give each star the name of someone you were thankful for today.",
    src: [["National Museum of Korean Contemporary History: Yun Dong-ju (Korean)", "https://www.much.go.kr/webzine/vol27/sub/sub5.html"], ["Seoul Shinmun: the memorial gathering at Rikkyo University, 2025 (Korean)", "https://m.seoul.co.kr/news/2025/03/03/20250303014002"]]
  },
  jemulpo: {
    name: "The boat that reached Jemulpo", title: "The first letter from a strange harbor", branch: "Korean churches", origin: "Easter Day, April 5, 1885 · Jemulpo (now Incheon)",
    when: "The Sunday nearest April 5 (the next Sunday if that is Easter)", time: "50 minutes", keep: "A paper boat carrying a letter",
    bible: "Romans 10:14–15", since: "A tower in Incheon marks this day. In April 2023 the United Christian Churches of Korea held a tour of the tower and of old churches in Incheon and Ganghwa. The paper-boat letter is our own suggestion.",
    story: ["On Easter Day, April 5, 1885, the Methodist missionaries Henry and Ella Appenzeller and the Presbyterian missionary Horace Underwood landed at Jemulpo.", "The country was unsettled, and Ella was expecting a baby, so the Appenzellers could not go on to Seoul. On the night of April 9, in a hotel by the harbor, Henry lit a lamp and wrote a long letter.", "The letter ends with a prayer that the people of this land may have the light and freedom of God's children."],
    root: "Praying first for people he had not yet met.",
    need: ["Large colored paper", "Writing paper and pencils", "A world map", "A blue cloth"],
    steps: ["Find the United States and Incheon on the map, and tell the story of that spring.", "Ask, 'On your first night in a strange country, who would you write to, and what would you say?'", "Think of someone you have not met yet and write a one-line prayer. It could be a new neighbor or a child in another country.", "Fold a paper boat, put the letter in it, and set all the boats afloat on the blue cloth."],
    church: "Who started your church, and for whom? Ask someone who has been there a long time, and put that story in a boat too.",
    care: "The well-known 'Underwood's prayer' that begins 'I see nothing now' was written for a modern novel, so do not read it as his real prayer. A Korean translation of the Bible was already in print before the missionaries came, so do not say that they brought the first one.",
    home: "When and how did your family come to live where you do now? Open a map and tell the story.",
    src: [["Kyunghyang Shinmun: following the beginnings of Protestant Korea, 2023 (Korean)", "https://www.khan.co.kr/article/202304051706001"], ["News & Joy: Appenzeller's prayer (Korean)", "https://www.newsnjoy.or.kr/news/articleView.html?idxno=198809"], ["Korea Daily: 'Underwood's prayer' comes from a novel (Korean)", "https://www.koreadaily.com/article/7376280"]]
  },
  camera: {
    name: "A camera that tells what it saw", title: "Schofield goes to the burned village", branch: "Korean churches", origin: "Jeam-ri, Hwaseong · April 15, 1919",
    when: "The Sunday nearest April 15", time: "1 hour", keep: "A paper camera and a drawing of what you found",
    bible: "Proverbs 31:8–9", since: "Jeam-ri has a historic site and a museum that keep the memory of that day. In 2019 a group of Japanese Christians came to apologize and pray. The paper camera is our own suggestion.",
    story: ["In the spring of 1919 people all over Korea called out for independence. On April 15 Japanese soldiers gathered the people of Jeam-ri in their church, killed them, and set it on fire.", "A few days later Frank Schofield, a missionary who taught at a medical school in Seoul, hurried to the village. He took photographs and wrote down what the survivors told him.", "His report reached the United States and told people what they had not known."],
    root: "The courage to speak for those who cannot, and to tell it just as you saw it.",
    need: ["Thick paper", "Scissors, glue, and string", "Colored pencils", "Blank postcards"],
    steps: ["An adult tells the story briefly and calmly. Leave out the terrible details.", "Make a paper camera to hang around your neck, with a square window cut in the middle.", "Look around the church through the window, find one thing no one pays attention to, and draw it on a postcard. It might be a light that is out, a door with a high step, or a chair where someone always sits alone.", "Write 'I want ___ to know about this,' and give the card to that person."],
    church: "If the children find a dark stairway or a high step, really fix it. They will learn that day that things change when someone speaks up.",
    care: "Many people were killed, so this suits upper elementary and older. Do not let it end with 'Japanese people are bad.' Tell the children about the Japanese Christians who came to apologize. Do not draw or photograph a friend's face without asking.",
    home: "Walk around your home together, find one spot that might be hard for someone, and take a photo of it.",
    src: [["Encyclopedia of Korean Culture: the Jeam-ri massacre (Korean)", "https://encykorea.aks.ac.kr/Article/E0031610"], ["Yonhap News: Japanese Christians apologize at Jeam-ri, 2019 (Korean)", "https://v.daum.net/v/aV4LnMtScw?f=p"]]
  },
  bell: {
    name: "Stories from the bell ringer", title: "Even dog poo has a place in the world", branch: "Korean churches", origin: "The day the children's writer Kwon Jeong-saeng died · May 17, 2007 · Andong",
    when: "The Sunday nearest May 17", time: "1 hour", keep: "A small four-panel picture book",
    bible: "1 Corinthians 12:21–22", since: "Each May the Kwon Jeong-saeng Children's Cultural Foundation holds a memorial gathering and a Children's Day event in Andong. Listening to the bell and making a picture book are our own suggestion.",
    story: ["Kwon Jeong-saeng lived in a small room by the gate of a village church in Andong and rang its bell every morning before dawn. He was often ill, but he taught Sunday school and wrote stories.", "In 1969 he won a prize for a story about a lump of dog poo that everyone avoids. It melts in the rain and helps a dandelion bloom.", "His books sold very well, but he lived simply in a tiny house. He asked that the money from his books go back to children."],
    root: "Even what looks weak has a place that cannot be empty.",
    need: ["A small bell or a handbell", "The picture book 'Doggy Poo' (from the library)", "Drawing paper folded into four panels", "Colored pencils"],
    steps: ["Ring the bell once and listen with your eyes closed. Raise your hand when you think the sound is gone.", "Read 'Doggy Poo' aloud slowly.", "Each child names one thing that people walk past but that we truly need.", "Make it the hero of a four-panel picture book, then trade books with a friend and read."],
    church: "If your church still has an old bell, start beside it. Ask an older member who used to ring it, and you will hear another story.",
    care: "Do not copy or photograph the whole book to hand out. Do not ring the bell hard close to anyone's ears.",
    home: "Before dinner, tap a bowl gently once and listen together until the sound is gone.",
    src: [["Encyclopedia of Korean Culture: Kwon Jeong-saeng (Korean)", "https://encykorea.aks.ac.kr/Article/E0071410"], ["Kwon Jeong-saeng Children's Cultural Foundation (Korean)", "https://kcfc.or.kr/"]]
  },
  hankie: {
    name: "A handkerchief for helping hands", title: "What the nurse Seo Seo-pyeong left behind", branch: "Korean churches", origin: "The day the nurse Elisabeth Shepping died · June 26, 1934 · Yangnim-dong, Gwangju",
    when: "Around the fourth Sunday of June", time: "1 hour", keep: "A handkerchief you decorated",
    bible: "Mark 10:45", since: "For three years from 2000, nurses in Gwangju held a seminar in her memory on International Nurses Day in May. Giving handkerchiefs is our own suggestion.",
    story: ["Elisabeth Shepping, a nurse born in Germany, came to Korea in 1912 and lived under the Korean name Seo Seo-pyeong.", "In Gwangju she cared for the sick and wrote nursing textbooks in Korean. She also opened a school for women who had never had a chance to learn. The students embroidered handkerchiefs and table covers, and the money from selling them in the United States helped pay their school fees.", "When she died on June 26, 1934, it is said that all she had left was half a blanket, a few coins, and two small measures of grain."],
    root: "A life that chose to help at someone's side rather than rise above.",
    need: ["White cotton handkerchiefs (two each)", "Fabric pens", "Small cards", "Cool barley tea"],
    steps: ["Listen to her story and think of people who take care of us: a school nurse, a hospital nurse, a care worker, a grandmother.", "Draw flowers or a pattern on two handkerchiefs with fabric pens.", "Fold one with a thank-you card and give it away. Keep the other.", "Over barley tea, talk about this: 'What is the hardest part of helping someone?'"],
    church: "If there are nurses or care workers in your church, invite one to tell you about a day at work. Let the children prepare the questions.",
    care: "Make sure no one hears 'good people help others even if they starve.' Say clearly that taking care of yourself matters too. Give water to children who cannot drink barley tea, and put aprons on so the pens do not stain clothes.",
    home: "Tell each other one way someone took care of you when you were sick.",
    src: [["Gwangju Nurses Association: Seo Seo-pyeong, first president of the Korean Nurses Association (Korean)", "https://gjn.or.kr/actphp/bbs/board.php?bo_table=3sub4&wr_id=1"], ["Gwangju Nurses Association: history, with the 2000–2002 seminars (Korean)", "https://gjn.or.kr/actphp/theme/actstyle/html/sub1/02.php"], ["The Christian Press (PCK): not success but service, 2026 (Korean)", "https://www.pckworld.com/article.php?aid=10985748290"]]
  },
  wheels: {
    name: "A prayer for my wheels", title: "Bikes and strollers in one long line", branch: "Many churches", origin: "The feast of Elijah in Orthodox and Eastern Catholic churches · July 20",
    when: "Around the third Sunday of July, as summer vacation begins", time: "1 hour", keep: "Your own bike or sneakers with a reflective sticker",
    bible: "2 Kings 2:1–12", since: "Around this day an Orthodox church in Delaware, in the United States, blesses cars after the service and asks children to bring their bikes. Another church blesses strollers and skateboards too.",
    story: ["When the day came for the prophet Elijah to leave, his student Elisha stayed with him to the end.", "As they walked and talked, a chariot and horses of fire appeared, and Elijah went up to heaven in a whirlwind.", "In July, churches that remember this story pray for the cars and bikes that travel our roads."],
    root: "Wishing a safe road for everyone who leaves home.",
    need: ["Bikes or scooters (sneakers if you have none)", "Bright reflective stickers", "A bicycle pump", "Cold watermelon"],
    steps: ["Move every car out of the yard, and line up all the wheels people brought.", "With an adult, check the brakes, the air in the tires, and the helmet straps.", "Put on the reflective stickers and listen to the story of Elijah.", "Think of the road you take every day and pray. Then shout together, 'Stop, look, and cross!'"],
    church: "Line up wheelchairs, strollers, and older members' walkers as well. It is also a good day to invite children from the neighborhood.",
    care: "An adult stands at the entrance so that no car comes in. Wear a helmet for every ride, and start early to avoid the midday heat. Say first that our feet are precious wheels too, so a child without a bike does not feel left out.",
    home: "Before going out to ride, check the brakes and the helmet strap together.",
    src: [["St. Michael the Archangel Orthodox Church, Delaware: blessing of vehicles, 2017", "https://www.stmichaelsdelaware.org/news_170718_2"], ["St. Ann Melkite Church: blessing of vehicles on the feast of St. Elias, 2023", "https://saintann.org/2023/07/19/blessing-of-the-vehicles-for-the-feast-of-st-elias-2/"]]
  },
  samuel: {
    name: "Samuel's evening", title: "Hear your name in the dark church", branch: "Many churches", origin: "From 1 Samuel 3 · August 20, when Orthodox churches remember Samuel",
    when: "An evening in late August, as summer vacation ends", time: "2 hours", keep: "A paper lantern with your name on it",
    bible: "1 Samuel 3:1–20", since: "Lutheran churches in Bavaria, Germany, hold 'children's Bible nights,' when children meet a Bible story in the dark church by candle or flashlight. An evening with Samuel's story is our own suggestion.",
    story: ["The boy Samuel lived in the temple and helped the old priest Eli.", "One night he heard someone call his name and ran to Eli, but Eli said he had not called. It happened three times.", "Eli understood that God was calling, and told him what to answer the next time: 'Speak, for your servant is listening.'"],
    root: "A night to listen for the one who calls my name.",
    need: ["Battery candles and flashlights", "Cushions and light blankets", "Paper lantern supplies", "A warm snack"],
    steps: ["Meet at sunset, and say your partner's name kindly three times.", "Go into the dim church, sit on the cushions, and listen to the story of Samuel.", "Everyone closes their eyes. The teacher says each name in a very soft voice, and the child answers, 'Yes, here I am.'", "Write your name on a paper lantern and walk once around the church with it.", "Have a snack, then go home with your parents."],
    church: "Ask an older member to play Eli, smiling as he sends the child back each time: 'I did not call you.'",
    care: "Use only battery lights, and leave one small lamp on for children who are afraid of the dark. Always have at least two adults present, and hand each child over to a parent. Do not make the teacher's voice sound like God's voice. Say first, 'I am going to say your name.' If a child says, 'I didn't hear anything,' tell them that waiting quietly was enough.",
    home: "At bedtime, say your child's name warmly. When they answer 'Yes,' give them one sentence of blessing.",
    src: [["Worship Institute of the Lutheran Church in Bavaria: children's Bible night (German)", "https://www.gottesdienstinstitut.org/blog/kinderbibelnacht/"], ["Orthodox Church in America: the Prophet Samuel", "https://www.oca.org/saints/lives/2026/08/20/102349-prophet-samuel"]]
  },
  meskel: {
    name: "Yellow flowers and making peace", title: "What you do before the feast", branch: "Many churches", origin: "Meskel in the Ethiopian Orthodox Church · September 26–27",
    when: "Around the last Sunday of September", time: "50 minutes", keep: "A note to give when you are ready",
    bible: "Matthew 5:23–24", since: "Every year on September 26, people in Ethiopia gather around a tall stack of wood decorated with yellow wildflowers. UNESCO added the feast to its list of intangible heritage in 2013. The flower tower is our own suggestion.",
    story: ["In Ethiopia the new year begins in September, when the fields are full of yellow flowers.", "People raise a stack of wood decorated with the flowers, remember the story of how the cross of Jesus was found, and sing and dance.", "But there is something to do before the feast: make peace with anyone you have quarreled with."],
    root: "Saying sorry first, before a good day begins.",
    need: ["Small yellow chrysanthemums or paper flowers", "A bundle of branches", "Battery candles", "Note paper and envelopes"],
    steps: ["Find Ethiopia on the map and tell about September, when the yellow flowers bloom.", "Write a note to someone you want to tell 'I'm sorry' or 'It's all right.' You do not have to show it to anyone.", "Stand the branches up in a cone. When you finish your note, add one yellow flower.", "Set out battery candles, stand in a circle, and sing a song.", "Put the note in an envelope and take it home. You decide when to give it."],
    church: "It comes close to Chuseok, the Korean harvest holiday, so it fits well before families get together. When adults write notes too, children take it much more seriously.",
    care: "Never force anyone to make up. Do not tell a child who has been bullied to forgive first. Listen to that child in private. Do not light a fire. Use paper flowers if a child is sensitive to pollen.",
    home: "This evening, let an adult say it first: 'I'm sorry about that time.' Your child does not have to answer.",
    src: [["UNESCO: Commemoration feast of the finding of the True Holy Cross of Christ", "https://ich.unesco.org/en/RL/commemoration-feast-of-the-finding-of-the-true-holy-cross-of-christ-00858"]]
  },
  translate: {
    name: "A day for Bible translators", title: "In words a little brother or sister can follow", branch: "Many churches", origin: "The day of Jerome, who translated the Bible · UN International Translation Day · September 30",
    when: "The last Sunday of September or the first Sunday of October", time: "50 minutes", keep: "A bookmark with one verse in easy words",
    bible: "Nehemiah 8:8; Acts 2:6–11", since: "In 2017 the United Nations made September 30, the day of Jerome, International Translation Day. At morning prayer on this day the Bible Society of India has watched Bible stories told in sign language and learned about the braille Bible. The church-school activity is our own suggestion.",
    story: ["About 1,600 years ago Jerome translated the Bible from Hebrew and Greek into Latin, the language people used at the time.", "The Korean Bible was also the work of many people. Six Koreans and six missionaries worked in pairs on the New Testament that came out in 1900.", "We can read the Bible today because people worked for years so that others could understand it."],
    root: "A love that works hard so that someone can understand.",
    need: ["Two or three Bible translations", "A sentence printed with no spaces between the words", "Bookmark paper and markers"],
    steps: ["Greet the children in a language they do not know, and ask, 'How does it feel when you can't understand?'", "Read a sentence with no spaces, like an old Korean Bible, drawing a line between the words.", "Read Psalm 23:1 in two or three translations and compare.", "Write it again on a bookmark 'so that a five-year-old can understand,' then trade and read."],
    church: "If someone in your church comes from another country, ask them to read the same verse in their language.",
    care: "This is not a time to decide which translation is right. Tell the children calmly that churches use different Bibles. The story that Jerome pulled a thorn from a lion's paw is a later legend.",
    home: "Choose a Bible verse you like and put it into the words your family uses at home.",
    src: [["United Nations: International Translation Day", "https://www.un.org/en/observances/international-translation-day"], ["Bible Society of India: observing International Translation Day", "https://www.bsind.org/observance-of-international-translation-day/"], ["Korean Bible Society: how the 1911 Korean Bible came to be (Korean)", "https://www.bskorea.or.kr/bbs/content.php?co_id=subpage2_3_3_1_3"]]
  },
  type: {
    name: "Printing the Word letter by letter", title: "Cut backward, printed the right way", branch: "Korean churches", origin: "Hangul Day · the presses that printed the Korean Bible",
    when: "The Sunday nearest October 9, Hangul Day", time: "50 minutes", keep: "A postcard with a word you stamped",
    bible: "Deuteronomy 6:6–9", since: "This is our own suggestion, drawn from the story of how Korean Bibles were printed. We have not yet found a church that does it.",
    story: ["In 1882, before missionaries came to live in Korea, a Gospel of Luke in Korean was printed across the border in Manchuria. It used only Hangul, with no Chinese characters.", "In 1890 a press opened inside Pai Chai School in Jeong-dong, Seoul. It printed in three scripts, Korean, Chinese, and English, so it was called the Trilingual Press.", "Printers picked each small block of type by hand, set it in a frame, and pressed it onto paper. The letters had to be cut backward to print the right way."],
    root: "Careful work on every letter let everyone read the Word.",
    need: ["Rubber stamps of letters (Hangul consonants and vowels, or the alphabet)", "Washable ink pads", "Korean paper or thick postcards", "Aprons and wet wipes"],
    steps: ["Show the bottom of a stamp and ask, 'Why are the letters backward?'", "Choose a short word, such as 'love' or 'peace,' or a few words from a verse you like.", "Find the letters one by one and stamp them on a postcard. You can stamp from top to bottom, as in old Korean books.", "Hang the cards on a string to dry, decide whose desk to put yours on, and give it as a gift."],
    church: "Begin with the story of King Sejong, who made Hangul for his people. An older member and a child can stamp one card together.",
    care: "Do not use knives or lead type. Choose washable ink and put on aprons. If the letters come out crooked, leave them as they are.",
    home: "Use fridge magnets or stamps to make one word to remember this week, and put it up.",
    src: [["Encyclopedia of Korean Culture: the Trilingual Press (Korean)", "https://encykorea.aks.ac.kr/Article/E0026579"], ["Korean Bible Society: how the 1911 Korean Bible came to be (Korean)", "https://www.bskorea.or.kr/bbs/content.php?co_id=subpage2_3_3_1_3"]]
  },
  braille: {
    name: "Reading the Word with your fingertips", title: "Write your name with six dots", branch: "Korean churches", origin: "The day Korean braille was announced · November 4, 1926",
    when: "The Sunday nearest November 4", time: "50 minutes", keep: "A card with your name in braille",
    bible: "Leviticus 19:14", since: "For the 100th anniversary of Korean braille, the National Hangeul Museum, the National Museum of World Writing Systems, and Songam Braille Library opened an exhibition together, with models you can touch (Incheon, until February 14, 2027). The church-school activity is our own suggestion.",
    story: ["Park Du-seong, born on Ganghwa Island, taught students who could not see. At that time they had to study in Japanese braille.", "After years of work he announced Korean braille, written with six dots, on November 4, 1926.", "From 1931 he put the Bible into braille too. When the printing plates burned in the Korean War, the work began again."],
    root: "Wanting everyone to be able to read for themselves.",
    need: ["A braille alphabet chart", "Raised dot stickers", "Thick paper cards", "Things with braille on them (drink cans, medicine boxes)"],
    steps: ["Find the braille on drink cans and medicine boxes, and feel it with your fingertips.", "Use the chart and raised stickers to write your name or the word 'love.'", "Close your eyes and read a friend's card with your fingers.", "Walk around the church and look for anything blocking the yellow tactile paving. Move it with an adult."],
    church: "Check whether the elevator and the room signs in your church have braille. Add it together where it is missing, and it will be useful from the very next Sunday.",
    care: "Do not have anyone walk blindfolded. Someone could fall, and it can make a disability seem frightening or pitiful. If a member of your church is blind, ask for their advice first. Tell the children that braille made of stickers is a different size and may be hard to read.",
    home: "Look for braille on the medicine boxes and drink cans at home, and feel it with your fingertips.",
    src: [["National Hangeul Museum: braille, another Hangul (Korean)", "https://www.hangeul.go.kr/webzine/202610/sub2_2.html"], ["Encyclopedia of Korean Culture: Park Du-seong (Korean)", "https://encykorea.aks.ac.kr/Article/E0020653"]]
  },
  seal: {
    name: "Our own Christmas seals", title: "Why a gate took the place of a turtle ship", branch: "Korean churches", origin: "Korea's first Christmas seal · December 3, 1932 · Haeju, Hwanghae Province",
    when: "Around the first Sunday of December", time: "50 minutes", keep: "A Christmas card with a seal you drew",
    bible: "Matthew 25:36–40", since: "Since 1953 the Korean National Tuberculosis Association has issued Christmas seals every year. Drawing your own is our suggestion.",
    story: ["Sherwood Hall, a doctor and missionary who cared for people with tuberculosis in Haeju, issued Korea's first Christmas seal in December 1932 to raise money for their treatment.", "He first wanted to draw a turtle ship, the famous Korean warship, but Japanese officials objected. So he drew the great South Gate of Seoul, standing firm to keep the disease out.", "Each seal cost one jeon, a tiny coin. Everyone who put that small picture on a letter was helping a patient."],
    root: "Small things, gathered by many people, can save a life.",
    need: ["Square white stickers", "Colored pencils", "Christmas cards and envelopes", "This year's Christmas seals (to look at)"],
    steps: ["Put a postage stamp and a seal side by side and find the differences. A seal does not pay for the mail. It is a sign that someone helped.", "Choose one picture that would protect a sick neighbor. Anything strong will do, like the gate.", "Draw it on a sticker to make your own seal.", "Write a Christmas card to a friend who is ill or to an older person, put your seal on the envelope, and send it."],
    church: "You could also buy this year's real seals together and share them. Do not set or compare amounts, and let only those who want to take part. Sherwood Hall is buried beside his family at Yanghwajin in Seoul.",
    care: "Tuberculosis can be cured by taking medicine for the full course. Do not speak of it as a frightening or shameful disease. The seals we make are for giving, not for selling.",
    home: "Choose someone to send a Christmas card to, and draw a small picture to put on the envelope.",
    src: [["National Archives of Korea: tuberculosis and Christmas seals (Korean)", "https://theme.archives.go.kr/next/koreaOfRecord/xMas.do"], ["Encyclopedia of Korean Culture: the Haeju sanatorium (Korean)", "https://encykorea.aks.ac.kr/Article/E0062749"]]
  }
});
Object.assign(FEEL_EN.feel, {
  water: ["Hands in the water", "On a quiet Sunday in January you can hear water being poured. You lift out a cold pebble, and someone says your name: 'God loves you.'"],
  dongju: ["One star, one name", "A February night with a single flashlight, listening to poems. You draw a star on black paper and write the name of someone you miss."],
  jemulpo: ["A letter from the harbor", "Paper boats appear one by one on the blue cloth. Each carries a one-line prayer for someone we have not met yet."],
  camera: ["One square window", "Through the square window of a paper camera you look slowly around the church. Only then do you see what you walk past every day."],
  bell: ["Until the sound is gone", "The bell rings once. You close your eyes and listen until the very last of it fades away."],
  hankie: ["A flower on a handkerchief", "You draw a flower on white cotton, then the same flower again. One is for someone who takes care of you, and one is for your own pocket."],
  wheels: ["Wheels in a row", "Bikes, strollers, and wheelchairs line up in the church yard. You put on a shiny sticker and pray for the road you take every day."],
  samuel: ["Yes, here I am", "One small light in a dark church. A very soft voice says your name. 'Yes, here I am.'"],
  meskel: ["Before the flower", "September is full of yellow flowers. Before you add yours, you write a note: 'I'm sorry about that time.'"],
  translate: ["So a five-year-old can follow", "'What's a shepherd?' What would you say if your little brother asked? You take a verse you know by heart and write it in your own words."],
  type: ["Letters cut backward", "On the bottom of the stamp the letter is backward. Press, lift, and there it stands, the right way around."],
  braille: ["Six raised dots", "You close your eyes and touch the card. Little by little the small dots become your friend's name."],
  seal: ["A small gate on an envelope", "In December you put one small picture on an envelope. Next to the stamp it says, 'I hope you get well.'"]
});
Object.assign(FEEL_EN.borrow, {
  water: ["A Sunday to hear about Jesus' baptism", "The story of hearing 'I love you' before any work begins", "The rite of blessing the water, and pouring water on anyone's head", "On the second Sunday of January, read Mark 1, put your hands in the water, and bless each person by name. Say first that this is not a baptism but a time to remember the story."],
  wheels: ["A prayer for safe roads", "Praying for the roads we take when we leave home", "The rite of sprinkling water on vehicles, and keeping the day as Elijah's feast", "On a Sunday before summer vacation, line up bikes, strollers, and sneakers, check the brakes and helmets, then say which road each of you takes and pray together."],
  meskel: ["A Sunday to make peace first", "Making peace with someone before the feast begins", "Keeping the feast of the finding of the cross, and the great bonfire", "On a Sunday before Chuseok, read Matthew 5, write a note to someone, and add a yellow flower. Let each person decide whether to give the note."]
});
Object.assign(FEEL_EN.ui, {
  "직접 가 보기": "Visit the place", "이곳 이야기로 하는 행사": "Activities from this place's story"
});

/* 2026-12-15 밤에 더한 행사 그림의 한 줄과 출처 이름 (19:38 '이미지도 필요하시면 …', 23:05 '구글 Flow에서 사진 생성하셔도 됩니다') */
Object.assign(FEEL_EN.captions, {
  "water-1": "Lift one pebble out of the water. That is when you hear your name.",
  "dongju-1": "One flashlight and one sheet of black paper. A name for every star.",
  "camera-1": "A camera made of thick paper. Look around the church through its square window.",
  "samuel-1": "The church at dusk. Each child holds a lantern and listens to the story of Samuel.",
  "meskel-1": "When you finish your note, add one yellow flower.",
  "pinwheel-2": "When the wind blows across the church yard, hold your pinwheels up together.",
  "galilee-2": "The blue cloth is the sea, with a net and paper fish in the middle. Sit around it and share breakfast.",
  "ruth-4": "One ‘little more’ in every bag. Odd shapes taste just as good.",
  "elders-2": "“Grandma, what did you play in the summer?” Five small stones are enough to start the story.",
  "water/ep1-piero": "Piero della Francesca, The Baptism of Christ (about 1437–45). John pours water from a small bowl, and a dove hovers above.",
  "water/epera1-epiphany-jordan": "1900: crowds at the Jordan River remember the baptism of Jesus.",
  "camera/go-jeamri-2": "The statue of Schofield at Jeam-ri, with a camera in his hands.",
  "bell/kwon-3": "Kwon Jeong-saeng’s Story Land in Andong, with his face and his words on the wall.",
  "hankie/go-yangnim-5": "An old missionary house in Yangnim-dong, Gwangju, where she lived.",
  "translate/go-bskorea": "The title page of the 1904 Korean New Testament, translated by pairs of Koreans and missionaries."
});
Object.assign(FEEL_EN.ui, {
  "피에로 델라 프란체스카 「그리스도의 세례」": "Piero della Francesca, The Baptism of Christ",
  "요단강의 주현절(1900)": "Epiphany at the Jordan, 1900",
  "작가 미상": "Unknown author",
  "노브고로드 화파": "Novgorod School",
  "존 로스 외": "John Ross and others",
  "덴마크 크리스마스 실 재단": "Danish Christmas Seal Foundation",
  "미국 의회도서관": "Library of Congress",
  "공공누리": "Korea Open Government License",
  "움직이는 장면": "See it move",
  "멈추기": "Pause"
});
