// Lessons: short cards that teach a topic before any test. This file holds the format and the biology lessons.
// Card text is one idea per line: "- " is a bullet, "> " a worked example, "| a | b" a table row, "** **" bold, "@g:fig:7" a solved practice item.
(N => {
'use strict';
N.BOOKS = { // OpenStax textbooks, free online. Every science lesson was checked against the chapters it names.
  bio: ['Biology 2e', 'biology-2e'], ap: ['Anatomy and Physiology 2e', 'anatomy-and-physiology-2e'], phy: ['College Physics 2e', 'college-physics-2e'], che: ['Chemistry 2e', 'chemistry-2e'], org: ['Organic Chemistry', 'organic-chemistry'],
  psy: ['Psychology 2e', 'psychology-2e'], soc: ['Introduction to Sociology 3e', 'introduction-sociology-3e'], ant: ['Introduction to Anthropology', 'introduction-anthropology']
};
N.LESSONS = [];
// src: [book, chapters] pairs. re picks the practice questions that fit; leave it null to use the whole topic.
N.lesson = (s, t, title, src, re, ...cards) => {
  const n = N.LESSONS.filter(x => x.s === s).length + 1;
  N.LESSONS.push({ id: `${s}-${n}`, s, t, n, title, src, re, cards: cards.map(([h, body, q, c, d, why]) => ({ h, body, key: c ? null : q, q, c, d, why })) });
};
N.lessonOf = id => N.LESSONS.find(x => x.id === id);
const bold = x => x.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
N.cardHTML = (body, solved) => {
  const out = []; let kind = '';
  const wrap = { '-': ['<ul class="tips">', '</ul>'], '>': ['<div class="ex">', '</div>'], '|': ['<div class="tw"><table class="dt lt">', '</table></div>'] };
  for (const line of [...body.trim().split('\n').map(l => l.trim()).filter(Boolean), '']) {
    const k = '->|'.includes(line[0] || ' ') ? line[0] : '';
    if (k !== kind) { if (kind) out.push(wrap[kind][1]); if (k) out.push(wrap[k][0]); kind = k; }
    if (!line) continue;
    if (k === '-') out.push(`<li>${bold(line.slice(1).trim())}</li>`);
    else if (k === '>') out.push(`<p>${bold(line.slice(1).trim())}</p>`);
    else if (k === '|') { const head = line.startsWith('||'), c = line.replace(/^\|+/, '').split('|').map(x => bold(x.trim())); out.push(`<tr>${c.map((x, i) => head || !i ? `<th>${x}</th>` : `<td>${x}</td>`).join('')}</tr>`); }
    else if (line[0] === '@') out.push(solved(line.slice(1)));
    else if (line[0] === '<') out.push(line);
    else out.push(`<p>${bold(line)}</p>`);
  }
  return out.join('');
};
const L = N.lesson;

// ---------- biology ----------
const CELL = 'Cells and cellular processes', GEN = 'Genetics', REG = 'Regulation and homeostasis', PA = 'Plants and animals';
L('bio', CELL, 'Cells: the parts and what gets in', [['bio', '4 and 5']], /endoplasmic|lysosome|digests worn|hydrogen peroxide|nucleolus|smooth ER|rough ER|prokaryotic|junction|pure water|pump|membrane pull|tearing|cell to cell|leaking/i,
  ['Two kinds of cells', `
    Every cell has four things: a plasma membrane, cytoplasm, DNA and ribosomes.
    **Prokaryotic** cells are bacteria and archaea. They are small. Their DNA is usually one circle, and it is not inside a nucleus.
    **Eukaryotic** cells are the cells of animals, plants, fungi and protists. They keep DNA in a nucleus and have other organelles wrapped in membranes, such as mitochondria.
    So "has ribosomes" tells you nothing about which kind a cell is. "Has a nucleus" tells you everything.`,
    'A cell has ribosomes, a cell wall and circular DNA but no nucleus. What is it?', 'A bacterium', ['A plant cell', 'A human cell'], 'No nucleus means prokaryotic. Plant cells also have walls and ribosomes, but they have a nucleus.'],
  ['Organelles by their job', `
    Learn each part as one job. A question can describe the job and ask for the part, or the other way around.
    || Part | Job
    | Nucleus | Holds the DNA
    | Nucleolus | Makes ribosomal RNA
    | Ribosome | Builds proteins
    | Rough ER | Folds and moves proteins that will be exported or put in membranes
    | Smooth ER | Makes lipids, breaks down drugs and poisons
    | Golgi | Sorts, tags and packs
    | Lysosome | Digests worn-out parts
    | Peroxisome | Breaks down fatty acids and toxic hydrogen peroxide
    | Mitochondrion | Makes most of the ATP`,
    'Which cell would you expect to have the most smooth ER?', 'A liver cell that breaks down drugs', ['A skin cell that makes keratin', 'A plasma cell that exports antibodies'], 'Smooth ER handles drugs and lipids. Exported proteins such as antibodies need rough ER.'],
  ['Follow a protein out of the cell', `
    A cell that makes insulin sends it along a fixed path:
    - The gene is copied into mRNA in the **nucleus**.
    - A **ribosome** starts to build the protein. The first part of the chain is a signal that brings the ribosome to the **rough ER**.
    - The protein folds in the rough ER and leaves in a small bubble called a vesicle.
    - The **Golgi** changes it, sorts it and packs it.
    - A vesicle joins the **plasma membrane** and lets the protein out. This is exocytosis.`,
    'A protein has just left the rough ER. Where does it go next?', 'The Golgi', ['The nucleus', 'The lysosome'], 'Rough ER, then Golgi, then the membrane. The nucleus was the first step.'],
  ['Crossing the membrane', `
    The membrane is a double layer of phospholipids with proteins in it. Small nonpolar molecules such as O₂ and CO₂ pass straight through.
    - **Simple diffusion**: from more to less. No energy.
    - **Facilitated diffusion**: from more to less, through a protein. Ions and glucose need this. No energy.
    - **Active transport**: from less to more. It costs ATP.
    The sodium–potassium pump is the example to know. Each turn it moves 3 Na⁺ out and 2 K⁺ in, both against their gradients, and uses one ATP.`,
    'Glucose moves into a cell through a protein, from high to low concentration. Does this use ATP?', 'No, it is facilitated diffusion', ['Yes, because it uses a protein', 'Yes, all glucose transport uses ATP'], 'Using a protein does not make it active. Going against the gradient does.'],
  ['Osmosis: follow the water', `
    Water moves toward the side with **more dissolved solute**. Ask where the solute is, and the water goes there.
    || Solution outside | Animal cell | Plant cell
    | Hypotonic (less solute) | Swells, may burst | Firm, pushed against its wall
    | Isotonic (equal) | No change | Limp
    | Hypertonic (more solute) | Shrinks | Membrane pulls off the wall (plasmolysis)
    > A red blood cell is dropped in pure water. Pure water has no solute, so the cell has more. Water rushes in and the cell bursts.`,
    'A red blood cell is placed in very salty water. What happens?', 'It shrinks', ['It swells', 'Nothing changes'], 'The solute is outside, so water leaves the cell.'],
  ['Skeleton and connections', `
    Three fibers hold a cell in shape:
    - **Microtubules**: thickest. Spindle fibers, cilia, flagella.
    - **Intermediate filaments**: rope-like, resist pulling.
    - **Microfilaments** (actin): thinnest. Movement, muscle, pinching a cell in two.
    Three junctions join animal cells:
    - **Tight junction**: a seal. Nothing leaks between the cells.
    - **Desmosome**: a spot weld. Holds cells together when tissue stretches.
    - **Gap junction**: a tunnel. Ions pass from cell to cell.`,
    'Heart cells beat together because ions pass from one cell to the next. Which junction allows this?', 'Gap junction', ['Tight junction', 'Desmosome'], 'Gap junctions are the tunnels. Desmosomes keep the same cells from tearing apart.']);

L('bio', CELL, 'Cells: energy and division', [['bio', '6, 7, 8, 10 and 11']], /Krebs|culture starts|oxygen|pyruvate|light reactions|Calvin|enzyme|active site|electron transport|most ATP|mitosis|meiosis|Crossing|spindle|DNA copied|finishes dividing|cyclin|p53|catabolic|chromosomes/i,
  ['Enzymes make reactions fast', `
    A reaction needs a push to get started. That push is the **activation energy**. An enzyme lowers it. The enzyme is not used up, and it does not change how much energy the reaction gives off.
    <svg class="qf dia" viewBox="0 0 320 170" width="320" height="170" role="img" aria-label="Energy graph. The hill is high without an enzyme and low with one. Both paths start and end at the same levels."><path d="M30 10V150H310" class="ln thin"/><path d="M40 90C90 90 100 20 150 20S220 130 300 130" class="ln dash"/><path d="M40 90C90 90 100 62 150 62S220 130 300 130" class="ln hot"/><text x="190" y="36" class="tx">without enzyme</text><text x="58" y="126" class="tx">with enzyme</text><text x="38" y="20" class="tx">energy</text><text x="282" y="166" class="tx">time</text></svg>
    The molecule that fits the **active site** is the substrate.
    - **Competitive inhibitor**: sits in the active site. More substrate can beat it.
    - **Noncompetitive inhibitor**: binds elsewhere and changes the shape. More substrate does not help.`,
    'Adding a lot more substrate removes the effect of a drug on an enzyme. The drug is', 'a competitive inhibitor', ['a noncompetitive inhibitor', 'a substrate'], 'Only an inhibitor that competes for the active site can be crowded out.'],
  ['Getting ATP from glucose', `
    Cells break glucose in three stages. For each one, know the place and the product.
    || Stage | Place | What you get
    | Glycolysis | Cytoplasm | 2 pyruvate, 2 ATP net, NADH
    | Krebs cycle | Mitochondrial matrix | CO₂, NADH, FADH₂, a little ATP
    | Electron transport | Inner mitochondrial membrane | Most of the ATP, and water
    NADH and FADH₂ carry electrons to the last stage. As electrons pass along, H⁺ is pumped out of the matrix. H⁺ flows back through ATP synthase, and that makes ATP. **Oxygen** takes the electrons at the end and becomes water.`,
    'What is the job of oxygen in this process?', 'It accepts electrons at the end', ['It splits glucose in half', 'It carries electrons to the Krebs cycle'], 'Without a final acceptor the whole chain backs up and stops.'],
  ['When oxygen runs out', `
    Glycolysis does not need oxygen, but it does need NAD⁺. With no oxygen, NADH piles up and NAD⁺ runs short. **Fermentation** fixes this: it turns NADH back into NAD⁺ so glycolysis can go on.
    - Human muscle: pyruvate becomes **lactate**.
    - Yeast: pyruvate becomes **ethanol and CO₂**. The CO₂ makes bread rise.
    The cost is large. Fermentation gives only the 2 ATP of glycolysis for each glucose.`,
    'What does fermentation give back to glycolysis?', 'NAD⁺', ['Oxygen', 'Glucose'], 'NAD⁺ is what glycolysis needs to keep running. Fermentation makes no extra ATP of its own.'],
  ['Photosynthesis in two steps', `
    **Step 1, light reactions** (thylakoid membrane). Light energy splits water. This gives **O₂**, **ATP** and **NADPH**.
    **Step 2, Calvin cycle** (stroma). The ATP and NADPH power the building of sugar from **CO₂**. The empty carriers, ADP and NADP⁺, go back to step 1.
    Two questions to be ready for:
    - Where does the oxygen come from? From **water**, not from CO₂.
    - What links the two steps? ATP and NADPH.`,
    'A plant is given water with a heavy form of oxygen. Where does the heavy oxygen show up?', 'In the O₂ it releases', ['In the sugar it makes', 'In the CO₂ it takes in'], 'The O₂ comes from splitting water.'],
  ['The cell cycle and mitosis', `
    The order is G₁ (grow), **S** (copy the DNA), G₂ (get ready), M (divide). Checkpoints stop a cell that is not ready. The protein **p53** halts the cycle when DNA is damaged. Cyclins push it forward.
    Mitosis has four main stages:
    - **Prophase**: chromosomes condense and the spindle forms.
    - **Metaphase**: they line up in the middle.
    - **Anaphase**: sister chromatids are pulled apart.
    - **Telophase**: two nuclei form.
    Animal cells then pinch in two. Plant cells build a **cell plate**. The result is two identical cells with the same chromosome number.`,
    'A cell with 46 chromosomes goes through mitosis. How many does each new cell have?', '46', ['23', '92'], 'The DNA was copied once and divided once, so the number stays the same.'],
  ['Meiosis halves the number', `
    Meiosis makes eggs and sperm. DNA is copied once, but the cell divides **twice**.
    - **Meiosis I**: matching (homologous) chromosomes pair up, swap pieces in prophase I (crossing over), and separate.
    - **Meiosis II**: sister chromatids separate.
    The result is four cells, each with half the chromosomes, and no two alike.
    > A cell has 20 chromosomes. After mitosis each cell has 20. After meiosis each has 10.`,
    'What separates in meiosis I?', 'Homologous chromosomes', ['Sister chromatids', 'The two DNA strands'], 'Pairs separate first. Sister chromatids wait for meiosis II, which looks like mitosis.']);

L('bio', GEN, 'Genetics: how traits pass on', [['bio', '12, 13 and 19']], /snapdragon|X-linked|recessive|blood|offspring|gametes|In the cross|inherited together|Skin color|fingers|color vision|color-blind|carriers|children|diabetes|Sister chromatids/i,
  ['The words you need', `
    - **Gene**: a stretch of DNA that affects a trait.
    - **Allele**: one version of a gene. You have two, one from each parent.
    - **Genotype**: the alleles, such as Tt. **Phenotype**: what you see, such as tall.
    - **Homozygous**: two of the same (TT, tt). **Heterozygous**: two different (Tt).
    - **Dominant** alleles show with one copy. **Recessive** alleles show only with two.
    A healthy person with one recessive disease allele is a **carrier**.`,
    'T is tall and t is short. What does a Tt plant look like?', 'Tall', ['Short', 'Medium'], 'One dominant allele is enough.'],
  ['The Punnett square', `
    Put one parent on top and the other on the side. Fill the boxes.
    || | T | t
    | T | TT | Tt
    | t | Tt | tt
    For Tt × Tt the genotypes come out 1 TT : 2 Tt : 1 tt. Three of the four show the dominant trait, so the ratio you see is **3 : 1**.
    > Two carriers of a recessive disease have a child. The chance the child is sick (tt) is 1/4. The chance the child is a healthy carrier (Tt) is 1/2.`,
    'Tt is crossed with tt. What share of the offspring is short (tt)?', '1/2', ['1/4', '3/4'], 'The tt parent always gives t. The Tt parent gives t half the time.'],
  ['Two genes at once', `
    If two genes sit on different chromosomes, they sort independently. Solve each gene alone, then **multiply**.
    > AaBb × AaBb. Chance of aabb = 1/4 × 1/4 = 1/16. Chance of showing both dominant traits = 3/4 × 3/4 = 9/16. The full pattern is 9 : 3 : 3 : 1.
    Kinds of gametes = 2ⁿ, where n is the number of heterozygous genes. AaBbCC has two, so 2² = 4 kinds.
    A **test cross** finds an unknown: cross it with a homozygous recessive. If any offspring is recessive, the unknown was heterozygous.
    Genes close together on one chromosome are **linked**. They do not sort independently.`,
    'How many kinds of gametes can AaBBCc make?', '4', ['2', '8'], 'Only Aa and Cc are heterozygous, so 2² = 4.'],
  ['When one allele does not simply win', `
    - **Incomplete dominance**: a blend. Red × white gives pink.
    - **Codominance**: both show fully. Type AB blood has A and B markers.
    - **Multiple alleles**: blood type has three, I<sup>A</sup>, I<sup>B</sup> and i. A and B are codominant. O is recessive.
    - **Polygenic**: many genes add up, so the trait varies smoothly. Height and skin color.
    - **Multifactorial**: genes plus environment. Type 2 diabetes, hypertension.
    > Mother AB, father O (ii). Each child gets I<sup>A</sup> or I<sup>B</sup> from the mother and i from the father. The children are type A or type B, never AB or O.`,
    'Can a type AB parent have a type O child?', 'No, the parent always gives A or B', ['Yes, if the other parent is O', 'Yes, in one of four births'], 'Type O needs i from both parents, and an AB parent has no i.'],
  ['Genes on the X chromosome', `
    Females are XX. Males are XY. A son gets his Y from his father, so **his X always comes from his mother**.
    A male has only one X. If it carries a recessive disease allele, the disease shows. That is why color blindness and hemophilia are more common in males.
    > A carrier mother and a healthy father. Half of the sons are affected. No daughter is affected, but half of the daughters are carriers.
    An affected father gives his X to every daughter and to no son.`,
    'A color-blind man marries a woman with two normal alleles. What about their sons?', 'None are color-blind', ['Half are color-blind', 'All are color-blind'], 'Sons get his Y, not his X. All the daughters are carriers.'],
  ['Alleles in a whole population', `
    In a stable population the Hardy–Weinberg rule holds. Let p and q be the shares of the two alleles.
    - p + q = 1
    - p² + 2pq + q² = 1, which is TT + Tt + tt
    Always start from the people who show the recessive trait, because they are q².
    > 9% of a population shows a recessive trait. q² = 0.09, so q = 0.3 and p = 0.7. Carriers are 2pq = 2 × 0.7 × 0.3 = 0.42, or 42%.`,
    '16% of people show a recessive trait. What is q?', '0.4', ['0.16', '0.6'], 'q² = 0.16, so q = 0.4. Then p = 0.6.']);

L('bio', GEN, 'Genetics: from DNA to protein', [['bio', '14, 15 and 17']], /deletion|Translation|tRNA|anticodon|Trisomy|transcription|plasmid|ligase|ampicillin|bacteri|replication/i,
  ['What DNA is made of', `
    DNA is a chain of **nucleotides**. Each has a sugar (deoxyribose), a phosphate and a base. Two chains run in opposite directions and twist into a double helix.
    - A pairs with T by 2 hydrogen bonds.
    - G pairs with C by 3 hydrogen bonds.
    RNA differs in three ways: its sugar is ribose, it uses **U** in place of T, and it is usually a single strand.
    > A DNA sample is 30% adenine. T is also 30%. That leaves 40% for G and C, so guanine is 20%.`,
    'A double-stranded DNA sample is 20% adenine. How much is cytosine?', '30%', ['20%', '60%'], 'A and T take 40%. The other 60% splits evenly between G and C.'],
  ['Copying DNA', `
    Before a cell divides it copies its DNA. The two old strands separate, and each one is a pattern for a new strand. Every copy is half old and half new.
    - **Helicase** opens the helix.
    - **DNA polymerase** adds bases. It can add only to the 3′ end, so a new strand grows 5′ to 3′.
    - One new strand is made in one long piece (leading). The other is made in short pieces (lagging), called Okazaki fragments.
    - **Ligase** joins the pieces.`,
    'Why is the lagging strand made in short pieces?', 'Polymerase builds only from 5′ to 3′', ['Ligase cuts it as it forms', 'It has fewer bases to copy'], 'The two old strands run in opposite directions, so one new strand must be built backward in bits.'],
  ['Transcription: DNA to mRNA', `
    A gene is copied into messenger RNA by **RNA polymerase**. In your cells this happens in the nucleus.
    Pair each base of the template strand, and use U in place of T.
    > Template 3′-TAC GGA-5′
    > mRNA 5′-AUG CCU-3′
    Before it leaves the nucleus, the mRNA is trimmed. Introns are cut out, exons are joined, and a cap and a tail are added.`,
    'The template strand reads 3′-ATG-5′. What is the mRNA?', '5′-UAC-3′', ['5′-TAC-3′', '5′-AUG-3′'], 'A pairs with U, T with A, G with C. RNA has no T.'],
  ['Translation: mRNA to protein', `
    A **ribosome** reads the mRNA three bases at a time. Each group of three is a **codon** and stands for one amino acid.
    A **tRNA** brings the amino acid. Its three-base **anticodon** pairs with the codon.
    - Start codon: AUG (methionine).
    - Stop codons: UAA, UAG, UGA. They carry no amino acid.
    > Codon 5′-GCU-3′ pairs with anticodon 3′-CGA-5′.
    One trick question asks you to go from anticodon back to DNA. Two pairings bring you back to the same letters, with T for U.`,
    'What is the three-base group on a tRNA called?', 'The anticodon', ['The codon', 'The exon'], 'Codons are on mRNA. Anticodons are on tRNA.'],
  ['When DNA changes', `
    A **mutation** is a change in DNA.
    - **Substitution**: one base is swapped. It may change one amino acid, make an early stop, or do nothing.
    - **Insertion or deletion** of one base: every codon after it shifts. This **frameshift** usually ruins the protein.
    Bigger errors change whole chromosomes.
    - **Nondisjunction**: chromosomes fail to separate in meiosis. An extra chromosome 21 causes Down syndrome (trisomy 21).
    - **Deletion**: a piece is lost. Losing part of chromosome 5 causes cri-du-chat syndrome.`,
    'Which change usually harms a protein most?', 'Losing one base near the start of the gene', ['Swapping one base near the end', 'Swapping one base in an intron'], 'A lost base shifts every codon that follows.'],
  ['Moving genes between cells', `
    Bacteria share DNA in three ways:
    - **Transformation**: they pick up loose DNA.
    - **Transduction**: a virus carries it.
    - **Conjugation**: two cells touch through a pilus. The donor needs the F plasmid.
    Scientists use bacteria to copy a human gene:
    - Cut the gene and a plasmid with the **same restriction enzyme**, so the ends match.
    - Join them with **ligase**.
    - Put the plasmid into bacteria.
    - Grow them with an antibiotic. Only cells that took the plasmid with its resistance gene survive.`,
    'A virus carries bacterial DNA from one cell to another. This is', 'transduction', ['transformation', 'conjugation'], 'Transduction uses a virus, transformation uses loose DNA, conjugation uses contact.']);

L('bio', REG, 'Hormones and staying in balance', [['ap', '1, 17 and 25'], ['bio', '33 and 37']], /glucose|sweating|positive feedback|calcium|iodine|growth hormone|turns red|cold wind|insulin|luteinizing/i,
  ['Feedback loops', `
    **Homeostasis** means keeping conditions inside the body steady. A sensor notices a change, a control center decides, and an effector acts.
    - **Negative feedback** reverses the change. You get hot, you sweat, you cool down. Almost all control works this way.
    - **Positive feedback** makes the change bigger until an event ends it. Learn two examples: **labor contractions** (oxytocin) and **blood clotting**.`,
    'Blood sugar rises, insulin is released, and blood sugar falls. This is', 'negative feedback', ['positive feedback', 'no feedback'], 'The response undoes the change. "Negative" means opposite, not bad.'],
  ['Blood sugar', `
    Two hormones from the pancreas work against each other.
    || Hormone | When | What it does
    | Insulin (beta cells) | After a meal | Moves glucose into cells and into storage as glycogen. Sugar falls.
    | Glucagon (alpha cells) | Between meals | Makes the liver break down glycogen and make new glucose. Sugar rises.
    In **type 1 diabetes** the body makes little or no insulin. In early **type 2** there is insulin, but cells respond to it poorly.`,
    'You skip breakfast. Which hormone keeps your blood sugar from falling too low?', 'Glucagon', ['Insulin', 'Thyroxine'], 'Glucagon tells the liver to release glucose.'],
  ['Water and salt', `
    - **ADH** (antidiuretic hormone) makes the kidney take back **water**. Urine becomes less and darker.
    - **Aldosterone**, from the adrenal cortex, makes the kidney take back **sodium**, and water follows it.
    When you lose water by sweating, your blood gets more concentrated. The hypothalamus notices and more ADH is released.
    Alcohol blocks ADH, which is why drinking leads to more urine and thirst.
    ADH and oxytocin are made in the hypothalamus. The **posterior pituitary** only stores and releases them.`,
    'After a long run on a hot day you pass a small amount of dark urine. Which hormone is high?', 'ADH', ['Insulin', 'Calcitonin'], 'The body is saving water.'],
  ['Calcium, thyroid and growth', `
    - **Parathyroid hormone** raises blood calcium. It takes calcium from bone, saves it in the kidney and helps the gut absorb more. **Calcitonin** lowers it.
    - **Thyroxine** sets how fast the body uses energy. It is built from **iodine**. With too little iodine the thyroid cannot make enough, TSH stays high, and the gland swells. This is a goiter.
    - **Growth hormone**: too much in a child gives gigantism. Too much in an adult gives acromegaly, with large hands, feet and jaw.`,
    'Blood calcium drops. Which hormone rises?', 'Parathyroid hormone', ['Calcitonin', 'Thyroxine'], 'PTH raises calcium. Calcitonin does the opposite.'],
  ['Body heat', `
    The hypothalamus works like a thermostat.
    || Too hot | Too cold
    | Skin vessels **widen**, so the skin looks red and gives off heat | Skin vessels **narrow** to keep heat inside
    | Sweat evaporates and carries heat away | Muscles **shiver** and make heat
    For the blood vessels, think of which way the heat needs to go: out to the skin, or away from it.`,
    'You step out of a cold pool into the wind. What do the blood vessels in your skin do?', 'They narrow', ['They widen', 'They stay the same'], 'Less warm blood near the surface means less heat lost.'],
  ['The pituitary and its orders', `
    The **anterior** pituitary makes hormones that control other glands:
    - TSH: thyroid. ACTH: adrenal cortex.
    - FSH and LH: ovaries and testes. In males LH makes the testes produce **testosterone**. FSH supports sperm production.
    - Prolactin: milk. Growth hormone: growth.
    The **posterior** pituitary releases ADH and oxytocin.
    When the target gland makes enough hormone, that hormone tells the pituitary to slow down. This is negative feedback again.`,
    'In males, LH mainly causes the testes to', 'make testosterone', ['store sperm', 'stop growing'], 'LH signals the testosterone cells. FSH supports the cells that raise sperm.']);

L('bio', REG, 'Nerves, blood, kidneys and defense', [['ap', '12, 18, 19, 21, 22 and 25'], ['bio', '35 and 42']], /breath|nephron|action potential|two neurons|antibod|vaccine|oxygen-poor|heartbeat|clotting|Myelin|muscle contract|HIV|antigen|autoimmune|emphysema|Psoriasis/i,
  ['How a nerve signal moves', `
    A resting neuron is negative inside, about −70 mV. An **action potential** is a quick flip:
    <svg class="qf dia" viewBox="0 0 320 170" width="320" height="170" role="img" aria-label="Graph of an action potential: flat at minus 70, a sharp rise as sodium enters, a fall as potassium leaves, a small dip, then flat again."><path d="M44 10V150H310" class="ln thin"/><path d="M44 120H110C122 120 126 112 132 100L152 24L176 118C182 136 200 132 214 121H300" class="ln hot"/><text x="2" y="124" class="tx">−70 mV</text><text x="78" y="62" class="tx">Na⁺ in</text><text x="172" y="62" class="tx">K⁺ out</text><text x="250" y="166" class="tx">time</text></svg>
    - Rising: **sodium rushes in**. The inside turns positive.
    - Falling: **potassium leaves**. The inside turns negative again.
    It is all or none. Once the threshold is passed, the full signal fires.
    **Myelin** wraps the axon. The signal jumps from gap to gap (nodes of Ranvier), so it travels faster.`,
    'What makes the inside of the neuron turn positive?', 'Sodium entering', ['Potassium leaving', 'Calcium leaving'], 'Na⁺ in is the rise. K⁺ out is the fall.'],
  ['Crossing the gap', `
    Neurons do not usually touch. The space between them is a **synapse**.
    - The signal reaches the end of the first neuron and lets **calcium** in.
    - Calcium makes small sacs release a **neurotransmitter**.
    - The neurotransmitter crosses and binds to receptors on the next cell.
    At skeletal muscle the neurotransmitter is **acetylcholine**. If it is blocked, the muscle cannot contract.`,
    'What carries the signal across a synapse?', 'A chemical', ['An electric spark', 'A blood cell'], 'The signal is electrical along the neuron and chemical across the gap.'],
  ['The heartbeat and the blood', `
    The beat starts in the **SA node**, the natural pacemaker. It passes to the AV node, the bundle of His and the Purkinje fibers.
    **Arteries** carry blood away from the heart. **Veins** bring it back. The pulmonary pair is the exception to the oxygen rule: the pulmonary **artery** carries oxygen-poor blood to the lungs, and the pulmonary **vein** brings oxygen-rich blood back.
    Clotting ends in two steps: prothrombin becomes **thrombin**, then thrombin turns **fibrinogen into fibrin**, the threads of the clot. It needs calcium, and the liver needs vitamin K to make the clotting factors.`,
    'Which vessel carries oxygen-poor blood away from the heart?', 'The pulmonary artery', ['The aorta', 'The pulmonary vein'], 'It is an artery because it leaves the heart. The blood is on its way to get oxygen.'],
  ['Breathing', `
    Gas exchange happens in the **alveoli**, millions of tiny sacs with thin walls. Oxygen diffuses into the blood and CO₂ diffuses out. In emphysema the walls break down, so there is less surface for exchange.
    The urge to breathe is set mainly by **CO₂**, not by oxygen. CO₂ joins water to make carbonic acid, so more CO₂ means a **lower blood pH**. The brainstem senses this and makes you breathe faster and deeper.
    > Hold your breath. CO₂ builds up, pH falls, and the urge to breathe grows long before you run out of oxygen.`,
    'You breathe very fast while sitting still. What happens to your blood?', 'CO₂ falls and pH rises', ['CO₂ rises and pH falls', 'Nothing changes'], 'You blow off CO₂ faster than you make it, so the blood becomes less acidic.'],
  ['The kidney in three moves', `
    Each kidney has about a million tiny filters called **nephrons**.
    - **Filter**: blood pressure pushes water, salts, glucose and urea out of the **glomerulus**. Cells and large proteins stay in the blood.
    - **Take back** (reabsorb): the tubules return almost all the water, and all the glucose in a healthy person.
    - **Add** (secrete): the tubules push in extra H⁺, K⁺ and some drugs.
    What is left is urine. Protein or glucose in urine is a warning sign.`,
    'Where in the nephron is blood filtered?', 'The glomerulus', ['The bladder', 'The collecting duct'], 'The glomerulus filters. The tubules then take back what the body needs.'],
  ['The immune system', `
    An **antigen** is what sets off a response, such as a piece of a virus. An **antibody** is the protein made against it.
    - **B cells** become plasma cells, which make antibodies.
    - **Cytotoxic T cells** kill infected cells.
    - **Helper T cells** direct both. **HIV** destroys these, and that is why it is so harmful.
    - **Memory cells** stay behind and make the next response fast. A **vaccine** creates them without the illness.
    In an **autoimmune** disease the body attacks its own cells.`,
    'How does a vaccine protect you?', 'It makes memory cells before you meet the germ', ['It kills the germ in your blood', 'It gives you antibiotics'], 'The second meeting is faster because memory cells already exist.']);

L('bio', PA, 'How plants work', [['bio', '26, 30 and 32']], /tree|leaves|phloem|stomata|guard cells|auxin|flower|pollen|mango|plant hormone|tendril|mangrove|Lenticel|Rice/i,
  ['Moving water and sugar', `
    || | Xylem | Phloem
    | Carries | Water and minerals | Sugar
    | Direction | Up from the roots | From where sugar is made to where it is needed
    | Cells | Dead when mature, hollow | Living
    Water climbs a tall tree because it **evaporates from the leaves**. This is transpiration. Water molecules cling to each other, so the whole column is pulled up.
    Water leaves through pores called **stomata**. Guard cells swell to open them and go limp to close them.`,
    'A plant loses too much water and its guard cells go limp. What happens to the stomata?', 'They close', ['They open wider', 'They stay open'], 'Full guard cells bend apart and open the pore. Limp ones close it, which saves water.'],
  ['Plant tissues and breathing', `
    - **Meristem**: divides and makes new cells.
    - **Parenchyma**: storage and photosynthesis.
    - **Collenchyma** and **sclerenchyma**: support.
    Roots and stems need oxygen too. A woody stem takes it in through small openings in the bark called **lenticels**. Some mangroves grow roots that stand up out of the mud, because wet mud holds little oxygen.`,
    'What do lenticels do?', 'Let a woody stem exchange gases', ['Store starch', 'Make pollen'], 'They are pores in the bark.'],
  ['Flowers, seeds and plant groups', `
    || Group | Has | Example
    | Bryophytes | No true vessels | Moss
    | Ferns | Vessels, no seeds | Nito
    | Gymnosperms | Seeds, no flowers or fruit | Pine
    | Angiosperms | Flowers, fruit, seeds | Mango, rice
    In a flower the **anther** makes pollen and the **ovary** holds the ovules. Only flowering plants have **double fertilization**: one sperm joins the egg and makes the embryo, the other makes the endosperm, which is food for the embryo.`,
    'A plant has seeds in cones and no flowers. It is', 'a gymnosperm', ['an angiosperm', 'a fern'], 'Gymnosperm means "naked seed".'],
  ['Plant hormones', `
    || Hormone | Main effect
    | Auxin | Lengthens cells, bends shoots toward light
    | Gibberellin | Taller stems, ends seed dormancy
    | Cytokinin | Cell division
    | Ethylene | Ripens fruit
    | Abscisic acid | Dormancy, closes stomata in dry times
    > Green mangoes ripen faster in a closed bag because the ethylene gas they give off is trapped around them.
    Abscisic acid is the "stress and wait" hormone. Gibberellin is its opposite in seeds.`,
    'Which hormone makes fruit ripen?', 'Ethylene', ['Auxin', 'Abscisic acid'], 'It is a gas, so one ripe fruit can ripen its neighbors.'],
  ['Bending and flowering on time', `
    A **tropism** is growth toward or away from something. Photo- is light, gravi- (or geo-) is gravity, thigmo- is touch.
    A shoot bends toward light because **auxin moves to the shaded side**. Cells there grow longer and push the shoot over.
    Many plants flower by the length of the **night**:
    - Short-day plants flower when the night is longer than a critical length.
    - Long-day plants flower when the night is shorter than a critical length.
    A pigment called phytochrome senses the light.`,
    'Where does auxin gather when light comes from one side?', 'On the shaded side', ['On the lit side', 'In the roots only'], 'More auxin in the shade means longer cells there, so the shoot bends to the light.']);

L('bio', PA, 'The animal body', [['ap', '10, 14, 19 and 23'], ['bio', '27 to 29, 34, 38 and 40']], /animal group|jointed legs|human heart|nutrients|Bile|blood cells|richest in oxygen|digested fat|muscle fiber|troponin|Muscles stiffen|walks unsteadily/i,
  ['Animal groups by one clue', `
    || Group | Clue | Example
    | Cnidarians | Stinging cells | Jellyfish
    | Annelids | Segments, no legs | Earthworm
    | Mollusks | Soft body, often a shell | Snail, squid
    | Arthropods | Jointed legs, outer skeleton | Insect, crab
    | Echinoderms | Five-part body, spiny skin | Sea star
    | Chordates | Notochord, nerve cord along the back | Fish, human
    Echinoderms look simple, but no other group in this table is closer to the chordates.`,
    'A crab has an outer skeleton and jointed legs. It is', 'an arthropod', ['a mollusk', 'an echinoderm'], 'Jointed legs are the arthropod clue.'],
  ['Blood through the heart', `
    Follow one drop of blood:
    - Body, then vena cava, **right atrium**, **right ventricle**
    - Pulmonary artery, **lungs**, pulmonary vein
    - **Left atrium**, **left ventricle**, aorta, then body
    The atria receive. The ventricles pump. The left ventricle has the thickest wall because it pushes blood to the whole body.
    **Red** blood cells carry oxygen on hemoglobin. **White** cells defend. **Platelets** help clotting.`,
    'Blood has just come back from the lungs. Which chamber does it enter?', 'Left atrium', ['Right atrium', 'Left ventricle'], 'The atria receive blood. The left side gets it from the lungs.'],
  ['Digestion, stop by stop', `
    - **Mouth**: amylase starts on starch.
    - **Stomach**: acid and **pepsin** start on protein. Parietal cells make the acid. Chief cells make pepsinogen.
    - **Small intestine**: the pancreas sends enzymes for everything. **Bile** from the liver breaks fat into droplets. Most food is absorbed here through the villi.
    - **Large intestine**: takes back water.
    Sugars and amino acids go into the blood and straight to the liver. Most fat goes into the **lymph** first.`,
    'What does bile do?', 'Breaks fat into small droplets', ['Digests protein', 'Makes stomach acid'], 'Bile is not an enzyme. It gives the fat enzyme more surface to work on.'],
  ['How muscle shortens', `
    A muscle fiber is packed with units called **sarcomeres**. Each has thin **actin** and thick **myosin** filaments.
    - A nerve signal makes calcium flow out of storage.
    - **Calcium binds troponin**. This moves tropomyosin and uncovers the binding sites on actin.
    - Myosin heads grab actin and pull.
    - **ATP** makes myosin let go, ready for the next pull.
    The filaments slide past each other. They do not get shorter, but the Z lines move closer.
    > After death there is no ATP, so myosin cannot let go. The body stiffens.`,
    'What does calcium bind to?', 'Troponin', ['Myosin', 'ATP'], 'Troponin then moves tropomyosin out of the way.'],
  ['Parts of the brain', `
    || Part | Main job
    | Cerebrum | Thinking, senses, planned movement
    | Cerebellum | Balance and smooth movement
    | Medulla | Heartbeat, breathing, blood pressure
    | Hypothalamus | Temperature, hunger, thirst, hormones
    | Thalamus | Relays the senses
    > A man walks unsteadily and misses objects he reaches for, but thinks clearly. The problem is in the cerebellum.`,
    'Damage to which part is most likely to stop breathing?', 'Medulla', ['Cerebellum', 'Thalamus'], 'The medulla runs the automatic basics.']);

L('bio', 'Unity and diversity of life', 'Evolution and classification', [['bio', '18 to 22 and 24 to 26']], null,
  ['Sorting living things', `
    From widest to narrowest: **Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species**.
    Two living things in the same family must also share the same order, class and everything above.
    A scientific name has two parts: genus first with a capital, then species. In *Aedes aegypti*, Aedes is the genus.
    Closest relatives share the narrowest group. DNA is the best evidence of how close they are.`.replace(/\*Aedes aegypti\*/, '<i>Aedes aegypti</i>'),
    'Two animals are in the same order. What else must they share?', 'The same class', ['The same family', 'The same genus'], 'Class is above order. Family and genus are narrower, so they may differ.'],
  ['Who has what', `
    || Group | Nucleus | Cell wall | Food
    | Bacteria | No | Peptidoglycan | Varies
    | Archaea | No | No peptidoglycan | Varies, many live in extreme places
    | Fungi | Yes | Chitin | Absorb from surroundings
    | Plants | Yes | Cellulose | Make their own
    | Animals | Yes | None | Eat other living things
    **Viruses** are not cells. They have DNA or RNA in a protein coat but cannot make proteins or copy themselves without a host cell.`,
    'A cell has no nucleus and no peptidoglycan, and lives in a hot spring. It is', 'an archaean', ['a bacterium', 'a fungus'], 'Bacteria have peptidoglycan. Fungi have a nucleus.'],
  ['Natural selection', `
    Selection needs three things: **variation**, the variation can be **inherited**, and some variants leave **more offspring**.
    Individuals do not evolve. Populations do.
    > An antibiotic does not make bacteria resistant. A few were resistant already. The drug kills the others, and the resistant ones multiply.
    Three patterns:
    - **Directional**: one extreme does best.
    - **Stabilizing**: the middle does best, as with human birth weight.
    - **Disruptive**: both extremes do best and the middle does worst.`,
    'Medium seeds get eaten most, so very small and very large seeds survive. This is', 'disruptive selection', ['stabilizing selection', 'directional selection'], 'Both ends win and the middle loses.'],
  ['Change by chance and by movement', `
    - **Mutation** makes new alleles. It is the first source of all variation.
    - **Gene flow**: individuals move between populations and carry alleles. This makes populations more alike.
    - **Genetic drift**: allele shares change by chance. It is strongest in small populations.
    Drift has two special cases:
    - **Bottleneck**: a disaster kills most of a population at random.
    - **Founder effect**: a few leave and start a new population.`,
    'Five birds blown to an island start a new population with few alleles. This is', 'the founder effect', ['a bottleneck', 'gene flow'], 'A few left and founded a new group. A bottleneck is a disaster that hits the original group.'],
  ['Reading the evidence', `
    - **Homologous** structures: same bones, same origin, often different jobs. Human arm, bat wing, whale flipper. They show a **common ancestor**.
    - **Analogous** structures: same job, different origin. Bird wing and butterfly wing.
    - **Convergent evolution**: unrelated groups become alike because they live alike. Sharks and dolphins.
    - **Divergent evolution**: relatives become different.
    - **Adaptive radiation**: one ancestor gives rise to many species that fill different roles, like the finches of the Galápagos.`,
    'A shark and a dolphin both have a streamlined body. This is an example of', 'convergent evolution', ['divergent evolution', 'homologous structures'], 'A fish and a mammal reached the same shape separately.'],
  ['How one species becomes two', `
    A **species** is a group whose members can breed and have fertile offspring. A new species forms when gene flow between groups stops.
    Things that stop it before mating:
    - **Temporal**: they breed at different times.
    - **Behavioral**: they do not recognize each other's signals.
    - **Habitat**: they live in different places.
    A mountain or river that splits a population can start the process. This is allopatric speciation.`,
    'Two frogs look alike, but one breeds in June and the other in October. What keeps them apart?', 'Temporal isolation', ['Habitat isolation', 'Genetic drift'], 'Temporal means time.']);

L('bio', 'Development', 'From egg to embryo', [['ap', '27 and 28'], ['bio', '27 and 43']], null,
  ['Making eggs and sperm', `
    Both come from meiosis, but the results differ.
    || | Sperm | Egg
    | From one starting cell | 4 sperm | 1 egg and small polar bodies
    | Starts | At puberty | Before birth, then pauses
    | Runs | All the time | Usually one a month
    A girl is born with all her oocytes paused in **meiosis I**. Meiosis II finishes only after a sperm enters.
    The testes hang outside the body because sperm form best 2 to 4 °C below body temperature.`,
    'One starting cell finishes meiosis in the ovary. How many eggs result?', 'One', ['Two', 'Four'], 'The egg keeps nearly all the cytoplasm. The other products are tiny polar bodies.'],
  ['The monthly cycle', `
    - **FSH** makes a follicle grow in the ovary.
    - The follicle makes **estrogen**, which builds up the lining of the uterus.
    - A sudden surge of **LH** triggers **ovulation** near the middle of the cycle.
    - The empty follicle becomes the corpus luteum. It makes **progesterone**, which keeps the lining ready.
    - With no pregnancy, progesterone falls and the lining is shed.
    - With a pregnancy, the embryo makes **hCG**. It keeps the corpus luteum alive. Pregnancy tests look for hCG.`,
    'Which hormone surge causes ovulation?', 'LH', ['hCG', 'Progesterone'], 'LH releases the egg. Progesterone keeps the lining after that.'],
  ['The first days', `
    Fertilization usually happens in the **fallopian tube**. The embryo then goes through these forms:
    - **Zygote**: one cell.
    - **Morula**: a solid ball. The cells divide without growing overall. This is **cleavage**.
    - **Blastula**: a hollow ball. In humans it is called a blastocyst, and it settles into the **uterus**.
    - **Gastrula**: cells fold inward and form layers.
    - **Neurula**: the start of the nervous system forms.`,
    'Which comes right after the morula?', 'Blastula', ['Gastrula', 'Zygote'], 'Zygote, morula, blastula, gastrula, neurula.'],
  ['Three layers build the body', `
    Gastrulation makes three germ layers. Learn this table well.
    || Layer | Becomes
    | Ectoderm (outer) | Skin surface, brain and nerves
    | Mesoderm (middle) | Muscle, bone, blood, heart, kidneys
    | Endoderm (inner) | Lining of the gut and lungs, liver, pancreas
    The first gut, the **archenteron**, also forms now and becomes the digestive tract.
    Think outside, middle, inside: covering and wiring, structure, lining.`,
    'Heart muscle comes from which layer?', 'Mesoderm', ['Ectoderm', 'Endoderm'], 'Muscle, bone and blood are all mesoderm.'],
  ['Cells take on jobs', `
    Every body cell has the same DNA. Cells differ because they **use different genes**. This is differentiation.
    - **Identical twins**: one embryo splits in two. Same DNA.
    - **Fraternal twins**: two eggs, two sperm. Related like any brothers and sisters.
    The **placenta** passes oxygen and food to the fetus and takes away wastes. The two blood supplies stay separate.
    **Folic acid** before and early in pregnancy lowers the risk of neural tube defects such as spina bifida.`,
    'Why does a nerve cell differ from a skin cell in the same person?', 'They use different genes', ['They have different DNA', 'They have different chromosome numbers'], 'The library is the same. The books being read are not.']);

L('bio', 'Organisms and environment', 'Ecosystems', [['bio', '44 to 47']], null,
  ['Energy moves up, and most is lost', `
    Producers catch sunlight. Herbivores eat producers. Carnivores eat herbivores. Decomposers break down everything and return nutrients to the soil.
    Only about **10%** of the energy passes to the next level. The rest is used up or lost as heat.
    > Plants store 20,000 kcal. Herbivores get 2,000. The carnivores that eat them get 200.
    Some poisons do the opposite. They are not broken down, so they build up at each step. The top predator has the most. This is **biomagnification**.`,
    'Producers hold 50,000 kcal. About how much reaches the secondary consumers?', '500 kcal', ['5,000 kcal', '50 kcal'], 'Two steps up: 50,000, then 5,000 in herbivores, then 500.'],
  ['Living together', `
    || Relationship | One | Other | Example
    | Mutualism | + | + | Clownfish and anemone
    | Commensalism | + | 0 | Barnacles on a whale
    | Parasitism | + | − | Tapeworm in a person
    | Predation | + | − | Eagle and rat
    | Competition | − | − | Two plants after the same light
    A **niche** is the role a species plays. Two species cannot keep the exact same niche in one place. One wins, or one changes.`,
    'One species gains and the other is not affected. This is', 'commensalism', ['mutualism', 'parasitism'], 'Plus and zero.'],
  ['How populations grow', `
    With no limits, growth is a **J curve**. In real places food and space run out, and growth levels off in an **S curve**. The level is the **carrying capacity**.
    - **Density-dependent** limits get worse with crowding: disease, competition for food.
    - **Density-independent** limits do not care about crowding: typhoons, fires.
    - **r-selected** species have many small young and give little care (insects).
    - **K-selected** species have few large young and give much care (elephants).
    Survivorship curves: type I dies old (humans), type II dies at a steady rate (many birds), type III dies mostly young (fish, sea turtles).`,
    'A disease spreads faster in a crowded population. It is', 'a density-dependent limit', ['a density-independent limit', 'a carrying capacity'], 'Its effect depends on how crowded they are.'],
  ['Succession', `
    Communities change in a steady order over time.
    - **Primary succession** starts on bare rock with **no soil**: new lava, or land left by a glacier.
    - **Secondary succession** starts where **soil remains**: after a fire or on an abandoned farm. It is faster.
    The first to arrive are **pioneer species**, such as lichens. They break rock and build soil for mosses, then shrubs, then trees. The stable end stage is the climax community.`,
    'A forest burns to the ground, but the soil stays. The regrowth is', 'secondary succession', ['primary succession', 'a climax community'], 'Soil is the test. If soil remains, it is secondary.'],
  ['Nitrogen and carbon go around', `
    The air is mostly nitrogen gas, but plants cannot use N₂.
    - **Fixation**: bacteria turn N₂ into ammonia. Some live in the roots of legumes such as beans.
    - **Nitrification**: other bacteria turn ammonia into nitrites and nitrates, which plants take up.
    - **Denitrification**: others return N₂ to the air.
    **Photosynthesis** takes CO₂ from the air. Respiration, decay and burning fuel put it back.
    When fertilizer runs into a lake, algae bloom. They die, bacteria feed on them and use up the oxygen, and fish die. This is **eutrophication**.`,
    'Why do farmers plant beans to improve soil?', 'Bacteria in the roots fix nitrogen', ['Beans take in nitrogen gas through leaves', 'Beans kill soil bacteria'], 'The plant does not fix nitrogen. The bacteria do.'],
  ['Biomes, waters and the sky', `
    - **Tundra**: cold, treeless, frozen subsoil (permafrost).
    - **Taiga**: cold forest of conifers.
    - **Savanna**: grass with scattered trees.
    - **Chaparral**: shrubs, dry summers, fires.
    In the sea, the **neritic** zone is the shallow, sunlit water above the continental shelf. The **benthic** zone is the bottom. The **abyssal** zone is the deepest part.
    Two problems that students mix up:
    - **Ozone loss** lets in more ultraviolet light.
    - The **greenhouse effect** traps heat (infrared).`,
    'Loss of ozone high in the air mainly lets in more', 'ultraviolet light', ['infrared heat', 'carbon dioxide'], 'Ozone blocks UV. Greenhouse gases such as CO₂ trap infrared.']);
})(NMAT);
