// Lessons: social science, verbal, inductive, quantitative and perceptual. Format in lessons.js.
// "@g:fig:28" shows a generated practice item already solved. A card whose question is 'g:fig:134' asks one.
(N => {
'use strict';
const L = N.lesson, PSY = 'Psychology', SOC = 'Sociology and anthropology', OPS = 'Fundamental operations', PRB = 'Problem solving';
const ser = (...x) => `<p class="ser">${x.map(y => `<span${y === '?' ? ' class="gap"' : ''}>${y}</span>`).join('')}</p>`;

// ---------- social science ----------
L('soc', PSY, 'Learning and memory', [['psy', '6 and 8']], /Pavlov|cancels homework|Slot machines|hippocampus|afraid of all dogs|bell rings|Bandura|Training a dog|short-term|phone number/i,
  ['Learning by pairing', `
    **Classical conditioning** (Pavlov) links two things that come together.
    - Food makes a dog salivate. Nobody taught it that. Food is the **unconditioned stimulus**.
    - Ring a bell before the food, many times.
    - Now the bell alone makes the dog salivate. The bell is the **conditioned stimulus**.
    Three words to know:
    - **Generalization**: things that look alike set it off too. Bitten by one dog, afraid of all dogs.
    - **Discrimination**: telling them apart.
    - **Extinction**: the response fades when the bell rings many times with no food.`,
    'A child was stung by a bee and now fears all insects. This is', 'generalization', ['extinction', 'discrimination'], 'The fear spread from one insect to others like it.'],
  ['Learning from results', `
    **Operant conditioning** (Skinner): what happens **after** a behavior makes it more or less likely.
    Two questions solve every item. Does the behavior go **up** or **down**? Is something **added** or **taken away**?
    || | Behavior goes up | Behavior goes down
    | Something added | Positive reinforcement | Positive punishment
    | Something taken away | Negative reinforcement | Negative punishment
    > The car beeps until you fasten the belt. You fasten it more often to stop the noise. Up, and taken away: **negative reinforcement**.
    "Positive" does not mean good. It means added.`,
    'A teacher cancels homework when students behave, and good behavior increases. This is', 'negative reinforcement', ['negative punishment', 'positive reinforcement'], 'Behavior went up, so it is reinforcement. Homework was taken away, so it is negative.'],
  ['Schedules and shaping', `
    A reward can come after a number of **actions** (ratio) or after some **time** (interval). It can be **fixed** or **variable** (unpredictable).
    || Schedule | Example
    | Fixed ratio | Paid for every 10 shirts sewn
    | Variable ratio | Slot machine
    | Fixed interval | Salary every 15 days
    | Variable interval | Checking for a message
    **Variable ratio** keeps people going the longest.
    **Shaping** rewards steps that come closer and closer to the goal. That is how a dog learns to roll over.
    **Bandura** showed that we also learn by **watching**. Children who saw an adult hit a Bobo doll hit it too.`,
    'Why do people keep playing slot machines?', 'The reward comes after an unpredictable number of plays', ['The reward comes every hour', 'Every play is rewarded'], 'That is a variable-ratio schedule.'],
  ['How memory works', `
    Memory has three stages: take it in (**encode**), keep it (**store**), get it back (**retrieve**).
    - **Short-term memory** holds about 7 items, plus or minus 2, for a short time.
    - **Long-term memory** has no known limit.
    The **hippocampus** forms new memories. If it is damaged, a person keeps old memories but cannot make new ones.
    **Interference** is one memory blocking another:
    - **Retroactive**: the **new** one blocks the old.
    - **Proactive**: the **old** one blocks the new.
    Unfinished tasks stick in the mind (Zeigarnik effect). So does the one odd item in a list (von Restorff effect).`,
    'You learn a new password and can no longer recall the old one. This is', 'retroactive interference', ['proactive interference', 'extinction'], 'The new one reached back and blocked the old.']);

L('soc', PSY, 'Growing up and personality', [['psy', '9, 10, 11 and 16']], /hidden under a blanket|tall thin glass|Erikson|teacher is unfair|boxing|Freud|Maslow|Kohlberg|Rogers|Ainsworth|shouts at his brother|Sheldon|accusing the other/i,
  ['Piaget: how thinking grows', `
    || Stage | Age | What appears
    | Sensorimotor | 0 to 2 | **Object permanence**: a hidden toy still exists
    | Preoperational | 2 to 7 | Words and pretend play. Sees only their own view. Fooled by looks.
    | Concrete operational | 7 to 11 | **Conservation**: pouring juice into a tall glass does not make more
    | Formal operational | 11 and up | Abstract and "what if" thinking
    > A child says the tall thin glass has more juice. The child does not have conservation yet, so this is the preoperational stage.`,
    'A baby looks for a ball that rolled under the bed. The baby has', 'object permanence', ['conservation', 'formal thinking'], 'The baby knows it still exists though it cannot be seen.'],
  ['Erikson and Kohlberg', `
    **Erikson** gave each age one main conflict:
    || Age | Conflict
    | Infant | Trust or mistrust
    | Toddler | Autonomy or shame
    | Preschool | Initiative or guilt
    | School age | Industry or inferiority
    | **Teenager** | **Identity or role confusion**
    | Young adult | Intimacy or isolation
    | Middle age | Generativity or stagnation
    | Old age | Integrity or despair
    **Kohlberg** looked at the reasons people give for right and wrong:
    - **Preconventional**: avoid punishment, get a reward.
    - **Conventional**: follow rules, be seen as good.
    - **Postconventional**: follow your own principles.
    **Ainsworth**: a securely attached baby is upset when the mother leaves and calms quickly when she returns.`,
    'A driver stops at a red light only because a police officer is watching. Kohlberg would say', 'preconventional', ['conventional', 'postconventional'], 'The reason is to avoid punishment.'],
  ['Freud and the defenses', `
    - **Id**: wants pleasure now.
    - **Superego**: the voice of rules and morals.
    - **Ego**: finds a realistic way between them.
    When the ego is under stress it uses **defense mechanisms**:
    || Defense | What happens
    | Repression | Pushes it out of awareness
    | Denial | Refuses to accept it
    | Projection | Sees their own feeling in someone else
    | Displacement | Takes it out on a safer target
    | Rationalization | Gives a nice-sounding excuse
    | Reaction formation | Acts the opposite way
    | Regression | Acts like a younger child
    | Sublimation | Turns it into something useful`,
    'A man is scolded by his boss and shouts at his brother. This is', 'displacement', ['projection', 'sublimation'], 'The anger moved to a safer target.'],
  ['Needs and the self', `
    **Maslow** put needs in a pyramid. The lower ones usually come first:
    - Body: food, water, sleep
    - Safety
    - Love and belonging
    - Esteem
    - Self-actualization: becoming all you can be
    **Carl Rogers** said people grow when they receive **unconditional positive regard**, which is acceptance with no conditions.
    An old idea you may still meet is **Sheldon's** body types: endomorph (soft, round), mesomorph (muscular), ectomorph (thin). He tied each to a temperament. It is not accepted today.`,
    'In Maslow’s pyramid, which need usually comes first?', 'Food and water', ['Respect from others', 'Friendship'], 'Body needs are at the bottom.']);

L('soc', PSY, 'Brain, senses and disorders', [['psy', '3, 4, 5, 7, 14 and 15']], /Frontal|amygdala|dopamine|hallucination|washes his hands|dreams|sensory|seems to fade|Six dots|Dysfunction|radiologist|1 kg added|Caffeine|Alcohol is|eats large amounts|noisy party|serotonin|exam draws up|hopeless|angry chair|smallest unit|lamps blink|single still point/i,
  ['Parts of the brain', `
    || Part | Main job
    | Frontal lobe | Planning, judgment, movement, speech
    | Parietal lobe | Touch and body position
    | Temporal lobe | Hearing, understanding speech
    | Occipital lobe | Sight
    | Hippocampus | Forming new memories
    | Amygdala | Fear and other emotions
    Neurons talk with **neurotransmitters**:
    - **Dopamine**: movement and reward. Too little in certain areas is linked to **Parkinson's disease**.
    - **Serotonin**: mood and sleep. Many antidepressants block its **reuptake**, so more stays in the synapse.`,
    'After an accident a careful person becomes reckless and cannot plan. Which lobe was hurt?', 'Frontal', ['Occipital', 'Temporal'], 'Judgment and planning sit in the frontal lobe.'],
  ['Sleep and drugs', `
    Most vivid dreams come in **REM sleep**, when the eyes move quickly and the muscles are limp.
    || Kind of drug | Effect | Examples
    | Stimulants | Speed the body up | Caffeine, nicotine, cocaine
    | Depressants | Slow it down | Alcohol, sleeping pills
    | Opioids | Kill pain | Morphine, heroin
    | Hallucinogens | Change what you see and hear | LSD
    Alcohol can make people lively at first because it slows the part of the brain that holds them back. It is still a depressant.`,
    'Alcohol is classed as', 'a depressant', ['a stimulant', 'a hallucinogen'], 'It slows the nervous system.'],
  ['Sensing and perceiving', `
    **Sensation** is taking the signal in. **Perception** is making sense of it.
    - **Sensory adaptation**: a smell seems to fade after a while.
    - **Selective attention**: you follow one voice in a noisy party.
    - **Weber's law**: the change you can notice grows with the size of the load. 1 kg on 10 kg, so 2 kg on 20 kg.
    - **Signal detection**: seeing a faint sign depends on the sign and also on your alertness and expectations.
    **Gestalt**: we see wholes. Proximity (near things group), similarity (alike things group), closure (we fill gaps), continuity (we follow smooth lines).
    Two illusions: still lights that blink in turn seem to move (**phi phenomenon**), and one still light in the dark seems to drift (**autokinetic effect**).`,
    'You stop noticing the smell of your own house. This is', 'sensory adaptation', ['selective attention', 'closure'], 'A constant signal gets ignored.'],
  ['Language', `
    || Level | About | Example
    | Phoneme | The smallest sound | /b/ in "bat"
    | Morpheme | The smallest unit with meaning | "un-", "happy"
    | Syntax | Word order and grammar | "The dog ran", not "Ran dog the"
    | Semantics | Meaning | 
    > "The angry chair drank an idea." The grammar is fine. The meaning is not. It breaks **semantics**.
    > "Unhappy" has two morphemes: un- and happy.`,
    'How many morphemes are in "books"?', 'Two', ['One', 'Five'], '"Book" and "-s". The -s means more than one.'],
  ['When the mind is in trouble', `
    Signs that point to a disorder are the four D's: **deviance**, **distress**, **dysfunction** (cannot work or care for oneself) and **danger**.
    - **Hallucination**: sensing something that is not there. **Delusion**: a false belief held firmly.
    - **Obsession**: a thought that keeps coming back. **Compulsion**: the act done to calm it, such as washing hands again and again.
    - **Binge eating**: large amounts, loss of control, no purging. **Bulimia**: binge, then purge.
    **Coping** with stress:
    - **Problem-focused**: change the cause. Draw up a study plan.
    - **Emotion-focused**: calm the feeling.
    - **Cognitive restructuring**: change the thought. "One bad score can be fixed."`,
    'You worry about an exam, so you write a review schedule. This is', 'problem-focused coping', ['emotion-focused coping', 'a compulsion'], 'You are working on the cause of the stress.']);

L('soc', PSY, 'People together, and testing ideas', [['psy', '1, 2, 7 and 12'], ['soc', '2']], /lateness|smoker|Milgram|accident and nobody|random assignment|Ice cream|kapwa|reliable|normal curve|Hawthorne|studied|plane crash|laboratory|Sternberg|new couple|job pays|painful|twins|lacks|validity/i,
  ['The famous experiments', `
    Learn each as a name and one idea:
    - **Milgram**: people **obeyed** an authority even when told to give shocks they believed were painful.
    - **Asch**: people **conformed** to a group that gave a clearly wrong answer.
    - **Zimbardo**: people took on the **roles** of guard and prisoner.
    - **Harlow**: baby monkeys chose a soft mother over one that gave milk. Comfort matters for **attachment**.
    **Diffusion of responsibility**: the more people who see an accident, the less each one feels it is their job to help. This is the bystander effect.`,
    'Everyone in a room names the wrong line as longest, and you agree with them. Whose study is this?', 'Asch', ['Milgram', 'Harlow'], 'Going along with a group is conformity. Milgram is about authority.'],
  ['How we judge', `
    - **Fundamental attribution error**: a classmate is late, so they are lazy. You are late, so it was traffic. We blame a person's character and forget the situation.
    - **Cognitive dissonance**: discomfort when what you do does not match what you believe. A smoker tells himself the risk is small.
    - **Availability**: judging by what comes to mind. After news of a plane crash, flying seems more dangerous than driving.
    - **Halo effect**: one good trait colors everything.
    - **Hawthorne effect**: people change because they are being watched.
    Filipino psychology adds **kapwa** (Virgilio Enriquez): the self and others share one identity.`,
    'A person who values honesty cheats, feels uneasy, and decides "everyone does it." The unease is', 'cognitive dissonance', ['the halo effect', 'availability'], 'Belief and action clash. Changing the belief brings relief.'],
  ['Love and conflict', `
    **Sternberg** builds love from three parts: **intimacy** (closeness), **passion**, **commitment**.
    || Kind | Intimacy | Passion | Commitment
    | Romantic | Yes | Yes | No
    | Companionate | Yes | No | Yes
    | Consummate | Yes | Yes | Yes
    **Conflicts** inside one person:
    - **Approach–approach**: two good choices.
    - **Avoidance–avoidance**: two bad choices.
    - **Approach–avoidance**: one choice that is both good and bad, such as a well-paid job far from home.`,
    'A couple married 40 years is close and loyal, but passion has faded. This is', 'companionate love', ['romantic love', 'consummate love'], 'Intimacy and commitment, without passion.'],
  ['Studies: what can they prove?', `
    - An **experiment** changes one thing (the **independent variable**) and measures another (the **dependent variable**). People are put in groups at random. Only an experiment can show **cause**.
    - A **correlation** shows that two things go together. It does **not** show cause.
    > Ice cream sales and drownings rise together. Ice cream does not cause drowning. Hot weather drives both. It is a **third factor**.
    **Twin studies** test for the effect of genes. If identical twins raised apart are much alike, genes matter.
    **Wundt** opened the first psychology laboratory in 1879.`,
    'Students who sleep more have higher grades. What can we conclude?', 'Sleep and grades go together', ['Sleep causes higher grades', 'Higher grades cause sleep'], 'This is a correlation. A third factor, such as less stress, may explain both.'],
  ['Good tests and the normal curve', `
    - **Reliable**: gives nearly the same score each time.
    - **Valid**: measures what it claims to measure.
    A test can be reliable and not valid, like a scale that always reads 2 kg too heavy.
    On a **normal curve**, scores pile up around the mean:
    - About **68%** are within 1 standard deviation.
    - About **95%** are within 2.
    - About **99.7%** are within 3.
    > IQ has a mean of 100 and an SD of 15. About 68% of people score from 85 to 115.`,
    'Mean 500, SD 100. About what share scores from 300 to 700?', '95%', ['68%', '50%'], '300 and 700 are 2 standard deviations from the mean.']);

L('soc', SOC, 'The founders and the big theories', [['soc', '1, 4, 5, 7 and 17']], /anomie|owners and workers|keep society stable|bureaucracy|Verstehen|looking-glass|Merton|labeled|leader because|C\. Wright|methods of science|sells drugs|follows every rule|Goffman|former prisoner|jobless graduate|right to use force/i,
  ['Who said what', `
    || Name | Remember
    | Comte | Study society with the methods of science (positivism)
    | Durkheim | Society is held together by **solidarity**. **Anomie** is when norms are weak or unclear.
    | Marx | **Class conflict** between owners and workers. The economy shapes everything else.
    | Weber | **Bureaucracy**, types of authority, and **verstehen**: understand action from the actor's point of view
    | Mead and Cooley | The **self** is built through others
    Cooley's **looking-glass self**: we see ourselves as we think others see us.`,
    'After a war, old rules no longer hold and people feel lost. Durkheim calls this', 'anomie', ['verstehen', 'solidarity'], 'Anomie means weak or unclear norms.'],
  ['Three ways to see society', `
    || Theory | Main idea | On schools
    | **Functionalism** | Every part helps keep the whole stable | Teach skills and shared values
    | **Conflict theory** | Groups compete for power and money | Keep the rich ahead
    | **Symbolic interactionism** | People create meaning in daily life | How teachers label students shapes them
    Functionalism and conflict theory look at the whole society (macro). Interactionism looks at people face to face (micro).
    **Labeling theory** belongs to the third: call a youth "delinquent" and they may start to act like one.`,
    'A sociologist studies how a handshake means different things to different people. The view is', 'symbolic interactionism', ['functionalism', 'conflict theory'], 'It is about meaning in daily contact.'],
  ['Merton', `
    Functions can be **manifest** (intended) or **latent** (not intended).
    > Schools are meant to teach: manifest. They are also where many people meet a spouse: latent.
    **Strain theory** asks what people do when they cannot reach society's goals by fair means:
    || Type | Accepts the goal | Accepts the means
    | Conformist | Yes | Yes
    | **Innovator** | Yes | No, finds another way, such as crime
    | **Ritualist** | No, gave up | Yes, follows every rule
    | **Retreatist** | No | No, drops out
    | **Rebel** | Wants new goals | Wants new means`,
    'A clerk has given up on promotion but follows every rule to the letter. This is', 'a ritualist', ['an innovator', 'a retreatist'], 'No goal, but still the means.'],
  ['Power and the person', `
    Weber named three kinds of **authority**:
    - **Traditional**: it has always been so. A king.
    - **Charismatic**: people are drawn to the person.
    - **Legal-rational**: from law and office. A mayor.
    He defined the **state** as the body with the sole right to use force in its territory. His **ideal bureaucracy** has written rules, a clear chain of command and jobs given by skill.
    **C. Wright Mills**: the **sociological imagination** links a private trouble to a public issue. One jobless graduate has a trouble. A million of them is an issue.
    **Goffman**: a **stigma** is a mark that lowers how others see a person, such as a prison record.`,
    'A movement follows a leader because of his remarkable personal appeal. This authority is', 'charismatic', ['traditional', 'legal-rational'], 'It rests on the person, not on custom or office.']);

L('soc', SOC, 'Culture, groups and family', [['soc', '3, 4, 5, 6 and 14'], ['ant', '1 and 11']], /standards of your own|taboo|night shift|wealthy family|primary socialization|extended family|Descent|newly married|lives in a village|several husbands|clothing and language|Ogburn|primary group|bus stop|nonmaterial|counterculture|endogamy|branch of anthropology|Boas|Malinowski|symbol differs|food or a tool|gemeinschaft|slippers|father’s clan|follows her parents|borrow|races|human culture/i,
  ['What culture is made of', `
    - **Material** culture: things you can touch. Tools, clothes, houses.
    - **Nonmaterial**: beliefs, values, norms, language.
    A **symbol** has the meaning a group agrees on. Smoke is a natural sign of fire. A red light means stop only because we decided so.
    **Norms** are rules for behavior, from mild to strong:
    - **Folkways**: manners. Slippers at a formal wedding.
    - **Mores**: moral rules. Cheating on a spouse.
    - **Taboos**: strongly forbidden. Marrying a sibling.
    - **Laws**: written, with official penalties.`,
    'Eating rice with your elbows on a formal table is seen as rude, not evil. It breaks', 'a folkway', ['a more', 'a taboo'], 'Bad manners, not a moral wrong.'],
  ['Looking at other cultures', `
    - **Ethnocentrism**: judging others by the standards of your own culture.
    - **Cultural relativism**: understanding a culture on its own terms. **Franz Boas** argued for it.
    - **Subculture**: different, but fits inside the main society.
    - **Counterculture**: openly opposes its values.
    How cultures change:
    - **Diffusion**: a food or tool spreads from one group to another.
    - **Acculturation**: a group takes on the ways of another after long contact.
    - **Cultural lag** (Ogburn): technology changes fast, and laws and values catch up slowly.`,
    'Self-driving cars are ready, but there are no laws for them yet. This is', 'cultural lag', ['diffusion', 'ethnocentrism'], 'Material culture ran ahead of nonmaterial culture.'],
  ['Groups, status and role', `
    - **Primary group**: small, close, lasting. Family, best friends.
    - **Secondary group**: larger, for a purpose. A class, an office.
    - **Aggregate**: people in the same place who do not interact, such as those waiting at a bus stop.
    **Tönnies**: **gemeinschaft** is a close community. **Gesellschaft** is large and formal.
    A **status** is a position. **Ascribed**: given at birth. **Achieved**: earned.
    A **role** is what is expected of a status.
    - **Role conflict**: two statuses clash. Nurse on night shift and mother.
    - **Role strain**: one status asks too much.`,
    'Being a doctor is', 'an achieved status', ['an ascribed status', 'an aggregate'], 'You earned it.'],
  ['Family and marriage', `
    The family is the first agent of **socialization**: it teaches a child the first norms and language. Making those values your own is **internalization**.
    || Word | Meaning
    | Nuclear family | Parents and children
    | Extended family | Plus grandparents or other kin
    | Polygyny | One man, several wives
    | Polyandry | One woman, several husbands
    | Endogamy | Marry inside your group
    | Exogamy | Marry outside it
    | Bilateral descent | Trace kin through both parents, as Filipinos do
    | Patrilineal | Only through the father
    | Neolocal | The couple sets up its own home`,
    'A Filipino child counts relatives on both the mother’s and father’s side. Descent is', 'bilateral', ['patrilineal', 'neolocal'], 'Bi- means two sides. Neolocal is about where a couple lives.'],
  ['Anthropology', `
    It has four branches:
    - **Biological**: human evolution, bones, primates
    - **Cultural**: living ways of life
    - **Linguistic**: language
    - **Archaeology**: past peoples, through what they left
    Its main method is **participant observation**: live with people and join their daily life. **Malinowski** made it famous in the Trobriand Islands.
    Ways to get food, from oldest: foraging, then **pastoral** (herding) and horticulture (small gardens), then farming with plows, then industry.
    Biologists today agree that human "races" are not separate biological groups. Most variation is found **inside** any one group.`,
    'Which branch studies fossil human bones?', 'Biological anthropology', ['Linguistic anthropology', 'Cultural anthropology'], 'Bones and evolution are biological. Archaeology studies objects and sites.']);

L('soc', SOC, 'Class, change and research', [['soc', '2, 9, 12, 17, 18, 20 and 21']], /tricycle|caste|herding|Metro Manila|national to local|Malthus|interviews only nurses|every tenth|refer others|one person’s views|newspaper ads|male control|Liberal feminism|modernization|poor countries stay poor|interest groups|private ownership|spread loosely/i,
  ['Rich and poor', `
    **Stratification** is how a society ranks its people.
    - **Caste**: a closed system. Your place is fixed at birth.
    - **Class**: an open system. You can move.
    **Social mobility** is that movement.
    - **Intergenerational**: between parent and child. A tricycle driver's daughter becomes a surgeon.
    - **Intragenerational**: within one life. A clerk becomes a manager.
    - Up is **upward**, down is **downward**.`,
    'A janitor’s son becomes a judge. This is', 'intergenerational upward mobility', ['intragenerational upward mobility', 'a caste system'], 'Inter- means between, here between two generations.'],
  ['Power and economy', `
    - **Capitalism**: private owners, profit, competition.
    - **Socialism**: the public or the state owns the main means of production.
    - **Pluralism**: many interest groups compete, and no one rules alone.
    - **Power elite** (Mills): a small group at the top makes the big decisions.
    In the Philippines, the **Local Government Code of 1991** moved basic services such as health to local governments. This is **devolution**.
    Kinds of feminism:
    - **Liberal**: equal rights through law and education.
    - **Radical**: male control of society is itself the root.
    - **Marxist**: class and the economy are the root.`,
    'Teachers, farmers and business groups all push Congress, and none always wins. This view is', 'pluralism', ['power elite', 'socialism'], 'Plural means many.'],
  ['How societies change', `
    - **Malthus**: population grows faster than food.
    - **Urbanization**: people move from the provinces to cities.
    - **Urban sprawl**: a city spreads loosely into the land around it.
    - **Cyclical theory** (Spengler, Toynbee): societies rise and fall.
    Why are some countries poor? Two rival answers:
    - **Modernization**: they need modern technology and ways of working.
    - **Dependency**: rich countries keep them poor by using their labor and raw materials.`,
    'A writer says poor nations stay poor because rich nations profit from their cheap labor. This is', 'dependency theory', ['modernization theory', 'cyclical theory'], 'The blame is on the link between rich and poor.'],
  ['Research methods', `
    || Method | Best for
    | Survey | Many people, short answers
    | Interview | One person's views in depth
    | Participant observation | Daily life from the inside
    | Content analysis | Patterns in texts, ads, films
    | Experiment | Cause and effect
    Ways to choose people:
    || Sample | How
    | Random | Everyone has an equal chance
    | Systematic | Every tenth name on a list
    | Stratified | Split into groups, then pick from each
    | Purposive | Chosen because they know the topic
    | Snowball | Each person refers the next. Good for hidden groups.`,
    'You interview only nurses who served in a typhoon, because they know what it was like. This is', 'purposive sampling', ['systematic sampling', 'random sampling'], 'You chose them for a purpose.']);

// ---------- verbal ----------
L('ver', 'Analogies', 'Analogies: make a sentence', null, null,
  ['The one method', `
    An analogy asks for the same **link** between two pairs of words. Do three things every time:
    - Make a short, exact **sentence** with the first pair.
    - Put the second pair in the **same sentence**.
    - Keep only the choice that makes it true.
    > FEMUR : LEG :: HUMERUS : ____
    > "The femur is a bone of the leg." So "the humerus is a bone of the ____." Arm.
    Do not hunt for words that feel related. Wrong choices are chosen because they feel related.`,
    'STETHOSCOPE : LISTEN :: SCALPEL : ____', 'cut', ['surgeon', 'steel'], '"A stethoscope is used to listen." A scalpel is used to cut. Surgeon is who uses it, which is a different link.'],
  ['The common links', `
    || Link | Example
    | Part to whole | Petal : flower
    | Tool to user | Gavel : judge
    | Tool to use | Pen : write
    | Kind of | Oak : tree
    | Cause to effect | Virus : illness
    | Degree | Warm : boiling
    | Opposite | Expand : shrink
    | Lack of | Drought : rain
    | Study of | Botany : plants
    | Worker to product | Baker : bread
    Name the link in your head before you look at the choices.`,
    'ANEMIA : RED CELLS :: FAMINE : ____', 'food', ['hunger', 'farmer'], 'Anemia is a lack of red cells. Famine is a lack of food. Hunger is the result, not the thing that is missing.'],
  ['When two choices fit', `
    Make the sentence **more exact**.
    > KITTEN : CAT :: CALF : ____ Choices: cow, animal.
    > "A kitten is an animal related to a cat" lets both in. "A kitten is a **young** cat" leaves only cow.
    Watch two traps:
    - **Order**. If the first pair goes tool, then user, the second must also go tool, then user.
    - **Part of speech**. Noun to verb must match noun to verb.`,
    'PAINTER : BRUSH :: ____ : HAMMER', 'carpenter', ['nail', 'wood'], 'User to tool, so the blank is the user. Nail and wood go with a hammer but break the order.'],
  ['Word roots do half the work', `
    Many science and medical words are built from Latin and Greek roots.
    || Root | Meaning | Root | Meaning
    | cardi- | heart | bene- | good
    | nephr- | kidney | mal- | bad
    | hepat- | liver | -itis | inflammation
    | neur- | nerve | -ectomy | cutting out
    | derm- | skin | -emia | of the blood
    | osteo- | bone | -phobia | fear
    > HEPATITIS : LIVER :: NEPHRITIS : ____. The root nephr- gives you kidney.
    Meet a new word, guess from its root, then check.`,
    'DERMATOLOGY : SKIN :: OSTEOLOGY : ____', 'bone', ['nerve', 'joint'], 'Osteo- means bone.']);

L('ver', 'Reading comprehension', 'Reading: find it, do not feel it', null, null,
  ['How to read for a test', `
    You are not reading to enjoy it. You are reading to answer.
    - Look at the **questions** first, not the choices.
    - Read the passage **once** at a normal pace. Ask: what is the writer's **point**?
    - Mark the **turn words**: but, however, yet, although. The writer's real point usually follows them.
    - Go back to the text for each question. Do not answer from memory.
    > "Coffee has long been blamed for heart disease. However, large studies now find no such link." The point is after "However."`,
    '"Many praise the new diet. Yet few keep to it for a year." What is the writer’s point?', 'The diet is hard to keep', ['The diet is widely praised', 'The diet works for a year'], 'The point comes after "Yet".'],
  ['Main idea', `
    The main idea covers the **whole** passage. Wrong choices fail in three ways:
    - **Too narrow**: true, but only one paragraph.
    - **Too wide**: says more than the passage does.
    - **Not there**: sounds right, but the writer never says it.
    > A passage describes how mangroves block storm waves, shelter young fish and hold soil.
    > "Mangroves shelter fish" is too narrow. "Nature is important" is too wide. "Mangroves protect coasts in several ways" fits.`,
    'A passage explains three causes of low back pain. Which title fits best?', 'Why backs hurt', ['How lifting strains the back', 'Pain and the human body'], 'The second covers only one cause. The third is far too wide.'],
  ['Inference', `
    An inference is not a guess. It is something that **must be true** if the passage is true.
    > "All the patients who took the drug slept longer. Mrs. Reyes took the drug."
    > Must be true: Mrs. Reyes slept longer.
    > Not proven: the drug is safe. Mrs. Reyes slept well.
    Choose the **dull** answer. Be careful with strong words such as always, never, only, all. The text must be just as strong.`,
    '"Some nurses in the ward speak Cebuano." What must be true?', 'At least one nurse there speaks Cebuano', ['Most nurses there speak Cebuano', 'Some nurses there do not speak Cebuano'], '"Some" promises at least one. It says nothing about the others.'],
  ['Words, tone and arguments', `
    - **Vocabulary in context**: cover the word, put your own word in, then find the match. Common words are often used in a rare sense.
    - **Tone**: look at the adjectives. "So-called experts" is doubtful. "Remarkable" is admiring.
    - **Strengthen or weaken**: find the gap between the proof and the claim. A choice that fills the gap strengthens. One that opens it weakens.
    > Claim: "Clinic visits fell after the health talk, so the talk worked."
    > Weakens: the clinic also cut its hours that month.`,
    '"The mayor’s so-called reform changed little." The tone is', 'doubtful', ['admiring', 'neutral'], '"So-called" shows the writer does not believe it is a real reform.']);

// ---------- inductive ----------
L('ind', 'Figure series', 'Figure series: one part at a time', null, null,
  ['Never look at the whole figure', `
    Each figure is made of a few parts. Each part follows its **own simple rule**. If you look at everything at once, you see chaos.
    So pick **one part** and ask only: what happens to it from box to box?
    Usually it does one of five things:
    - It **turns** (45°, 90°).
    - It **moves** to a new place.
    - It **grows or shrinks in number**: sides, bars, dots.
    - Its **shading** repeats: empty, gray, empty, gray.
    - It **appears or disappears**.
    Then cross out every choice that breaks the rule. Often one part leaves one or two choices.`,
    'An arrow points up, then right, then down. What is next?', 'Left', ['Up', 'Right'], 'It turns 90° clockwise each time.'],
  ['Watch it done: an arrow and a dot', `
    First follow only the **arrow**. How far does it turn, and which way? Cross out choices. Then follow only the **dot**.
    @g:fig:28`,
    'g:fig:156'],
  ['Counting and shading', `
    Here nothing turns. **Count the sides** of the shape. Then look at the **shading** as a separate rule.
    @g:fig:12`,
    'g:fig:4'],
  ['Marks that move in a grid', `
    Three marks, three rules. Follow one mark across all four boxes, then the next. A mark that leaves one side **comes back on the other side**.
    @g:fig2:1`,
    'g:fig2:2'],
  ['Rings and pieces', `
    In a wheel, treat the **outer ring** and the **inner ring** as two separate problems. Count how many places the black block moves.
    @g:fig2:7
    If pieces vanish one by one, count how many are left **and** which way the gap grows.`,
    'g:fig2:12']);

L('ind', 'Figure grouping', 'Figure grouping: what do four share?', null, null,
  ['Look for the rule of the four', `
    Four figures follow one rule. One breaks it. Do not ask "which looks strange?" One figure always looks strange, to trick you. Ask "**what do four of them share?**"
    Go down this list, in order:
    - **Count**: sides, dots, lines. Are two counts equal?
    - **Match**: is the inside shape the same as the outside?
    - **Shading**: is it exactly half?
    - **Angle**: the same angle between two lines?
    - **Flip**: is one a mirror image of the others?
    - **Place**: is the dot always in the overlap?`,
    'Four figures have as many dots as sides. The fifth is a square with 5 dots. Which is odd?', 'The square with 5 dots', ['The one with the most dots', 'The only triangle'], 'A square has 4 sides, so 5 dots breaks the rule.'],
  ['Count two things and compare', `
    Count the sides, then count the dots. Write both numbers for each figure.
    @g:grp:9`,
    'g:grp:12'],
  ['Turned or flipped?', `
    The same shape can be **turned** any way and still be the same. A **flipped** shape is a mirror image, and no turning will fix it.
    Trace each one from its longest arm. Do you bend left or right at the first corner? Four bend one way. One bends the other.
    @g:grp:7`,
    'g:grp:8'],
  ['Shares and angles', `
    Circles cut in different ways can all be **half shaded**. Count the shaded parts and the total.
    @g:grp:1
    With two hands or lines, compare the **angle** between them and forget which way they point.`,
    'g:grp:3'],
  ['Things there to distract you', `
    Often the number of sides, the size or the tilt changes in every figure. That means it is **not** the rule. Ignore what is different everywhere and look for what stays the same.
    @g:grp2:12`,
    'g:grp2:8']);

L('ind', 'Number and letter series', 'Number and letter series: write the gaps', null, null,
  ['Step 1: the gaps', `
    Write the difference between each pair of neighbors. Many series give up right there.
    ${ser(5, 18, 31, 44, 57, '?')}
    > Gaps: +13, +13, +13, +13. Next is 57 + 13 = **70**.
    If the gaps are not equal, look at the **gaps of the gaps**.
    ${ser(8, 10, 15, 23, 34, 48, '?')}
    > Gaps: +2, +5, +8, +11, +14. They grow by 3. Next gap is +17, so 48 + 17 = **65**.`,
    '3, 4, 7, 12, 19, ?', '28', ['26', '27'], 'Gaps are +1, +3, +5, +7. The next is +9.'],
  ['Step 2: multiplying', `
    When numbers grow very fast, divide neighbors.
    ${ser(2, 6, 18, 54, 162, '?')}
    > Each is 3 times the last. 162 × 3 = **486**.
    Sometimes there is a small extra after the multiplying.
    ${ser(4, 13, 40, 121, '?')}
    > 4 × 3 = 12, and we have 13. So the rule is ×3, then +1. 121 × 3 + 1 = **364**.`,
    '5, 11, 23, 47, ?', '95', ['94', '93'], 'Times 2, then add 1: 47 × 2 + 1.'],
  ['Step 3: two series in one', `
    If the gaps jump up and down, look at **every second number**.
    ${ser(9, 32, 12, 28, 15, 24, 18, '?')}
    > Odd places: 9, 12, 15, 18, going up by 3.
    > Even places: 32, 28, 24, going down by 4. Next is **20**.
    A cousin of this is two steps that take turns.
    ${ser(4, 8, 10, 20, 22, 44, '?')}
    > ×2, +2, ×2, +2, ×2. Next is +2: **46**.`,
    '10, 50, 13, 45, 16, 40, ?', '19', ['35', '21'], 'The next place is odd: 10, 13, 16, 19. 35 would be the one after.'],
  ['Step 4: special numbers', `
    Know these by sight:
    - Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100
    - Cubes: 1, 8, 27, 64, 125
    The test hides them by adding or taking a little.
    ${ser(3, 6, 11, 18, 27, '?')}
    > 1 + 2, 4 + 2, 9 + 2, 16 + 2, 25 + 2. Next is 36 + 2 = **38**.
    Another classic adds the **two before**.
    ${ser(2, 4, 6, 10, 16, '?')}
    > 6 + 10 = 16, and 10 + 16 = **26**.`,
    '0, 3, 8, 15, 24, ?', '35', ['33', '36'], 'Squares minus 1: 1 − 1, 4 − 1, 9 − 1, 16 − 1, 25 − 1, then 36 − 1.'],
  ['Letters are numbers', `
    Number the alphabet. Keep five markers in your head: **E = 5, J = 10, O = 15, T = 20, Y = 25**.
    ${ser('A', 'E', 'I', 'M', '?')}
    > 1, 5, 9, 13. Add 4: 17 is **Q**.
    With groups, follow the **first letters** alone, then the second, then the third.
    ${ser('AIF', 'CLG', 'EOH', 'GRI', '?')}
    > First: A, C, E, G goes up 2, so I. Second: I, L, O, R goes up 3, so U. Third: F, G, H, I goes up 1, so J. **IUJ**.
    Letters can also pair with their mirror in the alphabet: A–Z, B–Y, C–X.`,
    'B, D, G, K, ?', 'P', ['O', 'N'], 'Jumps are +2, +3, +4, so the next is +5: K is 11, and 16 is P.']);

// ---------- quantitative ----------
L('qua', OPS, 'Numbers, fractions and powers', null, /^(?!.*(what is x|Simplify|x − y|\(x|n\+2|x9|∛|1 \+ 1)).*/i,
  ['Order and signs', `
    Work in this order: **parentheses, powers, × and ÷ from left to right, + and − from left to right**.
    > −4² + 3(6 − 8) × 2
    > Parentheses: 6 − 8 = −2. Power: −4² = −16, because the power touches only the 4.
    > Then 3 × (−2) × 2 = −12. Total: −16 − 12 = −28.
    (−4)² is 16, but −4² is −16. Mixing them up is an easy point to lose.
    Two negatives multiplied give a positive. A negative and a positive give a negative.`,
    'What is −3² + 10?', '1', ['19', '−1'], '−3² = −9, and −9 + 10 = 1.'],
  ['Fractions', `
    - **Add or subtract**: make the bottoms equal first. Never add the bottoms.
    - **Multiply**: straight across.
    - **Divide**: flip the second one, then multiply.
    > 1/2 + 2/3 = 3/6 + 4/6 = 7/6
    > 1/2 ÷ 2/3 = 1/2 × 3/2 = 3/4
    Mixed numbers: borrow when the top is too small.
    > 4 1/2 − 2 3/4 = 4 2/4 − 2 3/4 = 3 6/4 − 2 3/4 = 1 3/4`,
    '3/4 ÷ 1/2 =', '3/2', ['3/8', '2/3'], 'Flip and multiply: 3/4 × 2/1 = 6/4 = 3/2.'],
  ['Percents without a calculator', `
    Build every percent from **10%**, which only moves the decimal point.
    > 35% of 240: 10% is 24, so 30% is 72. 5% is half of 24, or 12. Total 84.
    Know these by heart:
    || Fraction | Percent | Fraction | Percent
    | 1/2 | 50% | 1/8 | 12.5%
    | 1/4 | 25% | 3/8 | 37.5%
    | 3/4 | 75% | 1/3 | 33.3%
    | 1/5 | 20% | 1/6 | 16.7%
    "What percent" means **part ÷ whole × 100**.
    > 40 is what percent of 200? 40 ÷ 200 = 0.2 = 20%.
    Dividing by 0.1 is the same as multiplying by 10. Dividing by 0.5 doubles.`,
    '15% of 80 =', '12', ['1.2', '15'], '10% is 8 and 5% is 4.'],
  ['Powers', `
    With the **same base**:
    - Multiply: add the powers. 2³ × 2⁴ = 2⁷
    - Divide: subtract. 2⁷ ÷ 2⁵ = 2²
    - Power of a power: multiply. (2³)² = 2⁶
    Special powers:
    - Anything (but 0) to the power 0 is **1**.
    - A negative power means **one over**. 2⁻¹ = 1/2
    - A fraction power is a **root**. The bottom is the root and the top is the power.
    > 27<sup>2/3</sup>: the cube root of 27 is 3, and 3² = 9.
    In scientific notation, multiply the front numbers and add the powers of 10.
    > (4 × 10³)(3 × 10⁻⁵) = 12 × 10⁻² = 1.2 × 10⁻¹`,
    '8<sup>2/3</sup> =', '4', ['16/3', '6'], 'Cube root of 8 is 2, and 2² = 4.'],
  ['Square roots', `
    - √a × √a = a
    - √(ab) = √a × √b. Use it to pull out a square: √80 = √16 × √5 = 4√5
    - You can add roots only if the inside **matches**: 4√5 + √5 = 5√5
    - Clear a root from the bottom by multiplying top and bottom by it.
    > (7√2)(3√2) = 21 × 2 = 42
    > 12/√3 = 12√3/3 = 4√3`,
    '√50 + √2 =', '6√2', ['√52', '5√4'], '√50 = 5√2. Then 5√2 + 1√2 = 6√2.']);

L('qua', OPS, 'Algebra you will need', null, /what is x|Simplify|x − y|\(x|n\+2|∛|1 \+ 1/i,
  ['Solving for x', `
    Whatever you do to one side, do to the other. Collect x on one side and numbers on the other.
    > 7x + 3 = 3x − 21
    > Take away 3x: 4x + 3 = −21
    > Take away 3: 4x = −24
    > Divide by 4: x = −6
    Always **check** by putting it back: 7(−6) + 3 = −39 and 3(−6) − 21 = −39. It works.
    On a test with choices, you can also just **try each choice** in the equation.`,
    '6x + 4 = 2x + 20. What is x?', '4', ['3', '6'], '4x = 16.'],
  ['Expanding and collecting', `
    Multiply everything inside the parentheses, then add like terms.
    > 3(x − y) + 5(x + y) = 3x − 3y + 5x + 5y = 8x + 2y
    Three patterns to know by sight:
    - (x + a)² = x² + 2ax + a²
    - (x − a)² = x² − 2ax + a²
    - (x + a)(x − a) = x² − a²
    > (x + 3)² − (x − 3)² = 12x. The x² and the 9 cancel.`,
    '(x + 5)² =', 'x² + 10x + 25', ['x² + 25', 'x² + 5x + 25'], 'Do not forget the middle term, 2 × 5 × x.'],
  ['Factoring', `
    To factor x² + 8x + 12, find two numbers that **add to 8** and **multiply to 12**: 6 and 2. So it is (x + 6)(x + 2).
    > Simplify (x² + 8x + 12) ÷ (x + 2). The x + 2 cancels, and x + 6 is left.
    > Simplify (x² − 25) ÷ (x − 5). x² − 25 = (x − 5)(x + 5), so x + 5 is left.
    You can cancel only things that are **multiplied**, never things that are added.`,
    'Simplify (x² + 7x + 10) ÷ (x + 5)', 'x + 2', ['x + 10', 'x + 7'], '5 and 2 add to 7 and multiply to 10.'],
  ['Put in a number', `
    When letters scare you, **choose a small number** for them and compute. Then test each choice with the same number. Do not use 0 or 1 if you can help it, because they make different things look equal.
    > What is (5ⁿ⁺² − 5ⁿ⁺¹) ÷ 5ⁿ? Try n = 1: (125 − 25) ÷ 5 = 20. The answer is 20.
    For a **fraction inside a fraction**, multiply top and bottom by the small denominator.
    > (1 + 1/5) ÷ (1 − 1/5). Multiply both by 5: (5 + 1) ÷ (5 − 1) = 6/4 = 3/2.
    A **cube root** divides each power by 3: ∛(x⁹y⁶) = x³y².`,
    '(1 + 1/3) ÷ (1 − 1/3) =', '2', ['1', '4/9'], 'Multiply top and bottom by 3: 4 ÷ 2 = 2.']);

L('qua', PRB, 'Percent, ratio, mixtures and averages', null, /marked down|saline|years|ratio|average on|interest|increase, a clinic|mean score|two investments|together\. .*of Lia|sum of|mg\/kg|Jeepney|students/i,
  ['Turn the words into math', `
    || Words | Math
    | of | ×
    | is, was, will be | =
    | more than, older than | +
    | less than | −
    | per, for each | ÷
    | what, how many | x
    > Ana is 3 times as old as Ben. In 3 years their ages will sum to 26.
    > Ben = x, Ana = 3x. (x + 3) + (3x + 3) = 26. So 4x = 20, x = 5, and Ana is **15**.
    Before you mark the answer, read the last line again. It asked for **Ana**, not Ben.`,
    'The sum of three consecutive integers is 87. What is the largest?', '30', ['29', '28'], 'The middle is 87 ÷ 3 = 29, so the numbers are 28, 29, 30.'],
  ['Percent up and down', `
    A 30% discount means you pay **70%**. A 50% increase means **150%**.
    > ₱500, down 30%, then another 20% off: 500 × 0.7 × 0.8 = ₱280. It is **not** 50% off.
    To go **back** to the old price, divide.
    > After a 50% increase a fee is ₱510. Before: 510 ÷ 1.5 = ₱340.
    Percent change = change ÷ **old** value.
    Simple interest = principal × rate × years.
    > ₱15,000 at 4% for 3 years: 15,000 × 0.04 × 3 = ₱1,800.`,
    'A price rises 20% to ₱600. What was it before?', '₱500', ['₱480', '₱580'], '600 ÷ 1.2 = 500. Taking 20% off 600 is the trap.'],
  ['Ratios and shares', `
    Add the parts, find **one part**, then multiply.
    > ₱6,000 is split 4 : 3 : 5. That is 12 parts, so one part is ₱500. The shares are ₱2,000, ₱1,500 and ₱2,500.
    For a drug dose, do one step at a time.
    > 20 mg/kg/day for a 20-kg child, in 4 doses: 20 × 20 = 400 mg a day, and 400 ÷ 4 = 100 mg per dose.
    Counting groups that overlap: **A + B − both + neither = total**.
    > 30 students, 19 take biology, 18 chemistry, 3 neither. 27 take at least one. 19 + 18 − 27 = 10 take both.`,
    '₱900 is shared 2 : 7. What is the larger share?', '₱700', ['₱200', '₱630'], '9 parts of ₱100. Seven parts are ₱700.'],
  ['Averages use totals', `
    **Total = average × how many**. Turn averages into totals, work, then divide.
    > Average 78 on 4 quizzes. What next score makes it 80? Need 5 × 80 = 400. Have 4 × 78 = 312. Score 88.
    > A class of 40 averages 79. A class of 35 averages 84. Together: (40 × 79 + 35 × 84) ÷ 75 = 81.3. It is closer to the **bigger** class. (79 + 84) ÷ 2 is wrong.
    **Mixtures** work the same way. Track the pure stuff.
    > 300 mL of 30% and 200 mL of 50%: salt = 90 + 100 = 190 in 500 mL, or 38%.`,
    '100 mL of 10% saline is mixed with 300 mL of 30%. What is the strength?', '25%', ['20%', '40%'], '10 + 90 = 100 in 400 mL.']);

L('qua', PRB, 'Rates, chance and shapes', null, /encoder|average speed|toward each other|catch up|pipe|vials|teams|sprout|beeps|perimeter|area|cylinder/i,
  ['Distance, speed, time', `
    **Distance = speed × time.**
    - **Toward each other**: add the speeds.
    - **Catching up**: subtract the speeds.
    > Buses 170 km apart drive toward each other at 40 and 45 km/h. 170 ÷ 85 = 2 hours.
    > A van leaves at 40 km/h. An hour later an ambulance follows at 50. The van is 40 km ahead and the gap closes at 10 km/h. 4 hours.
    **Average speed** is total distance ÷ total time. For a round trip it is 2ab ÷ (a + b).
    > 40 km/h there, 60 back: 2 × 40 × 60 ÷ 100 = 48, not 50.`,
    'You drive to a clinic at 30 km/h and back at 60. Average speed?', '40 km/h', ['45 km/h', '50 km/h'], '2 × 30 × 60 ÷ 90 = 40. You spend more time at the slow speed.'],
  ['Working together', `
    Add the **rates**, not the times. If a job takes 6 hours, the rate is 1/6 of the job per hour.
    > 6 hours and 12 hours together: 1/6 + 1/12 = 3/12 = 1/4. So 4 hours.
    For two workers the short way is **ab ÷ (a + b)**: 72 ÷ 18 = 4.
    A drain **subtracts**.
    > Pipes fill in 10 and 15 hours. A drain empties in 12. 1/10 + 1/15 − 1/12 = 5/60 = 1/12. So 12 hours.
    Quick check: together must be **faster** than the fastest one alone.`,
    'Two nurses need 3 and 6 hours for the same job. Together?', '2 hours', ['4.5 hours', '3 hours'], '18 ÷ 9 = 2.'],
  ['Counting and chance', `
    **Order matters** (first, second, third): multiply down. 5 × 4 × 3.
    **Order does not matter** (a team): divide by the ways to arrange it.
    > 2-person teams from 9: 9 × 8 ÷ 2 = 36.
    > 3-person teams from 6: 6 × 5 × 4 ÷ 6 = 20.
    **Probability** = ways you want ÷ all ways. "And" multiplies.
    > 3 red and 5 blue vials. Two reds in a row: 3/8 × 2/7 = 6/56 = 3/28. The second draw has one fewer.
    **"At least one"** = 1 − "none".
    > Two seeds, each with a 1/2 chance. None: 1/4. At least one: 3/4.
    When do two things happen together again? Find the **least common multiple**. 12 and 18 minutes: 36.`,
    'How many handshakes if 5 people each shake hands once with everyone?', '10', ['20', '25'], 'Pairs from 5: 5 × 4 ÷ 2.'],
  ['Shapes to know', `
    || Shape | Formula
    | Rectangle | Area = length × width. Perimeter = 2(l + w)
    | Triangle | Area = ½ × base × height
    | Equilateral triangle | Area = s²√3 ÷ 4
    | Circle | Area = πr². Around = 2πr
    | Cylinder | Volume = πr²h
    **Right triangles**: a² + b² = c². Know the sets 3-4-5, 5-12-13, 8-15-17 and their doubles (6-8-10).
    > A room's length is 2 m more than twice its width, and the perimeter is 76 m. l + w = 38, so 2w + 2 + w = 38. w = 12, l = 26, area = 312 m².`,
    'A right triangle has short sides 6 and 8. What is its perimeter?', '24', ['14', '48'], 'The long side is 10. Then 6 + 8 + 10.']);

L('qua', 'Data interpretation', 'Tables and graphs', null, null,
  ['Read around it first', `
    Take ten seconds before the question. Read the **title**, the **units**, the **labels** and the **legend**. It is easy to read the wrong row or line.
    Then read the question and find only the numbers it needs. Ignore the rest.
    **Which graph for what?**
    - **Line**: change over time.
    - **Bar**: compare separate groups.
    - **Pie**: parts of one whole.
    - **Scatter**: does one thing go with another?`,
    'Which graph best shows how dengue cases changed each month?', 'A line graph', ['A pie chart', 'A scatter plot'], 'Change over time is a line.'],
  ['Percent change from a table', `
    Percent change = change ÷ **starting** value × 100. Expect a wrong choice that divides by the ending value.
    @g:data:3`,
    'g:graf:2'],
  ['Share and rate', `
    **Share** = part ÷ total of the right row or column.
    **Rate** = passers ÷ takers. The town with the most passers may not have the best rate.
    For several groups **together**, add the parts, add the wholes, then divide. Do not average the rates.
    @g:rate:10`,
    'g:data:8'],
  ['Statement questions', `
    You get claims I, II and III. Test **one claim** at a time and cross out every choice that does not agree. Start with the easiest claim. Often two are enough.
    The **median** is the middle value after you put the numbers **in order**. It is not the middle year.
    @g:graf:4`,
    'g:graf:6']);

// ---------- perceptual ----------
L('per', 'Hidden figure', 'Hidden figure: hunt one corner', null, null,
  ['The method', `
    You are given a small shape and five busy drawings. One drawing contains the shape, in the **same size** and the **same direction**.
    Do not try to see the whole shape. Do this:
    - Find its **strangest corner**: a sharp point or an unusual angle.
    - Look for only that corner in each drawing.
    - When you find it, trace the rest of the shape from there.
    - One line missing means it is not there. Move on at once.
    Extra lines that cross the shape do not matter.`,
    'You found the odd corner in drawing B, but one side of the shape is missing. You should', 'move on to the next drawing', ['choose B, it is close enough', 'turn the shape to make it fit'], 'Every line must be there. The shape is never turned.'],
  ['Watch it done', `
    Look for the sharp corner first. The drawing under the choices shows, in red, where the shape sits.
    @g:hid:1`,
    'g:hid:2'],
  ['Now with a clock in mind', `
    You have about one minute for each item, and 40 seconds is a good target. If a drawing takes more than 10 seconds, go to the next and come back only if nothing else fits.
    The outer frame can be **part** of the shape. Check lines along the edge too.
    @g:hid:3`,
    'g:hid:4']);
L('per', 'Mirror image', 'Mirror image: left and right swap', null, null,
  ['What a mirror does', `
    The mirror stands to the **right** of the figure. Left and right swap. **Top stays on top.**
    - The **last** character becomes the **first**.
    - Each character faces the **other way**.
    Two kinds of wrong choices:
    - Upside down. That is a reflection in water.
    - Right order but wrong facing, or right facing but two characters swapped.
    So check the **two ends** first. Most choices fail there.`,
    'The mirror image of a figure with a dot at the top left has the dot at the', 'top right', ['bottom left', 'bottom right'], 'Left and right swap. Top stays on top.'],
  ['Watch it done: letters', `
    Read the last character. It must come first, and it must face backward.
    @g:mir:7`,
    'g:mir:9'],
  ['Watch it done: grids', `
    Read each row **from right to left**. The right-hand column becomes the left-hand column. Check one corner, then the round dot.
    @g:mir:1`,
    'g:mir:4']);
L('per', 'Identical information', 'Identical information: compare in chunks', null, null,
  ['The method', `
    Only one choice is **exactly** the same. The others differ by one small thing.
    - Do not read whole lines. Cut the entry into **chunks of 3 or 4** characters.
    - Take the first chunk and check it down all five choices. Cross out what fails.
    - Take the next chunk and check only what is left.
    - Never go back to a choice you crossed out.
    > BPY-1066-PT093-57 becomes BPY / 1066 / PT / 093 / 57.
    Say numbers in pairs in your head: "ten sixty-six", not "one zero six six".`,
    'Is DHF-3333-FA606-79 the same as DHF-3333-FA066-79?', 'No', ['Yes'], '606 and 066. Two characters traded places.'],
  ['What changes', `
    || Trick | Example
    | Neighbors traded places | 2693 and 2963
    | Look-alikes | O and 0, B and R, C and G, 3 and 8, 1 and 7
    | A letter in a long name | Marcelino and Marcelina
    | A comma, period or dash is gone | St., and St.
    Look for **traded neighbors** first. It is the easiest trick to miss.
    @g:idn:12`,
    'g:idn:7'],
  ['Long entries', `
    Long lines look scary, but the method is the same. Use the **punctuation** as natural cuts: check up to the first comma, then to the next.
    Numbers and names hide most of the changes. Check those before the plain words.
    @g:idn:5`,
    'g:idn:3']);
})(NMAT);
