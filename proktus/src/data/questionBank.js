/**
 * Prototype Question Bank — Demonstration Data
 *
 * These are original practice-style items written for this prototype.
 * They are NOT official NEET questions and are not affiliated with the NTA.
 *
 * Structure: the bank is organised by CONCEPT, not by question.
 * Every concept carries five equivalent formulations — same underlying idea,
 * different wording, numbers, scenario or framing. A paper variant picks one
 * formulation per concept, which is what keeps the five papers equivalent in
 * syllabus coverage while making side-by-side copying useless.
 *
 * Field notes:
 *   a  = index of the correct option inside `o`
 *   d  = item difficulty index (0 = trivial, 1 = very hard). Hand-assigned for
 *        the prototype; a real deployment would calibrate this from response data.
 */

export const CONCEPTS = [
  // ─────────────────────────── PHYSICS ───────────────────────────
  {
    id: 'PHY-01',
    subject: 'Physics',
    topic: 'Laws of Motion',
    concept: "Newton's second law — acceleration is proportional to net force at constant mass",
    difficulty: 'Easy',
    forms: [
      { q: 'The net force on a body is doubled while its mass stays the same. What happens to its acceleration?', o: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times larger'], a: 0, e: 'a = F/m, so at constant m, doubling F doubles a.', d: 0.24 },
      { q: 'A trolley of unchanging mass is pushed twice as hard as before. Its acceleration becomes', o: ['twice the earlier value', 'half the earlier value', 'unchanged', 'one-fourth the earlier value'], a: 0, e: 'Acceleration varies directly with net force when mass is fixed.', d: 0.26 },
      { q: 'A 4 kg block accelerates at 3 m/s² under a net force F. If the same block is subjected to 2F, its acceleration is', o: ['6 m/s²', '3 m/s²', '1.5 m/s²', '12 m/s²'], a: 0, e: 'F = 12 N gives 3 m/s²; 24 N on 4 kg gives 6 m/s².', d: 0.30 },
      { q: 'Which graph correctly describes acceleration against net force for a body of fixed mass?', o: ['A straight line through the origin', 'A horizontal straight line', 'A rectangular hyperbola', 'A parabola opening downward'], a: 0, e: 'a ∝ F at constant m, so the plot is linear through the origin.', d: 0.28 },
      { q: 'Two identical crates are pushed across the same floor, one with 20 N of net force and the other with 40 N. The ratio of their accelerations is', o: ['1 : 2', '2 : 1', '1 : 1', '1 : 4'], a: 0, e: 'Same mass, so acceleration ratio equals net force ratio.', d: 0.25 }
    ]
  },
  {
    id: 'PHY-02',
    subject: 'Physics',
    topic: 'Motion in a Plane',
    concept: 'Projectile motion — horizontal and vertical components are independent',
    difficulty: 'Medium',
    forms: [
      { q: 'A stone is thrown horizontally from a cliff at 15 m/s. Its horizontal velocity 2 s later (ignoring air resistance) is', o: ['15 m/s', '35 m/s', '0 m/s', '30 m/s'], a: 0, e: 'No horizontal force acts, so horizontal velocity is unchanged.', d: 0.48 },
      { q: 'A ball rolls off a table and a second ball is dropped from the same height at the same instant. They reach the floor', o: ['at the same time', 'the rolled ball first', 'the dropped ball first', 'in an order that depends on their masses'], a: 0, e: 'Vertical motion is unaffected by horizontal velocity.', d: 0.45 },
      { q: 'For a projectile launched at an angle, which quantity stays constant throughout the flight?', o: ['Horizontal component of velocity', 'Vertical component of velocity', 'Speed', 'Kinetic energy'], a: 0, e: 'Only gravity acts, and it is purely vertical.', d: 0.44 },
      { q: 'A packet released from a plane flying level at 100 m/s covers a horizontal distance of 400 m before landing. Its time of flight is', o: ['4 s', '2 s', '8 s', '40 s'], a: 0, e: 'Horizontal motion is uniform: t = 400 / 100.', d: 0.52 },
      { q: 'Two shells are fired at the same speed, at 30° and 60° to the horizontal. Their horizontal ranges are', o: ['equal', 'greater for 30°', 'greater for 60°', 'in the ratio 1 : 3'], a: 0, e: 'Complementary launch angles give the same range for a given speed.', d: 0.55 }
    ]
  },
  {
    id: 'PHY-03',
    subject: 'Physics',
    topic: 'Current Electricity',
    concept: 'Resistor combinations — equivalent resistance in series and parallel',
    difficulty: 'Medium',
    forms: [
      { q: 'Two 6 Ω resistors are connected in parallel. The equivalent resistance is', o: ['3 Ω', '12 Ω', '6 Ω', '0.33 Ω'], a: 0, e: 'For equal resistors in parallel, R_eq = R/2.', d: 0.42 },
      { q: 'Three 9 Ω resistors are joined in parallel across a cell. The combination behaves like a single resistor of', o: ['3 Ω', '27 Ω', '9 Ω', '4.5 Ω'], a: 0, e: 'R_eq = R/n = 9/3.', d: 0.46 },
      { q: 'A 4 Ω and a 12 Ω resistor are in parallel, and the pair is in series with 2 Ω. The total resistance is', o: ['5 Ω', '18 Ω', '3 Ω', '8 Ω'], a: 0, e: 'Parallel pair gives 3 Ω; adding 2 Ω in series gives 5 Ω.', d: 0.58 },
      { q: 'To obtain the smallest possible resistance from four identical resistors, they should be connected', o: ['all in parallel', 'all in series', 'two in series, two in parallel', 'in a square loop'], a: 0, e: 'Parallel connection always lowers equivalent resistance.', d: 0.40 },
      { q: 'A 10 Ω wire is cut into two equal halves and the halves are joined in parallel. The new resistance is', o: ['2.5 Ω', '5 Ω', '10 Ω', '20 Ω'], a: 0, e: 'Each half is 5 Ω; two 5 Ω in parallel give 2.5 Ω.', d: 0.56 }
    ]
  },
  {
    id: 'PHY-04',
    subject: 'Physics',
    topic: 'Ray Optics',
    concept: 'Thin lens formula and image characteristics for a converging lens',
    difficulty: 'Medium',
    forms: [
      { q: 'An object is placed 30 cm from a converging lens of focal length 15 cm. The image formed is', o: ['real, inverted and the same size', 'virtual, erect and magnified', 'real, inverted and magnified', 'virtual, inverted and diminished'], a: 0, e: 'At 2f the image forms at 2f on the other side, same size and inverted.', d: 0.50 },
      { q: 'A converging lens of focal length 20 cm has an object at 10 cm from it. The image is', o: ['virtual, erect and magnified', 'real, inverted and diminished', 'real, erect and magnified', 'virtual, inverted and diminished'], a: 0, e: 'Inside the focal length, a convex lens acts as a magnifying glass.', d: 0.52 },
      { q: 'For a convex lens, the image is real and diminished when the object lies', o: ['beyond twice the focal length', 'between f and 2f', 'between the lens and f', 'exactly at the focus'], a: 0, e: 'Objects beyond 2f give images between f and 2f, real and smaller.', d: 0.48 },
      { q: 'An object 40 cm from a lens produces a real image 40 cm behind it. The focal length of the lens is', o: ['20 cm', '40 cm', '80 cm', '10 cm'], a: 0, e: '1/f = 1/v − 1/u with v = 40, u = −40 gives f = 20 cm.', d: 0.55 },
      { q: 'Where must an object be placed in front of a convex lens so that no image is formed at a finite distance?', o: ['At the focal point', 'At twice the focal length', 'Very close to the lens', 'At infinity'], a: 0, e: 'Rays from the focus emerge parallel, so the image is at infinity.', d: 0.53 }
    ]
  },
  {
    id: 'PHY-05',
    subject: 'Physics',
    topic: 'Dual Nature of Matter and Radiation',
    concept: 'Photoelectric effect — dependence of stopping potential and current on frequency and intensity',
    difficulty: 'Hard',
    forms: [
      { q: 'In a photoelectric experiment, increasing the intensity of light while keeping its frequency fixed increases', o: ['the photocurrent only', 'the stopping potential only', 'both photocurrent and stopping potential', 'neither quantity'], a: 0, e: 'Intensity controls photon number, hence current; energy per electron depends on frequency.', d: 0.72 },
      { q: 'The maximum kinetic energy of photoelectrons emitted from a metal surface depends on', o: ['the frequency of the incident light', 'the intensity of the incident light', 'the area of the illuminated surface', 'the distance of the source'], a: 0, e: 'KE_max = hν − φ, which involves frequency, not intensity.', d: 0.70 },
      { q: 'Light of frequency below the threshold frequency falls on a metal with very high intensity. The result is', o: ['no emission of electrons', 'emission of a few slow electrons', 'emission after a long delay', 'emission of very fast electrons'], a: 0, e: 'Below threshold, no single photon supplies the work function.', d: 0.68 },
      { q: 'A graph of stopping potential against frequency of incident light is a straight line whose slope equals', o: ['h/e', 'e/h', 'the work function', 'the threshold frequency'], a: 0, e: 'eV₀ = hν − φ, so V₀ = (h/e)ν − φ/e.', d: 0.78 },
      { q: 'A metal has a work function of 2.0 eV. Photons of energy 3.2 eV strike it. The maximum kinetic energy of the emitted electrons is', o: ['1.2 eV', '3.2 eV', '2.0 eV', '5.2 eV'], a: 0, e: 'KE_max = photon energy − work function.', d: 0.66 }
    ]
  },

  // ────────────────────────── CHEMISTRY ──────────────────────────
  {
    id: 'CHE-01',
    subject: 'Chemistry',
    topic: 'Structure of Atom',
    concept: 'Quantum numbers and orbital capacity',
    difficulty: 'Easy',
    forms: [
      { q: 'What is the maximum number of electrons that can occupy a 3d subshell?', o: ['10', '6', '14', '2'], a: 0, e: 'A d subshell has five orbitals, each holding two electrons.', d: 0.26 },
      { q: 'How many orbitals are present in the p subshell of any energy level?', o: ['3', '1', '5', '7'], a: 0, e: 'For l = 1, m takes three values: −1, 0, +1.', d: 0.22 },
      { q: 'The total number of electrons accommodated in the n = 2 shell is', o: ['8', '2', '18', '32'], a: 0, e: 'Capacity is 2n², which is 8 for n = 2.', d: 0.28 },
      { q: 'Which set of quantum numbers is not permitted?', o: ['n = 2, l = 2', 'n = 3, l = 2', 'n = 4, l = 0', 'n = 3, l = 1'], a: 0, e: 'l ranges from 0 to n−1, so l = 2 is impossible for n = 2.', d: 0.34 },
      { q: 'The number of unpaired electrons in a nitrogen atom in its ground state is', o: ['3', '1', '2', '0'], a: 0, e: '1s² 2s² 2p³ — the three 2p electrons occupy separate orbitals.', d: 0.30 }
    ]
  },
  {
    id: 'CHE-02',
    subject: 'Chemistry',
    topic: 'Some Basic Concepts of Chemistry',
    concept: 'Mole concept — converting between mass, moles and number of particles',
    difficulty: 'Medium',
    forms: [
      { q: 'How many moles are present in 88 g of carbon dioxide? (Molar mass = 44 g/mol)', o: ['2 mol', '1 mol', '4 mol', '0.5 mol'], a: 0, e: 'n = mass / molar mass = 88 / 44.', d: 0.40 },
      { q: 'The mass of 0.5 mol of glucose (molar mass 180 g/mol) is', o: ['90 g', '180 g', '360 g', '45 g'], a: 0, e: 'mass = n × M = 0.5 × 180.', d: 0.42 },
      { q: 'The number of molecules in 32 g of oxygen gas is approximately', o: ['6.02 × 10²³', '3.01 × 10²³', '1.20 × 10²⁴', '6.02 × 10²²'], a: 0, e: '32 g of O₂ is exactly one mole, so one Avogadro number of molecules.', d: 0.46 },
      { q: 'How many grams of sodium hydroxide are needed to prepare 500 mL of a 1 M solution? (M = 40 g/mol)', o: ['20 g', '40 g', '10 g', '80 g'], a: 0, e: 'moles = 1 × 0.5 = 0.5; mass = 0.5 × 40.', d: 0.54 },
      { q: 'Equal masses of hydrogen and oxygen gas are taken. The ratio of the number of moles of H₂ to O₂ is', o: ['16 : 1', '1 : 16', '1 : 1', '8 : 1'], a: 0, e: 'For equal mass, moles vary inversely with molar mass (2 vs 32).', d: 0.58 }
    ]
  },
  {
    id: 'CHE-03',
    subject: 'Chemistry',
    topic: 'Chemical Bonding',
    concept: 'Hybridisation and molecular geometry from electron pair arrangement',
    difficulty: 'Medium',
    forms: [
      { q: 'What is the shape of a methane (CH₄) molecule?', o: ['Tetrahedral', 'Square planar', 'Trigonal planar', 'Bent'], a: 0, e: 'sp³ hybridisation with four bond pairs gives a tetrahedron.', d: 0.38 },
      { q: 'The hybridisation of the central atom in BF₃ is', o: ['sp²', 'sp³', 'sp', 'sp³d'], a: 0, e: 'Three bond pairs and no lone pair give trigonal planar sp².', d: 0.44 },
      { q: 'Water is bent rather than linear because the central oxygen atom carries', o: ['two lone pairs', 'no lone pairs', 'a positive charge', 'sp hybrid orbitals'], a: 0, e: 'Lone pair repulsion compresses the H–O–H angle from tetrahedral.', d: 0.42 },
      { q: 'Which molecule has a linear geometry?', o: ['CO₂', 'H₂O', 'NH₃', 'SO₂'], a: 0, e: 'Two bonding regions and no lone pairs on carbon give 180°.', d: 0.40 },
      { q: 'Ammonia is described as pyramidal instead of trigonal planar because nitrogen has', o: ['one lone pair', 'three lone pairs', 'sp² hybridisation', 'a double bond'], a: 0, e: 'Four electron domains, one of which is a lone pair.', d: 0.46 }
    ]
  },
  {
    id: 'CHE-04',
    subject: 'Chemistry',
    topic: 'Equilibrium',
    concept: "Le Chatelier's principle — response of an equilibrium to a disturbance",
    difficulty: 'Medium',
    forms: [
      { q: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), increasing the pressure shifts the equilibrium', o: ['towards ammonia', 'towards the reactants', 'in neither direction', 'towards hydrogen only'], a: 0, e: 'Higher pressure favours the side with fewer gas molecules.', d: 0.48 },
      { q: 'In an exothermic reversible reaction, raising the temperature causes the equilibrium to shift', o: ['towards the reactants', 'towards the products', 'nowhere', 'towards whichever side has more moles'], a: 0, e: 'The system opposes added heat by favouring the endothermic direction.', d: 0.50 },
      { q: 'Adding more reactant to a system at equilibrium at constant temperature will', o: ['shift the equilibrium towards the products', 'shift it towards the reactants', 'change the equilibrium constant', 'stop the reaction'], a: 0, e: 'The system consumes the added species to restore Q = K.', d: 0.44 },
      { q: 'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), removing SO₃ as it forms will', o: ['increase the yield of SO₃', 'decrease the yield of SO₃', 'leave the yield unchanged', 'increase the equilibrium constant'], a: 0, e: 'Removing a product drives the forward reaction.', d: 0.52 },
      { q: 'Which change does not alter the position of a gaseous equilibrium with equal moles on both sides?', o: ['A change in total pressure', 'A change in temperature', 'Removal of a product', 'Addition of a reactant'], a: 0, e: 'Pressure has no effect when Δn(gas) = 0.', d: 0.58 }
    ]
  },
  {
    id: 'CHE-05',
    subject: 'Chemistry',
    topic: 'Haloalkanes and Haloarenes',
    concept: 'SN1 versus SN2 — how substrate structure controls the substitution pathway',
    difficulty: 'Hard',
    forms: [
      { q: 'Which substrate reacts fastest by an SN1 mechanism?', o: ['(CH₃)₃C–Br', 'CH₃–Br', 'CH₃CH₂–Br', 'CH₃CH₂CH₂–Br'], a: 0, e: 'A tertiary carbocation intermediate is the most stable.', d: 0.70 },
      { q: 'SN2 substitution is fastest for', o: ['a primary halide', 'a tertiary halide', 'a secondary halide', 'a bridgehead halide'], a: 0, e: 'Least steric hindrance allows backside attack.', d: 0.66 },
      { q: 'An SN2 reaction at a chiral carbon results in', o: ['inversion of configuration', 'retention of configuration', 'a racemic mixture', 'loss of chirality'], a: 0, e: 'Backside attack flips the stereochemistry (Walden inversion).', d: 0.74 },
      { q: 'The rate of an SN1 reaction depends on', o: ['the concentration of the substrate only', 'the concentration of the nucleophile only', 'both concentrations equally', 'the solvent polarity only'], a: 0, e: 'The slow step is unimolecular ionisation of the substrate.', d: 0.72 },
      { q: 'Hydrolysis of a tertiary alkyl halide in aqueous ethanol gives a nearly racemic product because', o: ['a planar carbocation is attacked from both faces', 'the nucleophile attacks only from the back', 'the reaction is concerted', 'the halide never leaves'], a: 0, e: 'The SN1 intermediate is planar, so both faces are equally accessible.', d: 0.78 }
    ]
  },

  // ─────────────────────────── BIOLOGY ───────────────────────────
  {
    id: 'BIO-01',
    subject: 'Biology',
    topic: 'Cell — The Unit of Life',
    concept: 'Organelle function — matching structure to physiological role',
    difficulty: 'Easy',
    forms: [
      { q: 'Which organelle is the principal site of aerobic ATP synthesis in a eukaryotic cell?', o: ['Mitochondrion', 'Ribosome', 'Golgi apparatus', 'Lysosome'], a: 0, e: 'Oxidative phosphorylation occurs on the inner mitochondrial membrane.', d: 0.20 },
      { q: 'A cell that secretes large amounts of digestive enzyme would be expected to contain abundant', o: ['rough endoplasmic reticulum', 'smooth endoplasmic reticulum', 'peroxisomes', 'centrioles'], a: 0, e: 'Ribosome-studded RER handles synthesis of secretory proteins.', d: 0.30 },
      { q: 'Hydrolytic enzymes that digest worn-out cell components are stored in', o: ['lysosomes', 'chloroplasts', 'the nucleolus', 'the cytoskeleton'], a: 0, e: 'Lysosomes are the acidic digestive compartments of the cell.', d: 0.24 },
      { q: 'The organelle responsible for modifying, sorting and packaging proteins for export is the', o: ['Golgi apparatus', 'nucleus', 'mitochondrion', 'vacuole'], a: 0, e: 'Cis-to-trans movement through Golgi cisternae processes proteins.', d: 0.26 },
      { q: 'Which structure is present in a plant cell but absent in a typical animal cell?', o: ['Cell wall', 'Mitochondrion', 'Nucleus', 'Ribosome'], a: 0, e: 'Cellulose cell walls are a defining plant feature.', d: 0.18 }
    ]
  },
  {
    id: 'BIO-02',
    subject: 'Biology',
    topic: 'Cell Cycle and Cell Division',
    concept: 'Events of mitosis and the chromosome number in daughter cells',
    difficulty: 'Easy',
    forms: [
      { q: 'During which phase of mitosis do chromosomes align at the equatorial plate?', o: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], a: 0, e: 'Metaphase is defined by alignment on the metaphase plate.', d: 0.26 },
      { q: 'Sister chromatids separate and move to opposite poles during', o: ['anaphase', 'metaphase', 'prophase', 'interphase'], a: 0, e: 'Centromeres split and chromatids are pulled apart in anaphase.', d: 0.28 },
      { q: 'A diploid cell with 2n = 24 undergoes mitosis. Each daughter cell contains', o: ['24 chromosomes', '12 chromosomes', '48 chromosomes', '6 chromosomes'], a: 0, e: 'Mitosis is equational — chromosome number is conserved.', d: 0.30 },
      { q: 'DNA replication in a dividing cell takes place during', o: ['the S phase of interphase', 'prophase', 'metaphase', 'cytokinesis'], a: 0, e: 'Synthesis phase precedes mitosis proper.', d: 0.32 },
      { q: 'The nuclear envelope reforms around the daughter nuclei during', o: ['telophase', 'anaphase', 'prophase', 'metaphase'], a: 0, e: 'Telophase reverses the structural changes of prophase.', d: 0.34 }
    ]
  },
  {
    id: 'BIO-03',
    subject: 'Biology',
    topic: 'Principles of Inheritance',
    concept: 'Monohybrid cross — expected phenotypic ratio in the F2 generation',
    difficulty: 'Medium',
    forms: [
      { q: 'Two heterozygous tall pea plants (Tt) are crossed. The expected phenotypic ratio of the offspring is', o: ['3 tall : 1 dwarf', '1 tall : 1 dwarf', '9 tall : 7 dwarf', 'all tall'], a: 0, e: 'Tt × Tt gives 1 TT : 2 Tt : 1 tt, so 3 : 1 phenotypically.', d: 0.42 },
      { q: 'In a monohybrid cross between two heterozygotes, the genotypic ratio of the F2 generation is', o: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 1'], a: 0, e: 'Homozygous dominant, heterozygous and homozygous recessive in 1 : 2 : 1.', d: 0.44 },
      { q: 'A test cross of a heterozygous violet-flowered plant with a white-flowered plant yields', o: ['50% violet and 50% white', '100% violet', '75% violet and 25% white', '100% white'], a: 0, e: 'Vv × vv gives half Vv and half vv.', d: 0.46 },
      { q: 'Of 400 F2 seeds from a self-pollinated heterozygous round-seeded pea, roughly how many are wrinkled?', o: ['100', '200', '300', '0'], a: 0, e: 'One quarter of the F2 shows the recessive phenotype.', d: 0.50 },
      { q: 'A cross between a homozygous dominant and a homozygous recessive parent produces an F1 that is', o: ['all heterozygous and showing the dominant trait', 'half dominant and half recessive', 'all homozygous recessive', 'showing a blended phenotype'], a: 0, e: 'Each offspring receives one dominant and one recessive allele.', d: 0.40 }
    ]
  },
  {
    id: 'BIO-04',
    subject: 'Biology',
    topic: 'Principles of Inheritance',
    concept: 'X-linked recessive inheritance and transmission patterns between sexes',
    difficulty: 'Medium',
    forms: [
      { q: 'Colour blindness is X-linked recessive. A carrier mother and a normal father have sons. The probability that a given son is colour blind is', o: ['1/2', '1/4', '0', '1'], a: 0, e: 'Sons take their single X from the mother, half of which carry the allele.', d: 0.52 },
      { q: 'Haemophilia appears more often in men than in women because', o: ['men carry only one X chromosome', 'the gene is carried on the Y chromosome', 'the allele is dominant in men', 'women cannot inherit the allele'], a: 0, e: 'A single recessive allele is expressed in the hemizygous male.', d: 0.48 },
      { q: 'A colour-blind father and a homozygous normal mother have daughters. The daughters will be', o: ['all carriers with normal vision', 'all colour blind', 'half colour blind', 'unaffected non-carriers'], a: 0, e: 'Each daughter receives the father\u2019s affected X and a normal maternal X.', d: 0.54 },
      { q: 'An X-linked recessive trait is never passed from', o: ['father to son', 'mother to son', 'father to daughter', 'mother to daughter'], a: 0, e: 'Fathers give sons a Y chromosome, not an X.', d: 0.56 },
      { q: 'A woman heterozygous for an X-linked recessive disorder marries an affected man. The chance that a daughter is affected is', o: ['1/2', '0', '1/4', '1'], a: 0, e: 'Daughters get the affected paternal X; half get the maternal allele too.', d: 0.58 }
    ]
  },
  {
    id: 'BIO-05',
    subject: 'Biology',
    topic: 'Photosynthesis in Higher Plants',
    concept: 'Light reactions — site, products and the role of water splitting',
    difficulty: 'Medium',
    forms: [
      { q: 'Oxygen released during photosynthesis comes from', o: ['the photolysis of water', 'the reduction of carbon dioxide', 'the breakdown of glucose', 'atmospheric oxygen stored in the leaf'], a: 0, e: 'Photosystem II splits water, releasing O₂.', d: 0.42 },
      { q: 'The light-dependent reactions of photosynthesis take place in the', o: ['thylakoid membranes', 'stroma', 'mitochondrial matrix', 'cytoplasm'], a: 0, e: 'Photosystems and electron carriers are embedded in thylakoids.', d: 0.40 },
      { q: 'The two energy-rich products of the light reaction that drive carbon fixation are', o: ['ATP and NADPH', 'ATP and FADH₂', 'NADH and pyruvate', 'glucose and oxygen'], a: 0, e: 'The Calvin cycle consumes ATP and NADPH generated in the light.', d: 0.44 },
      { q: 'If a plant is supplied with water labelled H₂¹⁸O, the labelled isotope first appears in', o: ['the oxygen released', 'the glucose formed', 'the carbon dioxide taken in', 'the starch stored'], a: 0, e: 'Evolved oxygen originates from water, not from CO₂.', d: 0.56 },
      { q: 'Which statement about the Calvin cycle is correct?', o: ['It occurs in the stroma and does not directly need light', 'It occurs in the thylakoid lumen', 'It releases oxygen', 'It produces NADPH'], a: 0, e: 'Carbon fixation happens in the stroma using products of the light reaction.', d: 0.50 }
    ]
  },
  {
    id: 'BIO-06',
    subject: 'Biology',
    topic: 'Transport in Plants',
    concept: 'Stomatal regulation of transpiration and gas exchange',
    difficulty: 'Medium',
    forms: [
      { q: 'Stomata open when guard cells', o: ['take up water and become turgid', 'lose water and become flaccid', 'lose their chloroplasts', 'thicken their outer walls'], a: 0, e: 'Turgid guard cells bow apart because of uneven wall thickening.', d: 0.42 },
      { q: 'Most transpiration in a mesophytic plant occurs through the', o: ['stomata', 'cuticle', 'lenticels', 'root hairs'], a: 0, e: 'Stomatal transpiration accounts for the large majority of water loss.', d: 0.38 },
      { q: 'On a hot, dry, windy afternoon, a plant closes its stomata mainly to', o: ['reduce water loss', 'increase photosynthesis', 'absorb more carbon dioxide', 'raise leaf temperature'], a: 0, e: 'Closure conserves water at the cost of CO₂ uptake.', d: 0.40 },
      { q: 'Which hormone triggers stomatal closure under water stress?', o: ['Abscisic acid', 'Auxin', 'Cytokinin', 'Gibberellin'], a: 0, e: 'ABA is the stress hormone driving guard cell potassium efflux.', d: 0.52 },
      { q: 'The transpiration pull that lifts water up a tall tree depends primarily on', o: ['cohesion of water molecules and tension in the xylem', 'active pumping by root cells', 'gravity acting on the phloem sap', 'osmosis in the leaf epidermis'], a: 0, e: 'The cohesion–tension mechanism transmits pull down a continuous water column.', d: 0.54 }
    ]
  },
  {
    id: 'BIO-07',
    subject: 'Biology',
    topic: 'Excretory Products and their Elimination',
    concept: 'Nephron function — selective reabsorption and site-specific transport',
    difficulty: 'Medium',
    forms: [
      { q: 'Maximum reabsorption of glucose from the glomerular filtrate occurs in the', o: ['proximal convoluted tubule', 'loop of Henle', 'distal convoluted tubule', 'collecting duct'], a: 0, e: 'Nearly all glucose is recovered by cotransport in the PCT.', d: 0.46 },
      { q: 'The part of the nephron chiefly responsible for concentrating urine by a counter-current mechanism is the', o: ['loop of Henle', 'Bowman\u2019s capsule', 'proximal convoluted tubule', 'glomerulus'], a: 0, e: 'The counter-current multiplier builds the medullary osmotic gradient.', d: 0.52 },
      { q: 'Glucose appears in the urine of an untreated diabetic patient because', o: ['the tubular reabsorption capacity is exceeded', 'the glomerulus stops filtering glucose', 'the loop of Henle is damaged', 'ADH secretion increases'], a: 0, e: 'Above the renal threshold, transporters saturate and glucose is excreted.', d: 0.56 },
      { q: 'ADH increases water reabsorption mainly from the', o: ['collecting duct', 'ascending limb of the loop of Henle', 'Bowman\u2019s capsule', 'afferent arteriole'], a: 0, e: 'ADH inserts aquaporins in the collecting duct wall.', d: 0.50 },
      { q: 'Filtration of blood in the nephron takes place at the', o: ['glomerulus', 'distal convoluted tubule', 'ureter', 'renal pelvis'], a: 0, e: 'Hydrostatic pressure drives ultrafiltration into Bowman\u2019s capsule.', d: 0.40 }
    ]
  },
  {
    id: 'BIO-08',
    subject: 'Biology',
    topic: 'Body Fluids and Circulation',
    concept: 'Cardiac cycle — valve behaviour, pressure changes and heart sounds',
    difficulty: 'Medium',
    forms: [
      { q: 'The first heart sound is produced by the closure of the', o: ['atrioventricular valves', 'semilunar valves', 'aortic valve alone', 'coronary sinus'], a: 0, e: 'Tricuspid and bicuspid valves shut at the start of ventricular systole.', d: 0.44 },
      { q: 'During ventricular systole, blood does not flow back into the atria because', o: ['the atrioventricular valves are closed', 'the semilunar valves are closed', 'atrial pressure is higher', 'the SA node stops firing'], a: 0, e: 'Rising ventricular pressure forces the AV valves shut.', d: 0.46 },
      { q: 'The pacemaker of the human heart is the', o: ['sinoatrial node', 'atrioventricular node', 'bundle of His', 'Purkinje fibres'], a: 0, e: 'The SA node has the fastest intrinsic rate of depolarisation.', d: 0.38 },
      { q: 'If the stroke volume is 70 mL and the heart rate is 72 beats per minute, the cardiac output is about', o: ['5.0 L/min', '1.4 L/min', '10.1 L/min', '0.7 L/min'], a: 0, e: 'Cardiac output = stroke volume × heart rate.', d: 0.50 },
      { q: 'The semilunar valves open when', o: ['ventricular pressure exceeds arterial pressure', 'atrial pressure exceeds ventricular pressure', 'the ventricles begin to relax', 'the atria contract'], a: 0, e: 'Ejection begins once ventricular pressure rises above aortic pressure.', d: 0.54 }
    ]
  },
  {
    id: 'BIO-09',
    subject: 'Biology',
    topic: 'Molecular Basis of Inheritance',
    concept: 'Transcription and translation — flow of genetic information and the genetic code',
    difficulty: 'Hard',
    forms: [
      { q: 'A messenger RNA carries the codon 5\u2032-AUG-3\u2032. The corresponding anticodon on the tRNA is', o: ['3\u2032-UAC-5\u2032', '3\u2032-TAC-5\u2032', '5\u2032-UAC-3\u2032', '3\u2032-AUG-5\u2032'], a: 0, e: 'Anticodons pair antiparallel and complementary to the codon.', d: 0.72 },
      { q: 'How many nucleotides of coding mRNA are required to specify a polypeptide of 60 amino acids, excluding the stop codon?', o: ['180', '60', '120', '240'], a: 0, e: 'Each amino acid is specified by a triplet codon.', d: 0.66 },
      { q: 'The enzyme that synthesises RNA from a DNA template is', o: ['RNA polymerase', 'DNA ligase', 'reverse transcriptase', 'helicase'], a: 0, e: 'RNA polymerase transcribes the template strand in the 5\u2032→3\u2032 direction.', d: 0.62 },
      { q: 'In eukaryotes, non-coding intervening sequences are removed from the primary transcript by', o: ['splicing', 'capping', 'polyadenylation', 'translation'], a: 0, e: 'The spliceosome excises introns and joins exons.', d: 0.70 },
      { q: 'The genetic code is described as degenerate because', o: ['several codons can specify the same amino acid', 'one codon can specify several amino acids', 'codons overlap on the mRNA', 'the code differs between organisms'], a: 0, e: 'Sixty-four codons encode twenty amino acids plus stop signals.', d: 0.68 }
    ]
  },
  {
    id: 'BIO-10',
    subject: 'Biology',
    topic: 'Ecosystem',
    concept: 'Energy flow through trophic levels and the ten per cent law',
    difficulty: 'Hard',
    forms: [
      { q: 'If producers in a grassland fix 10,000 kJ of energy, the energy available to secondary consumers is approximately', o: ['100 kJ', '1,000 kJ', '10 kJ', '5,000 kJ'], a: 0, e: 'Roughly ten per cent transfers at each step, across two steps.', d: 0.68 },
      { q: 'Energy flow in an ecosystem is described as unidirectional because', o: ['energy lost as heat cannot be reused by producers', 'nutrients are recycled', 'consumers outnumber producers', 'decomposers return energy to plants'], a: 0, e: 'Metabolic heat leaves the system and is not recaptured.', d: 0.64 },
      { q: 'A pyramid of energy in any ecosystem is always', o: ['upright', 'inverted', 'spindle-shaped', 'either upright or inverted'], a: 0, e: 'Energy always decreases with successive trophic levels.', d: 0.62 },
      { q: 'The number of trophic levels in a food chain is limited mainly by', o: ['progressive loss of usable energy at each transfer', 'shortage of decomposers', 'lack of sunlight at higher levels', 'competition among producers'], a: 0, e: 'Only a small fraction of energy passes upward, so chains stay short.', d: 0.72 },
      { q: 'In a food chain grass → grasshopper → frog → snake, the snake occupies which trophic level?', o: ['Fourth', 'Second', 'Third', 'First'], a: 0, e: 'Counting from the producer, the snake is the fourth level.', d: 0.60 }
    ]
  }
];

/** Target blueprint the generator tries to hold constant across every variant. */
export const BLUEPRINT = {
  examName: 'NEET 2026 — Prototype',
  syllabus: ['Class 11', 'Class 12'],
  subjectSplit: { Physics: 25, Chemistry: 25, Biology: 50 },
  difficultySplit: { Easy: 20, Medium: 60, Hard: 20 }
};

export const BANK_STATS = {
  concepts: CONCEPTS.length,
  formulations: CONCEPTS.reduce((n, c) => n + c.forms.length, 0),
  subjects: [...new Set(CONCEPTS.map((c) => c.subject))],
  topics: [...new Set(CONCEPTS.map((c) => c.topic))].length
};
