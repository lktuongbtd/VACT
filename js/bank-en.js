/* Phần 1b – Tiếng Anh: ngân hàng câu đơn (ngữ pháp, từ vựng, giao tiếp, tìm lỗi, viết lại câu)
   + 4 bài đọc. Các câu và bài đọc do tác giả ứng dụng tự biên soạn theo phong cách đề quốc tế. */
(function (DG) {
  'use strict';
  let id = 0;
  const fx = (topic, q, a, w, exp) => DG.fixed.en.push({ id: 'ef' + (++id), topic, q, opts: [a, ...w], ans: 0, exp: exp || '' });
  const G = (q, a, w, e) => fx('Grammar', q, a, w, e);
  // Grammar
  G('By the time we arrived at the cinema, the film ___.', 'had already started', ['has already started', 'already starts', 'was already starting'], 'Past perfect for an action completed before another past action.');
  G('She ___ in this company since she graduated from university.', 'has worked', ['works', 'worked', 'is working'], '“since + past point” → present perfect.');
  G('If I ___ more time, I would learn to play the piano.', 'had', ['have', 'will have', 'would have'], 'Second conditional: If + past simple, would + V.');
  G('If she had checked the map, she ___ lost.', "wouldn't have got", ["wouldn't get", "won't get", "hadn't got"], 'Third conditional.');
  G('The new library ___ next year.', 'will be built', ['will build', 'is building', 'has built'], 'Passive voice, future simple.');
  G('The documents ___ to the manager yesterday afternoon.', 'were sent', ['sent', 'have been sent', 'are sent'], 'Passive, past simple (“yesterday”).');
  G('The scientist ___ invention changed the world received a prize.', 'whose', ['who', 'which', 'whom'], '“whose” shows possession.');
  G('This is the village ___ my grandparents were born.', 'where', ['which', 'when', 'who'], 'Relative adverb for place.');
  G('I am looking forward to ___ you next summer.', 'seeing', ['see', 'saw', 'be seen'], '“look forward to + V-ing”.');
  G('My parents let me ___ out late on Saturdays.', 'stay', ['to stay', 'staying', 'stayed'], '“let + O + bare infinitive”.');
  G('He decided ___ a new career in medicine.', 'to pursue', ['pursuing', 'pursue', 'pursued'], '“decide + to V”.');
  G('Mount Everest is ___ mountain in the world.', 'the highest', ['higher', 'the most high', 'highest than'], 'Superlative of a short adjective.');
  G('The more you practise, ___ you become.', 'the more confident', ['more confident', 'the most confident', 'the confident'], 'Double comparative: the more …, the more ….');
  G('Not only ___ the exam, but she also got the highest score.', 'did she pass', ['she passed', 'she did pass', 'passed she'], 'Inversion after “Not only”.');
  G('Hardly ___ home when it started to rain.', 'had we got', ['we had got', 'did we get', 'we got'], 'Inversion: Hardly had S + PII … when ….');
  G('It is essential that every student ___ the safety rules.', 'follow', ['follows', 'followed', 'will follow'], 'Subjunctive after “essential that”.');
  G('You have finished your homework, ___?', "haven't you", ["didn't you", "don't you", 'have you'], 'Tag question for present perfect positive.');
  G('Despite ___ tired, he kept working until midnight.', 'being', ['he was', 'be', 'to be'], '“Despite + V-ing/N”.');
  G('___ it was raining heavily, the match continued.', 'Although', ['Despite', 'Because', 'Unless'], 'Clause of concession with a full clause.');
  G('I would rather you ___ smoke in the house.', "didn't", ["don't", "won't", "not"], '“would rather + S + past simple” for present wishes.');
  G('She wishes she ___ the answer to that question now.', 'knew', ['knows', 'had known', 'will know'], 'Wish about the present → past simple.');
  G('When I called him, he ___ dinner with his family.', 'was having', ['had', 'has had', 'is having'], 'Past continuous for an action in progress.');
  G('There is ___ milk left in the fridge, so we need to buy some.', 'little', ['few', 'many', 'a few'], '“little” + uncountable noun, meaning not much.');
  G('He is ___ honest man that everyone trusts him.', 'such an', ['so an', 'such', 'so'], '“such + a/an + adj + N + that”.');
  G('The students were made ___ the classroom after the party.', 'to clean', ['clean', 'cleaning', 'cleaned'], 'Passive of “make”: be made + to V.');
  G('She suggested ___ to the museum on Sunday.', 'going', ['to go', 'go', 'went'], '“suggest + V-ing”.');
  G('I have never seen ___ beautiful sunset before.', 'such a', ['so', 'a such', 'so a'], 'such + a + adj + N.');
  G('Neither the teacher nor the students ___ aware of the change.', 'were', ['was', 'is', 'has been'], 'Verb agrees with the nearer subject (students).');
  // Word form
  const W = (q, a, w, e) => fx('Word form', q, a, w, e);
  W('The ___ of the new bridge took nearly three years.', 'construction', ['construct', 'constructive', 'constructively'], 'A noun is needed after “the”.');
  W('Regular exercise is ___ to your health.', 'beneficial', ['benefit', 'beneficially', 'beneficiary'], 'Adjective after “is”.');
  W('She answered all the questions ___.', 'confidently', ['confident', 'confidence', 'confide'], 'Adverb modifies the verb.');
  W('Air ___ is a serious problem in many big cities.', 'pollution', ['pollute', 'polluted', 'pollutant'], 'Compound noun: air pollution.');
  W('His ___ to help others makes him popular.', 'willingness', ['willing', 'willingly', 'will'], 'Noun after possessive “His”.');
  W('The museum displays many ___ objects from ancient times.', 'historical', ['history', 'historian', 'historically'], 'Adjective before a noun.');
  W('Online learning offers great ___ for working adults.', 'flexibility', ['flexible', 'flexibly', 'flex'], 'Noun after “great”.');
  W('The results of the experiment were quite ___.', 'disappointing', ['disappointed', 'disappointment', 'disappoint'], '-ing adjective describes the thing causing the feeling.');
  W('Many species are in danger of ___.', 'extinction', ['extinct', 'extinguish', 'extinctive'], 'Noun after preposition “of”.');
  W('The city is famous for its ___ architecture.', 'impressive', ['impress', 'impression', 'impressively'], 'Adjective before noun.');
  W('Good communication is the key to a ___ team.', 'successful', ['success', 'succeed', 'successfully'], 'Adjective before noun.');
  W('The government plans to ___ the use of public transport.', 'encourage', ['courage', 'courageous', 'encouragement'], 'Verb after “to”.');
  // Vocabulary / collocations / prepositions
  const V = (q, a, w, e) => fx('Vocabulary', q, a, w, e);
  V('Students should ___ attention to the teacher’s instructions.', 'pay', ['make', 'take', 'do'], 'Collocation: pay attention.');
  V('Scientists are trying to ___ a solution to climate change.', 'find', ['make', 'do', 'take'], 'find a solution.');
  V('We need to ___ a decision before Friday.', 'make', ['do', 'take part', 'get'], 'make a decision.');
  V('She is very good ___ solving puzzles.', 'at', ['in', 'on', 'for'], 'good at.');
  V('The success of the project depends ___ teamwork.', 'on', ['in', 'at', 'with'], 'depend on.');
  V('He apologised ___ being late for the meeting.', 'for', ['about', 'to', 'of'], 'apologise for.');
  V('The town is well known ___ its ancient temples.', 'for', ['with', 'by', 'about'], 'known for.');
  V('Please ___ the lights when you leave the room.', 'turn off', ['turn up', 'turn into', 'turn over'], 'turn off = switch off.');
  V('I can’t ___ with all this noise; I need a quiet place to study.', 'put up', ['put off', 'put on', 'put out'], 'put up with = tolerate.');
  V('The meeting has been ___ until next Monday because the director is ill.', 'put off', ['put up', 'given up', 'taken off'], 'put off = postpone.');
  V('She ___ her grandmother; they have the same eyes and smile.', 'takes after', ['looks after', 'takes up', 'looks up'], 'take after = resemble an older relative.');
  V('It took him months to ___ from the injury.', 'recover', ['remove', 'repair', 'replace'], 'recover from an injury.');
  V('Our team ___ first prize in the science competition.', 'won', ['beat', 'gained over', 'earned up'], 'win a prize.');
  V('The company has a strict ___ against using phones in meetings.', 'policy', ['politics', 'police', 'polish'], 'policy = rule/plan.');
  V('Mai is very ___ ; she always considers other people’s feelings.', 'considerate', ['considerable', 'consider', 'consideration'], 'considerate = thoughtful.');
  // Synonyms / antonyms
  const S = (q, a, w) => fx('Synonym', `Choose the word CLOSEST in meaning to the underlined word: ${q}`, a, w, 'Meaning in context.');
  S('The scientist made a <u>remarkable</u> discovery.', 'extraordinary', ['ordinary', 'careless', 'tiny']);
  S('The teacher asked us to <u>eliminate</u> unnecessary words from our essays.', 'remove', ['add', 'repeat', 'translate']);
  S('Many volunteers <u>assisted</u> the flood victims.', 'helped', ['ignored', 'blamed', 'watched']);
  S('The village is located in a <u>remote</u> area.', 'isolated', ['crowded', 'modern', 'central']);
  S('She gave a <u>brief</u> summary of the report.', 'short', ['long', 'detailed', 'boring']);
  S('The prices of vegetables have <u>risen</u> sharply.', 'increased', ['fallen', 'stayed', 'changed slightly']);
  S('His explanation was clear and <u>accurate</u>.', 'correct', ['vague', 'wrong', 'lengthy']);
  S('The museum attracts a <u>vast</u> number of tourists.', 'huge', ['small', 'limited', 'fixed']);
  S('Doctors <u>advise</u> people to eat more vegetables.', 'recommend', ['forbid', 'force', 'warn']);
  S('The old bridge is <u>fragile</u> and needs repairing.', 'easily broken', ['very strong', 'brand new', 'very long']);
  const An = (q, a, w) => fx('Antonym', `Choose the word OPPOSITE in meaning to the underlined word: ${q}`, a, w, 'Opposite meaning in context.');
  An('The instructions were very <u>complicated</u>.', 'simple', ['difficult', 'confusing', 'long']);
  An('He is always <u>generous</u> with his time.', 'mean', ['kind', 'helpful', 'friendly']);
  An('The shop is <u>temporarily</u> closed for repairs.', 'permanently', ['briefly', 'suddenly', 'partly']);
  An('The weather in this region is quite <u>mild</u>.', 'harsh', ['gentle', 'warm', 'pleasant']);
  An('Her first attempt was a complete <u>failure</u>.', 'success', ['mistake', 'disaster', 'problem']);
  An('The museum is <u>accessible</u> to wheelchair users.', 'unreachable', ['available', 'open', 'convenient']);
  An('He tried to <u>conceal</u> his disappointment.', 'reveal', ['hide', 'cover', 'keep']);
  An('Water is <u>scarce</u> in the desert.', 'plentiful', ['rare', 'limited', 'expensive']);
  // Communication
  const Cm = (q, a, w) => fx('Communication', q, a, w, 'Suitable response in context.');
  Cm('A: “Would you mind closing the window?” – B: “___”', 'Not at all. I’ll do it now.', ['Yes, I close it.', 'No, I mind.', 'You’re welcome.']);
  Cm('A: “Congratulations on passing the exam!” – B: “___”', 'Thank you. I worked really hard.', ['Never mind.', 'You’re right.', 'It doesn’t matter.']);
  Cm('A: “How about going for a picnic this weekend?” – B: “___”', 'That sounds like a great idea!', ['Yes, I went.', 'No, thanks, I’m full.', 'I’m going yesterday.']);
  Cm('A: “I’m sorry I broke your vase.” – B: “___”', 'Don’t worry. It was an accident.', ['Yes, please.', 'With pleasure.', 'Good idea.']);
  Cm('A: “Could you tell me the way to the station?” – B: “___”', 'Go straight and turn left at the second corner.', ['No, I couldn’t.', 'The station is old.', 'I like trains.']);
  Cm('A: “Your presentation was excellent!” – B: “___”', 'Thanks. I’m glad you enjoyed it.', ['Yes, it’s excellent.', 'Don’t mention it.', 'You’re welcome to it.']);
  // Error identification
  const Er = (s, a, w, e) => fx('Error identification', `Identify the underlined part that needs correction: ${s}`, a, w, e);
  Er('Each of the students <u>have</u> <u>finished</u> <u>their</u> project <u>on time</u>.', 'have', ['finished', 'their', 'on time'], '“Each of …” takes a singular verb → has.');
  Er('She <u>is used to</u> <u>get up</u> early <u>since</u> she <u>was</u> a child.', 'get up', ['is used to', 'since', 'was'], '“be used to + V-ing” → getting up.');
  Er('The <u>informations</u> <u>you gave</u> me <u>were</u> very <u>useful</u>.', 'informations', ['you gave', 'were', 'useful'], '“information” is uncountable (and verb → was).');
  Er('My brother is <u>more taller</u> <u>than</u> <u>I</u> <u>am</u>.', 'more taller', ['than', 'I', 'am'], 'Double comparative error → taller.');
  Er('<u>Although</u> it was late, <u>but</u> they <u>continued</u> <u>working</u>.', 'but', ['Although', 'continued', 'working'], 'Do not use “but” with “although”.');
  Er('The book <u>which</u> I <u>borrowed it</u> from the library <u>is</u> very <u>interesting</u>.', 'borrowed it', ['which', 'is', 'interesting'], 'Remove “it” in the relative clause.');
  Er('He <u>suggested</u> <u>to go</u> <u>to</u> the beach <u>for</u> the weekend.', 'to go', ['suggested', 'to', 'for'], 'suggest + V-ing → going.');
  Er('<u>Last year</u>, my family <u>has visited</u> <u>many</u> places <u>in</u> Vietnam.', 'has visited', ['Last year', 'many', 'in'], '“Last year” → past simple (visited).');
  // Sentence transformation
  const Tr = (s, a, w) => fx('Sentence transformation', `Choose the sentence CLOSEST in meaning: “${s}”`, a, w, 'Same meaning, correct grammar.');
  Tr('I started learning English five years ago.', 'I have been learning English for five years.', ['I learned English for five years.', 'I haven’t learned English for five years.', 'I will learn English in five years.']);
  Tr('“I will call you tomorrow,” he said to me.', 'He told me that he would call me the next day.', ['He told me that I would call him tomorrow.', 'He said me he will call me tomorrow.', 'He told that he called me the next day.']);
  Tr('It’s a pity I can’t come to your party.', 'I wish I could come to your party.', ['I wish I can’t come to your party.', 'I wish I came to your party yesterday.', 'I’m glad I can’t come to your party.']);
  Tr('She is too young to drive a car.', 'She is not old enough to drive a car.', ['She is old enough to drive a car.', 'She is so young that she can drive a car.', 'She is young but she drives a car.']);
  Tr('People say that he is a talented musician.', 'He is said to be a talented musician.', ['He says to be a talented musician.', 'He is said being a talented musician.', 'People are said that he is talented.']);
  Tr('Unless you hurry, you will miss the bus.', 'If you don’t hurry, you will miss the bus.', ['If you hurry, you will miss the bus.', 'Unless you don’t hurry, you will miss the bus.', 'You will miss the bus because you hurry.']);
  Tr('This is the most interesting book I have ever read.', 'I have never read a more interesting book than this.', ['I have read a more interesting book than this.', 'This book is less interesting than others I have read.', 'I never read this interesting book.']);
  Tr('He didn’t study hard, so he failed the test.', 'If he had studied hard, he wouldn’t have failed the test.', ['If he studied hard, he wouldn’t fail the test.', 'If he had studied hard, he would have failed the test.', 'Unless he studied hard, he failed the test.']);

  // ---------- Bài đọc ----------
  let g = 0;
  const grp = (title, passage, qs) => DG.fixedGroups.en.push({ id: 'eg' + (++g), title, topic: 'Reading', passage, items: qs.map(([q, opts, exp]) => ({ q, opts, ans: 0, exp })) });
  grp('Urban Gardens', `<p>In many crowded cities, rooftops that were once empty are turning green. Urban gardens, small plots where residents grow vegetables, herbs and flowers, have become increasingly popular over the past decade.</p>
<p>Supporters point out several benefits. First, the plants absorb heat and reduce the temperature of buildings during hot summers. Second, they give city dwellers, especially children, a chance to learn where food comes from. Finally, community gardens bring neighbours together; people who had lived in the same building for years without speaking now share tools and recipes.</p>
<p>However, urban gardening is not without challenges. Rooftops must be strong enough to carry the weight of soil and water, and some buildings require expensive reinforcement. Moreover, air pollution in some areas may affect the safety of crops. Experts therefore recommend testing the soil regularly and choosing plants that are suitable for local conditions.</p>`, [
    ['What is the passage mainly about?', ['The benefits and challenges of urban gardens', 'How to build a strong rooftop', 'The history of farming in cities', 'Why children dislike vegetables'], 'The text presents advantages, then difficulties.'],
    ['According to paragraph 2, how do urban gardens help buildings?', ['They reduce the buildings’ temperature', 'They make buildings taller', 'They clean the windows', 'They lower the price of rent'], 'Plants absorb heat.'],
    ['The word “dwellers” in paragraph 2 is closest in meaning to', ['residents', 'visitors', 'builders', 'farmers'], 'city dwellers = people living in a city.'],
    ['Which of the following is mentioned as a challenge?', ['The weight of soil and water on rooftops', 'A lack of interest among residents', 'The high price of seeds', 'Strict laws against gardening'], 'Paragraph 3.'],
    ['What do experts recommend?', ['Testing the soil and choosing suitable plants', 'Stopping all urban gardening', 'Growing only flowers', 'Building gardens on the ground only'], 'Last sentence.']]);
  grp('The Power of Sleep', `<p>For many teenagers, sleep is the first thing they sacrifice when they have too much to do. Yet research consistently shows that sleep is not wasted time. During deep sleep, the brain organises the information learned during the day and stores it in long-term memory.</p>
<p>Studies have found that students who sleep fewer than seven hours a night tend to have shorter attention spans and find it harder to solve complex problems. Lack of sleep also affects mood: tired students are more likely to feel stressed and irritable.</p>
<p>The good news is that small changes can make a big difference. Keeping a regular bedtime, avoiding screens for an hour before bed and limiting caffeine in the afternoon can all improve sleep quality. In other words, a good night’s rest may be one of the most effective study tools available.</p>`, [
    ['What happens in the brain during deep sleep, according to the passage?', ['It organises and stores new information', 'It stops working completely', 'It forgets unnecessary memories only', 'It produces more caffeine'], 'Paragraph 1.'],
    ['The word “sacrifice” in paragraph 1 is closest in meaning to', ['give up', 'enjoy', 'increase', 'plan'], 'sacrifice = give up for something else.'],
    ['Which is NOT mentioned as an effect of lack of sleep?', ['Better physical strength', 'Shorter attention spans', 'Difficulty solving complex problems', 'Feeling stressed'], 'Physical strength is not mentioned.'],
    ['The word “it” in paragraph 1 refers to', ['the information', 'the brain', 'deep sleep', 'the day'], 'stores it (the information).'],
    ['What is the author’s main purpose?', ['To show that sleep is important for learning', 'To advertise a sleeping pill', 'To criticise teenagers', 'To describe a school timetable'], 'The text argues sleep is a study tool.']]);
  grp('Plastic-free Markets', `<p>Last year, a small market in a coastal town decided to ban single-use plastic bags. At first, many sellers were worried that customers would stop coming. Some even protested, arguing that paper bags were more expensive and less convenient.</p>
<p>To solve the problem, the market committee offered cloth bags at a low price and gave small discounts to customers who brought their own containers. Local students designed colourful posters explaining how plastic waste harms sea turtles and fish.</p>
<p>Six months later, the results surprised everyone. The amount of plastic waste collected around the market fell by about seventy per cent, and the number of shoppers actually increased. Visitors said they enjoyed the clean environment and the friendly atmosphere. Other towns have since sent representatives to learn from the market’s experience.</p>`, [
    ['Why were some sellers worried at first?', ['They feared customers would stop coming', 'They could not find cloth bags', 'They disliked the students', 'They wanted to sell more plastic'], 'Paragraph 1.'],
    ['What did the market committee do to solve the problem?', ['Offered cheap cloth bags and discounts', 'Closed the market for six months', 'Raised the price of all goods', 'Banned students from the market'], 'Paragraph 2.'],
    ['The word “protested” in paragraph 1 is closest in meaning to', ['objected', 'celebrated', 'agreed', 'forgot'], 'protest = express strong disagreement.'],
    ['What happened six months later?', ['Plastic waste fell and shoppers increased', 'The market lost most of its customers', 'Plastic bags were allowed again', 'Sea turtles disappeared from the coast'], 'Paragraph 3.'],
    ['Which word best describes the outcome of the ban?', ['successful', 'disastrous', 'unchanged', 'confusing'], 'The results were positive.']]);
  grp('Learning a Musical Instrument', `<p>Learning to play a musical instrument is often seen as a hobby, but scientists believe it is also an excellent workout for the brain. When people play music, they must read notes, move their fingers, listen carefully and keep the rhythm, all at the same time.</p>
<p>Research on young learners suggests that regular music practice can improve memory and concentration. Some studies also report better performance in mathematics, possibly because music involves patterns and counting. However, researchers warn that the benefits appear only when practice is consistent over a long period.</p>
<p>It is never too late to start. Adults who take up an instrument often report lower stress levels and a strong sense of achievement. The key, experts say, is to choose an instrument you genuinely enjoy, so that practice feels like play rather than duty.</p>`, [
    ['Why is playing music described as a “workout for the brain”?', ['It requires several skills at the same time', 'It makes people physically tired', 'It is done in a gym', 'It only uses the fingers'], 'Reading, moving, listening, keeping rhythm.'],
    ['According to paragraph 2, when do the benefits of music appear?', ['When practice is regular over a long time', 'After a single lesson', 'Only for adults', 'When students stop studying maths'], 'Consistent practice.'],
    ['The phrase “take up” in paragraph 3 is closest in meaning to', ['start doing', 'stop doing', 'carry', 'repair'], 'take up = begin a new activity.'],
    ['What advice do experts give at the end?', ['Choose an instrument you really enjoy', 'Practise only when you feel stressed', 'Learn several instruments at once', 'Start only as a child'], 'Last paragraph.'],
    ['It can be inferred from the passage that', ['Music learning can benefit people of all ages', 'Only children should learn music', 'Music harms concentration', 'Mathematics is unrelated to patterns'], 'Children and adults both benefit.']]);
})(window.DG);
