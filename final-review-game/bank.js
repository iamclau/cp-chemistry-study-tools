// CP Chemistry Semester 1 review game — question bank
// C(unit, tier 1–5, clue, answer, work lines, figure, class slide, source)
// Work lines use a small equation syntax drawn as Word-style equations:
//   \frac{a}{b} stacked fraction · ^{…} superscript · _{…} subscript · "text" upright text/units
//   a line that starts with ~ is a plain sentence.
const BANK = [];
function C(u, t, q, a, w, img, s, src, ai){ BANK.push({u, t, q, a, w: w || [], img: img || "", s: s || "", src: src || "", ai: ai || ""}); }
const SG1 = "Unit 1 Exam Study Guide", SG2 = "Unit 2 Exam Study Guide", WB2 = "Unit 2 Whiteboard Practice",
      SG3 = "Unit 3 Exam Study Guide", Q3 = "Unit 3 Quiz 1 Study Guide", SG4 = "Unit 4 Exam Study Guide",
      Q41 = "Unit 4 Quiz 1 Study Guide", Q42 = "Unit 4 Quiz 2 Study Guide", SG5 = "Unit 5 Exam Study Guide",
      Q51 = "Unit 5 Quiz 1 Study Guide", FSG = "Semester 1 Final Study Guide", D6 = "Unit 6 slides";

// ================= UNIT 1 · MEASUREMENT =================
C(1,1,"What is the class base unit for mass?","gram (g)",["~Base units: meter (m), gram (g), second (s), liter (L)."],"","u1s3-08",SG1);
C(1,1,"What power of ten does the prefix micro (μ) stand for?","10^{−6}",["\"1 μm\" = 10^{−6} \" m\""],"","u1s3-09",SG1);
C(1,1,"Write 6.72 × 10⁵ in ordinary notation.","672,000",["6.72 × 10^{5} → \"move the decimal 5 places right\" → 672,000"],"","u1s3-12",SG1);
C(1,1,"Convert 4.80 km to meters.","4.80 × 10^{3} m",["4.80 \" km\" × \\frac{1000 \" m\"}{1 \" km\"} = 4800 \" m\""],"","u1s3-40",SG1);
C(1,1,"Precision describes how close repeated measurements are to ____.","each other",["~Accuracy: close to the accepted value.","~Precision: close to each other."],"","u1s3-31",SG1);
C(1,1,"Order from smallest to largest: cm, nm, mm, µm.","nm < µm < mm < cm",["10^{−9} < 10^{−6} < 10^{−3} < 10^{−2}"],"","u1s3-09",SG1);
C(1,2,"How many significant figures are in 0.0056300 g?","5",["0.00\"<u>56300</u>\" → 5 \" sig figs\"","~Leading zeros never count; trailing zeros after a decimal do."],"","u1s3-29",SG1);
C(1,2,"How many significant figures are in 50000. L?","5",["~The decimal point makes every zero significant."],"","u1s3-29",SG1);
C(1,2,"Write 0.000450 g in scientific notation with 3 significant figures.","4.50 × 10^{−4} g",["0.000450 → 4.50 × 10^{−4} \" g\""],"","u1s3-13",SG1);
C(1,2,"Convert 0.0620 m to millimeters.","62.0 mm",["0.0620 \" m\" × \\frac{1000 \" mm\"}{1 \" m\"} = 62.0 \" mm\""],"","u1s3-40",SG1);
C(1,2,"Convert 78 °C to kelvin.","351 K",["K = °\"C\" + 273","K = 78 + 273 = 351 \" K\""],"","u1s3-41",SG1);
C(1,2,"Round 745.810 dm to three significant figures.","746 dm",["74\"<u>5</u>\".810 → 746 \" dm\""],"","u1s3-29",SG1);
C(1,3,"Measurements: 12.10 g, 12.11 g, 12.10 g. Accepted mass: 15.00 g. Accurate? Precise?","Precise, not accurate",["~Values agree with each other (precise) but are far from 15.00 g (not accurate)."],"","u1s3-31",SG1);
C(1,3,"The ruler is marked every 0.1 cm. Record the length of the bar.","3.47 cm",["~Certain: 3.4 cm. Estimate one more digit: 3.47 cm (3.46–3.48 accepted)."],"figs/ruler_347.svg","u1s3-24",SG1);
C(1,3,"This 50 mL cylinder is marked every 1 mL. Record the volume.","22.4 mL",["~Read the bottom of the meniscus; estimate the tenths."],"figs/cyl_50.svg","u1s3-21",SG1);
C(1,3,"This 10 mL cylinder is marked every 0.1 mL. Record the volume.","6.37 mL",["~0.1 mL marks → estimate the hundredths (6.36–6.38 accepted)."],"figs/cyl_10.svg","u1s3-21",SG1);
C(1,3,"Add and round correctly: 12.45 g + 3.2 g + 0.678 g","16.3 g",["12.45 + 3.2 + 0.678 = 16.328","\"fewest decimal places: 1\" → 16.3 \" g\""],"","u1s3-36",SG1);
C(1,3,"Multiply and round correctly: 4.25 cm × 2.1 cm","8.9 cm^{2}",["4.25 × 2.1 = 8.925","\"fewest sig figs: 2\" → 8.9 \" cm\"^{2}"],"","u1s3-35",SG1);
C(1,4,"Accepted value 80.0 °C. Measured value 84.0 °C. Find the signed percent error.","+5.00%",["\"% error\" = \\frac{\"experimental\" − \"accepted\"}{\"accepted\"} × 100","= \\frac{84.0 − 80.0}{80.0} × 100 = +5.00%"],"","u1s3-16",SG1);
C(1,4,"Accepted boiling point 78.80 °C. Measured 76.50 °C. Signed percent error? High or low?","−2.92%, low",["\"% error\" = \\frac{76.50 − 78.80}{78.80} × 100 = −2.92%","~Negative → the measurement is below the accepted value."],"","u1s3-16",SG1);
C(1,4,"A liquid has a mass of 36.0 g and a density of 1.20 g/mL. Find its volume.","30.0 mL",["V = \\frac{m}{D}","V = \\frac{36.0 \" g\"}{1.20 \" g/mL\"} = 30.0 \" mL\""],"","u1s3-16",SG1);
C(1,4,"A solid has a density of 18.2 g/mL and a volume of 7.80 mL. Find its mass.","142 g",["m = D × V","m = (18.2 \" g/mL\")(7.80 \" mL\") = 141.96 → 142 \" g\""],"","u1s3-16",SG1);
C(1,4,"Convert 2.35 × 10⁶ ng to milligrams.","2.35 mg",["2.35 × 10^{6} \" ng\" × \\frac{1 \" mg\"}{10^{6} \" ng\"} = 2.35 \" mg\""],"","u1s3-40",SG1);
C(1,4,"Convert 6.20 km to centimeters.","6.20 × 10^{5} cm",["6.20 \" km\" × \\frac{1000 \" m\"}{1 \" km\"} × \\frac{100 \" cm\"}{1 \" m\"} = 6.20 × 10^{5} \" cm\""],"","u1s3-40",SG1);
C(1,5,"Convert 34.0 m/s to cm/h.","1.22 × 10^{7} cm/h",["\\frac{34.0 \" m\"}{\" s\"} × \\frac{100 \" cm\"}{1 \" m\"} × \\frac{60 \" s\"}{1 \" min\"} × \\frac{60 \" min\"}{1 \" h\"} = 1.22 × 10^{7} \\frac{\" cm\"}{\" h\"}"],"","u1s3-40",SG1);
C(1,5,"A metal cube is 3.50 cm on each edge and has a mass of 83.76 g. Find its density.","1.95 g/cm^{3}",["V = (3.50 \" cm\")^{3} = 42.875 \" cm\"^{3}","D = \\frac{m}{V} = \\frac{83.76 \" g\"}{42.875 \" cm\"^{3}} = 1.95 \" g/cm\"^{3}"],"","u1s3-16",SG1);
C(1,5,"A 50.0 g sample cools and shrinks from 25.0 mL to 23.5 mL. Density before and after?","2.00 → 2.13 g/mL (increased)",["D_{\"before\"} = \\frac{50.0 \" g\"}{25.0 \" mL\"} = 2.00 \" g/mL\"","D_{\"after\"} = \\frac{50.0 \" g\"}{23.5 \" mL\"} = 2.13 \" g/mL\""],"","u1s3-17",SG1);
C(1,5,"Convert 199 dL to nL.","1.99 × 10^{10} nL",["199 \" dL\" × \\frac{1 \" L\"}{10 \" dL\"} × \\frac{10^{9} \" nL\"}{1 \" L\"} = 1.99 × 10^{10} \" nL\""],"","u1s3-40",SG1);
C(1,5,"Balance A: 12.1163, 12.0932, 12.1088 g. Balance B: 12.1324, 12.1355, 12.1341 g. Accepted: 12.1036 g. More precise? More accurate?","B more precise; A more accurate",["\"mean A\" = 12.1061 \" g\"   \"mean B\" = 12.1340 \" g\"","~B's values are closer together. A's mean is closer to 12.1036 g."],"","u1s3-31",SG1);
C(1,5,"Convert 1.50 m/s to cm/min.","9.00 × 10^{3} cm/min",["\\frac{1.50 \" m\"}{\" s\"} × \\frac{100 \" cm\"}{1 \" m\"} × \\frac{60 \" s\"}{1 \" min\"} = 9.00 × 10^{3} \\frac{\" cm\"}{\" min\"}"],"","u1s3-40",SG1);

// ================= UNIT 2 · ENERGY & MATTER =================
C(2,1,"What is the change of state from a solid directly to a gas?","Sublimation",["~Solid → gas: sublimation. Gas → solid: deposition."],"","u2-03",SG2);
C(2,1,"A sports drink looks the same throughout. Classify it.","Homogeneous mixture",[],"","u2-16",SG2);
C(2,1,"Is an iron nail rusting a physical or chemical change?","Chemical",["~A new substance forms: iron oxide."],"","u2-23",SG2);
C(2,1,"Temperature measures the average ____ energy of particles.","Kinetic",[],"","u2-33",SG2);
C(2,1,"Give the symbols for sodium and gold.","Na, Au",["\"sodium\" → \"Na\"   \"gold\" → \"Au\""],"","u2-25",SG2);
C(2,1,"In which state are particles far apart, moving fast and randomly, filling their container?","Gas",[],"","u2-02",SG2);
C(2,2,"Which box shows a compound?","B",["~Every particle is the same two different atoms bonded together."],"figs/particles.svg","u2-13",SG2);
C(2,2,"Which box shows a mixture of two elements?","C",["~Two kinds of single atoms, not bonded. (A = element, B = compound, D = mixture of a compound and an element.)"],"figs/particles.svg","u2-13",SG2);
C(2,2,"Is density intensive or extensive?","Intensive",["~It does not depend on the amount of matter."],"","u2-24",SG2);
C(2,2,"A chemical cold pack absorbs heat from its surroundings. Exothermic or endothermic?","Endothermic",[],"","u2-37",SG2);
C(2,2,"Convert 25 °C to kelvin.","298 K",["K = °\"C\" + 273 = 25 + 273 = 298 \" K\""],"","u2-33",SG2);
C(2,2,"Two objects at different temperatures touch. Which way does heat flow? When does it stop?","Warmer → cooler, until equal temperature",["~Flow stops at thermal equilibrium."],"","u2-35",SG2);
C(2,3,"Which letters on the heating curve are changes of state? Name them.","B = melting, D = boiling",["~Flat segments: temperature holds steady while the state changes."],"figs/heating.svg","u2-03",SG2);
C(2,3,"How many joules are in 525 cal?","2.20 × 10^{3} J",["525 \" cal\" × \\frac{4.184 \" J\"}{1 \" cal\"} = 2.20 × 10^{3} \" J\""],"","u2-41",SG2);
C(2,3,"A snack has 250 Cal. How much is this in kilojoules?","1.05 × 10^{3} kJ",["250 \" Cal\" × \\frac{4.184 \" kJ\"}{1 \" Cal\"} = 1.05 × 10^{3} \" kJ\""],"","u2-42",SG2);
C(2,3,"A sample cools from 80 °C to 30 °C. Is q positive or negative?","Negative",["ΔT = 30 − 80 = −50 °\"C\" → q < 0","~The sample loses thermal energy."],"","u2-47",SG2);
C(2,3,"Equal masses of water (4.184 J/g°C) and gold (0.129 J/g°C) absorb the same heat. Which warms more?","Gold",["ΔT = \\frac{q}{mc} → \"smaller \" c → \"larger \" ΔT"],"","u2-44",SG2);
C(2,3,"Convert 3.25 kcal to joules.","1.36 × 10^{4} J",["3.25 \" kcal\" × \\frac{1000 \" cal\"}{1 \" kcal\"} × \\frac{4.184 \" J\"}{1 \" cal\"} = 1.36 × 10^{4} \" J\""],"","u2-41",SG2);
C(2,4,"How much heat does 50.0 g of water absorb warming from 20.0 °C to 30.0 °C? (c = 4.184 J/g°C)","2.09 × 10^{3} J",["q = mcΔT","q = (50.0 \" g\")(4.184 \\frac{\" J\"}{\" g°C\"})(10.0 °\"C\") = 2.09 × 10^{3} \" J\""],"","u2-47",SG2);
C(2,4,"A snack has 18 g carbohydrate, 5 g protein, 9 g fat. How many Calories? (4, 4, 9 Cal/g)","173 Cal",["18(4) + 5(4) + 9(9) = 72 + 20 + 81 = 173 \" Cal\""],"","u2-42",SG2);
C(2,4,"Convert 68.0 °F to °C. Use °C = (°F − 32) ÷ 1.8.","20.0 °C",["°\"C\" = \\frac{68.0 − 32}{1.8} = 20.0 °\"C\""],"","u2-33",SG2);
C(2,4,"A 65.0 g piece of aluminum warms from 22.0 °C to 95.0 °C (c = 0.897 J/g°C). Find q.","+4.26 × 10^{3} J",["q = mcΔT","q = (65.0 \" g\")(0.897 \\frac{\" J\"}{\" g°C\"})(73.0 °\"C\") = +4.26 × 10^{3} \" J\""],"","u2-47",WB2);
C(2,4,"A sealed flask holds 125.0 g of solution. A 3.50 g tablet drops in and makes 1.20 g of gas that fills an attached balloon. Total mass of the system?","128.5 g",["125.0 \" g\" + 3.50 \" g\" = 128.5 \" g\"","~Sealed system: matter is conserved."],"","u1s1-08",WB2);
C(2,4,"Evaporating 80.0 g of clear saltwater leaves 12.0 g of salt. Mass percent salt?","15.0%",["\"mass %\" = \\frac{12.0 \" g\"}{80.0 \" g\"} × 100 = 15.0%"],"","u2-16",WB2);
C(2,5,"250.0 g of water warms from 22.0 °C to 78.0 °C. Find q in kJ and its sign.","+58.6 kJ",["q = (250.0 \" g\")(4.184 \\frac{\" J\"}{\" g°C\"})(56.0 °\"C\") = 58,576 \" J\"","58,576 \" J\" × \\frac{1 \" kJ\"}{1000 \" J\"} = +58.6 \" kJ\""],"","u2-47",SG2);
C(2,5,"A 100.0 g metal absorbs 1.46 × 10³ J and warms from 25.0 °C to 65.0 °C. Find its specific heat.","0.365 J/g°C",["c = \\frac{q}{mΔT}","c = \\frac{1.46 × 10^{3} \" J\"}{(100.0 \" g\")(40.0 °\"C\")} = 0.365 \\frac{\" J\"}{\" g°C\"}"],"","u2-47",SG2);
C(2,5,"A 42.5 g metal absorbs 1.18 kJ, warming from 24.0 °C to 63.0 °C. Copper (0.385), iron (0.449), aluminum (0.897) or silicon (0.712 J/g°C)?","Silicon",["c = \\frac{q}{mΔT} = \\frac{1180 \" J\"}{(42.5 \" g\")(39.0 °\"C\")} = 0.712 \\frac{\" J\"}{\" g°C\"}"],"","u2-44",WB2);
C(2,5,"Water cools from 88.0 °C to 24.0 °C, releasing 12.0 kJ. Mass of the water?","44.8 g",["m = \\frac{q}{cΔT}","m = \\frac{−12,000 \" J\"}{(4.184 \\frac{\" J\"}{\" g°C\"})(−64.0 °\"C\")} = 44.8 \" g\""],"","u2-47",WB2);
C(2,5,"25.0 g of copper (c = 0.385 J/g°C) at 20.0 °C absorbs 1.50 kJ. Final temperature?","176 °C",["ΔT = \\frac{q}{mc} = \\frac{1500 \" J\"}{(25.0 \" g\")(0.385 \\frac{\" J\"}{\" g°C\"})} = 156 °\"C\"","T_{f} = 20.0 + 156 = 176 °\"C\""],"","u2-47",WB2);
C(2,5,"100.0 g of water at 80.0 °C mixes with 250.0 g of water at 20.0 °C. Final temperature?","37.1 °C",["q_{\"hot\"} + q_{\"cold\"} = 0","100.0(T_{f} − 80.0) + 250.0(T_{f} − 20.0) = 0","350 T_{f} = 13,000 → T_{f} = 37.1 °\"C\""],"","u2-35",WB2);

// ================= UNIT 3 · ATOMS & ELEMENTS =================
C(3,1,"Which subatomic particle is negative and outside the nucleus?","Electron",[],"","u3s2-01",SG3);
C(3,1,"What is a horizontal row of the periodic table called?","Period",["~Row = period. Column = group."],"","u3s3-04",SG3);
C(3,1,"What are the group 17 elements called?","Halogens",[],"","u4s3-18",SG3);
C(3,1,"What determines the identity of an element?","Number of protons",["~Atomic number Z = number of protons."],"","u3s2-07",SG3);
C(3,1,"How is the modern periodic table arranged?","By increasing atomic number",[],"","u3s3-04",SG3);
C(3,1,"Name the elements Sn and Hg.","Tin, mercury",[],"","u2-25",SG3);
C(3,2,"How many neutrons are in one atom of potassium-41?","22",["n = A − Z = 41 − 19 = 22"],"","u3s2-07",SG3);
C(3,2,"An ion has 13 protons and 10 electrons. Write its symbol.","Al^{3+}",["Z = 13 → \"Al\"   \"charge\" = 13 − 10 = 3+"],"","u3s2-08",SG3);
C(3,2,"Classify antimony (Sb): metal, nonmetal or metalloid?","Metalloid",["~Sb sits on the staircase line."],"","u3s3-07",SG3);
C(3,2,"Which pair is most alike: Li and Be, Na and Cl, or Li and K?","Li and K",["~Same group (group 1) → similar properties."],"","u3s3-08",SG3);
C(3,2,"Two isotopes of the same element have different numbers of ____.","Neutrons",[],"","u3s2-11",SG3);
C(3,2,"Mendeleev left gaps for undiscovered elements. Name one that was found later.","Gallium or germanium",[],"","u4s3-02",SG3);
C(3,3,"How many protons, neutrons and electrons are in this ion?","30 p⁺, 35 n⁰, 28 e⁻",["n = 65 − 30 = 35","e^{−} = 30 − 2 = 28"],"figs/nuc_zn.svg","u3s2-08",SG3);
C(3,3,"How many protons, neutrons and electrons are in this ion?","34 p⁺, 46 n⁰, 36 e⁻",["n = 80 − 34 = 46","e^{−} = 34 + 2 = 36"],"figs/nuc_se.svg","u3s2-08",SG3);
C(3,3,"How many protons, neutrons and electrons are in this ion?","13 p⁺, 14 n⁰, 10 e⁻",["n = 27 − 13 = 14","e^{−} = 13 − 3 = 10"],"figs/nuc_al.svg","u3s2-08",Q3);
C(3,3,"Give the period and group of iron (Fe).","Period 4, group 8",[],"","u3s3-05",SG3);
C(3,3,"Most alpha particles passed straight through Rutherford's gold foil. What did that show?","The atom is mostly empty space",["~The few that bounced back hit a small, dense, positive nucleus."],"","u3s1-11",SG3);
C(3,3,"Write the symbol for 35 protons, 46 neutrons and 36 electrons.","^{81}Br^{−}",["Z = 35 → \"Br\"   A = 35 + 46 = 81   \"charge\" = 35 − 36 = 1−"],"","u3s2-08",SG3);
C(3,4,"An element is 72% mass number 85 and 28% mass number 87. Average atomic mass?","85.6 amu",["(0.72)(85) + (0.28)(87) = 61.2 + 24.4 = 85.6 \" amu\""],"","u3s2-14",SG3);
C(3,4,"X-107: 106.9051 amu, 51.84%. X-109: 108.9048 amu, 48.16%. Average atomic mass? Name X.","107.87 amu, silver",["(106.9051)(0.5184) + (108.9048)(0.4816)","= 55.420 + 52.449 = 107.87 \" amu\" → \"Ag\""],"","u3s2-14",Q3);
C(3,4,"Boron-10 (10.0129 amu) is 19.90% of boron. The rest is boron-11 (11.0093 amu). Average atomic mass?","10.81 amu",["100 − 19.90 = 80.10%","(10.0129)(0.1990) + (11.0093)(0.8010) = 10.81 \" amu\""],"","u3s2-14",SG3);
C(3,4,"Sb-121: 120.9038 amu, 57.21%. Sb-123: 122.9042 amu, 42.79%. Average atomic mass?","121.76 amu",["(120.9038)(0.5721) + (122.9042)(0.4279)","= 69.169 + 52.591 = 121.76 \" amu\""],"","u3s2-14",Q3);
C(3,4,"An ion in period 5, group 1 has 48 neutrons and a 1+ charge. Symbol? Electrons?","^{85}Rb^{+}, 36 e⁻",["\"Rb: \" Z = 37   A = 37 + 48 = 85","e^{−} = 37 − 1 = 36"],"","u3s2-08",Q3);
C(3,5,"Lighter isotope: 34.9689 amu. Heavier: 36.9659 amu. Average atomic mass? Name Element Z.","35.45 amu, chlorine",["(34.9689)(0.7576) + (36.9659)(0.2424)","= 26.492 + 8.961 = 35.45 \" amu\" → \"Cl\""],"figs/ms_cl.svg","u3s2-14",SG3);
C(3,5,"Isotope masses: 23.9850, 24.9858 and 25.9826 amu. Average atomic mass? Name Element X.","24.31 amu, magnesium",["(23.9850)(0.7899) + (24.9858)(0.1000) + (25.9826)(0.1101)","= 18.946 + 2.499 + 2.861 = 24.31 \" amu\" → \"Mg\""],"figs/ms_mg.svg","u3s2-14",SG3);
C(3,5,"K-39: 38.9637 amu, 93.26%. K-40: 39.9640 amu, 0.01%. The rest is K-41: 40.9618 amu. Average atomic mass?","39.10 amu",["\"K-41\": 100 − 93.26 − 0.01 = 6.73%","(38.9637)(0.9326) + (39.9640)(0.0001) + (40.9618)(0.0673)","= 36.338 + 0.004 + 2.757 = 39.10 \" amu\""],"","u3s2-14",Q3);
C(3,5,"A bromine-81 atom gains one electron. Symbol? Protons, neutrons, electrons?","^{81}Br^{−}: 35 p⁺, 46 n⁰, 36 e⁻",["n = 81 − 35 = 46   e^{−} = 35 + 1 = 36"],"","u3s2-11",SG3);
C(3,5,"An ion has 15 protons, 16 neutrons and 18 electrons. Symbol? Metal, nonmetal or metalloid?","^{31}P^{3−}, nonmetal",["Z = 15 → \"P\"   A = 15 + 16 = 31   \"charge\" = 15 − 18 = 3−"],"","u3s3-07",SG3);

// ================= UNIT 4 · ELECTRONS & TRENDS =================
C(4,1,"What is the distance from one wave crest to the next?","Wavelength (λ)",[],"","u4s1-07",SG4);
C(4,1,"Which color of visible light has the highest frequency?","Violet",["~Shortest wavelength → highest frequency."],"","u4s1-17",SG4);
C(4,1,"What shape is a p orbital?","Dumbbell",["~s = sphere, p = dumbbell, d = cloverleaf."],"","u4s2-27",SG4);
C(4,1,"An electron returns to its ground state. Does the atom absorb or release energy?","Releases energy (light)",[],"","u4s2-09",SG4);
C(4,1,"Who arranged the periodic table by increasing atomic number?","Henry Moseley",["~Mendeleev used atomic mass."],"","u4s3-03",SG4);
C(4,1,"Name the seven diatomic elements.","H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂",[],"","u4s3-26",SG4);
C(4,2,"How many electrons can a d sublevel hold?","10",["5 \" orbitals\" × 2 \" e\"^{−} = 10"],"","u4s2-18",Q42);
C(4,2,"Which sublevels exist when n = 3?","3s, 3p, 3d",["n = 3 → l = 0, 1, 2 → s, p, d"],"","u4s2-17",Q42);
C(4,2,"Write the electron configuration of oxygen.","1s^{2} 2s^{2} 2p^{4}",["2 + 2 + 4 = 8 \" e\"^{−}"],"","u4s2-29",Q42);
C(4,2,"Which element's configuration ends in 3p⁴?","Sulfur",["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4} → 16 \" e\"^{−}"],"","u4s2-29",SG4);
C(4,2,"How many unpaired electrons does nitrogen have? Which rule explains it?","3; Hund's rule",["~Equal-energy orbitals fill singly before any pair up."],"figs/orb_n.svg","u4s2-38",Q42);
C(4,2,"Alkali metals: which group, and what ion charge?","Group 1; 1+",[],"","u5s1-03",SG4);
C(4,3,"Rank the helium lines from lowest to highest energy.","D < C < B < A",["E = \\frac{hc}{λ} → \"longer \" λ \" = lower \" E","668 > 588 > 502 > 447 \" nm\""],"figs/he_spectrum.svg","u4s2-11",SG4);
C(4,3,"Which element has this orbital diagram?","Silicon",["2 + 2 + 6 + 2 + 2 = 14 \" e\"^{−}"],"figs/orb_si.svg","u4s2-37",SG4);
C(4,3,"Ground state or excited state? Which element?","Excited aluminum",["\"shown: \" 1s^{2} 2s^{2} 2p^{6} 3s^{1} 3p^{2}","\"ground: \" 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{1}"],"figs/orb_al_ex.svg","u4s2-34",SG4);
C(4,3,"Write the noble gas configuration of iron.","[Ar] 4s^{2} 3d^{6}",["26 − 18 = 8 \" electrons after Ar\""],"","u4s2-31",Q42);
C(4,3,"Which element has the configuration [Kr] 5s² 4d²?","Zirconium",["36 + 2 + 2 = 40 \" e\"^{−} → \"Zr\""],"","u4s2-31",Q42);
C(4,3,"How many unpaired electrons does iron have?","4",["\"3d\"^{6}: \"5 singles, then the 6th pairs\" → 4 \" unpaired\""],"figs/orb_fe.svg","u4s2-37",Q42);
C(4,4,"Find the frequency of 650 nm red light.","4.61 × 10^{14} Hz",["650 \" nm\" × \\frac{10^{−9} \" m\"}{1 \" nm\"} = 6.50 × 10^{−7} \" m\"","f = \\frac{c}{λ} = \\frac{2.998 × 10^{8} \" m/s\"}{6.50 × 10^{−7} \" m\"} = 4.61 × 10^{14} \" Hz\""],"","u4s1-21",Q41);
C(4,4,"A radio station broadcasts at 98.7 MHz. Find the wavelength in meters.","3.04 m",["λ = \\frac{c}{f} = \\frac{2.998 × 10^{8} \" m/s\"}{9.87 × 10^{7} \" Hz\"} = 3.04 \" m\""],"","u4s1-21",Q41);
C(4,4,"Find the energy of one photon of 450 nm blue light.","4.41 × 10^{−19} J",["E = \\frac{hc}{λ} = \\frac{(6.626 × 10^{−34} \" J·s\")(2.998 × 10^{8} \" m/s\")}{4.50 × 10^{−7} \" m\"} = 4.41 × 10^{−19} \" J\""],"","u4s2-08",Q41);
C(4,4,"A photon has a frequency of 7.20 × 10¹⁴ Hz. Find its energy.","4.77 × 10^{−19} J",["E = hf = (6.626 × 10^{−34} \" J·s\")(7.20 × 10^{14} \" s\"^{−1}) = 4.77 × 10^{−19} \" J\""],"","u4s2-08",Q41);
C(4,4,"Order by increasing radius: K, S, S²⁻, Al³⁺","Al^{3+} < S < S^{2−} < K",["~Al³⁺ lost its whole n = 3 level. S²⁻ gained electrons. K has 4 levels."],"","u4s3-49",SG4);
C(4,4,"Why is there a huge jump between magnesium's 2nd and 3rd ionization energies? What ion does Mg form?","Mg^{2+}",["~After 2 electrons, Mg²⁺ has neon's configuration; the 3rd electron comes from the full inner n = 2 level."],"figs/ie_mg.svg","u4s3-36",SG4);
C(4,4,"Order by increasing electronegativity: O, Ca, Cs, P","Cs < Ca < P < O",["~Electronegativity increases up and to the right."],"","u4s3-43",SG4);
C(4,5,"A hydrogen electron drops from n = 3 to n = 2. Photon energy? Wavelength? Color?","3.03 × 10^{−19} J, 656 nm, red",["ΔE = (−2.42 × 10^{−19}) − (−5.45 × 10^{−19}) = 3.03 × 10^{−19} \" J\"","λ = \\frac{hc}{ΔE} = \\frac{(6.626 × 10^{−34})(2.998 × 10^{8})}{3.03 × 10^{−19}} = 6.56 × 10^{−7} \" m\" = 656 \" nm\""],"figs/h_levels.svg","u4s2-11",Q41);
C(4,5,"A photon has an energy of 3.80 × 10⁻¹⁹ J. Wavelength in nm? Color?","523 nm, green",["λ = \\frac{hc}{E} = \\frac{(6.626 × 10^{−34} \" J·s\")(2.998 × 10^{8} \" m/s\")}{3.80 × 10^{−19} \" J\"} = 5.23 × 10^{−7} \" m\"","5.23 × 10^{−7} \" m\" = 523 \" nm\" → \"green\""],"","u4s1-17",Q41);
C(4,5,"Find the energy of one photon from line B (502 nm).","3.96 × 10^{−19} J",["E = \\frac{hc}{λ} = \\frac{(6.626 × 10^{−34} \" J·s\")(2.998 × 10^{8} \" m/s\")}{5.02 × 10^{−7} \" m\"} = 3.96 × 10^{−19} \" J\""],"figs/he_spectrum.svg","u4s2-08",SG4);
C(4,5,"IE₁ = 578, IE₂ = 1817, IE₃ = 2745, IE₄ = 11,577 kJ/mol. Which group?","Group 13",["~The big jump comes after the 3rd electron → 3 valence electrons (aluminum)."],"","u4s3-36",SG4);
C(4,5,"Write the full configuration of Se²⁻. Which noble gas matches?","1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6} 4s^{2} 3d^{10} 4p^{6} = [Kr]",["34 + 2 = 36 \" e\"^{−} = \"krypton\""],"","u4s2-32",SG4);
C(4,5,"Order by increasing radius: O²⁻, F⁻, Na⁺, Mg²⁺ (each has 10 electrons).","Mg^{2+} < Na^{+} < F^{−} < O^{2−}",["\"protons: \" 12 > 11 > 9 > 8","~More protons pull the same 10 electrons in tighter."],"","u4s3-49",SG4);
C(4,5,"A hydrogen electron jumps from n = 2 to n = 4. Energy of the photon absorbed? Frequency?","4.09 × 10^{−19} J, 6.17 × 10^{14} Hz",["ΔE = (−1.36 × 10^{−19}) − (−5.45 × 10^{−19}) = 4.09 × 10^{−19} \" J\"","f = \\frac{E}{h} = \\frac{4.09 × 10^{−19} \" J\"}{6.626 × 10^{−34} \" J·s\"} = 6.17 × 10^{14} \" Hz\""],"figs/h_levels.svg","u4s2-11",Q41);

// ================= UNIT 5 · BONDING =================
C(5,1,"What ion does bromine form?","Br^{−}",["~Group 17: 7 valence electrons → gains 1."],"","u5s1-03",SG5);
C(5,1,"In which type of bond are electrons shared equally?","Nonpolar covalent",["ΔEN = 0.0 – 0.3"],"","u5s1-10",SG5);
C(5,1,"Lithium and oxygen form an ionic compound. Which ions?","Li^{+} and O^{2−}",["\"Li\" (\"group 1\") → \"Li\"^{+}   \"O\" (\"group 16\") → \"O\"^{2−} → \"Li₂O\""],"","u5s1-03",SG5);
C(5,1,"Which is polar: SiCl₄, SCl₂, BCl₃ or SiH₄?","SCl₂",["~Bent (2 lone pairs on S); the others are symmetric."],"figs/lw_scl2.svg","u5s3-07",SG5);
C(5,1,"How many valence electrons are in HCN?","10",["1 + 4 + 5 = 10"],"figs/lw_hcn.svg","u5s2-12",Q51);
C(5,1,"In an ionic bond, electrons are ____.","Transferred",["ΔEN ≥ 1.8"],"","u5s1-10",SG5);
C(5,2,"Electron geometry and molecular shape of H₂O?","Tetrahedral; bent",["\"4 domains\" = 2 \" bonds\" + 2 \" lone pairs\""],"figs/lw_h2o.svg","u5s2-21",SG5);
C(5,2,"Cs = 0.7, Cl = 3.0. ΔEN and bond type?","2.3, ionic",["ΔEN = 3.0 − 0.7 = 2.3 ≥ 1.8 → \"ionic\""],"","u5s1-10",SG5);
C(5,2,"How many valence electrons are in OF₂?","20",["6 + 2(7) = 20"],"","u5s2-12",Q51);
C(5,2,"How many valence electrons are in [BrO₂]⁻?","20",["7 + 2(6) + 1 = 20"],"","u5s2-12",Q51);
C(5,2,"How many valence electrons are in methanol, CH₃OH?","14",["4 + 4(1) + 6 = 14"],"","u5s2-12",SG5);
C(5,2,"This is supposed to be phosphine, PH₃. What is wrong?","H can only make one bond",["~P goes in the center with 3 single bonds and 1 lone pair (8 valence e⁻)."],"figs/lw_ph3_bad.svg","u5s2-12",SG5);
C(5,3,"Is CO₂ polar or nonpolar? Why?","Nonpolar",["~Linear and symmetric: the two C=O dipoles cancel."],"figs/lw_co2.svg","u5s3-08",SG5);
C(5,3,"Name the electron geometry and molecular shape.","Tetrahedral; trigonal pyramidal",["\"3 bonds\" + 1 \" lone pair\" = 4 \" domains\""],"figs/sh_tripyr.svg","u5s2-26",SG5);
C(5,3,"Name the electron geometry and molecular shape.","Trigonal bipyramidal; seesaw",["\"4 bonds\" + 1 \" lone pair\" = 5 \" domains\""],"figs/sh_seesaw.svg","u5s2-22",SG5);
C(5,3,"Name the electron geometry and molecular shape.","Octahedral; square planar",["\"4 bonds\" + 2 \" lone pairs\" = 6 \" domains\""],"figs/sh_sqplanar.svg","u5s2-23",SG5);
C(5,3,"H₂Se: valence electrons, electron geometry, molecular shape?","8; tetrahedral, bent",["2(1) + 6 = 8","\"2 bonds\" + 2 \" lone pairs\" = 4 \" domains\""],"","u5s2-21",SG5);
C(5,3,"[CO₃]²⁻: valence electrons? How many resonance structures?","24; 3",["4 + 3(6) + 2 = 24","~The double bond can sit on any of the 3 oxygens."],"","u5s2-16",SG5);
C(5,4,"XeF₂: valence electrons, electron geometry, molecular shape, bond angle?","22; trigonal bipyramidal, linear, 180°",["8 + 2(7) = 22","\"2 bonds\" + 3 \" lone pairs\" = 5 \" domains\""],"","u5s2-22",SG5);
C(5,4,"Is BF₃ polar or nonpolar?","Nonpolar",["~Trigonal planar: three equal B–F dipoles cancel."],"figs/lw_bf3.svg","u5s3-07",SG5);
C(5,4,"Is OCl₂ polar or nonpolar?","Polar",["6 + 2(7) = 20 \" ve\"^{−}","~Bent (2 lone pairs on O): the dipoles do not cancel."],"","u5s3-07",SG5);
C(5,4,"CH₃F is tetrahedral. Polar or nonpolar?","Polar",["~The outer atoms are not all the same, so the dipoles do not cancel."],"","u5s3-07",SG5);
C(5,4,"I = 2.5, F = 4.0. Strongest intermolecular force between IF molecules?","Dipole–dipole",["ΔEN = 4.0 − 2.5 = 1.5 → \"polar\"","~No H on N, O or F → no hydrogen bonding."],"","u5s3-12",SG5);
C(5,4,"How many valence electrons are in the cyanide ion?","10",["4 + 5 + 1 = 10"],"figs/lw_cn.svg","u5s2-12",SG5);
C(5,5,"Name the attraction at the dashed line. List every force between these molecules.","Hydrogen bond",["~Forces: London dispersion, dipole–dipole, hydrogen bonding.","~H on O is attracted to the lone pair on N."],"figs/hbond.svg","u5s3-13",SG5);
C(5,5,"List every intermolecular force between two BrF molecules. Which is strongest?","London + dipole–dipole; dipole–dipole",["ΔEN = 4.0 − 2.8 = 1.2 → \"polar, no H\""],"","u5s3-12",SG5);
C(5,5,"[NO]⁺: valence electrons? What bond holds N and O together?","10; triple bond",["5 + 6 − 1 = 10"],"","u5s2-12",SG5);
C(5,5,"SF₄: valence electrons, electron geometry, molecular shape?","34; trigonal bipyramidal, seesaw",["6 + 4(7) = 34","\"4 bonds\" + 1 \" lone pair\" = 5 \" domains\""],"","u5s2-22",FSG);
C(5,5,"Rank from lowest to highest boiling point: H₂O, CH₄, HCl.","CH₄ < HCl < H₂O",["~London < dipole–dipole < hydrogen bonding"],"","u5s3-16",FSG);
C(5,5,"Electron geometry and molecular shape of ClF₃?","Trigonal bipyramidal; T-shaped",["7 + 3(7) = 28 \" ve\"^{−}","\"3 bonds\" + 2 \" lone pairs\" = 5 \" domains\""],"figs/sh_tshape.svg","u5s2-22",SG5);

// ================= UNIT 6 · NAMING & FORMULAS =================
C(6,1,"Name KBr.","Potassium bromide",[],"","u6-36",FSG);
C(6,1,"Which prefix means 4 in a molecular name?","Tetra-",["~mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6"],"","u6-41",D6);
C(6,1,"What is the charge on a sulfide ion?","2−",["\"S\" (\"group 16\") → \"S\"^{2−}"],"","u5s1-03",D6);
C(6,1,"Name CaO.","Calcium oxide",[],"","u6-36",D6);
C(6,1,"Write the formula of the hydroxide ion.","OH^{−}",[],"","u6-32",D6);
C(6,2,"Write the formula for magnesium chloride.","MgCl₂",["\"Mg\"^{2+} + 2 \"Cl\"^{−} → \"MgCl₂\""],"","u6-49",D6);
C(6,2,"Name N₂O₄.","Dinitrogen tetroxide",["\"di = 2, tetra = 4\""],"","u6-43",D6);
C(6,2,"Write the formula for carbon tetrachloride.","CCl₄",[],"","u6-42",FSG);
C(6,2,"Is CO₂ ionic or molecular? Is KBr?","CO₂ molecular; KBr ionic",["~Two nonmetals → molecular. Metal + nonmetal → ionic."],"","u6-48",FSG);
C(6,2,"Name K₂S.","Potassium sulfide",["~No prefixes in ionic names."],"","u6-36",FSG);
C(6,3,"Write the formula for aluminum oxide.","Al₂O₃",["2(+3) + 3(−2) = 0"],"","u6-49",D6);
C(6,3,"Name Fe₂O₃.","Iron(III) oxide",["3(−2) = −6 → \"each Fe is \" +3"],"","u6-38",FSG);
C(6,3,"Name CuCl.","Copper(I) chloride",["\"Cl\"^{−} → \"Cu\"^{+}"],"","u6-38",D6);
C(6,3,"Name N₂O₅.","Dinitrogen pentoxide",["\"di = 2, penta = 5\""],"","u6-43",FSG);
C(6,3,"Write the formula for sulfur trioxide.","SO₃",[],"","u6-43",FSG);
C(6,3,"Name KNO₃.","Potassium nitrate",["\"NO₃\"^{−} = \"nitrate\""],"","u6-32",D6);
C(6,4,"Write the formula for magnesium hydroxide.","Mg(OH)₂",["\"Mg\"^{2+} + 2 \"OH\"^{−}"],"","u6-32",FSG);
C(6,4,"Write the formula for calcium phosphate.","Ca₃(PO₄)₂",["3(+2) + 2(−3) = 0"],"","u6-32",D6);
C(6,4,"Name FeCl₂.","Iron(II) chloride",["2(−1) = −2 → \"Fe is \" +2"],"","u6-38",D6);
C(6,4,"Name PCl₅.","Phosphorus pentachloride",[],"","u6-42",D6);
C(6,4,"Write the formula for diphosphorus pentoxide.","P₂O₅",[],"","u6-43",D6);
C(6,5,"Write the formula for ammonium phosphate.","(NH₄)₃PO₄",["3(+1) + (−3) = 0"],"","u6-32",FSG);
C(6,5,"Write the formula for aluminum sulfate.","Al₂(SO₄)₃",["2(+3) + 3(−2) = 0"],"","u6-49",D6);
C(6,5,"Name Cu(NO₃)₂.","Copper(II) nitrate",["2(−1) = −2 → \"Cu is \" +2"],"","u6-38",D6);
C(6,5,"Name (NH₄)₂CO₃.","Ammonium carbonate",[],"","u6-32",D6);
C(6,5,"Name Fe₂(SO₄)₃.","Iron(III) sulfate",["3(−2) = −6 → \"each Fe is \" +3"],"","u6-38",D6);
C(6,5,"Write the formula for lead(IV) oxide.","PbO₂",["\"Pb\"^{4+} + 2 \"O\"^{2−}"],"","u6-38",D6);

// ================= HARDER STUDY-GUIDE FREE RESPONSE + DRAWN ANSWERS =================
// Unit 1
C(1,3,"Convert 8450. mg to grams. Keep the same precision.","8.450 g",["8450. \" mg\" × \\frac{1 \" g\"}{1000 \" mg\"} = 8.450 \" g\"","~The decimal point makes 8450. four sig figs."],"","u1s3-40",SG1);
C(1,3,"Round 483455.3 ng to three significant figures.","4.83 × 10^{5} ng",["48\"<u>3</u>\"455.3 → 483,000 = 4.83 × 10^{5} \" ng\""],"","u1s3-29",SG1);
C(1,3,"How many sig figs? (a) 7.880 ng (b) 3 × 10⁵ cm (c) 3.800 × 10⁻⁴ km","4, 1, 4",["~Every digit written in scientific notation counts."],"","u1s3-28",SG1);
C(1,3,"Subtract and round correctly: 82.4 g − 3.126 g","79.3 g",["82.4 − 3.126 = 79.274","\"fewest decimal places: 1\" → 79.3 \" g\""],"","u1s3-36",SG1);
C(1,3,"Divide and round correctly: 45.60 mL ÷ 7.0 s","6.5 mL/s",["\\frac{45.60 \" mL\"}{7.0 \" s\"} = 6.514…","\"fewest sig figs: 2\" → 6.5 \" mL/s\""],"","u1s3-35",SG1);
C(1,4,"Write in scientific notation: (a) 7809.0 g with 5 sig figs (b) 630000 g with 2 sig figs","7.8090 × 10^{3} g; 6.3 × 10^{5} g",[],"","u1s3-13",SG1);
C(1,4,"Convert 0.890 km to centimeters with correct sig figs.","8.90 × 10^{4} cm",["0.890 \" km\" × \\frac{1000 \" m\"}{1 \" km\"} × \\frac{100 \" cm\"}{1 \" m\"} = 8.90 × 10^{4} \" cm\""],"","u1s3-40",SG1);
C(1,5,"Mercury has a density of 13.6 g/mL. What is the mass in kilograms of 25.0 mL of mercury?","0.340 kg",["m = D × V = (13.6 \" g/mL\")(25.0 \" mL\") = 340. \" g\"","340. \" g\" × \\frac{1 \" kg\"}{1000 \" g\"} = 0.340 \" kg\""],"","u1s3-16",SG1);
C(1,5,"A 50.0 g mass is measured as 51.5 g. Signed percent error? What does the sign mean?","+3.0%, above the accepted value",["\"% error\" = \\frac{51.5 − 50.0}{50.0} × 100 = +3.0%"],"","u1s3-16",SG1);
// Unit 2
C(2,3,"Classify each: copper wire, distilled water, air, oil-and-vinegar dressing.","Element, compound, homogeneous mixture, heterogeneous mixture",[],"","u2-13",SG2);
C(2,3,"Physical or chemical? Wax melting, a match burning, saltwater evaporating, iron rusting.","Physical, chemical, physical, chemical",["~Chemical changes make new substances (combustion products, iron oxide)."],"","u2-23",SG2);
C(2,4,"Draw particle diagrams of a solid, a liquid and a gas. Describe how the particles move in each.","See drawing",["~Solid: packed in fixed positions, vibrate. Liquid: close but slide past each other. Gas: far apart, fast, random."],"","u2-02",SG2,"afigs/states.svg");
C(2,4,"Water behind a dam falls and turns a generator. Describe the energy changes.","Potential → kinetic → electrical",["~Some energy becomes thermal energy and sound. Total energy stays constant."],"","u2-31",SG2);
C(2,4,"Sketch a heating curve for water from −20 °C to 120 °C. Label each segment.","See drawing",["~Sloped parts: one state warming. Flat parts: melting at 0 °C and boiling at 100 °C."],"","u2-03",SG2,"afigs/heating_ans.svg");
C(2,5,"A reaction releases 3.75 kcal. Convert to cal, J and kJ. What is the sign of q for the reaction?","3.75 × 10^{3} cal = 1.57 × 10^{4} J = 15.7 kJ; q negative",["3.75 \" kcal\" × \\frac{1000 \" cal\"}{1 \" kcal\"} = 3.75 × 10^{3} \" cal\"","3.75 × 10^{3} \" cal\" × \\frac{4.184 \" J\"}{1 \" cal\"} = 1.57 × 10^{4} \" J\" = 15.7 \" kJ\""],"","u2-41",WB2);
C(2,5,"A cold pack starts at 72.0 °F and reaches −4.0 °C. Starting temperature in °C and K? ΔT in °C?","22.2 °C, 295 K; ΔT = −26.2 °C",["°\"C\" = \\frac{72.0 − 32}{1.8} = 22.2 °\"C\"   K = 22.2 + 273 = 295 \" K\"","ΔT = −4.0 − 22.2 = −26.2 °\"C\""],"","u2-33",WB2);
C(2,5,"Trail mix: 18.0 g carbohydrate, 6.0 g protein, 11.0 g fat (4, 4, 9 Cal/g). Total Calories and kJ?","195 Cal = 816 kJ",["18.0(4) + 6.0(4) + 11.0(9) = 72 + 24 + 99 = 195 \" Cal\"","195 \" Cal\" × \\frac{4.184 \" kJ\"}{1 \" Cal\"} = 816 \" kJ\""],"","u2-42",WB2);
// Unit 3
C(3,2,"Name the group of each: K, Mg, Br, Ne, Cu.","Alkali metal, alkaline earth metal, halogen, noble gas, transition metal",[],"","u3s3-08",SG3);
C(3,2,"Classify each as metal, nonmetal or metalloid: barium, phosphorus, antimony, mercury.","Metal, nonmetal, metalloid, metal",[],"","u3s3-07",SG3);
C(3,3,"Give the period and group of sodium, chlorine and calcium.","Na 3/1, Cl 3/17, Ca 4/2",[],"","u3s3-04",SG3);
C(3,3,"A period 4, group 2 ion has 20 neutrons and a 2+ charge. Symbol? Protons? Electrons?","^{40}Ca^{2+}: 20 p⁺, 18 e⁻",["A = 20 + 20 = 40   e^{−} = 20 − 2 = 18"],"","u3s2-08",SG3);
C(3,3,"A neutral arsenic atom has 42 neutrons. Symbol? Electrons? Metal, nonmetal or metalloid?","^{75}As: 33 e⁻, metalloid",["A = 33 + 42 = 75"],"","u3s2-07",SG3);
C(3,4,"Draw a simple model of the atom. Label the three particles with their charges and locations.","See drawing",[],"","u3s2-01",SG3,"afigs/atom.svg");
C(3,4,"Boron-10 is 19.90% of boron; the rest is boron-11. Draw the mass spectrum bar graph.","See drawing",["100 − 19.90 = 80.10%"],"","u3s2-14",SG3,"afigs/m_b.svg");
C(3,4,"Silver: Ag-107 is 51.84%, Ag-109 is 48.16%. Draw the mass spectrum bar graph.","See drawing",[],"","u3s2-14",Q3,"afigs/m_ag.svg");
C(3,5,"Sb-121: 120.9038 amu, 57.21%. Sb-123: 122.9042 amu, 42.79%. Draw the mass spectrum and calculate the average atomic mass.","121.76 amu",["(120.9038)(0.5721) + (122.9042)(0.4279) = 121.76 \" amu\""],"","u3s2-14",Q3,"afigs/m_sb.svg");
C(3,5,"For ¹⁹F⁻: protons, neutrons, electrons, period and group?","9 p⁺, 10 n⁰, 10 e⁻; period 2, group 17",["n = 19 − 9 = 10   e^{−} = 9 + 1 = 10"],"","u3s2-08",Q3);
// Unit 4
C(4,2,"Write the ground-state configuration of beryllium and one possible excited state.","1s^{2} 2s^{2}; excited: 1s^{2} 2s^{1} 2p^{1}",["~Excited: same 4 electrons, one moved up to a higher sublevel."],"","u4s2-34",Q42);
C(4,2,"Krypton does not form an ion. Why?","It already has a full octet",["~Noble gases have 8 valence electrons."],"","u4s3-19",SG4);
C(4,3,"Draw the orbital diagram for phosphorus. How many unpaired electrons?","3 unpaired",["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{3}"],"","u4s2-37",Q42,"afigs/o_p.svg");
C(4,3,"Write the full configurations of Ca²⁺, Cl⁻ and Al³⁺.","Ca^{2+}: 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6}; Cl^{−}: same; Al^{3+}: 1s^{2} 2s^{2} 2p^{6}",["\"Ca\"^{2+}: 20 − 2 = 18   \"Cl\"^{−}: 17 + 1 = 18   \"Al\"^{3+}: 13 − 3 = 10"],"","u4s2-32",Q42);
C(4,3,"Identify: (a) [Ar] 4s² 3d¹⁰ 4p³ (b) 1s² 2s² 2p⁶ 3s² 3p⁵","Arsenic; chlorine",["18 + 2 + 10 + 3 = 33   2 + 2 + 6 + 2 + 5 = 17"],"","u4s2-31",Q42);
C(4,3,"Write the noble gas configuration of iodine.","[Kr] 5s^{2} 4d^{10} 5p^{5}",["53 − 36 = 17 \" electrons after Kr\""],"","u4s2-31",Q42);
C(4,3,"Fill in the valence electrons and ion for Rb, Mg, Al, S and Br.","1, 2, 3, 6, 7 → Rb^{+}, Mg^{2+}, Al^{3+}, S^{2−}, Br^{−}",["~Metals lose valence electrons; nonmetals gain 8 − valence."],"","u4s3-13",SG4);
C(4,4,"Draw the orbital diagram for sulfur. How many unpaired electrons?","2 unpaired",["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4}"],"","u4s2-37",Q42,"afigs/o_s.svg");
C(4,4,"Draw the 4s and 3d orbital diagram for manganese. How many unpaired electrons?","5 unpaired",["\"Mn: \" [\"Ar\"] 4s^{2} 3d^{5}"],"","u4s2-37",SG4,"afigs/o_mn.svg");
C(4,4,"Draw the energy-level diagram for phosphorus: one line per orbital, higher energy higher up.","See drawing",["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{3}"],"","u4s2-38",Q42,"afigs/e_p.svg");
C(4,4,"Draw the arrow for an electron dropping from n = 3 to n = 2. Is a photon absorbed or emitted?","Emitted",["~Down a level = energy released as light."],"figs/h_levels.svg","u4s2-11",Q41,"afigs/h_32.svg");
C(4,4,"Draw the arrow for an electron jumping from n = 2 to n = 4. Is a photon absorbed or emitted?","Absorbed",[],"figs/h_levels.svg","u4s2-11",Q41,"afigs/h_24.svg");
C(4,4,"Neon is 1s² 2s² 2p⁶. Sketch one orbital from each sublevel. Give n, l and the shape.","See drawing",[],"","u4s2-27",SG4,"afigs/shapes.svg");
C(4,4,"Draw a Bohr model of a neon atom.","See drawing",["~2 electrons in the first ring, 8 in the second: a full valence shell."],"","u4s2-09",SG4,"afigs/bohr_ne.svg");
C(4,4,"Which is greater? Radius: Mg or Mg²⁺. IE₁: N or P. EN: Cl or I. Radius: Ca or Br.","Mg, N, Cl, Ca",["~Mg²⁺ lost its n = 3 level; N and Cl are smaller; Ca has fewer protons in the same period."],"","u4s3-27",SG4);
C(4,4,"An X-ray has f = 3.00 × 10¹⁸ Hz. Green light is 550 nm. How many times more energy does the X-ray photon carry?","About 5.5 × 10^{3} times",["E_{\"X\"} = hf = (6.626 × 10^{−34})(3.00 × 10^{18}) = 1.99 × 10^{−15} \" J\"","E_{\"green\"} = \\frac{hc}{λ} = \\frac{(6.626 × 10^{−34})(2.998 × 10^{8})}{5.50 × 10^{−7}} = 3.61 × 10^{−19} \" J\"","\\frac{1.99 × 10^{−15}}{3.61 × 10^{−19}} = 5.5 × 10^{3}"],"","u4s2-08",Q41);
C(4,5,"Draw the energy-level diagram for vanadium. How many unpaired electrons?","3 unpaired",["\"V: \" 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6} 4s^{2} 3d^{3}","~4s sits below 3d."],"","u4s2-38",Q42,"afigs/e_v.svg");
C(4,5,"A radio station broadcasts at 1.011 × 10⁸ Hz. Wavelength? Energy of one photon?","2.965 m; 6.699 × 10^{−26} J",["λ = \\frac{c}{f} = \\frac{2.998 × 10^{8} \" m/s\"}{1.011 × 10^{8} \" Hz\"} = 2.965 \" m\"","E = hf = (6.626 × 10^{−34} \" J·s\")(1.011 × 10^{8} \" Hz\") = 6.699 × 10^{−26} \" J\""],"","u4s1-21",SG4);
C(4,5,"A green laser emits 532 nm light. Frequency? Photon energy? Higher or lower energy than red?","5.64 × 10^{14} Hz; 3.73 × 10^{−19} J; higher",["f = \\frac{2.998 × 10^{8} \" m/s\"}{5.32 × 10^{−7} \" m\"} = 5.64 × 10^{14} \" Hz\"","E = hf = (6.626 × 10^{−34})(5.64 × 10^{14}) = 3.73 × 10^{−19} \" J\""],"","u4s2-08",SG4);
C(4,5,"A helium photon has an energy of 2.97 × 10⁻¹⁹ J. Wavelength in nm? Which line?","669 nm, line D",["λ = \\frac{hc}{E} = \\frac{(6.626 × 10^{−34})(2.998 × 10^{8})}{2.97 × 10^{−19}} = 6.69 × 10^{−7} \" m\" = 669 \" nm\""],"figs/he_spectrum.svg","u4s2-11",SG4);
C(4,5,"Make a bar graph of electronegativity for period 2: Li 0.98, Be 1.57, B 2.04, C 2.55, N 3.04, O 3.44, F 3.98. Explain the trend.","Increases across the period",["~More protons pull on electrons in the same energy level."],"","u4s3-43",SG4,"afigs/en_bars.svg");
C(4,5,"Which has the larger second ionization energy, K or Ca? Why?","K",["~K's 2nd electron comes from the full [Ar] core; Ca's 2nd is still a 4s valence electron."],"","u4s3-31",SG4);
// Unit 5: draw it
C(5,2,"Draw the Lewis structure of N₂.","See drawing: triple bond",["5 + 5 = 10 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_n2.svg");
C(5,3,"Draw the Lewis structure of OF₂.","See drawing",["6 + 2(7) = 20 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_of2.svg");
C(5,3,"Draw the Lewis structure of HCN.","See drawing",["1 + 4 + 5 = 10 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_hcn.svg");
C(5,3,"Draw the Lewis structure of CH₂F₂.","See drawing",["4 + 2(1) + 2(7) = 20 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_ch2f2.svg");
C(5,3,"Draw the Lewis structure of CHCl₃.","See drawing",["4 + 1 + 3(7) = 26 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_chcl3.svg");
C(5,3,"Draw the Lewis structure of methanol, CH₃OH.","See drawing",["4 + 4(1) + 6 = 14 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_ch3oh.svg");
C(5,3,"Draw the Lewis structure of NCl₃.","See drawing",["5 + 3(7) = 26 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_ncl3.svg");
C(5,3,"Draw the Lewis structure of the ammonium ion, [NH₄]⁺.","See drawing",["5 + 4(1) − 1 = 8 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_nh4.svg");
C(5,3,"Draw the Lewis structure of H₂Se. Electron geometry and molecular shape?","Tetrahedral; bent",["2(1) + 6 = 8 \" ve\"^{−}"],"","u5s2-21",SG5,"afigs/l_h2se.svg");
C(5,3,"Draw the Lewis structure of CCl₄. Polar or nonpolar?","Nonpolar",["4 + 4(7) = 32 \" ve\"^{−}","~Symmetric tetrahedral: dipoles cancel."],"","u5s3-09",SG5,"afigs/l_ccl4.svg");
C(5,4,"Draw the Lewis structure of [BrO₂]⁻.","See drawing",["7 + 2(6) + 1 = 20 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_bro2.svg");
C(5,4,"Draw the Lewis structure of [C₂]²⁻.","See drawing: triple bond",["2(4) + 2 = 10 \" ve\"^{−}"],"","u5s2-12",Q51,"afigs/l_c2.svg");
C(5,4,"Draw the Lewis structure of the cyanide ion, [CN]⁻.","See drawing",["4 + 5 + 1 = 10 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_cn.svg");
C(5,4,"Draw the Lewis structure of C₂H₄.","See drawing: C=C double bond",["2(4) + 4(1) = 12 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_c2h4.svg");
C(5,4,"Draw the Lewis structure of PCl₃. Electron geometry and molecular shape?","Tetrahedral; trigonal pyramidal",["5 + 3(7) = 26 \" ve\"^{−}"],"","u5s2-26",FSG,"afigs/l_pcl3.svg");
C(5,4,"Draw the Lewis structure of XeF₂. Electron geometry, molecular shape, bond angle?","Trigonal bipyramidal; linear; 180°",["8 + 2(7) = 22 \" ve\"^{−}"],"","u5s2-22",SG5,"afigs/l_xef2.svg");
C(5,4,"Draw the Lewis structure of COF₂. Molecular shape?","Trigonal planar",["4 + 6 + 2(7) = 24 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_cof2.svg");
C(5,4,"Draw BF₃ with its bond dipoles. Polar or nonpolar?","Nonpolar",["3 + 3(7) = 24 \" ve\"^{−}","~Three equal B–F dipoles cancel."],"","u5s3-07",SG5,"afigs/l_bf3.svg");
C(5,4,"Draw OCl₂ with its bond dipoles. Polar or nonpolar?","Polar",["6 + 2(7) = 20 \" ve\"^{−}","~Bent: the dipoles do not cancel."],"","u5s3-07",SG5,"afigs/l_ocl2.svg");
C(5,4,"Draw CH₃F. Polar or nonpolar?","Polar",["4 + 3(1) + 7 = 14 \" ve\"^{−}","~Different outer atoms: dipoles do not cancel."],"","u5s3-07",SG5,"afigs/l_ch3f.svg");
C(5,4,"Draw two HCl molecules side by side. Show the attraction and label δ+ and δ−.","Dipole–dipole",["~δ+ H of one molecule attracts δ− Cl of the next."],"","u5s3-12",SG5,"afigs/p_hcl.svg");
C(5,5,"Draw all resonance structures of the nitrite ion, [NO₂]⁻.","2 resonance structures",["5 + 2(6) + 1 = 18 \" ve\"^{−}"],"","u5s2-16",Q51,"afigs/l_no2.svg");
C(5,5,"Draw all resonance structures of the formate ion, [HCO₂]⁻.","2 resonance structures",["1 + 4 + 2(6) + 1 = 18 \" ve\"^{−}"],"","u5s2-16",Q51,"afigs/l_hco2.svg");
C(5,5,"Draw all resonance structures of the carbonate ion, [CO₃]²⁻.","3 resonance structures",["4 + 3(6) + 2 = 24 \" ve\"^{−}"],"","u5s2-16",SG5,"afigs/l_co3.svg");
C(5,5,"Draw both resonance structures of SO₂.","2 resonance structures",["6 + 2(6) = 18 \" ve\"^{−}"],"","u5s2-16",SG5,"afigs/l_so2.svg");
C(5,5,"Draw the Lewis structure of SF₄. Electron geometry and molecular shape?","Trigonal bipyramidal; seesaw",["6 + 4(7) = 34 \" ve\"^{−}"],"","u5s2-22",FSG,"afigs/l_sf4.svg");
C(5,5,"Draw the Lewis structure of the nitrosonium ion, [NO]⁺. Every atom needs an octet.","See drawing: triple bond",["5 + 6 − 1 = 10 \" ve\"^{−}"],"","u5s2-12",SG5,"afigs/l_no.svg");
C(5,5,"Draw one NH₃ and one H₂O molecule. Show the attraction and list every force.","Hydrogen bond; London, dipole–dipole, hydrogen bonding",["~δ+ H on O is attracted to the lone pair on δ− N."],"","u5s3-13",SG5,"afigs/p_h2o_nh3.svg");
C(5,5,"Draw two BrF molecules side by side. Show the attraction and list every force.","London + dipole–dipole (strongest: dipole–dipole)",["ΔEN = 4.0 − 2.8 = 1.2 → \"polar, no H\""],"","u5s3-12",SG5,"afigs/p_brf.svg");
// Unit 6
C(6,2,"Write the formula for sulfur hexafluoride.","SF₆",["\"hexa = 6\""],"","u6-41",D6);
C(6,3,"Name SnCl₄.","Tin(IV) chloride",["4(−1) = −4 → \"Sn is \" +4"],"","u6-38",D6);
C(6,3,"Name Na₂SO₄.","Sodium sulfate",["\"SO₄\"^{2−} = \"sulfate\""],"","u6-32",D6);
C(6,3,"Write the formula for dinitrogen trioxide.","N₂O₃",[],"","u6-43",D6);
C(6,4,"Write the formula for iron(III) sulfide.","Fe₂S₃",["2(+3) + 3(−2) = 0"],"","u6-49",D6);
C(6,4,"Write the formula for copper(II) hydroxide.","Cu(OH)₂",["\"Cu\"^{2+} + 2 \"OH\"^{−}"],"","u6-32",D6);
C(6,4,"Write the formula for ammonium sulfate.","(NH₄)₂SO₄",["2(+1) + (−2) = 0"],"","u6-32",D6);
C(6,4,"Name Mg₃N₂.","Magnesium nitride",["3(+2) + 2(−3) = 0"],"","u6-36",D6);
C(6,5,"Name each and say ionic or molecular: P₂O₅, MgO, Fe(OH)₃.","Diphosphorus pentoxide (molecular); magnesium oxide (ionic); iron(III) hydroxide (ionic)",[],"","u6-48",D6);
C(6,5,"Name CuSO₄.","Copper(II) sulfate",["\"SO₄\"^{2−} → \"Cu\"^{2+}"],"","u6-38",D6);

const FINALS = [
 {cat:"The Periodic Table", q:"The most electronegative element: a halogen in period 2.", a:"Fluorine", w:["~Electronegativity increases up and to the right."], s:"u4s3-43"},
 {cat:"Ions", q:"This period 4 element forms a 2+ ion with the same electron configuration as argon.", a:"Calcium", w:["20 − 2 = 18 \" e\"^{−} = [\"Ar\"]"], s:"u4s2-32"},
 {cat:"Ions", q:"This noble gas has the same electron configuration as the bromide ion, Br⁻.", a:"Krypton", w:["35 + 1 = 36 \" e\"^{−} = [\"Kr\"]"], s:"u4s2-32"},
 {cat:"Molecular Shapes", q:"The molecular shape of NH₃: 3 bonds and 1 lone pair on the central atom.", a:"Trigonal pyramidal", w:["\"4 domains\" → \"tetrahedral electron geometry\""], s:"u5s2-21"},
 {cat:"Light", q:"Of red, green and violet light, the color whose photons carry the most energy.", a:"Violet", w:["E = \\frac{hc}{λ} → \"shortest \" λ \" = most energy\""], s:"u4s1-17"},
];

// ================= ONE STRUCTURED QUESTION PER CLUE =================
// P(i, stem, parts, answers): parts are shown as (a), (b)…; answers line up with the parts.
function P(i, q, p, a){ const b = BANK[i]; b.q = q; b.p = p || []; b.a = a; }
P(12, "Measurements: 12.10 g, 12.11 g, 12.10 g. Accepted mass: 15.00 g. Describe the data: accurate, precise, both or neither?", null, "Precise, not accurate");
P(19, "Accepted boiling point: 78.80 °C. Measured: 76.50 °C. Find the signed percent error.", null, "−2.92% (the measurement is low)");
P(26, "A 50.0 g sample cools and shrinks from 25.0 mL to 23.5 mL. Find its density:", ["before cooling", "after cooling"], ["2.00 g/mL", "2.13 g/mL"]);
P(28, "Balance A: 12.1163, 12.0932, 12.1088 g. Balance B: 12.1324, 12.1355, 12.1341 g. Accepted: 12.1036 g. Which balance is:", ["more precise?", "more accurate?"], ["Balance B", "Balance A"]);
P(34, "Write the symbol for each element:", ["sodium", "gold"], ["Na", "Au"]);
P(41, "Two objects at different temperatures touch. Which way does heat flow?", null, "From the warmer object to the cooler one, until their temperatures are equal");
P(42, "Name the change of state at each flat segment of the heating curve:", ["segment B", "segment D"], ["Melting", "Boiling"]);
P(54, "250.0 g of water warms from 22.0 °C to 78.0 °C. Find q in kJ, with its sign.", null, "+58.6 kJ");
P(65, "Name each element:", ["Sn", "Hg"], ["Tin", "Mercury"]);
P(72, "For the ion shown, give the number of:", ["protons", "neutrons", "electrons"], ["30", "35", "28"]);
P(73, "For the ion shown, give the number of:", ["protons", "neutrons", "electrons"], ["34", "46", "36"]);
P(74, "For the ion shown, give the number of:", ["protons", "neutrons", "electrons"], ["13", "14", "10"]);
P(79, "X-107: 106.9051 amu, 51.84%. X-109: 108.9048 amu, 48.16%.", ["Calculate the average atomic mass of X.", "Identify element X."], ["107.87 amu", "Silver"]);
P(82, "Write the symbol for the ion in period 5, group 1 with 48 neutrons and a 1+ charge.", null, "^{85}Rb^{+}");
P(83, "Element Z has the mass spectrum shown (lighter isotope 34.9689 amu, heavier 36.9659 amu).", ["Calculate the average atomic mass.", "Identify element Z."], ["35.45 amu", "Chlorine"]);
P(84, "Element X has the mass spectrum shown (isotope masses 23.9850, 24.9858 and 25.9826 amu).", ["Calculate the average atomic mass.", "Identify element X."], ["24.31 amu", "Magnesium"]);
P(86, "A bromine-81 atom gains one electron.", ["Write the symbol of the ion.", "Give its protons, neutrons and electrons."], ["^{81}Br^{−}", "35 p⁺, 46 n⁰, 36 e⁻"]);
P(87, "Write the symbol for the ion with 15 protons, 16 neutrons and 18 electrons.", null, "^{31}P^{3−}");
P(98, "How many unpaired electrons does a nitrogen atom have?", null, "3");
P(99, "What charge do alkali metal ions carry?", null, "1+");
P(111, "Magnesium: IE₁ = 738, IE₂ = 1,451, IE₃ = 7,733 kJ/mol. Why is the jump from IE₂ to IE₃ so large?", null, "After 2 electrons are lost, Mg²⁺ has a full octet; the 3rd electron comes from an inner energy level");
P(113, "A hydrogen electron drops from n = 3 to n = 2.", ["Energy of the photon emitted?", "Wavelength in nm?", "Color?"], ["3.03 × 10^{−19} J", "656 nm", "Red"]);
P(114, "A photon has an energy of 3.80 × 10⁻¹⁹ J.", ["Wavelength in nm?", "Color?"], ["523 nm", "Green"]);
P(117, "Write the full electron configuration of Se²⁻.", null, "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6} 4s^{2} 3d^{10} 4p^{6}");
P(119, "A hydrogen electron jumps from n = 2 to n = 4.", ["Energy of the photon absorbed?", "Frequency of that photon?"], ["4.09 × 10^{−19} J", "6.17 × 10^{14} Hz"]);
P(127, "Cs = 0.7, Cl = 3.0. For the Cs–Cl bond:", ["Find ΔEN.", "Classify the bond."], ["2.3", "Ionic"]);
P(132, "Is CO₂ polar or nonpolar?", null, "Nonpolar");
P(136, "For H₂Se, give:", ["valence electrons", "electron geometry", "molecular shape"], ["8", "Tetrahedral", "Bent"]);
P(137, "For the carbonate ion, [CO₃]²⁻:", ["How many valence electrons?", "How many resonance structures?"], ["24", "3"]);
P(138, "For XeF₂, give:", ["valence electrons", "electron geometry", "molecular shape", "bond angle"], ["22", "Trigonal bipyramidal", "Linear", "180°"]);
P(145, "Two BrF molecules attract each other.", ["List every intermolecular force between them.", "Which is strongest?"], ["London dispersion, dipole–dipole", "Dipole–dipole"]);
P(146, "For the nitrosonium ion, [NO]⁺:", ["How many valence electrons?", "What bond holds N and O together?"], ["10", "Triple bond"]);
P(147, "For SF₄, give:", ["valence electrons", "electron geometry", "molecular shape"], ["34", "Trigonal bipyramidal", "Seesaw"]);
P(158, "Classify each compound as ionic or molecular:", ["CO₂", "KBr"], ["Molecular", "Ionic"]);
P(179, "How many significant figures?", ["7.880 ng", "3 × 10⁵ cm", "3.800 × 10⁻⁴ km"], ["4", "1", "4"]);
P(182, "Write in scientific notation:", ["7809.0 g with 5 sig figs", "630000 g with 2 sig figs"], ["7.8090 × 10^{3} g", "6.3 × 10^{5} g"]);
P(185, "A 50.0 g mass is measured as 51.5 g. Find the signed percent error.", null, "+3.0% (the measurement is high)");
P(186, "Classify each as an element, compound, homogeneous mixture or heterogeneous mixture:", ["copper wire", "distilled water", "air", "oil-and-vinegar dressing"], ["Element", "Compound", "Homogeneous mixture", "Heterogeneous mixture"]);
P(187, "Physical or chemical change?", ["wax melting", "a match burning", "saltwater evaporating", "iron rusting"], ["Physical", "Chemical", "Physical", "Chemical"]);
P(188, "Draw particle diagrams of a solid, a liquid and a gas.", null, "See drawing");
P(189, "Water behind a dam falls and turns a generator. Trace the energy changes.", null, "Potential → kinetic → electrical");
P(191, "A reaction releases 3.75 kcal. Convert this energy to:", ["calories", "joules", "kilojoules"], ["3.75 × 10^{3} cal", "1.57 × 10^{4} J", "15.7 kJ"]);
P(192, "A cold pack starts at 72.0 °F and cools to −4.0 °C.", ["Starting temperature in °C?", "Starting temperature in K?", "ΔT in °C?"], ["22.2 °C", "295 K", "−26.2 °C"]);
P(193, "Trail mix: 18.0 g carbohydrate, 6.0 g protein, 11.0 g fat (4, 4, 9 Cal/g). Find the total energy in:", ["Calories", "kilojoules"], ["195 Cal", "816 kJ"]);
P(194, "Name the group each element belongs to:", ["K", "Mg", "Br", "Ne", "Cu"], ["Alkali metal", "Alkaline earth metal", "Halogen", "Noble gas", "Transition metal"]);
P(195, "Classify each as a metal, nonmetal or metalloid:", ["barium", "phosphorus", "antimony", "mercury"], ["Metal", "Nonmetal", "Metalloid", "Metal"]);
P(196, "Give the period and group of each:", ["sodium", "chlorine", "calcium"], ["Period 3, group 1", "Period 3, group 17", "Period 4, group 2"]);
P(197, "Write the symbol for the ion in period 4, group 2 with 20 neutrons and a 2+ charge.", null, "^{40}Ca^{2+}");
P(198, "Write the isotope symbol for a neutral arsenic atom with 42 neutrons.", null, "^{75}As");
P(202, "Sb-121: 120.9038 amu, 57.21%. Sb-123: 122.9042 amu, 42.79%. Draw the mass spectrum bar graph for antimony.", null, "See drawing");
P(203, "For the ion ¹⁹F⁻, give the number of:", ["protons", "neutrons", "electrons"], ["9", "10", "10"]);
P(204, "Beryllium:", ["Write its ground-state configuration.", "Write one possible excited-state configuration."], ["1s^{2} 2s^{2}", "1s^{2} 2s^{1} 2p^{1}"]);
P(206, "Phosphorus:", ["Draw its orbital diagram.", "How many unpaired electrons?"], ["See drawing", "3"]);
P(207, "Write the full electron configuration of each ion:", ["Ca²⁺", "Cl⁻", "Al³⁺"], ["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6}", "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6}", "1s^{2} 2s^{2} 2p^{6}"]);
P(208, "Identify the element with each configuration:", ["[Ar] 4s² 3d¹⁰ 4p³", "1s² 2s² 2p⁶ 3s² 3p⁵"], ["Arsenic", "Chlorine"]);
P(210, "Write the ion each element forms:", ["Rb", "Mg", "Al", "S", "Br"], ["Rb^{+}", "Mg^{2+}", "Al^{3+}", "S^{2−}", "Br^{−}"]);
P(211, "Sulfur:", ["Draw its orbital diagram.", "How many unpaired electrons?"], ["See drawing", "2"]);
P(212, "Manganese:", ["Draw the 4s and 3d orbital diagram.", "How many unpaired electrons?"], ["See drawing", "5"]);
P(214, "An electron in hydrogen drops from n = 3 to n = 2.", ["Draw the arrow on the energy levels.", "Is a photon absorbed or emitted?"], ["See drawing", "Emitted"]);
P(215, "An electron in hydrogen jumps from n = 2 to n = 4.", ["Draw the arrow on the energy levels.", "Is a photon absorbed or emitted?"], ["See drawing", "Absorbed"]);
P(216, "Neon is 1s² 2s² 2p⁶. Sketch one orbital from each sublevel and label its shape.", null, "See drawing");
P(218, "Which is greater?", ["radius: Mg or Mg²⁺", "first ionization energy: N or P", "electronegativity: Cl or I", "radius: Ca or Br"], ["Mg", "N", "Cl", "Ca"]);
P(220, "Vanadium:", ["Draw its energy-level diagram.", "How many unpaired electrons?"], ["See drawing", "3"]);
P(221, "A radio station broadcasts at 1.011 × 10⁸ Hz.", ["Find the wavelength.", "Find the energy of one photon."], ["2.965 m", "6.699 × 10^{−26} J"]);
P(222, "A green laser emits 532 nm light.", ["Find the frequency.", "Find the energy of one photon.", "Is this more or less energy than red light?"], ["5.64 × 10^{14} Hz", "3.73 × 10^{−19} J", "More"]);
P(223, "A helium photon has an energy of 2.97 × 10⁻¹⁹ J.", ["Find its wavelength in nm.", "Which line in the spectrum is it?"], ["669 nm", "Line D"]);
P(224, "Period 2 electronegativity: Li 0.98, Be 1.57, B 2.04, C 2.55, N 3.04, O 3.44, F 3.98.", ["Make a bar graph.", "Describe the trend."], ["See drawing", "Increases across the period"]);
P(225, "Which has the larger second ionization energy, K or Ca?", null, "K");
P(234, "H₂Se:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Tetrahedral", "Bent"]);
P(235, "CCl₄:", ["Draw the Lewis structure.", "Polar or nonpolar?"], ["See drawing", "Nonpolar"]);
P(240, "PCl₃:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Tetrahedral", "Trigonal pyramidal"]);
P(241, "XeF₂:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?", "Bond angle?"], ["See drawing", "Trigonal bipyramidal", "Linear", "180°"]);
P(242, "COF₂:", ["Draw the Lewis structure.", "Molecular shape?"], ["See drawing", "Trigonal planar"]);
P(243, "BF₃:", ["Draw it with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Nonpolar"]);
P(244, "OCl₂:", ["Draw it with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Polar"]);
P(245, "CH₃F:", ["Draw the Lewis structure.", "Polar or nonpolar?"], ["See drawing", "Polar"]);
P(251, "SF₄:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Trigonal bipyramidal", "Seesaw"]);
P(253, "One NH₃ and one H₂O molecule:", ["Draw both and show the strongest attraction between them.", "List every force between them."], ["See drawing: hydrogen bond", "London dispersion, dipole–dipole, hydrogen bonding"]);
P(254, "Two BrF molecules:", ["Draw both and show the attraction.", "List every force between them."], ["See drawing", "London dispersion, dipole–dipole (strongest: dipole–dipole)"]);
P(263, "Name each compound and classify it as ionic or molecular:", ["P₂O₅", "MgO", "Fe(OH)₃"], ["Diphosphorus pentoxide (molecular)", "Magnesium oxide (ionic)", "Iron(III) hydroxide (ionic)"]);
P(102, "This orbital diagram is for a neutral atom.", ["Ground state or excited state?", "Which element?"], ["Excited state", "Aluminum"]);
P(126, "For H₂O, give:", ["electron geometry", "molecular shape"], ["Tetrahedral", "Bent"]);
P(133, "For the molecule shown, give:", ["electron geometry", "molecular shape"], ["Tetrahedral", "Trigonal pyramidal"]);
P(134, "For the molecule shown, give:", ["electron geometry", "molecular shape"], ["Trigonal bipyramidal", "Seesaw"]);
P(135, "For the molecule shown, give:", ["electron geometry", "molecular shape"], ["Octahedral", "Square planar"]);
P(149, "For ClF₃, give:", ["electron geometry", "molecular shape"], ["Trigonal bipyramidal", "T-shaped"]);
// work lines for facts dropped from the questions above
BANK[98].w = ["~Hund's rule: one electron in each 2p orbital before any pair."];
BANK[99].w = ["~Group 1: one valence electron, lost to make a 1+ ion."];
BANK[117].w = ["34 + 2 = 36 \" e\"^{−} = [\"Kr\"]"];
BANK[225].w = ["~K's 2nd electron comes from the full [Ar] core; Ca's 2nd is still a 4s valence electron."];
BANK[197].w = ["A = 20 + 20 = 40   e^{−} = 20 − 2 = 18"];
BANK[87].w = ["A = 15 + 16 = 31   \"charge\" = 15 − 18 = −3"];
BANK[82].w = ["A = 37 + 48 = 85   e^{−} = 37 − 1 = 36"];
BANK[202].w = ["\"average\" = (120.9038)(0.5721) + (122.9042)(0.4279) = 121.76 \" amu\""];

// ================= HELP SLIDES (every class slide that helps, in class order) =================
const TOPIC = {
 M_units:"u1s3-07 u1s3-08 u1s3-09 u1s3-10", M_sci:"u1s3-11 u1s3-12 u1s3-13", M_density:"u1s3-16 u1s3-17",
 M_reading:"u1s3-19 u1s3-21 u1s3-22 u1s3-24 u1s3-33", M_sigfig:"u1s3-24 u1s3-25 u1s3-26 u1s3-27 u1s3-28 u1s3-29",
 M_acc:"u1s3-30 u1s3-31 u1s3-32 u1s3-34", M_calc:"u1s3-35 u1s3-36", M_conv:"u1s3-37 u1s3-38 u1s3-39 u1s3-40",
 M_temp:"u1s3-14 u1s3-41 u1s3-42 u1s3-43 u2-33",
 S_states:"u1s1-03 u1s1-04 u2-01 u2-02 u2-04", S_change:"u2-03", S_class:"u1s1-09 u1s1-11 u1s1-13 u1s1-14 u1s1-16 u2-13 u2-15 u2-16 u2-17 u2-18",
 S_molecules:"u2-10 u2-11 u2-12 u2-13", S_physchem:"u1s2-11 u1s2-12 u1s2-14 u1s2-15 u2-19 u2-20 u2-21 u2-22 u2-23",
 S_intensive:"u1s3-04 u2-24", S_conserv:"u1s1-08 u2-06 u2-07", P_symbols:"u1s2-05 u1s2-07 u2-08",
 E_kpe:"u2-27 u2-28 u2-29 u2-30 u2-31", E_temp:"u2-32 u2-34", E_heat:"u2-35 u2-36", E_exo:"u2-37 u2-38",
 E_units:"u2-39 u2-40 u2-41 u2-42", E_q:"u2-43 u2-44 u2-45 u2-46 u2-47 u2-48 u2-49",
 A_particles:"u1s2-03 u3s2-01 u3s2-02 u3s2-04", A_rutherford:"u3s1-09 u3s1-10 u3s1-11 u3s1-12", A_Z:"u3s2-05 u3s2-06 u3s2-07",
 A_ions:"u3s2-08 u3s2-09 u3s2-10", A_isotopes:"u3s2-07 u3s2-11 u3s2-12", A_avgmass:"u3s2-13 u3s2-14 u3s2-15",
 P_table:"u1s2-08 u3s3-04 u3s3-05 u3s3-06 u4s3-04", P_class:"u3s3-06 u3s3-07", P_groups:"u3s3-08 u4s3-16 u4s3-17 u4s3-18 u4s3-19 u4s3-22",
 P_history:"u3s3-01 u3s3-02 u3s3-04 u4s3-02 u4s3-03",
 L_wave:"u4s1-07 u4s1-09 u4s1-14 u4s1-15 u4s1-16 u4s2-05", L_spectrum:"u4s1-17 u4s1-18 u4s1-19", L_ex:"u4s1-20 u4s1-21",
 L_photon:"u4s1-28 u4s1-30 u4s1-33 u4s2-02 u4s2-08", L_bohr:"u4s2-09 u4s2-10 u4s2-11",
 Q_numbers:"u4s2-14 u4s2-15 u4s2-16 u4s2-17 u4s2-18 u4s2-21", Q_shapes:"u4s2-16 u4s2-20 u4s2-27 u4s2-28",
 Q_config:"u4s2-24 u4s2-25 u4s2-26 u4s2-29", Q_noble:"u4s2-31", Q_ionconfig:"u4s2-32 u4s2-33", Q_excited:"u4s2-34",
 Q_orbdiag:"u4s2-35 u4s2-36 u4s2-37 u4s2-38",
 T_valence:"u4s3-05 u4s3-06 u4s3-07", T_ioncharge:"u4s3-08 u4s3-09 u4s3-10 u4s3-12 u4s3-13 u5s1-02 u5s1-03",
 T_diatomic:"u4s3-24 u4s3-25 u4s3-26", T_radius:"u4s3-27 u4s3-28 u4s3-29 u4s3-30", T_ie:"u4s3-31 u4s3-32 u4s3-33 u4s3-34",
 T_ie2:"u4s3-35 u4s3-36 u4s3-37", T_en:"u4s3-42 u4s3-43 u4s3-44 u4s3-45", T_summary:"u4s3-46 u4s3-47 u4s3-48",
 T_ionsize:"u4s3-49 u4s3-50 u4s3-51",
 B_bondtype:"u5s1-08 u5s1-09 u5s1-10", B_ionic:"u5s1-06 u5s1-07 u5s1-11 u5s1-13 u5s1-14",
 B_lewis:"u5s2-02 u5s2-06 u5s2-07 u5s2-08 u5s2-09 u5s2-10 u5s2-11 u5s2-13", B_ion_lewis:"u5s2-08 u5s2-12",
 B_res:"u5s2-14 u5s2-15 u5s2-16", B_vsepr:"u5s2-17 u5s2-18 u5s2-19 u5s2-20 u5s2-21 u5s2-22 u5s2-23 u5s2-24 u5s2-25 u5s2-26",
 B_polar:"u5s3-02 u5s3-03 u5s3-04 u5s3-05 u5s3-06 u5s3-07 u5s3-08 u5s3-09",
 B_imf:"u5s3-10 u5s3-11 u5s3-12 u5s3-13 u5s3-14 u5s3-16 u5s3-17 u5s3-18 u5s3-19",
 N_ions:"u5s1-03 u6-16 u6-17 u6-18 u6-19", N_poly:"u5s1-05 u6-21 u6-22 u6-23", N_ionicformula:"u6-26 u6-30 u6-32",
 N_ionicname:"u6-34 u6-35 u6-36 u6-37", N_varcharge:"u5s1-04 u6-38", N_molecular:"u6-39 u6-40 u6-41 u6-42",
 N_ionic_vs_mol:"u6-14 u6-25 u6-33"
};
const HELP = `0 M_units|1 M_units|2 M_sci|3 M_units M_conv|4 M_acc|5 M_units|6 M_sigfig|7 M_sigfig|8 M_sci M_sigfig|9 M_units M_conv|10 M_temp|11 M_sigfig
|12 M_acc|13 M_reading|14 M_reading|15 M_reading|16 M_calc|17 M_calc|18 M_acc|19 M_acc|20 M_density|21 M_density|22 M_units M_conv|23 M_units M_conv
|24 M_conv|25 M_density|26 M_density|27 M_units M_conv|28 M_acc|29 M_conv
|30 S_change|31 S_class|32 S_physchem|33 E_temp|34 P_symbols|35 S_states|36 S_molecules S_class|37 S_molecules S_class|38 S_intensive|39 E_exo|40 M_temp
|41 E_heat|42 S_change|43 E_units|44 E_units|45 E_exo E_q|46 E_q|47 E_units|48 E_q|49 E_units|50 M_temp|51 E_q|52 S_conserv|53 S_class|54 E_q|55 E_q
|56 E_q|57 E_q|58 E_q|59 E_heat E_q
|60 A_particles|61 P_table|62 P_groups|63 A_Z|64 P_history|65 P_symbols|66 A_Z A_isotopes|67 A_ions|68 P_class|69 P_table P_groups|70 A_isotopes
|71 P_history|72 A_Z A_ions|73 A_Z A_ions|74 A_Z A_ions|75 P_table|76 A_rutherford|77 A_ions|78 A_avgmass|79 A_avgmass|80 A_avgmass|81 A_avgmass
|82 P_table A_ions|83 A_avgmass|84 A_avgmass|85 A_avgmass|86 A_ions|87 A_ions
|88 L_wave|89 L_spectrum|90 Q_shapes|91 L_bohr|92 P_history|93 T_diatomic|94 Q_numbers|95 Q_numbers|96 Q_config|97 Q_config|98 Q_orbdiag
|99 P_groups T_ioncharge|100 L_spectrum L_photon|101 Q_orbdiag|102 Q_excited Q_orbdiag|103 Q_noble|104 Q_noble|105 Q_orbdiag|106 L_wave L_ex
|107 L_wave L_ex|108 L_photon|109 L_photon|110 T_radius T_ionsize|111 T_ie2|112 T_en|113 L_bohr L_photon|114 L_spectrum L_photon|115 L_photon
|116 T_ie2|117 Q_ionconfig|118 T_ionsize|119 L_bohr L_photon
|120 T_ioncharge|121 B_bondtype|122 T_ioncharge B_ionic|123 B_polar|124 B_lewis|125 B_ionic|126 B_vsepr|127 B_bondtype|128 B_lewis|129 B_ion_lewis
|130 B_lewis|131 B_lewis|132 B_polar|133 B_vsepr|134 B_vsepr|135 B_vsepr|136 B_lewis B_vsepr|137 B_res|138 B_vsepr|139 B_polar|140 B_polar
|141 B_polar|142 B_bondtype B_imf|143 B_ion_lewis|144 B_imf|145 B_imf|146 B_ion_lewis|147 B_vsepr|148 B_imf|149 B_vsepr
|150 N_ionicname|151 N_molecular|152 N_ions|153 N_ionicname|154 N_poly|155 N_ionicformula|156 N_molecular|157 N_molecular|158 N_ionic_vs_mol
|159 N_ionicname|160 N_ionicformula|161 N_varcharge|162 N_varcharge|163 N_molecular|164 N_molecular|165 N_poly N_ionicname|166 N_poly N_ionicformula
|167 N_poly N_ionicformula|168 N_varcharge|169 N_molecular|170 N_molecular|171 N_poly N_ionicformula|172 N_poly N_ionicformula|173 N_poly N_varcharge
|174 N_poly N_ionicname|175 N_poly N_varcharge|176 N_varcharge N_ionicformula
|177 M_sigfig M_conv|178 M_sci M_sigfig|179 M_sigfig|180 M_calc|181 M_calc|182 M_sci M_sigfig|183 M_conv|184 M_density M_conv|185 M_acc
|186 S_class|187 S_physchem|188 S_states|189 E_kpe|190 S_states S_change|191 E_exo E_units|192 M_temp|193 E_units
|194 P_groups|195 P_class|196 P_table|197 P_table A_ions|198 A_Z P_class|199 A_particles A_rutherford|200 A_avgmass|201 A_avgmass|202 A_avgmass|203 A_ions
|204 Q_config Q_excited|205 P_groups T_ioncharge|206 Q_orbdiag|207 Q_ionconfig|208 Q_config Q_noble|209 Q_noble|210 T_valence T_ioncharge|211 Q_orbdiag
|212 Q_orbdiag|213 Q_orbdiag|214 L_bohr|215 L_bohr|216 Q_numbers Q_shapes|217 L_bohr T_valence|218 T_summary T_ionsize|219 L_spectrum L_photon|220 Q_orbdiag
|221 L_wave L_photon|222 L_wave L_spectrum L_photon|223 L_photon L_bohr|224 T_en|225 T_ie2
|226 B_lewis|227 B_lewis|228 B_lewis|229 B_lewis|230 B_lewis|231 B_lewis|232 B_lewis|233 B_ion_lewis|234 B_lewis B_vsepr|235 B_lewis B_polar|236 B_ion_lewis
|237 B_ion_lewis|238 B_ion_lewis|239 B_lewis|240 B_lewis B_vsepr|241 B_lewis B_vsepr|242 B_lewis B_vsepr|243 B_polar|244 B_polar|245 B_polar|246 B_imf
|247 B_ion_lewis B_res|248 B_ion_lewis B_res|249 B_ion_lewis B_res|250 B_res|251 B_lewis B_vsepr|252 B_ion_lewis|253 B_imf|254 B_imf
|255 N_molecular|256 N_varcharge|257 N_poly N_ionicname|258 N_molecular|259 N_varcharge N_ionicformula|260 N_varcharge N_poly|261 N_poly N_ionicformula
|262 N_ions N_ionicname|263 N_ionic_vs_mol N_molecular N_varcharge|264 N_varcharge N_poly`;
const DECKS = ["u1s1","u1s2","u1s3","u2","u3s1","u3s2","u3s3","u4s1","u4s2","u4s3","u5s1","u5s2","u5s3","u6"];
const slideOrder = s => { const [d, n] = s.split("-"); return DECKS.indexOf(d) * 1000 + +n; };
function helpSlides(keys){ const set = new Set(); keys.forEach(k => TOPIC[k].split(" ").forEach(s => set.add(s))); return [...set].sort((a, b) => slideOrder(a) - slideOrder(b)); }
HELP.split("|").forEach(row => { const [i, ...keys] = row.trim().split(/\s+/); BANK[+i].sl = helpSlides(keys); });
const FINAL_HELP = [["T_en"], ["T_ioncharge", "Q_ionconfig"], ["T_ioncharge", "Q_ionconfig"], ["B_vsepr"], ["L_spectrum", "L_photon"]];
FINALS.forEach((f, i) => { f.sl = helpSlides(FINAL_HELP[i]); });

// ================= BONDING STANDARD (Ian, 12/5) =================
// Draw the Lewis structure for context almost every time, and show it in the answer.
// Shape and polarity answers also show the 3-D model (angles, or dipoles + δ and the net dipole).
function A(i, figs, img){ BANK[i].ai = figs.map(f => "afigs/" + f + ".svg"); if (img !== undefined) BANK[i].img = img; }
P(123, "Which molecule is polar: SiCl₄, SCl₂, BCl₃ or SiH₄?", null, "SCl₂"); A(123, ["l_scl2", "3dp_scl2"]);
BANK[123].w = ["~SCl₂ is bent (2 lone pairs on S), so its two S–Cl dipoles do not cancel. The other three are symmetric."];
P(124, "HCN:", ["How many valence electrons?", "Draw the Lewis structure."], ["10", "See drawing"]); A(124, ["l_hcn", "3d_hcn"], "");
P(126, "H₂O:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Tetrahedral", "Bent"]); A(126, ["l_h2o", "3d_h2o"], "");
P(128, "OF₂:", ["How many valence electrons?", "Draw the Lewis structure."], ["20", "See drawing"]); A(128, ["l_of2", "3d_of2"]);
P(129, "The bromite ion, [BrO₂]⁻:", ["How many valence electrons?", "Draw the Lewis structure."], ["20", "See drawing"]); A(129, ["l_bro2", "3d_bro2"]);
P(130, "Methanol, CH₃OH:", ["How many valence electrons?", "Draw the Lewis structure."], ["14", "See drawing"]); A(130, ["l_ch3oh"]);
P(131, "This is supposed to be phosphine, PH₃.", ["What is wrong with it?", "Draw the correct Lewis structure."], ["H can only make one bond", "See drawing"]); A(131, ["l_ph3", "3d_ph3"]);
P(132, "CO₂:", ["Draw the Lewis structure with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Nonpolar"]); A(132, ["l_co2", "3dp_co2"], "");
P(133, "PBr₃ is shown in 3-D.", ["Draw its Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Tetrahedral", "Trigonal pyramidal"]); A(133, ["l_pbr3"], "afigs/3d_pbr3.svg");
P(134, "SeF₄ is shown in 3-D.", ["Draw its Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Trigonal bipyramidal", "Seesaw"]); A(134, ["l_sef4"], "afigs/3d_sef4.svg");
P(135, "XeF₄ is shown in 3-D.", ["Draw its Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Octahedral", "Square planar"]); A(135, ["l_xef4", "3d_xef4"], "afigs/3d_xef4.svg");
BANK[133].w = ["5 + 3(7) = 26 \" ve\"^{−}", "\"3 bonds\" + 1 \" lone pair\" = 4 \" domains\""];
BANK[134].w = ["6 + 4(7) = 34 \" ve\"^{−}", "\"4 bonds\" + 1 \" lone pair\" = 5 \" domains\""];
BANK[135].w = ["8 + 4(7) = 36 \" ve\"^{−}", "\"4 bonds\" + 2 \" lone pairs\" = 6 \" domains\""];
P(136, "H₂Se:", ["How many valence electrons?", "Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["8", "See drawing", "Tetrahedral", "Bent"]); A(136, ["l_h2se", "3d_h2se"]);
P(137, "The carbonate ion, [CO₃]²⁻:", ["How many valence electrons?", "Draw every resonance structure."], ["24", "3 resonance structures (see drawing)"]); A(137, ["l_co3", "3d_co3"]);
P(138, "XeF₂:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?", "Bond angle?"], ["See drawing", "Trigonal bipyramidal", "Linear", "180°"]); A(138, ["l_xef2", "3d_xef2"]);
P(139, "BF₃:", ["Draw the Lewis structure with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Nonpolar"]); A(139, ["l_bf3", "3dp_bf3"], "");
P(140, "OCl₂:", ["Draw the Lewis structure with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Polar"]); A(140, ["l_ocl2", "3dp_ocl2"]);
P(141, "CH₃F:", ["Draw the Lewis structure with its bond dipoles.", "Polar or nonpolar?"], ["See drawing", "Polar"]); A(141, ["l_ch3f", "3dp_ch3f"]);
P(142, "I = 2.5, F = 4.0. Two IF molecules:", ["Draw both Lewis structures and show the attraction between them.", "Name the strongest intermolecular force."], ["See drawing", "Dipole–dipole"]); A(142, ["p_if"]);
P(143, "The cyanide ion, [CN]⁻:", ["How many valence electrons?", "Draw the Lewis structure."], ["10", "See drawing"]); A(143, ["l_cn"], "");
A(144, ["p_h2o_nh3"]);
P(145, "Two BrF molecules:", ["Draw both Lewis structures and show the attraction.", "List every intermolecular force.", "Which is strongest?"], ["See drawing", "London dispersion, dipole–dipole", "Dipole–dipole"]); A(145, ["p_brf"]);
P(146, "The nitrosonium ion, [NO]⁺:", ["How many valence electrons?", "Draw the Lewis structure.", "What bond holds N and O together?"], ["10", "See drawing", "Triple bond"]); A(146, ["l_no"]);
P(147, "SF₄:", ["How many valence electrons?", "Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["34", "See drawing", "Trigonal bipyramidal", "Seesaw"]); A(147, ["l_sf4", "3d_sf4"]);
P(148, "Rank from lowest to highest boiling point: H₂O, CH₄, HCl.", null, "CH₄ < HCl < H₂O"); A(148, ["l_ch4", "l_hcl", "l_h2o"]);
BANK[148].w = ["~CH₄: London only · HCl: dipole–dipole · H₂O: hydrogen bonding (strongest)"];
P(149, "ClF₃:", ["Draw the Lewis structure.", "Electron geometry?", "Molecular shape?"], ["See drawing", "Trigonal bipyramidal", "T-shaped"]); A(149, ["l_clf3", "3d_clf3"]);
// draw-it clues: add the 3-D model next to the Lewis structure
[[227, "3d_of2"], [228, "3d_hcn"], [229, "3d_ch2f2"], [230, "3d_chcl3"], [232, "3d_ncl3"], [233, "3d_nh4"], [234, "3d_h2se"], [235, "3dp_ccl4"],
 [236, "3d_bro2"], [240, "3d_pcl3"], [241, "3d_xef2"], [242, "3d_cof2"], [243, "3dp_bf3"], [244, "3dp_ocl2"], [245, "3dp_ch3f"],
 [247, "3d_no2"], [249, "3d_co3"], [250, "3d_so2"], [251, "3d_sf4"]].forEach(([i, f]) => BANK[i].ai = [BANK[i].ai, "afigs/" + f + ".svg"]);

// ================= DAILY DOUBLES AND FINAL ROUND (Ian, 12/5: a bit harder) =================
// A clue is a "skill" clue if it needs math, a drawing (Lewis, orbitals, 3-D), polarity, or reading a measurement.
const SKILL = b => !!b.ai || /ruler|cyl_|he_spectrum|ms_/.test(b.img || "") || (b.w || []).some(l => /\\frac|×/.test(l))
  || /^(Draw|Calculate|Find|Convert)/.test(b.q) || (b.p || []).some(x => /^(Draw|Find|Calculate)/.test(x));
BANK.forEach(b => b.h = SKILL(b)
  || (b.u === 3 && (/nuc_/.test(b.img || "") || /\^\{\d+\}/.test([].concat(b.a).join(" "))))
  || (b.u === 6 && /\(|\)/.test(b.q + [].concat(b.a).join(" "))));
FINALS.length = 0;
FINALS.push(
 {cat: "Bonding in 3-D", q: "Sulfur dioxide, SO₂:", p: ["Draw both resonance structures.", "Electron geometry and molecular shape?", "Polar or nonpolar?"],
  a: ["See drawing", "Trigonal planar; bent", "Polar"], w: ["6 + 2(6) = 18 \" ve\"^{−}", "~3 domains (2 bonds + 1 lone pair) → bent; the S–O dipoles do not cancel."],
  ai: ["afigs/l_so2.svg", "afigs/3d_so2.svg"], sl: helpSlides(["B_res", "B_vsepr", "B_polar"])},
 {cat: "Light", q: "A hydrogen electron falls from n = 4 (−1.36 × 10⁻¹⁹ J) to n = 2 (−5.45 × 10⁻¹⁹ J).", p: ["Energy of the photon?", "Wavelength in nm?", "Color?"],
  a: ["4.09 × 10^{−19} J", "486 nm", "Blue-green"], w: ["ΔE = (−1.36 × 10^{−19}) − (−5.45 × 10^{−19}) = 4.09 × 10^{−19} \" J\"",
  "λ = \\frac{hc}{E} = \\frac{(6.626 × 10^{−34})(2.998 × 10^{8})}{4.09 × 10^{−19}} = 4.86 × 10^{−7} \" m\" = 486 \" nm\""],
  ai: ["afigs/h_42.svg"], sl: helpSlides(["L_bohr", "L_photon", "L_spectrum"])},
 {cat: "Heat", q: "A 75.0 g piece of metal at 95.0 °C is dropped into 150.0 g of water at 22.0 °C. Both end at 25.6 °C. Find the specific heat of the metal.",
  a: "0.434 J/g°C", w: ["q_{\"water\"} = (150.0)(4.184)(25.6 − 22.0) = 2.26 × 10^{3} \" J\"", "q_{\"metal\"} = −2.26 × 10^{3} \" J\"",
  "c = \\frac{q}{mΔT} = \\frac{−2.26 × 10^{3}}{(75.0)(25.6 − 95.0)} = 0.434 \" J/g°C\""], sl: helpSlides(["E_heat", "E_q"])},
 {cat: "Electrons", q: "The iron(III) ion, Fe³⁺:", p: ["Write its noble gas configuration.", "Draw the 4s and 3d orbital diagram.", "How many unpaired electrons?"],
  a: ["[Ar] 3d^{5}", "See drawing", "5"], w: ["\"Fe: \" [\"Ar\"] 4s^{2} 3d^{6} → \"lose 2 from 4s, then 1 from 3d\" → [\"Ar\"] 3d^{5}"],
  ai: ["afigs/o_fe3.svg"], sl: helpSlides(["Q_noble", "Q_ionconfig", "Q_orbdiag"])},
 {cat: "Measurement", q: "A rock has a mass of 45.62 g. Dropping it into a 50 mL cylinder (marked every 1 mL) raises the water from 22.4 mL to 37.9 mL. Find its density with correct sig figs.",
  a: "2.94 g/mL", w: ["V = 37.9 − 22.4 = 15.5 \" mL\"", "D = \\frac{45.62 \" g\"}{15.5 \" mL\"} = 2.943 → 2.94 \" g/mL\" (3 \" sig figs\")"],
  sl: helpSlides(["M_reading", "M_density", "M_calc"])},
 {cat: "Formulas", q: "Write the formula for each compound:", p: ["iron(III) sulfate", "dinitrogen pentoxide", "ammonium phosphate"],
  a: ["Fe_{2}(SO_{4})_{3}", "N_{2}O_{5}", "(NH_{4})_{3}PO_{4}"], w: ["2(+3) + 3(−2) = 0   3(+1) + (−3) = 0"], sl: helpSlides(["N_poly", "N_varcharge", "N_molecular"])}
);

// ================= UNIT 4: DRAW THE ORBITALS (Ian, 12/5) =================
function O(t, q, p, a, w, ai, img){ C(4, t, q, a, w, img || "", "", SG4); const b = BANK[BANK.length - 1]; b.p = p; b.ai = ai.length ? ai.map(f => "afigs/" + f + ".svg") : ""; b.h = true;
  b.sl = helpSlides(["Q_shapes", "Q_config", "Q_orbdiag"]); }
O(3, "Lithium (Li):", ["Write the electron configuration.", "Draw every occupied orbital and label it."], ["1s^{2} 2s^{1}", "See drawing"], ["2 + 1 = 3 \" e\"^{−}"], ["orb_li"]);
O(3, "On one set of x, y, z axes for each:", ["Sketch the three 2p orbitals and label them.", "Give n and l for the 2p sublevel."], ["See drawing", "n = 2, l = 1"], ["~p sublevel: l = 1, three orbitals (m_l = −1, 0, +1), one along each axis."], ["orb_2p"]);
O(3, "Draw the 1s, 2s and 3s orbitals side by side.", ["What shape are they?", "What changes as n increases?"], ["Sphere", "They get larger (electron farther from the nucleus)"], ["~Higher n = higher energy level = bigger orbital (with nodes inside)."], ["orb_ns"]);
O(4, "Sodium (Na):", ["Write the electron configuration.", "Draw every occupied orbital and label it."], ["1s^{2} 2s^{2} 2p^{6} 3s^{1}", "See drawing"], ["2 + 2 + 6 + 1 = 11 \" e\"^{−}", "~1s, 2s, three 2p (x, y, z), 3s"], ["orb_na"]);
O(4, "Carbon (C):", ["Write the electron configuration.", "Draw every occupied orbital, label it and show its electrons."], ["1s^{2} 2s^{2} 2p^{2}", "See drawing"], ["2 + 2 + 2 = 6 \" e\"^{−}", "~Hund's rule: the two 2p electrons go in separate orbitals."], ["orb_c"]);
O(4, "Nitrogen (N):", ["Write the electron configuration.", "Draw every occupied orbital, label it and show its electrons.", "How many unpaired electrons?"], ["1s^{2} 2s^{2} 2p^{3}", "See drawing", "3"], ["2 + 2 + 3 = 7 \" e\"^{−}"], ["orb_n"]);
O(4, "Oxygen (O):", ["Write the electron configuration.", "Draw every occupied orbital, label it and show its electrons.", "How many unpaired electrons?"], ["1s^{2} 2s^{2} 2p^{4}", "See drawing", "2"], ["2 + 2 + 4 = 8 \" e\"^{−}"], ["orb_o"]);
O(4, "The drawing shows every occupied orbital of a neutral atom in its ground state. Each dot is one electron.", ["Label each orbital.", "Which element is it?"], ["1s, 2s, 2pₓ, 2p_{y}, 2p_{z}", "Oxygen"], ["2 + 2 + 2 + 1 + 1 = 8 \" e\"^{−} → \"O\""], ["orb_o"], "afigs/orbq_o.svg");
O(5, "Magnesium (Mg):", ["Write the electron configuration.", "Draw every occupied orbital and label it."], ["1s^{2} 2s^{2} 2p^{6} 3s^{2}", "See drawing"], ["2 + 2 + 6 + 2 = 12 \" e\"^{−}"], ["orb_mg"]);
O(5, "Silicon (Si):", ["Write the electron configuration.", "Draw every occupied orbital, label it and show its electrons.", "How many unpaired electrons?"], ["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{2}", "See drawing", "2"], ["2 + 2 + 6 + 2 + 2 = 14 \" e\"^{−}", "~Hund's rule: 3pₓ and 3p_{y} each get one electron."], ["orb_si"]);
O(5, "Sulfur (S):", ["Write the electron configuration.", "Draw every occupied orbital, label it and show its electrons.", "How many unpaired electrons?"], ["1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4}", "See drawing", "2"], ["2 + 2 + 6 + 2 + 4 = 16 \" e\"^{−}"], ["orb_s"]);
O(5, "The d sublevel:", ["Sketch one d orbital.", "What is l for a d sublevel?", "How many d orbitals are in one sublevel?", "How many electrons can the 3d sublevel hold?"], ["See drawing (cloverleaf)", "l = 2", "5", "10"], ["5 \" orbitals\" × 2 \" e\"^{−} = 10 \" e\"^{−}"], ["orb_d"]);
O(5, "The drawing shows every occupied orbital of a neutral atom in its ground state. Each dot is one electron.", ["Write its electron configuration.", "Which element is it?"], ["1s^{2} 2s^{2} 2p^{5}", "Fluorine"], ["2 + 2 + 2 + 2 + 1 = 9 \" e\"^{−} → \"F\""], [], "afigs/orbq_f.svg");
