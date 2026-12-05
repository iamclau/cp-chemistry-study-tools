const UNITS = [{"id": "u1", "title": "Unit 1 – Intro, Math & Measurement", "c": "#c62828", "d": "#8e1c1c", "l": "#fdecec"}, {"id": "u2", "title": "Unit 2 – Energy & Matter", "c": "#6a3fb5", "d": "#4b2c82", "l": "#f0eafa"}, {"id": "u3", "title": "Unit 3 – Atoms & Elements", "c": "#1f6fb8", "d": "#174f86", "l": "#e5f0fa"}, {"id": "u4", "title": "Unit 4 – Electronic Structure & Periodic Trends", "c": "#d9731a", "d": "#9c520f", "l": "#fdf0e3"}, {"id": "u5", "title": "Unit 5 – Bonding", "c": "#0e7490", "d": "#0b5566", "l": "#e2f4f8"}, {"id": "u6", "title": "Unit 6 – Naming & Formulas", "c": "#2e7d32", "d": "#1d5420", "l": "#e8f5e9"}];
const UNIT_FIGS = {"ruler": {"src": "figs/ruler.svg", "label": "Ruler (cm)"}, "cylinder": {"src": "figs/cylinder.svg", "label": "Graduated cylinder (mL)"}, "orbC": {"src": "figs/orb_C.svg", "label": "Orbital diagram"}, "orbO": {"src": "figs/orb_O.svg", "label": "Orbital diagram"}, "orbBad": {"src": "figs/orb_bad.svg", "label": "Orbital diagram"}};
const TOPICS = [
{
"unit": "u1",
"id": "chem-matter",
"title": "Chemistry & Matter",
"blurb": "What chemistry studies, mass vs. weight, conservation of matter",
"slides": [
"u1s1-02",
"u1s1-03",
"u1s1-07",
"u1s1-08",
"u1s2-01",
"u1s2-03"
],
"qs": [
{
"q": "Chemistry is best described as the study of",
"o": [
"energy only",
"living things",
"matter and how it changes",
"forces and motion"
],
"a": 2,
"ex": "Chemistry = the study of matter and its changes.",
"s": "u1s1-02"
},
{
"q": "Matter is anything that",
"o": [
"can be seen",
"gives off energy",
"has mass and takes up space",
"is a solid or liquid"
],
"a": 2,
"ex": "Matter has mass and occupies space.",
"s": "u1s1-03"
},
{
"q": "An astronaut's mass on the Moon compared with on Earth is",
"o": [
"about one-sixth",
"the same",
"zero",
"larger"
],
"a": 1,
"ex": "Mass is the amount of matter; weight is the pull of gravity.",
"s": "u1s1-07"
},
{
"q": "Wood burns in a sealed jar. The total mass of the jar and its contents afterward is",
"o": [
"less",
"greater",
"zero",
"the same"
],
"a": 3,
"ex": "Law of conservation of matter: matter is not created or destroyed.",
"s": "u1s1-08"
},
{
"q": "Two or more atoms chemically bonded together form a",
"o": [
"molecule",
"proton",
"mixture",
"nucleus"
],
"a": 0,
"ex": "Bonded atoms = a molecule.",
"s": "u1s2-01"
}
]
},
{
"unit": "u1",
"id": "data-types",
"title": "Qualitative & Quantitative Data",
"blurb": "Descriptions vs. measurements",
"slides": [
"u1s3-01",
"u1s3-02",
"u1s3-03"
],
"qs": [
{
"q": "Which observation is quantitative?",
"o": [
"The solution is blue.",
"The block has a mass of 12.6 g.",
"The gas smells like rotten eggs.",
"The metal is shiny."
],
"a": 1,
"ex": "Quantitative = a measured number.",
"s": "u1s3-03"
},
{
"q": "Which observation is qualitative?",
"o": [
"The powder is white and grainy.",
"The liquid boils at 78 °C.",
"The rod is 15.2 cm long.",
"The flask holds 250 mL."
],
"a": 0,
"ex": "Qualitative = description, no numbers.",
"s": "u1s3-02"
},
{
"q": "\"Lead was detected in the water sample\" is",
"o": [
"a theory",
"quantitative: it gives an amount",
"a law",
"qualitative: it tells whether lead is present"
],
"a": 3,
"ex": "Presence or absence of a substance is qualitative.",
"s": "u1s3-02"
},
{
"q": "\"Water has a boiling point of 100 °C\" is",
"o": [
"qualitative data",
"quantitative data",
"a hypothesis",
"an inference"
],
"a": 1,
"ex": "It is a measured number.",
"s": "u1s3-03"
},
{
"q": "Quantitative data tells you",
"o": [
"what color something is",
"how much of something there is",
"whether a substance is present",
"what something smells like"
],
"a": 1,
"ex": "Quantitative data gives the amount.",
"s": "u1s3-03"
}
]
},
{
"unit": "u1",
"id": "si-prefixes",
"title": "SI Units & Metric Prefixes",
"blurb": "Base units, kilo to nano",
"slides": [
"u1s3-07",
"u1s3-08",
"u1s3-09",
"u1s3-10"
],
"qs": [
{
"type": "label",
"q": "Click each number and type the metric prefix for that power of ten.",
"img": "diagrams/prefixes.svg",
"kind": "word",
"blanks": [
{
"x": 30.6,
"y": 14.2,
"ans": [
"kilo",
"k"
],
"show": "kilo"
},
{
"x": 50.6,
"y": 43.1,
"ans": [
"centi",
"c"
],
"show": "centi"
},
{
"x": 60.6,
"y": 57.6,
"ans": [
"milli",
"m"
],
"show": "milli"
},
{
"x": 70.6,
"y": 72.0,
"ans": [
"micro",
"μ",
"u"
],
"show": "micro"
},
{
"x": 80.6,
"y": 86.4,
"ans": [
"nano",
"n"
],
"show": "nano",
"tag": "below"
}
],
"ex": "kilo 10³, centi 10⁻², milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹.",
"s": "u1s3-09",
"extra": [
"mega",
"giga",
"deci",
"pico"
]
},
{
"q": "Which is the SI base unit of mass?",
"o": [
"gram",
"pound",
"kilogram",
"newton"
],
"a": 2,
"ex": "The SI base unit of mass is the kilogram (kg).",
"s": "u1s3-08"
},
{
"q": "The prefix milli- means",
"o": [
"10³",
"10⁻²",
"10⁻³",
"10⁻⁶"
],
"a": 2,
"ex": "milli = 10⁻³ (1 mL = 0.001 L).",
"s": "u1s3-09"
},
{
"q": "How many nanometers are in 1 meter?",
"o": [
"1,000",
"1,000,000",
"1 × 10⁻⁹",
"1 × 10⁹"
],
"a": 3,
"ex": "nano = 10⁻⁹, so 1 m = 10⁹ nm.",
"s": "u1s3-09"
},
{
"q": "Which list goes from largest to smallest?",
"o": [
"milli, centi, kilo",
"kilo, centi, milli",
"centi, kilo, milli",
"nano, micro, milli"
],
"a": 1,
"ex": "kilo (10³) > centi (10⁻²) > milli (10⁻³).",
"s": "u1s3-09"
}
]
},
{
"unit": "u1",
"id": "sci-notation",
"title": "Scientific Notation",
"blurb": "Writing very large and very small numbers",
"slides": [
"u1s3-11",
"u1s3-12",
"u1s3-13"
],
"qs": [
{
"q": "What is 0.000731 m written in scientific notation?",
"o": [
"7.31×10⁴ m",
"73.1×10⁻⁵ m",
"7.31×10⁻⁴ m",
"7.31×10⁻³ m"
],
"a": 2,
"ex": "Move the decimal 4 places right → 7.31×10⁻⁴ m.",
"s": "u1s3-13"
},
{
"q": "A sample has a mass of 0.0000437 kg. Which shows this in scientific notation with 3 significant figures?",
"o": [
"4.37 × 10⁵ kg",
"4.4 × 10⁻⁵ kg",
"43.7 × 10⁻⁶ kg",
"4.37 × 10⁻⁵ kg"
],
"a": 3,
"ex": "Move the decimal 5 places right → 10⁻⁵; keep 4.37.",
"s": "u1s3-13"
},
{
"q": "Write 86,000,000 in scientific notation.",
"o": [
"8.6 × 10⁻⁷",
"86 × 10⁶",
"8.6 × 10⁶",
"8.6 × 10⁷"
],
"a": 3,
"ex": "Decimal moves 7 places left → 10⁷.",
"s": "u1s3-13"
},
{
"q": "3.05 × 10³ written as a regular number is",
"o": [
"305",
"0.00305",
"30,500",
"3,050"
],
"a": 3,
"ex": "Move the decimal 3 places right: 3,050.",
"s": "u1s3-12"
},
{
"q": "In correct scientific notation, the first number must be",
"o": [
"between 0 and 1",
"between 1 and 10",
"a whole number",
"larger than 10"
],
"a": 1,
"ex": "One nonzero digit before the decimal (1 ≤ number < 10).",
"s": "u1s3-12"
}
]
},
{
"unit": "u1",
"id": "dim-analysis",
"title": "Unit Conversions",
"blurb": "Dimensional analysis, multi-step and rate conversions",
"slides": [
"u1s3-38",
"u1s3-39",
"u1s3-40"
],
"qs": [
{
"q": "A cheetah can run 29 m/s. Convert this speed to km/h, rounded to the proper number of significant figures.",
"o": [
"1.0×10² km/h",
"104.4 km/h",
"8.1 km/h",
"0.029 km/h"
],
"a": 0,
"ex": "29 × 3600 ÷ 1000 = 104.4 → 2 sig figs: 1.0×10² km/h.",
"s": "u1s3-40"
},
{
"q": "Convert 452 cm to km.",
"o": [
"4.52 × 10⁵ km",
"4.52 × 10⁻⁵ km",
"0.00452 km",
"4.52 km"
],
"a": 2,
"ex": "452 cm → 4.52 m → 0.00452 km.",
"s": "u1s3-40"
},
{
"q": "Convert 34 L to mL.",
"o": [
"3.4 × 10⁴ mL",
"3.4 × 10⁻³ mL",
"340 mL",
"0.034 mL"
],
"a": 0,
"ex": "1 L = 1000 mL: 34 × 1000 = 34,000 mL.",
"s": "u1s3-40"
},
{
"q": "Which conversion factor changes grams to kilograms?",
"o": [
"1 kg / 1000 g",
"1000 g / 1 kg",
"1 g / 1000 kg",
"1000 kg / 1 g"
],
"a": 0,
"ex": "The unit you want goes on top; grams cancel on the bottom.",
"s": "u1s3-40"
},
{
"q": "Convert 2.5 hours to seconds.",
"o": [
"9,000 s",
"150 s",
"900 s",
"2.5 × 10⁴ s"
],
"a": 0,
"ex": "2.5 h × 60 min/h × 60 s/min = 9,000 s.",
"s": "u1s3-38"
}
]
},
{
"unit": "u1",
"id": "reading-measure",
"title": "Reading Measurements",
"blurb": "Certain digits plus one estimated digit",
"slides": [
"u1s3-19",
"u1s3-21",
"u1s3-22",
"u1s3-24"
],
"qs": [
{
"q": "A ruler is marked every 0.1 cm. The end of an object sits a little past halfway between 4.3 cm and 4.4 cm. Which reading is recorded correctly?",
"o": [
"4.36 cm",
"4.3 cm",
"4.364 cm",
"4 cm"
],
"a": 0,
"ex": "Read to one estimated digit past the smallest mark (0.01 cm) → 4.36 cm.",
"s": "u1s3-24"
},
{
"q": "Which reading of the ruler (marked every 0.1 cm) is recorded correctly?",
"o": [
"5.4 cm",
"5.372 cm",
"5.37 cm",
"5 cm"
],
"a": 2,
"ex": "Read to one estimated digit past the smallest mark (0.01 cm).",
"s": "u1s3-24",
"fig": "ruler"
},
{
"q": "What is the volume in the graduated cylinder (marked every 0.2 mL)? Read the bottom of the meniscus.",
"o": [
"36.4 mL",
"36.40 mL",
"36 mL",
"37.4 mL"
],
"a": 0,
"ex": "Marks every 0.2 mL → estimate to 0.1 mL: 36.4 mL.",
"s": "u1s3-21",
"fig": "cylinder"
},
{
"q": "A student records 21.6 mL. Which digit is estimated?",
"o": [
"6",
"1",
"2",
"none"
],
"a": 0,
"ex": "The last digit recorded is the estimated one.",
"s": "u1s3-24"
},
{
"q": "A volume is read at the",
"o": [
"top of the meniscus",
"top of the cylinder",
"bottom of the meniscus",
"highest mark"
],
"a": 2,
"ex": "Read the bottom of the curved surface at eye level.",
"s": "u1s3-21"
}
]
},
{
"unit": "u1",
"id": "sigfig-count",
"title": "Counting Significant Figures",
"blurb": "Leading, captive and trailing zeros",
"slides": [
"u1s3-25",
"u1s3-26",
"u1s3-27",
"u1s3-28",
"u1s3-29"
],
"qs": [
{
"q": "How many significant figures are in the measurement 0.004020 g?",
"o": [
"3",
"4",
"6",
"7"
],
"a": 1,
"ex": "Leading zeros don't count; the 4, 0, 2 and trailing 0 do → 4.",
"s": "u1s3-29"
},
{
"q": "How many significant figures are in 0.070820 g?",
"o": [
"5",
"4",
"6",
"7"
],
"a": 0,
"ex": "Leading zeros don't count: 7, 0, 8, 2, 0 → 5.",
"s": "u1s3-29"
},
{
"q": "How many significant figures are in 2,005 m?",
"o": [
"2",
"3",
"4",
"1"
],
"a": 2,
"ex": "Zeros between nonzero digits count.",
"s": "u1s3-26"
},
{
"q": "How many significant figures are in 4,300 g (no decimal point)?",
"o": [
"3",
"2",
"4",
"5"
],
"a": 1,
"ex": "Trailing zeros without a decimal point are not significant.",
"s": "u1s3-28"
},
{
"q": "How many significant figures are in 60.0 s?",
"o": [
"1",
"3",
"2",
"4"
],
"a": 1,
"ex": "Trailing zeros after a decimal point count.",
"s": "u1s3-27"
}
]
},
{
"unit": "u1",
"id": "sigfig-math",
"title": "Sig Figs in Calculations",
"blurb": "Add/subtract by decimal places; multiply/divide by sig figs",
"slides": [
"u1s3-35",
"u1s3-36"
],
"qs": [
{
"q": "Multiply and round to the proper number of significant figures: 4.52 cm × 2.1 cm =",
"o": [
"9.492 cm²",
"9.49 cm²",
"9 cm²",
"9.5 cm²"
],
"a": 3,
"ex": "9.492 → 2 sig figs (from 2.1) → 9.5 cm².",
"s": "u1s3-35"
},
{
"q": "Divide and round correctly: 48.0 g ÷ 8.0 mL =",
"o": [
"6.0 g/mL",
"6 g/mL",
"6.00 g/mL",
"6.000 g/mL"
],
"a": 0,
"ex": "8.0 has 2 sig figs → 6.0 g/mL.",
"s": "u1s3-35"
},
{
"q": "Add and round correctly: 3.84 cm + 5126.7 cm + 0.58 cm =",
"o": [
"5131.1 cm",
"5131.12 cm",
"5131 cm",
"5.1 × 10³ cm"
],
"a": 0,
"ex": "Fewest decimal places is 1 (5126.7) → 5131.1 cm.",
"s": "u1s3-36"
},
{
"q": "Subtract and round correctly: 25.60 g − 4.2 g =",
"o": [
"21.4 g",
"21.40 g",
"21 g",
"21.400 g"
],
"a": 0,
"ex": "4.2 has 1 decimal place → 21.4 g.",
"s": "u1s3-36"
},
{
"q": "When multiplying or dividing, the answer keeps the same number of",
"o": [
"decimal places as the least precise value",
"digits as the largest value",
"significant figures as the value with the fewest",
"significant figures as the first value"
],
"a": 2,
"ex": "Multiply/divide → fewest sig figs.",
"s": "u1s3-35"
}
]
},
{
"unit": "u1",
"id": "acc-prec",
"title": "Accuracy & Precision",
"blurb": "Close to the true value vs. close to each other",
"slides": [
"u1s3-30",
"u1s3-31",
"u1s3-32",
"u1s3-34"
],
"qs": [
{
"q": "A 5.00 g standard mass is weighed three times: 4.71 g, 4.72 g, 4.70 g. The measurements are",
"o": [
"accurate and precise.",
"precise but not accurate.",
"accurate but not precise.",
"neither accurate nor precise."
],
"a": 1,
"ex": "Close to each other (precise) but far from 5.00 g (not accurate).",
"s": "u1s3-31"
},
{
"q": "Two balances weigh the same object twice. Balance A: 8.4021 g and 8.3870 g. Balance B: 8.4512 g and 8.4530 g. Which is more precise?",
"o": [
"Balance B",
"Balance A",
"They are equally precise",
"Cannot be determined"
],
"a": 0,
"ex": "B's readings are closer to each other.",
"s": "u1s3-30"
},
{
"q": "Accuracy describes how close a measurement is to",
"o": [
"other measurements",
"the average of the class",
"zero",
"the true (accepted) value"
],
"a": 3,
"ex": "Accuracy = close to the accepted value.",
"s": "u1s3-30"
},
{
"q": "Darts land scattered all over the board, far from the center. The throws are",
"o": [
"neither accurate nor precise",
"precise only",
"accurate only",
"accurate and precise"
],
"a": 0,
"ex": "Not close together and not on target.",
"s": "u1s3-31"
},
{
"q": "A dispenser set to 296 mL gives 296.1, 295.9 and 296.0 mL. It is",
"o": [
"precise but not accurate",
"accurate and precise",
"accurate but not precise",
"neither"
],
"a": 1,
"ex": "Close to 296 and close to each other.",
"s": "u1s3-34"
}
]
},
{
"unit": "u1",
"id": "density",
"title": "Density & Percent Error",
"blurb": "D = m/V, solving for m or V, percent error",
"slides": [
"u1s3-16",
"u1s3-17"
],
"qs": [
{
"q": "A student measures the density of aluminum as 2.85 g/mL. The accepted value is 2.70 g/mL. What is the percent error?",
"o": [
"+0.15%",
"+5.26%",
"−5.56%",
"+5.56%"
],
"a": 3,
"ex": "(2.85 − 2.70) ÷ 2.70 × 100 = +5.56%.",
"s": "u1s3-16"
},
{
"q": "A metal block has a mass of 25.48 g and a volume of 3.20 cm³. What is its density with the proper number of significant figures?",
"o": [
"7.9625 g/cm³",
"7.96 g/cm³",
"8.0 g/cm³",
"0.126 g/cm³"
],
"a": 1,
"ex": "25.48 ÷ 3.20 = 7.96 g/cm³ (3 sig figs).",
"s": "u1s3-16"
},
{
"q": "What volume does 45.0 g of aluminum occupy? (density of aluminum = 2.70 g/cm³)",
"o": [
"122 cm³",
"0.0600 cm³",
"16.7 cm³",
"47.7 cm³"
],
"a": 2,
"ex": "V = m ÷ D = 45.0 ÷ 2.70 = 16.7 cm³.",
"s": "u1s3-16"
},
{
"q": "An irregular solid has a density of 8.92 g/mL and a volume of 11.5 mL. What is its mass?",
"o": [
"0.776 g",
"20.4 g",
"1.29 g",
"103 g"
],
"a": 3,
"ex": "m = D × V = 8.92 × 11.5 = 103 g.",
"s": "u1s3-16"
},
{
"q": "A 40.0 mL liquid sample has a mass of 41.2 g. Its density is",
"o": [
"0.971 g/mL",
"1.03 g/L",
"1.03 g/mL",
"0.971 g/L"
],
"a": 2,
"ex": "D = 41.2 ÷ 40.0 = 1.03 g/mL.",
"s": "u1s3-16"
}
]
},
{
"unit": "u2",
"id": "classify",
"title": "Classifying Matter",
"blurb": "Elements, compounds, homogeneous and heterogeneous mixtures",
"slides": [
"u2-08",
"u2-09",
"u2-10",
"u2-11",
"u2-12",
"u2-13",
"u2-14",
"u2-15",
"u2-16",
"u2-17",
"u2-18"
],
"qs": [
{
"q": "Which of the following is a heterogeneous mixture?",
"o": [
"sugar dissolved in water",
"a garden salad",
"sodium chloride (NaCl)",
"pure iron"
],
"a": 1,
"ex": "You can see the parts (sugar water = homogeneous, NaCl = compound, iron = element).",
"s": "u2-17"
},
{
"q": "Nitrogen dioxide (NO₂) is",
"o": [
"an element",
"a heterogeneous mixture",
"a homogeneous mixture",
"a compound"
],
"a": 3,
"ex": "Two elements chemically combined = compound.",
"s": "u2-13"
},
{
"q": "Sugar fully dissolved in water is",
"o": [
"an element",
"a compound",
"a heterogeneous mixture",
"a homogeneous mixture"
],
"a": 3,
"ex": "Uniform throughout = homogeneous mixture (solution).",
"s": "u2-16"
},
{
"q": "Chicken noodle soup is",
"o": [
"an element",
"a heterogeneous mixture",
"a homogeneous mixture",
"a compound"
],
"a": 1,
"ex": "You can see different parts.",
"s": "u2-17"
},
{
"q": "Copper wire (pure Cu) is",
"o": [
"a homogeneous mixture",
"a compound",
"an element",
"a heterogeneous mixture"
],
"a": 2,
"ex": "One kind of atom = element.",
"s": "u2-08"
}
]
},
{
"unit": "u2",
"id": "phys-chem",
"title": "Physical & Chemical Changes",
"blurb": "Properties and changes; intensive vs. extensive",
"slides": [
"u2-19",
"u2-20",
"u2-21",
"u2-22",
"u2-23",
"u2-24"
],
"qs": [
{
"q": "Which of the following is a chemical change?",
"o": [
"boiling water",
"dissolving sugar in water",
"cutting paper",
"iron rusting"
],
"a": 3,
"ex": "Rusting makes a new substance (iron oxide).",
"s": "u2-23"
},
{
"q": "Which of the following is a chemical property?",
"o": [
"density",
"reactivity with acid",
"boiling point",
"color"
],
"a": 1,
"ex": "Reactivity can only be seen when the substance changes into a new one.",
"s": "u2-21"
},
{
"q": "Which is a chemical change?",
"o": [
"shredding paper",
"boiling water",
"a candle wick burning",
"dissolving salt in water"
],
"a": 2,
"ex": "Burning makes new substances.",
"s": "u2-23"
},
{
"q": "When ice melts, a ___ change occurs.",
"o": [
"chemical",
"no",
"nuclear",
"physical"
],
"a": 3,
"ex": "Changes of state are physical changes.",
"s": "u2-20"
},
{
"q": "Which is NOT a physical property?",
"o": [
"boiling point",
"mass",
"hardness",
"ability to rust"
],
"a": 3,
"ex": "Ability to rust is a chemical property.",
"s": "u2-21"
}
]
},
{
"unit": "u2",
"id": "states",
"title": "States & Changes of State",
"blurb": "Particle arrangement; melting to deposition",
"slides": [
"u2-01",
"u2-02",
"u2-03",
"u2-04",
"u2-05"
],
"qs": [
{
"q": "In which state are the particles closest together and only vibrating in place?",
"o": [
"solid",
"liquid",
"gas",
"plasma"
],
"a": 0,
"ex": "Solids have fixed positions.",
"s": "u2-02"
},
{
"type": "label",
"q": "Click each number and type the change of state shown by that arrow.",
"img": "diagrams/phases.svg",
"kind": "word",
"blanks": [
{
"x": 30.4,
"y": 43.9,
"ans": [
"melting",
"melt"
],
"show": "Melting"
},
{
"x": 39.3,
"y": 52.2,
"ans": [
"freezing",
"freeze",
"solidification"
],
"show": "Freezing"
},
{
"x": 50.0,
"y": 90.4,
"ans": [
"vaporization",
"vaporize",
"boiling",
"evaporation",
"evaporating"
],
"show": "Vaporization"
},
{
"x": 50.0,
"y": 75.0,
"ans": [
"condensation",
"condense"
],
"show": "Condensation"
},
{
"x": 60.7,
"y": 52.2,
"ans": [
"sublimation",
"sublime"
],
"show": "Sublimation"
},
{
"x": 69.6,
"y": 43.9,
"ans": [
"deposition",
"deposit"
],
"show": "Deposition"
}
],
"ex": "Solid→liquid melting, liquid→solid freezing, liquid→gas vaporization, gas→liquid condensation, solid→gas sublimation, gas→solid deposition.",
"s": "u2-03",
"extra": [
"evaporation"
]
},
{
"q": "Which state has a definite volume but takes the shape of its container?",
"o": [
"liquid",
"solid",
"gas",
"plasma"
],
"a": 0,
"ex": "Liquids flow but keep their volume.",
"s": "u2-04"
},
{
"q": "Dry ice turning directly into gas is",
"o": [
"melting",
"sublimation",
"evaporation",
"deposition"
],
"a": 1,
"ex": "Solid → gas = sublimation.",
"s": "u2-03"
},
{
"q": "Frost forming directly from water vapor is",
"o": [
"condensation",
"deposition",
"freezing",
"sublimation"
],
"a": 1,
"ex": "Gas → solid = deposition.",
"s": "u2-03"
}
]
},
{
"unit": "u2",
"id": "energy-heat",
"title": "Energy & Heat Flow",
"blurb": "Kinetic, potential and thermal energy; exothermic vs. endothermic",
"slides": [
"u2-27",
"u2-28",
"u2-31",
"u2-32",
"u2-35",
"u2-36",
"u2-37"
],
"qs": [
{
"type": "label",
"q": "Click each number and type what is happening on that part of the heating curve.",
"img": "diagrams/heating.svg",
"kind": "word",
"blanks": [
{
"x": 15.5,
"y": 70.0,
"ans": [
"solid"
],
"show": "Solid"
},
{
"x": 34.2,
"y": 58.0,
"ans": [
"melting",
"melt",
"solid and liquid",
"freezing"
],
"show": "Melting"
},
{
"x": 48.0,
"y": 41.0,
"ans": [
"liquid"
],
"show": "Liquid"
},
{
"x": 71.7,
"y": 38.0,
"ans": [
"boiling",
"vaporization",
"liquid and gas",
"evaporation",
"boil"
],
"show": "Boiling"
},
{
"x": 84.0,
"y": 11.0,
"ans": [
"gas",
"vapor"
],
"show": "Gas"
}
],
"ex": "Slopes = one state heating up; flat parts = a change of state.",
"s": "u2-03"
},
{
"q": "A ball held at the top of a staircase has mostly",
"o": [
"potential energy",
"kinetic energy",
"thermal energy",
"no energy"
],
"a": 0,
"ex": "Stored energy of position = potential.",
"s": "u2-28"
},
{
"q": "Heat always flows from",
"o": [
"cold to hot",
"large to small objects",
"hot to cold",
"liquids to solids"
],
"a": 2,
"ex": "Thermal energy moves from the hotter object to the colder one.",
"s": "u2-35"
},
{
"q": "A process that releases heat to the surroundings is",
"o": [
"endothermic",
"isothermal",
"exothermic",
"nuclear"
],
"a": 2,
"ex": "Exo = heat goes out; surroundings get warmer.",
"s": "u2-37"
},
{
"q": "An ice pack feels cold because the reaction inside",
"o": [
"absorbs heat from your hand",
"releases heat",
"creates cold",
"destroys heat"
],
"a": 0,
"ex": "Endothermic: absorbs heat from the surroundings.",
"s": "u2-37"
}
]
},
{
"unit": "u2",
"id": "temperature",
"title": "Temperature Scales",
"blurb": "Celsius, Kelvin and Fahrenheit",
"slides": [
"u2-33",
"u1s3-41",
"u1s3-42",
"u1s3-43"
],
"qs": [
{
"q": "Convert 25°C to kelvin.",
"o": [
"248 K",
"298 K",
"77 K",
"−248 K"
],
"a": 1,
"ex": "K = °C + 273 = 25 + 273 = 298 K.",
"s": "u2-33"
},
{
"q": "Convert 250 K to °C.",
"o": [
"−23 °C",
"523 °C",
"23 °C",
"−523 °C"
],
"a": 0,
"ex": "°C = K − 273 = −23 °C.",
"s": "u2-33"
},
{
"q": "0 K (absolute zero) is the temperature at which",
"o": [
"water freezes",
"gases expand",
"water boils",
"particle motion is at a minimum"
],
"a": 3,
"ex": "Kelvin starts at absolute zero; no negative kelvin values.",
"s": "u1s3-41"
},
{
"q": "Water boils at",
"o": [
"373 K",
"212 °C",
"100 K",
"273 °C"
],
"a": 0,
"ex": "100 °C + 273 = 373 K (212 °F).",
"s": "u1s3-42"
},
{
"q": "Convert −15 °C to kelvin.",
"o": [
"258 K",
"288 K",
"−258 K",
"−288 K"
],
"a": 0,
"ex": "K = °C + 273 = −15 + 273 = 258 K.",
"s": "u2-33"
}
]
},
{
"unit": "u2",
"id": "energy-units",
"title": "Energy Units",
"blurb": "J, kJ, cal, kcal and food Calories",
"slides": [
"u2-39",
"u2-40",
"u2-41",
"u2-42"
],
"qs": [
{
"q": "How many joules are in 500. cal? (1 cal = 4.184 J)",
"o": [
"119 J",
"504 J",
"2,090 J",
"2.09×10⁵ J"
],
"a": 2,
"ex": "500. cal × 4.184 J/cal = 2,092 → 2,090 J.",
"s": "u2-41"
},
{
"q": "How many calories are in 4562.8 J? (1 cal = 4.184 J)",
"o": [
"19091. cal",
"19091 cal",
"109.1 cal",
"1090.5 cal"
],
"a": 3,
"ex": "4562.8 ÷ 4.184 = 1090.5 cal.",
"s": "u2-41"
},
{
"q": "A food label lists 150 Calories. How many calories (small c) is this?",
"o": [
"150 cal",
"150,000 cal",
"1,500 cal",
"0.150 cal"
],
"a": 1,
"ex": "1 Calorie = 1 kcal = 1000 cal.",
"s": "u2-42"
},
{
"q": "Convert 3.5 kJ to J.",
"o": [
"0.0035 J",
"3,500 J",
"350 J",
"35,000 J"
],
"a": 1,
"ex": "1 kJ = 1000 J.",
"s": "u2-41"
},
{
"q": "A snack has 10 g of fat. About how many Calories come from the fat? (fat = 9 Cal/g)",
"o": [
"90 Cal",
"40 Cal",
"19 Cal",
"900 Cal"
],
"a": 0,
"ex": "10 g × 9 Cal/g = 90 Cal.",
"s": "u2-42"
}
]
},
{
"unit": "u2",
"id": "specific-heat",
"title": "Specific Heat (q = mcΔT)",
"blurb": "Solving for q, m, c or ΔT",
"slides": [
"u2-43",
"u2-44",
"u2-45",
"u2-46",
"u2-47",
"u2-48",
"u2-49"
],
"qs": [
{
"q": "How much energy is needed to raise the temperature of 20.0 g of water from 20.0°C to 45.0°C? (Water has a specific heat of 4.18 J/g°C.)",
"o": [
"3,760 J",
"2,090 J",
"83.6 J",
"1,670 J"
],
"a": 1,
"ex": "q = mcΔT = 20.0 × 4.18 × 25.0 = 2,090 J.",
"s": "u2-47"
},
{
"q": "500. J of heat is added to 25.0 g of water at 20.0°C. What is the final temperature? (c of water = 4.18 J/g°C)",
"o": [
"4.78°C",
"24.8°C",
"15.2°C",
"44.8°C"
],
"a": 1,
"ex": "ΔT = 500. ÷ (25.0 × 4.18) = 4.78°C; 20.0 + 4.78 = 24.8°C.",
"s": "u2-47"
},
{
"q": "How much energy is needed to raise 40.0 g of iron from 20.0 °C to 30.0 °C? (c = 0.450 J/g°C)",
"o": [
"18 J",
"180. J",
"400. J",
"4.50 J"
],
"a": 1,
"ex": "q = 40.0 × 0.450 × 10.0 = 180. J.",
"s": "u2-47"
},
{
"q": "What mass of aluminum needs 540 J to warm from 10.0 °C to 30.0 °C? (c = 0.900 J/g°C)",
"o": [
"0.0333 g",
"9.72 g",
"600. g",
"30.0 g"
],
"a": 3,
"ex": "m = q ÷ (cΔT) = 540 ÷ (0.900 × 20.0) = 30.0 g.",
"s": "u2-47"
},
{
"q": "A sample cools from 80 °C to 30 °C. The sign of q is",
"o": [
"negative: heat released",
"positive: heat absorbed",
"zero",
"cannot be known"
],
"a": 0,
"ex": "Tfinal < Tinitial → q is negative.",
"s": "u2-47"
}
]
},
{
"unit": "u2",
"id": "common-elements",
"title": "Common Elements",
"blurb": "Names and symbols",
"slides": [
"u2-25",
"u1s2-07"
],
"qs": [
{
"q": "What is the symbol for potassium?",
"o": [
"P",
"Po",
"Pt",
"K"
],
"a": 3,
"ex": "Potassium = K (from kalium).",
"s": "u1s2-07"
},
{
"q": "What is the symbol for sodium?",
"o": [
"Na",
"So",
"S",
"N"
],
"a": 0,
"ex": "Sodium = Na (from natrium).",
"s": "u1s2-07"
},
{
"q": "Cu is the symbol for",
"o": [
"carbon",
"copper",
"calcium",
"curium"
],
"a": 1,
"ex": "Cu = copper.",
"s": "u2-25"
},
{
"q": "Sn is the symbol for",
"o": [
"sulfur",
"silicon",
"sodium",
"tin"
],
"a": 3,
"ex": "Sn = tin (stannum).",
"s": "u2-25"
},
{
"q": "Which element has atomic number 79?",
"o": [
"gold",
"silver",
"lead",
"platinum"
],
"a": 0,
"ex": "Au, gold, is element 79.",
"s": "u2-25"
}
]
},
{
"unit": "u3",
"id": "atom-history",
"title": "History of the Atom",
"blurb": "Democritus, Dalton, Thomson, Millikan, Rutherford, Bohr",
"slides": [
"u3s1-01",
"u3s1-02",
"u3s1-03",
"u3s1-04",
"u3s1-05",
"u3s1-06",
"u3s1-07",
"u3s1-08",
"u3s1-09",
"u3s1-10",
"u3s1-11",
"u3s1-12",
"u1s2-02"
],
"qs": [
{
"q": "Thomson's cathode ray experiments discovered the",
"o": [
"proton",
"neutron",
"electron",
"nucleus"
],
"a": 2,
"ex": "Cathode rays were negative particles lighter than atoms.",
"s": "u3s1-03"
},
{
"q": "Thomson's model of the atom is called the",
"o": [
"planetary model",
"solid sphere model",
"quantum model",
"plum pudding model"
],
"a": 3,
"ex": "Electrons spread through a positive sphere.",
"s": "u3s1-08"
},
{
"q": "In the gold foil experiment, most alpha particles passed straight through. This showed the atom is",
"o": [
"solid",
"negatively charged",
"mostly empty space",
"made of electrons only"
],
"a": 2,
"ex": "Rutherford: mostly empty space with a small dense nucleus.",
"s": "u3s1-11"
},
{
"q": "A few alpha particles bounced back from the gold foil because they hit",
"o": [
"a small, dense, positive nucleus",
"electrons",
"empty space",
"neutrons only"
],
"a": 0,
"ex": "Deflection = collision with the heavy positive nucleus.",
"s": "u3s1-12"
},
{
"q": "Millikan's oil drop experiment measured",
"o": [
"the mass of the proton",
"the size of the nucleus",
"the charge of the electron",
"the speed of light"
],
"a": 2,
"ex": "Charge of an electron = 1.6 × 10⁻¹⁹ C.",
"s": "u3s1-07"
}
]
},
{
"unit": "u3",
"id": "subatomic",
"title": "Subatomic Particles",
"blurb": "Protons, neutrons, electrons; atomic and mass number",
"slides": [
"u3s2-01",
"u3s2-02",
"u3s2-03",
"u3s2-04",
"u3s2-05",
"u3s2-06",
"u3s2-07"
],
"qs": [
{
"q": "Which particles are found in the nucleus of an atom?",
"o": [
"protons and electrons",
"neutrons only",
"protons and neutrons",
"electrons only"
],
"a": 2,
"ex": "Electrons are outside the nucleus.",
"s": "u3s2-01"
},
{
"type": "label",
"q": "Click each number and type the part of the atom.",
"img": "diagrams/atom.svg",
"kind": "word",
"blanks": [
{
"x": 15.6,
"y": 19.6,
"ans": [
"nucleus"
],
"show": "Nucleus"
},
{
"x": 73.4,
"y": 82.6,
"ans": [
"proton",
"protons"
],
"show": "Proton"
},
{
"x": 68.8,
"y": 10.9,
"ans": [
"neutron",
"neutrons"
],
"show": "Neutron"
},
{
"x": 85.2,
"y": 69.6,
"ans": [
"electron",
"electrons"
],
"show": "Electron"
},
{
"x": 18.8,
"y": 60.9,
"ans": [
"electron cloud",
"cloud",
"orbital",
"orbitals",
"electron orbitals"
],
"show": "Electron cloud"
}
],
"ex": "Protons (+) and neutrons in the nucleus; electrons (−) in the cloud.",
"s": "u3s2-01"
},
{
"q": "What two regions make up an atom?",
"o": [
"protons and electron shells",
"protons and neutrons",
"the nucleus and neutron orbitals",
"the nucleus and the electron cloud (orbitals)"
],
"a": 3,
"ex": "Nucleus in the center; electrons in orbitals around it.",
"s": "u3s2-01"
},
{
"q": "The atomic number tells the number of",
"o": [
"neutrons",
"atoms",
"protons",
"electrons in an ion"
],
"a": 2,
"ex": "Atomic number (Z) = protons.",
"s": "u3s2-05"
},
{
"q": "Mass number equals",
"o": [
"protons + neutrons",
"protons only",
"protons + electrons",
"neutrons − protons"
],
"a": 0,
"ex": "A = protons + neutrons.",
"s": "u3s2-07"
}
]
},
{
"unit": "u3",
"id": "ions-pne",
"title": "Protons, Neutrons & Electrons in Atoms and Ions",
"blurb": "Charge = protons − electrons",
"slides": [
"u3s2-07",
"u3s2-08",
"u3s2-09",
"u3s2-10"
],
"qs": [
{
"q": "How many protons, neutrons and electrons are in a neutral atom of iron-56?",
"o": [
"p = 26, n = 30, e = 26",
"p = 26, n = 56, e = 26",
"p = 30, n = 26, e = 30",
"p = 26, n = 30, e = 23"
],
"a": 0,
"ex": "p = atomic number 26; n = 56 − 26 = 30; neutral so e = 26.",
"s": "u3s2-07"
},
{
"q": "An ion has 16 protons and 18 electrons. What is its charge?",
"o": [
"+2",
"−18",
"+18",
"−2"
],
"a": 3,
"ex": "16 − 18 = −2 (two extra electrons).",
"s": "u3s2-08"
},
{
"q": "How many protons, neutrons and electrons are in bromine-81?",
"o": [
"p = 35, n = 46, e = 35",
"p = 81, n = 35, e = 81",
"p = 35, n = 45, e = 36",
"p = 35, n = 46, e = 34"
],
"a": 0,
"ex": "Z = 35; n = 81 − 35 = 46; neutral so e = 35.",
"s": "u3s2-07"
},
{
"q": "How many electrons does Al³⁺ have?",
"o": [
"13",
"16",
"10",
"3"
],
"a": 2,
"ex": "13 protons − 3 = 10 electrons.",
"s": "u3s2-08"
},
{
"q": "A negative ion is called",
"o": [
"a cation",
"an isotope",
"an anion",
"a nucleus"
],
"a": 2,
"ex": "Anion: gained electrons, negative.",
"s": "u3s2-09"
}
]
},
{
"unit": "u3",
"id": "isotopes",
"title": "Isotopes",
"blurb": "Same protons, different neutrons",
"slides": [
"u3s2-10",
"u3s2-11",
"u3s2-12"
],
"qs": [
{
"q": "Isotopes of the same element have different numbers of",
"o": [
"protons.",
"neutrons.",
"electrons.",
"valence electrons."
],
"a": 1,
"ex": "Same protons, different neutrons → different mass number.",
"s": "u3s2-11"
},
{
"q": "Most magnesium atoms have 12 protons and 12 neutrons. Which could be another isotope of magnesium?",
"o": [
"13 protons, 13 neutrons",
"12 protons, 14 neutrons",
"11 protons, 12 neutrons",
"10 protons, 14 neutrons"
],
"a": 1,
"ex": "Same element = same protons (12); neutrons differ.",
"s": "u3s2-11"
},
{
"q": "Carbon-12 and carbon-14 differ in their",
"o": [
"atomic number",
"mass number",
"number of protons",
"chemical symbol"
],
"a": 1,
"ex": "Mass numbers 12 and 14; both have 6 protons.",
"s": "u3s2-11"
},
{
"q": "Deuterium (hydrogen-2) has",
"o": [
"2 protons, 0 neutrons",
"1 proton, 1 neutron",
"1 proton, 2 neutrons",
"0 protons, 2 neutrons"
],
"a": 1,
"ex": "Hydrogen always has 1 proton; mass 2 → 1 neutron.",
"s": "u3s2-12"
},
{
"q": "In the isotope symbol ⁵⁶Fe, the number 56 is the",
"o": [
"atomic number",
"mass number",
"number of neutrons",
"charge"
],
"a": 1,
"ex": "Mass number is written at the upper left.",
"s": "u3s2-10"
}
]
},
{
"unit": "u3",
"id": "avg-mass",
"title": "Average Atomic Mass",
"blurb": "Weighted average from % abundance",
"slides": [
"u3s2-13",
"u3s2-14",
"u3s2-15"
],
"qs": [
{
"q": "Element X has two isotopes: 60.0% has a mass of 10.0 amu and 40.0% has a mass of 11.0 amu. What is the average atomic mass of X?",
"o": [
"10.4 amu",
"10.5 amu",
"10.6 amu",
"21.0 amu"
],
"a": 0,
"ex": "(0.600 × 10.0) + (0.400 × 11.0) = 6.00 + 4.40 = 10.4 amu.",
"s": "u3s2-14"
},
{
"q": "Bromine has two isotopes: Br-79 (79.0 amu, 50.7%) and Br-81 (81.0 amu, 49.3%). What is the average atomic mass?",
"o": [
"79.0 amu",
"80.0 amu",
"81.0 amu",
"40.0 amu"
],
"a": 1,
"ex": "(0.507 × 79.0) + (0.493 × 81.0) = 80.0 amu.",
"s": "u3s2-14"
},
{
"q": "The average atomic mass of chlorine is 35.45 amu. Which isotope is most common?",
"o": [
"Cl-37",
"Cl-35",
"both equally",
"Cl-36"
],
"a": 1,
"ex": "The average is closest to the most abundant isotope.",
"s": "u3s2-14"
},
{
"q": "Before multiplying, a percent abundance of 92.2% is written as",
"o": [
"92.2",
"0.0922",
"9.22",
"0.922"
],
"a": 3,
"ex": "Divide the percent by 100.",
"s": "u3s2-14"
},
{
"q": "Why is the atomic mass on the periodic table usually not a whole number?",
"o": [
"electrons add mass",
"it is an average of the isotopes",
"protons have decimal masses",
"it is rounded wrong"
],
"a": 1,
"ex": "Weighted average of all naturally occurring isotopes.",
"s": "u3s2-13"
}
]
},
{
"unit": "u3",
"id": "ptable",
"title": "The Periodic Table",
"blurb": "Groups, periods, metals, nonmetals, metalloids, families",
"slides": [
"u3s3-01",
"u3s3-02",
"u3s3-03",
"u3s3-04",
"u3s3-05",
"u3s3-06",
"u3s3-07",
"u3s3-08",
"u4s3-04"
],
"qs": [
{
"q": "Which element is a halogen?",
"o": [
"Na",
"Ar",
"Ca",
"Br"
],
"a": 3,
"ex": "Group 17.",
"s": "u4s3-18"
},
{
"q": "Which element is a metalloid?",
"o": [
"Si",
"S",
"Fe",
"Kr"
],
"a": 0,
"ex": "Silicon sits on the staircase line.",
"s": "u3s3-07"
},
{
"type": "label",
"q": "Click each number and type the name of that region of the periodic table.",
"img": "diagrams/ptregions.svg",
"kind": "word",
"blanks": [
{
"x": 5.3,
"y": 23.8,
"ans": [
"alkali metals",
"alkali metal",
"alkali"
],
"show": "Alkali metals",
"tag": "below"
},
{
"x": 10.5,
"y": 42.8,
"ans": [
"alkaline earth metals",
"alkaline earth",
"alkaline earth metal"
],
"show": "Alkaline earth metals"
},
{
"x": 36.6,
"y": 47.8,
"ans": [
"transition metals",
"transition metal",
"transition"
],
"show": "Transition metals"
},
{
"x": 73.0,
"y": 38.3,
"ans": [
"metalloids",
"metalloid"
],
"show": "Metalloids",
"tag": "below"
},
{
"x": 88.6,
"y": 57.3,
"ans": [
"halogens",
"halogen"
],
"show": "Halogens",
"tag": "below"
},
{
"x": 93.8,
"y": 23.8,
"ans": [
"noble gases",
"noble gas",
"noble"
],
"show": "Noble gases",
"tag": "below"
},
{
"x": 52.2,
"y": 82.0,
"ans": [
"inner transition metals",
"inner transition",
"lanthanides and actinides",
"f block"
],
"show": "Inner transition metals"
}
],
"ex": "Group 1 alkali, group 2 alkaline earth, groups 3–12 transition, staircase metalloids, group 17 halogens, group 18 noble gases.",
"s": "u3s3-08"
},
{
"q": "Which element is an alkaline earth metal?",
"o": [
"Na",
"S",
"Cl",
"Ca"
],
"a": 3,
"ex": "Group 2 = alkaline earth metals.",
"s": "u4s3-17"
},
{
"q": "Which halogen is in period 4?",
"o": [
"chlorine",
"iodine",
"selenium",
"bromine"
],
"a": 3,
"ex": "Group 17, row 4 = Br.",
"s": "u4s3-18"
}
]
},
{
"unit": "u4",
"id": "waves",
"title": "Light as a Wave",
"blurb": "Wavelength, frequency, c = fλ, E = hf",
"slides": [
"u4s1-07",
"u4s1-14",
"u4s1-15",
"u4s1-16",
"u4s1-20",
"u4s1-21",
"u4s2-04",
"u4s2-05",
"u4s2-08"
],
"qs": [
{
"q": "Blue light has a wavelength of 450 nm and orange light has a wavelength of 600 nm. Which has more energy?",
"o": [
"blue",
"orange",
"They have the same energy.",
"It cannot be determined."
],
"a": 0,
"ex": "Shorter wavelength → higher frequency → more energy.",
"s": "u4s1-16"
},
{
"q": "A photon of visible light has a wavelength of 500. nm. What is its frequency? (c = 2.998×10⁸ m/s)",
"o": [
"6.00×10¹⁴ Hz",
"1.50×10¹¹ Hz",
"6.00×10⁵ Hz",
"1.67×10⁻¹⁵ Hz"
],
"a": 0,
"ex": "500. nm = 5.00×10⁻⁷ m; f = c ÷ λ = 6.00×10¹⁴ Hz.",
"s": "u4s1-21"
},
{
"q": "The same 500. nm photon has a frequency of 6.00×10¹⁴ Hz. What is its energy? (h = 6.626×10⁻³⁴ J·s)",
"o": [
"3.98×10⁻¹⁹ J",
"1.10×10⁻⁴⁸ J",
"9.06×10⁴⁷ J",
"3.98×10¹⁹ J"
],
"a": 0,
"ex": "E = hf = 6.626×10⁻³⁴ × 6.00×10¹⁴ = 3.98×10⁻¹⁹ J.",
"s": "u4s2-08"
},
{
"q": "Light wave A has a frequency of 4.2 × 10¹⁴ Hz. Light wave B has a frequency of 6.1 × 10¹⁴ Hz. Which has more energy?",
"o": [
"B",
"A",
"They are equal",
"Cannot be determined"
],
"a": 0,
"ex": "E = hf: higher frequency → more energy.",
"s": "u4s2-08"
},
{
"q": "Red light is about 700 nm and violet light is about 400 nm. Which has the higher frequency?",
"o": [
"red",
"cannot be determined",
"same frequency",
"violet"
],
"a": 3,
"ex": "Shorter wavelength → higher frequency.",
"s": "u4s1-16"
}
]
},
{
"unit": "u4",
"id": "spectrum",
"title": "Electromagnetic Spectrum & Photons",
"blurb": "Visible light order, photoelectric effect, wave–particle duality",
"slides": [
"u4s1-17",
"u4s1-19",
"u4s1-29",
"u4s1-31",
"u4s1-32",
"u4s2-06",
"u4s2-07"
],
"qs": [
{
"type": "label",
"q": "Click each number and type the color of light at that wavelength.",
"img": "diagrams/spectrum.svg",
"kind": "word",
"blanks": [
{
"x": 8.2,
"y": 11.0,
"ans": [
"violet",
"purple"
],
"show": "Violet"
},
{
"x": 26.1,
"y": 48.0,
"ans": [
"blue"
],
"show": "Blue"
},
{
"x": 44.0,
"y": 11.0,
"ans": [
"green"
],
"show": "Green"
},
{
"x": 59.0,
"y": 48.0,
"ans": [
"yellow"
],
"show": "Yellow"
},
{
"x": 70.9,
"y": 11.0,
"ans": [
"orange"
],
"show": "Orange"
},
{
"x": 91.7,
"y": 48.0,
"ans": [
"red"
],
"show": "Red",
"tag": "below"
}
],
"ex": "Violet ~400 nm → red ~700 nm.",
"s": "u4s1-17"
},
{
"q": "Which type of radiation has the highest energy?",
"o": [
"gamma rays",
"visible light",
"X-rays",
"radio waves"
],
"a": 0,
"ex": "Gamma rays: shortest wavelength, highest frequency.",
"s": "u4s1-17"
},
{
"q": "Which list of visible colors goes from longest to shortest wavelength?",
"o": [
"violet, blue, green, red",
"red, orange, yellow, green, blue, violet",
"red, green, orange, violet",
"blue, red, violet, green"
],
"a": 1,
"ex": "ROYGBV: red is longest, violet shortest.",
"s": "u4s1-19"
},
{
"q": "In the photoelectric effect, electrons are ejected only when the light",
"o": [
"is very bright",
"shines for a long time",
"is red",
"has a high enough frequency"
],
"a": 3,
"ex": "Below the threshold frequency, no electrons, no matter how bright.",
"s": "u4s1-31"
},
{
"q": "A packet (particle) of light energy is called a",
"o": [
"proton",
"photon",
"neutron",
"quark"
],
"a": 1,
"ex": "Light acts as a wave and as a stream of photons.",
"s": "u4s2-06"
}
]
},
{
"unit": "u4",
"id": "bohr",
"title": "Bohr Model & Emission Spectra",
"blurb": "Ground vs. excited state, flame tests, neon signs",
"slides": [
"u4s2-09",
"u4s2-10",
"u4s2-11",
"u4s1-33"
],
"qs": [
{
"q": "An electron drops from n = 5 to n = 2. Is energy absorbed or released?",
"o": [
"absorbed",
"released"
],
"a": 1,
"ex": "Dropping to a lower level releases energy as light.",
"s": "u4s2-09"
},
{
"q": "An electron drops from n = 5 to n = 2 in one atom and from n = 3 to n = 2 in another. Which drop gives off more energy?",
"o": [
"n = 5 → n = 2",
"n = 3 → n = 2",
"They are equal.",
"It cannot be determined."
],
"a": 0,
"ex": "Bigger drop → more energy, shorter wavelength.",
"s": "u4s2-11"
},
{
"type": "label",
"q": "Click each number and type whether energy is absorbed or emitted.",
"img": "diagrams/bohr.svg",
"kind": "word",
"blanks": [
{
"x": 35.9,
"y": 64.3,
"ans": [
"absorption",
"absorbed",
"absorb",
"absorbs"
],
"show": "Absorbed"
},
{
"x": 70.3,
"y": 64.3,
"ans": [
"emission",
"emitted",
"emit",
"released",
"release",
"emits"
],
"show": "Emitted"
}
],
"ex": "Up a level = absorbs energy; down a level = emits light.",
"s": "u4s2-10"
},
{
"q": "An electron in its lowest possible energy level is in the",
"o": [
"ground state",
"excited state",
"ionized state",
"nucleus"
],
"a": 0,
"ex": "Ground state = lowest energy.",
"s": "u4s2-09"
},
{
"q": "Flame tests give different colors for different metals because",
"o": [
"each metal burns at a different temperature",
"each element has its own energy levels and line spectrum",
"the flame changes color by itself",
"metals contain different dyes"
],
"a": 1,
"ex": "Each element's electrons drop between its own set of levels.",
"s": "u4s2-11"
}
]
},
{
"unit": "u4",
"id": "qm-model",
"title": "Quantum Model & Quantum Numbers",
"blurb": "Uncertainty principle, orbitals, n, l, mₗ, mₛ",
"slides": [
"u4s2-12",
"u4s2-13",
"u4s2-14",
"u4s2-15",
"u4s2-16",
"u4s2-17",
"u4s2-18",
"u4s2-19",
"u4s2-20",
"u4s2-21",
"u4s2-22",
"u4s2-23"
],
"qs": [
{
"q": "Which quantum number describes the shape of an orbital (s, p, d, f)?",
"o": [
"principal quantum number (n)",
"angular momentum quantum number (l)",
"magnetic quantum number (mₗ)",
"spin quantum number (mₛ)"
],
"a": 1,
"ex": "l sets the sublevel shape: l = 0 s, 1 p, 2 d, 3 f.",
"s": "u4s2-16"
},
{
"q": "What is the maximum number of electrons in one orbital?",
"o": [
"6",
"2",
"8",
"10"
],
"a": 1,
"ex": "Each orbital holds 2 electrons with opposite spins.",
"s": "u4s2-21"
},
{
"q": "Heisenberg's uncertainty principle says we cannot know an electron's exact",
"o": [
"mass and charge",
"position and velocity at the same time",
"spin and energy",
"color and frequency"
],
"a": 1,
"ex": "Electrons are described by probability regions (orbitals).",
"s": "u4s2-12"
},
{
"q": "In the quantum mechanical model, an orbital is",
"o": [
"a region where an electron is likely to be found",
"a fixed circular path",
"the nucleus",
"a type of photon"
],
"a": 0,
"ex": "Orbital = region of high probability.",
"s": "u4s2-13"
},
{
"q": "How many orbitals are in a p sublevel, and how many electrons can it hold?",
"o": [
"3 orbitals, 6 e⁻",
"1 orbital, 2 e⁻",
"5 orbitals, 10 e⁻",
"7 orbitals, 14 e⁻"
],
"a": 0,
"ex": "s 1/2, p 3/6, d 5/10, f 7/14.",
"s": "u4s2-18"
}
]
},
{
"unit": "u4",
"id": "e-config",
"title": "Electron Configurations",
"blurb": "Full and noble-gas notation",
"slides": [
"u4s2-24",
"u4s2-25",
"u4s2-26",
"u4s2-29",
"u4s2-31"
],
"qs": [
{
"q": "Which is the electron configuration of sulfur (S)?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶",
"1s² 2s² 2p⁶ 3s² 3p²",
"1s² 2s² 2p⁶ 3s² 3p⁴",
"1s² 2s² 2p⁶ 3s² 3d⁴"
],
"a": 2,
"ex": "16 electrons: 2 + 2 + 6 + 2 + 4.",
"s": "u4s2-29"
},
{
"q": "Which element has the noble gas configuration [Ne] 3s² 3p¹?",
"o": [
"magnesium",
"aluminum",
"silicon",
"boron"
],
"a": 1,
"ex": "10 + 3 = 13 electrons → aluminum.",
"s": "u4s2-31"
},
{
"q": "Which is the electron configuration of nickel (Ni, 28 electrons)?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸ 4p²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸",
"1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹²"
],
"a": 2,
"ex": "2+2+6+2+6+2+8 = 28; 4s fills before 3d.",
"s": "u4s2-29"
},
{
"q": "Which is the electron configuration of fluorine?",
"o": [
"1s² 2s² 2p⁶",
"1s² 2s² 2p³",
"1s² 2s² 2p⁵",
"1s² 2s² 2p⁶ 3s¹"
],
"a": 2,
"ex": "9 electrons: 2 + 2 + 5.",
"s": "u4s2-26"
},
{
"q": "Which element has the noble gas configuration [Kr] 5s² 4d¹⁰ 5p⁴?",
"o": [
"tellurium",
"selenium",
"sulfur",
"iodine"
],
"a": 0,
"ex": "Period 5, 4th p electron → group 16 → Te.",
"s": "u4s2-31"
}
]
},
{
"unit": "u4",
"id": "ion-config",
"title": "Configurations of Ions & Excited States",
"blurb": "Add or remove electrons; excited-state configs",
"slides": [
"u4s2-32",
"u4s2-33",
"u4s2-34",
"u4s2-39"
],
"qs": [
{
"q": "What is the electron configuration of the selenide ion, Se²⁻, and which noble gas has the same configuration?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ — krypton",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁴ — selenium",
"1s² 2s² 2p⁶ 3s² 3p⁶ — argon",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p² — germanium"
],
"a": 0,
"ex": "34 + 2 = 36 electrons = krypton, [Kr].",
"s": "u4s2-32"
},
{
"q": "What is the electron configuration of Ca²⁺?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
"1s² 2s² 2p⁶",
"1s² 2s² 2p⁶ 3s² 3p⁴",
"1s² 2s² 2p⁶ 3s² 3p⁶"
],
"a": 3,
"ex": "20 − 2 = 18 electrons (same as Ar).",
"s": "u4s2-33"
},
{
"q": "What is the electron configuration of O²⁻?",
"o": [
"1s² 2s² 2p⁶",
"1s² 2s² 2p⁴",
"1s² 2s² 2p²",
"1s² 2s² 2p⁶ 3s²"
],
"a": 0,
"ex": "8 + 2 = 10 electrons.",
"s": "u4s2-32"
},
{
"q": "Which is an excited-state configuration?",
"o": [
"1s² 2s¹ 2p⁴",
"1s² 2s² 2p³",
"1s² 2s² 2p⁶",
"1s² 2s²"
],
"a": 0,
"ex": "An electron moved up from 2s to 2p before 2s was full.",
"s": "u4s2-34"
},
{
"q": "For a positive ion, electrons are",
"o": [
"added to the last sublevel",
"added to the nucleus",
"removed from the outermost level",
"unchanged"
],
"a": 2,
"ex": "Cations lose electrons from the outermost energy level.",
"s": "u4s2-32"
}
]
},
{
"unit": "u4",
"id": "orbital-diagrams",
"title": "Orbital Diagrams",
"blurb": "Aufbau, Hund's rule, Pauli exclusion; unpaired electrons",
"slides": [
"u4s2-35",
"u4s2-36",
"u4s2-37",
"u4s2-38"
],
"qs": [
{
"q": "Which element has this orbital notation?",
"o": [
"oxygen",
"nitrogen",
"carbon",
"fluorine"
],
"a": 0,
"ex": "2 + 2 + 4 = 8 electrons → oxygen.",
"s": "u4s2-37",
"fig": "orbO"
},
{
"q": "Electrons fill orbitals of equal energy one at a time before any pair up. This is",
"o": [
"the Aufbau principle.",
"the Pauli exclusion principle.",
"Hund's rule.",
"the Heisenberg uncertainty principle."
],
"a": 2,
"ex": "Hund's rule: one electron in each orbital first, same spin.",
"s": "u4s2-38"
},
{
"q": "Which element has this orbital diagram?",
"o": [
"boron",
"nitrogen",
"oxygen",
"carbon"
],
"a": 3,
"ex": "2 + 2 + 2 = 6 electrons → carbon.",
"s": "u4s2-37",
"fig": "orbC"
},
{
"q": "Two electrons in the same orbital must have opposite spins. This is",
"o": [
"the Pauli exclusion principle",
"Hund's rule",
"the Aufbau principle",
"the octet rule"
],
"a": 0,
"ex": "Pauli: max 2 per orbital, opposite spins.",
"s": "u4s2-38"
},
{
"q": "Which rule does this orbital diagram break?",
"o": [
"Pauli exclusion principle",
"Aufbau principle",
"Hund's rule",
"none"
],
"a": 1,
"ex": "3s was filled before 2p was full; fill lowest energy first.",
"s": "u4s2-38",
"fig": "orbBad"
}
]
},
{
"unit": "u4",
"id": "valence-ions",
"title": "Valence Electrons & Ion Charges",
"blurb": "Octet rule; charge by group",
"slides": [
"u4s3-05",
"u4s3-06",
"u4s3-07",
"u4s3-08",
"u4s3-09",
"u4s3-10",
"u4s3-11",
"u4s3-12",
"u4s3-13",
"u4s3-14",
"u4s3-15"
],
"qs": [
{
"q": "When magnesium forms an ion, it",
"o": [
"gains 2 electrons.",
"loses 2 electrons.",
"loses 1 electron.",
"gains 6 electrons."
],
"a": 1,
"ex": "Mg → Mg²⁺ + 2e⁻.",
"s": "u4s3-09"
},
{
"q": "Nitrogen forms an ion with a −3 charge. This means a nitrogen atom ___ three electrons.",
"o": [
"loses",
"gains",
"shares",
"destroys"
],
"a": 1,
"ex": "Negative ion = gained electrons.",
"s": "u4s3-13"
},
{
"q": "Electrons in the outermost energy level that can be lost, gained or shared are",
"o": [
"core electrons",
"valence electrons",
"ions",
"photons"
],
"a": 1,
"ex": "Valence electrons take part in bonding.",
"s": "u4s3-05"
},
{
"q": "How many valence electrons does a neutral sulfur atom have?",
"o": [
"6",
"4",
"2",
"16"
],
"a": 0,
"ex": "Group 16 (6A) → 6 valence electrons.",
"s": "u4s3-05"
},
{
"q": "Which ion does aluminum form?",
"o": [
"Al⁺",
"Al³⁻",
"Al³⁺",
"Al⁵⁻"
],
"a": 2,
"ex": "Group 13: loses 3 electrons.",
"s": "u4s3-13"
}
]
},
{
"unit": "u4",
"id": "families",
"title": "Families, Blocks & History of the Table",
"blurb": "Mendeleev, Moseley, s/p/d/f blocks, diatomic elements, reactivity",
"slides": [
"u4s3-02",
"u4s3-03",
"u4s3-16",
"u4s3-17",
"u4s3-18",
"u4s3-19",
"u4s3-21",
"u4s3-24",
"u4s3-26"
],
"qs": [
{
"type": "label",
"q": "Click each number and type the block (s, p, d or f).",
"img": "diagrams/ptblocks.svg",
"kind": "word",
"blanks": [
{
"x": 5.3,
"y": 47.8,
"ans": [
"s",
"s block",
"sblock"
],
"show": "s"
},
{
"x": 36.6,
"y": 47.8,
"ans": [
"d",
"d block",
"dblock"
],
"show": "d"
},
{
"x": 78.2,
"y": 47.8,
"ans": [
"p",
"p block",
"pblock"
],
"show": "p"
},
{
"x": 52.2,
"y": 82.0,
"ans": [
"f",
"f block",
"fblock"
],
"show": "f"
}
],
"ex": "Groups 1–2 (and He) s, 3–12 d, 13–18 p, bottom rows f.",
"s": "u4s3-22"
},
{
"q": "Which element is in period 3 and the p-block?",
"o": [
"magnesium",
"sodium",
"arsenic",
"phosphorus"
],
"a": 3,
"ex": "Period 3, groups 13–18 = p-block; P is there.",
"s": "u4s3-04"
},
{
"q": "Moseley arranged the periodic table by increasing",
"o": [
"atomic mass",
"density",
"atomic number",
"reactivity"
],
"a": 2,
"ex": "Mendeleev used atomic mass; Moseley used atomic number.",
"s": "u4s3-03"
},
{
"q": "Which is a diatomic element?",
"o": [
"iodine",
"sulfur",
"neon",
"carbon"
],
"a": 0,
"ex": "H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.",
"s": "u4s3-26"
},
{
"q": "Which is more reactive?",
"o": [
"lithium",
"neither reacts",
"they are the same",
"potassium"
],
"a": 3,
"ex": "Alkali metal reactivity increases down the group.",
"s": "u4s3-21"
}
]
},
{
"unit": "u4",
"id": "trend-radius",
"title": "Atomic Radius & Ion Size",
"blurb": "Trends and why: protons, energy levels, shielding",
"slides": [
"u4s3-27",
"u4s3-28",
"u4s3-29",
"u4s3-30",
"u4s3-49",
"u4s3-50",
"u4s3-51"
],
"qs": [
{
"q": "Which atom has the largest atomic radius?",
"o": [
"Li",
"Na",
"K",
"Mg"
],
"a": 2,
"ex": "Radius increases down a group and to the left.",
"s": "u4s3-28"
},
{
"q": "Why does atomic radius decrease from left to right across a period but increase going down a group?",
"o": [
"Across: more protons pull the same energy level closer. Down: each period adds an energy level.",
"Across: electrons are lost. Down: protons are lost.",
"Across: more energy levels are added. Down: more protons pull electrons in.",
"Across: shielding increases a lot. Down: the nucleus gets smaller."
],
"a": 0,
"ex": "Same level + more protons = smaller; more levels = larger.",
"s": "u4s3-27"
},
{
"q": "Which atom has the smallest atomic radius?",
"o": [
"cesium",
"potassium",
"rubidium",
"sodium"
],
"a": 3,
"ex": "Radius increases going down a group; Na is highest of these.",
"s": "u4s3-28"
},
{
"q": "True or false: atomic radius increases from left to right across a period.",
"o": [
"True",
"False"
],
"a": 1,
"ex": "Radius decreases across a period: more protons pull the same level closer.",
"s": "u4s3-27"
},
{
"q": "Which is larger?",
"o": [
"K",
"K⁺",
"they are equal",
"cannot be determined"
],
"a": 0,
"ex": "Cations are smaller than their atoms.",
"s": "u4s3-49"
}
]
},
{
"unit": "u4",
"id": "trend-ie-en",
"title": "Ionization Energy, Electron Affinity & Electronegativity",
"blurb": "Trends across periods and down groups",
"slides": [
"u4s3-31",
"u4s3-32",
"u4s3-33",
"u4s3-34",
"u4s3-35",
"u4s3-36",
"u4s3-37",
"u4s3-38",
"u4s3-39",
"u4s3-40",
"u4s3-41",
"u4s3-42",
"u4s3-43",
"u4s3-44",
"u4s3-45",
"u4s3-46",
"u4s3-47",
"u4s3-48"
],
"qs": [
{
"q": "Which element has the highest ionization energy?",
"o": [
"Na",
"Mg",
"S",
"Ar"
],
"a": 3,
"ex": "Ionization energy increases left to right across a period.",
"s": "u4s3-31"
},
{
"q": "Which element has the highest first ionization energy?",
"o": [
"neon",
"nitrogen",
"oxygen",
"boron"
],
"a": 0,
"ex": "Ionization energy increases across a period.",
"s": "u4s3-31"
},
{
"q": "Which element has the lowest electronegativity?",
"o": [
"magnesium",
"oxygen",
"fluorine",
"sulfur"
],
"a": 0,
"ex": "Electronegativity is lowest at the bottom left.",
"s": "u4s3-43"
},
{
"q": "Ionization energy is the energy needed to",
"o": [
"remove an electron",
"add an electron",
"break a bond",
"form an ion pair"
],
"a": 0,
"ex": "Remove an electron from a neutral atom.",
"s": "u4s3-31"
},
{
"q": "An element has IE₁ = 496, IE₂ = 4,562 and IE₃ = 6,910 kJ/mol. Which group is it most likely in?",
"o": [
"group 2",
"group 1",
"group 13",
"group 17"
],
"a": 1,
"ex": "The big jump is after the first electron.",
"s": "u4s3-36"
}
]
},
{
"unit": "u5",
"id": "bond-types",
"title": "Bond Types & ΔEN",
"blurb": "Nonpolar covalent, polar covalent, ionic",
"slides": [
"u5s1-06",
"u5s1-07",
"u5s1-08",
"u5s1-09",
"u5s1-10"
],
"qs": [
{
"q": "Electronegativities: H 2.1, O 3.5. Find ΔEN and name the bond type for O–H.",
"o": [
"ΔEN = 1.4, polar covalent",
"ΔEN = 1.4, ionic",
"ΔEN = 5.6, ionic",
"ΔEN = 0.0, nonpolar covalent"
],
"a": 0,
"ex": "3.5 − 2.1 = 1.4 → polar covalent.",
"s": "u5s1-10"
},
{
"q": "Electronegativities: Na 0.9, Cl 3.0. Find ΔEN and name the bond type for Na–Cl.",
"o": [
"ΔEN = 2.1, polar covalent",
"ΔEN = 2.1, ionic",
"ΔEN = 3.9, ionic",
"ΔEN = 0.9, nonpolar covalent"
],
"a": 1,
"ex": "3.0 − 0.9 = 2.1 → ionic.",
"s": "u5s1-10"
},
{
"q": "Two bonded atoms have an electronegativity difference of 1.2. The electrons are",
"o": [
"not shared",
"transferred",
"shared unequally",
"shared equally"
],
"a": 2,
"ex": "0.4–1.7 = polar covalent.",
"s": "u5s1-10"
},
{
"q": "A bond between two chlorine atoms is",
"o": [
"metallic",
"polar covalent",
"ionic",
"nonpolar covalent"
],
"a": 3,
"ex": "Identical atoms: ΔEN = 0.",
"s": "u5s1-10"
},
{
"q": "Which describes an ionic bond?",
"o": [
"electrons are transferred (gained or lost)",
"found inside molecules",
"ΔEN less than 0.3",
"electrons are shared"
],
"a": 0,
"ex": "Ionic: transfer of electrons; ΔEN 1.8+.",
"s": "u5s1-07"
}
]
},
{
"unit": "u5",
"id": "ionic",
"title": "Ions & Ionic Compounds",
"blurb": "Electron transfer, crystal lattices, properties",
"slides": [
"u5s1-02",
"u5s1-03",
"u5s1-04",
"u5s1-05",
"u5s1-11",
"u5s1-13",
"u5s1-14",
"u5s1-15"
],
"qs": [
{
"q": "True or false: ionic compounds form molecules.",
"o": [
"True",
"False"
],
"a": 1,
"ex": "Ionic compounds form crystal lattices (formula units), not molecules.",
"s": "u5s1-14"
},
{
"q": "Which property is typical of ionic compounds?",
"o": [
"low melting point",
"soft and flexible",
"conduct electricity when dissolved in water",
"exist as gases"
],
"a": 2,
"ex": "Ions are free to move when melted or dissolved.",
"s": "u5s1-15"
},
{
"q": "When sodium and chlorine form NaCl, sodium",
"o": [
"gains 1 electron",
"shares 1 electron",
"loses 1 electron",
"loses 7 electrons"
],
"a": 2,
"ex": "Metals lose valence electrons; Na → Na⁺.",
"s": "u5s1-13"
},
{
"q": "Which pair of elements most likely forms an ionic compound?",
"o": [
"C and O",
"S and O",
"N and H",
"K and F"
],
"a": 3,
"ex": "Metal + nonmetal → ionic.",
"s": "u5s1-11"
},
{
"q": "What ions form when magnesium reacts with oxygen?",
"o": [
"Mg⁺ and O⁻",
"Mg²⁺ and O²⁻",
"Mg²⁻ and O²⁺",
"Mg³⁺ and O³⁻"
],
"a": 1,
"ex": "Group 2 loses 2; group 16 gains 2.",
"s": "u5s1-03"
}
]
},
{
"unit": "u5",
"id": "lewis",
"title": "Lewis Structures",
"blurb": "Valence electrons, single/double/triple bonds, polyatomic ions, resonance",
"slides": [
"u5s2-02",
"u5s2-03",
"u5s2-04",
"u5s2-05",
"u5s2-06",
"u5s2-07",
"u5s2-08",
"u5s2-09",
"u5s2-10",
"u5s2-11",
"u5s2-12",
"u5s2-13",
"u5s2-14",
"u5s2-15",
"u5s2-16"
],
"qs": [
{
"q": "How many valence electrons are used to draw the Lewis structure of the carbonate ion, CO₃²⁻?",
"o": [
"22",
"24",
"26",
"28"
],
"a": 1,
"ex": "4 + 3(6) + 2 = 24.",
"s": "u5s2-12"
},
{
"q": "How many valence electrons are in the Lewis structure of PCl₃?",
"o": [
"24",
"26",
"28",
"8"
],
"a": 1,
"ex": "5 + 3(7) = 26.",
"s": "u5s2-26"
},
{
"q": "How many valence electrons are used for the Lewis structure of the sulfate ion, SO₄²⁻?",
"o": [
"30",
"14",
"34",
"32"
],
"a": 3,
"ex": "6 + 4(6) + 2 = 32.",
"s": "u5s2-12"
},
{
"q": "Which Lewis structure is drawn incorrectly?",
"o": [
"N₂ with a triple bond and one lone pair on each N",
"H₂O with 2 lone pairs on O",
"CH₄ with four single bonds",
"NH₄⁺ drawn without brackets or a charge"
],
"a": 3,
"ex": "Polyatomic ions need brackets and the charge.",
"s": "u5s2-12"
},
{
"q": "Which atom is never the central atom?",
"o": [
"C",
"H",
"N",
"S"
],
"a": 1,
"ex": "Hydrogen makes only one bond.",
"s": "u5s2-09"
}
]
},
{
"unit": "u5",
"id": "vsepr",
"title": "VSEPR Shapes",
"blurb": "Electron domains, lone pairs, geometry and bond angles",
"slides": [
"u5s2-17",
"u5s2-18",
"u5s2-19",
"u5s2-20",
"u5s2-21",
"u5s2-22",
"u5s2-23",
"u5s2-24",
"u5s2-25",
"u5s2-26",
"u5s2-27"
],
"qs": [
{
"q": "PCl₃: what are the electron geometry and molecular shape?",
"o": [
"tetrahedral; trigonal pyramidal",
"trigonal planar; trigonal planar",
"tetrahedral; bent",
"trigonal bipyramidal; seesaw"
],
"a": 0,
"ex": "4 domains, 1 lone pair → tetrahedral / trigonal pyramidal.",
"s": "u5s2-26"
},
{
"q": "SF₄ has how many valence electrons, and what are its electron geometry and molecular shape?",
"o": [
"34; trigonal bipyramidal; seesaw",
"34; octahedral; square planar",
"32; tetrahedral; tetrahedral",
"34; trigonal bipyramidal; T-shaped"
],
"a": 0,
"ex": "6 + 4(7) = 34; 5 domains, 1 lone pair → seesaw.",
"s": "u5s2-22"
},
{
"type": "label",
"q": "Click each number and type the molecular shape.",
"img": "diagrams/vsepr.svg",
"kind": "word",
"blanks": [
{
"x": 4.4,
"y": 26.2,
"ans": [
"linear"
],
"show": "Linear"
},
{
"x": 38.9,
"y": 28.6,
"ans": [
"trigonal planar"
],
"show": "Trigonal planar"
},
{
"x": 72.2,
"y": 40.5,
"ans": [
"bent"
],
"show": "Bent"
},
{
"x": 4.4,
"y": 76.2,
"ans": [
"tetrahedral"
],
"show": "Tetrahedral"
},
{
"x": 37.8,
"y": 78.6,
"ans": [
"trigonal pyramidal",
"trigonal pyramid",
"pyramidal"
],
"show": "Trigonal pyramidal"
},
{
"x": 71.1,
"y": 85.7,
"ans": [
"octahedral"
],
"show": "Octahedral"
}
],
"ex": "Grey ovals = lone pairs; wedges come out of the page, dashes go back.",
"s": "u5s2-25",
"extra": [
"seesaw",
"square planar",
"t shaped",
"trigonal bipyramidal",
"square pyramidal"
]
},
{
"q": "What is the molecular shape of BF₃?",
"o": [
"trigonal planar",
"linear",
"bent",
"trigonal pyramidal"
],
"a": 0,
"ex": "3 bonds, 0 lone pairs → trigonal planar, 120°.",
"s": "u5s2-20"
},
{
"q": "What is the molecular shape of CCl₄?",
"o": [
"bent",
"linear",
"trigonal pyramidal",
"tetrahedral"
],
"a": 3,
"ex": "4 bonds, 0 lone pairs → tetrahedral, 109.5°.",
"s": "u5s2-21"
}
]
},
{
"unit": "u5",
"id": "polarity",
"title": "Bond & Molecular Polarity",
"blurb": "Dipoles, δ+/δ−, symmetry cancels",
"slides": [
"u5s3-02",
"u5s3-03",
"u5s3-04",
"u5s3-05",
"u5s3-06",
"u5s3-07",
"u5s3-08",
"u5s3-09"
],
"qs": [
{
"q": "Which molecule is nonpolar?",
"o": [
"H₂O",
"NH₃",
"CCl₄",
"HCl"
],
"a": 2,
"ex": "Symmetric tetrahedral shape → the bond dipoles cancel.",
"s": "u5s3-09"
},
{
"q": "Is PCl₃ polar or nonpolar?",
"o": [
"polar: polar P–Cl bonds and the lone pair makes the shape uneven",
"nonpolar: the shape is symmetric",
"nonpolar: P–Cl bonds are nonpolar",
"polar: it is ionic"
],
"a": 0,
"ex": "The dipoles do not cancel.",
"s": "u5s3-07"
},
{
"q": "Carbon dioxide (O=C=O) is linear. Which describes its polarity?",
"o": [
"polar bonds, polar molecule",
"nonpolar bonds, polar molecule",
"nonpolar bonds, nonpolar molecule",
"polar bonds, nonpolar molecule"
],
"a": 3,
"ex": "Symmetric linear shape: bond dipoles cancel.",
"s": "u5s3-08"
},
{
"q": "What is the polarity of NF₃ (trigonal pyramidal, 1 lone pair on N)?",
"o": [
"ionic",
"nonpolar",
"polar"
],
"a": 2,
"ex": "The lone pair makes the shape uneven; dipoles don't cancel.",
"s": "u5s3-07"
},
{
"q": "In the H–Cl bond, the partial negative charge (δ−) is on",
"o": [
"H",
"both",
"Cl",
"neither"
],
"a": 2,
"ex": "Cl is more electronegative.",
"s": "u5s3-04"
}
]
},
{
"unit": "u5",
"id": "imf",
"title": "Intermolecular Forces",
"blurb": "London dispersion, dipole–dipole, hydrogen bonding; boiling point",
"slides": [
"u5s3-10",
"u5s3-11",
"u5s3-12",
"u5s3-13",
"u5s3-14",
"u5s3-15",
"u5s3-16",
"u5s3-17",
"u5s3-18",
"u5s3-19"
],
"qs": [
{
"q": "Name the strongest intermolecular force in CH₄.",
"o": [
"London dispersion",
"dipole–dipole",
"hydrogen bonding",
"ionic"
],
"a": 0,
"ex": "Nonpolar → London dispersion only.",
"s": "u5s3-11"
},
{
"q": "Name the strongest intermolecular force in HCl.",
"o": [
"London dispersion",
"dipole–dipole",
"hydrogen bonding",
"ionic"
],
"a": 1,
"ex": "Polar, but H is not on N, O or F.",
"s": "u5s3-12"
},
{
"q": "Name the strongest intermolecular force in H₂O.",
"o": [
"London dispersion",
"dipole–dipole",
"hydrogen bonding",
"ionic"
],
"a": 2,
"ex": "H bonded to O → hydrogen bonding.",
"s": "u5s3-13"
},
{
"q": "Hydrogen bonding happens when H is bonded to",
"o": [
"C, N or O",
"N, O or F",
"Cl, Br or I",
"any nonmetal"
],
"a": 1,
"ex": "H on N, O or F attracted to a lone pair on a neighboring molecule.",
"s": "u5s3-13"
},
{
"q": "Which has the highest boiling point?",
"o": [
"CH₄",
"HCl",
"H₂O",
"Ne"
],
"a": 2,
"ex": "Stronger intermolecular forces → higher boiling point.",
"s": "u5s3-16"
}
]
},
{
"unit": "u6",
"id": "ionic-formulas",
"title": "Writing Ionic Formulas",
"blurb": "Balancing charges; polyatomic ions",
"slides": [
"u6-16",
"u6-17",
"u6-21",
"u6-22",
"u6-23",
"u6-30",
"u6-32",
"u6-49",
"u6-53"
],
"qs": [
{
"q": "What is the formula for magnesium hydroxide?",
"o": [
"MgOH",
"Mg(OH)₂",
"MgOH₂",
"Mg₂OH"
],
"a": 1,
"ex": "Mg²⁺ needs two OH⁻.",
"s": "u6-32"
},
{
"q": "What is the formula for ammonium phosphate?",
"o": [
"NH₄PO₄",
"(NH₄)₃PO₄",
"NH₄(PO₄)₃",
"(NH₄)₂PO₄"
],
"a": 1,
"ex": "PO₄³⁻ needs three NH₄⁺.",
"s": "u6-32"
},
{
"q": "What is the formula for aluminum oxide?",
"o": [
"AlO",
"Al₃O₂",
"AlO₃",
"Al₂O₃"
],
"a": 3,
"ex": "Al³⁺ and O²⁻: 2(+3) + 3(−2) = 0.",
"s": "u6-49"
},
{
"q": "What is the formula for iron(III) chloride?",
"o": [
"FeCl",
"FeCl₃",
"FeCl₂",
"Fe₃Cl"
],
"a": 1,
"ex": "Fe³⁺ needs three Cl⁻.",
"s": "u6-49"
},
{
"q": "The formula of the nitrate ion is",
"o": [
"NO₂⁻",
"NO₃⁻",
"NH₄⁺",
"N³⁻"
],
"a": 1,
"ex": "Nitrate = NO₃⁻; nitrite = NO₂⁻.",
"s": "u6-22"
}
]
},
{
"unit": "u6",
"id": "naming-ionic",
"title": "Naming Ionic Compounds",
"blurb": "Cation then anion; Roman numerals for transition metals",
"slides": [
"u6-26",
"u6-34",
"u6-35",
"u6-36",
"u6-37",
"u6-38",
"u6-48"
],
"qs": [
{
"q": "Which of the following is an ionic compound?",
"o": [
"CO₂",
"KBr",
"NH₃",
"CH₄"
],
"a": 1,
"ex": "K is a metal, Br is a nonmetal.",
"s": "u6-48"
},
{
"q": "What is the name of K₂S?",
"o": [
"dipotassium sulfide",
"potassium sulfide",
"potassium sulfate",
"potassium(II) sulfide"
],
"a": 1,
"ex": "Group 1 metal + -ide; no prefixes for ionic compounds.",
"s": "u6-36"
},
{
"q": "What is the name of Fe₂O₃?",
"o": [
"iron oxide",
"iron(II) oxide",
"iron(III) oxide",
"diiron trioxide"
],
"a": 2,
"ex": "3 O²⁻ = −6, so each Fe is +3.",
"s": "u6-38"
},
{
"q": "What is the correct name for MgBr₂?",
"o": [
"magnesium bromide",
"magnesium dibromide",
"magnesium(II) bromide",
"magnesium bromine"
],
"a": 0,
"ex": "Group 2 metal has one charge: no prefix, no Roman numeral.",
"s": "u6-36"
},
{
"q": "What is the name of CuCl?",
"o": [
"copper chloride",
"copper monochloride",
"copper(II) chloride",
"copper(I) chloride"
],
"a": 3,
"ex": "Cl is −1, so Cu is +1.",
"s": "u6-38"
}
]
},
{
"unit": "u6",
"id": "naming-molecular",
"title": "Naming Molecular Compounds",
"blurb": "Prefixes mono- to deca-",
"slides": [
"u6-33",
"u6-39",
"u6-40",
"u6-41",
"u6-42",
"u6-43",
"u6-48"
],
"qs": [
{
"q": "What is the name of N₂O₅?",
"o": [
"nitrogen oxide",
"dinitrogen pentoxide",
"dinitrogen tetroxide",
"nitrogen(V) oxide"
],
"a": 1,
"ex": "di = 2, penta = 5.",
"s": "u6-43"
},
{
"q": "What is the formula for sulfur trioxide?",
"o": [
"SO₃",
"S₃O",
"SO₂",
"S₂O₃"
],
"a": 0,
"ex": "tri = 3 O; no mono- on sulfur.",
"s": "u6-43"
},
{
"q": "Which is a molecular (covalent) compound?",
"o": [
"NO₂",
"MgCl₂",
"Fe₂O₃",
"NaOH"
],
"a": 0,
"ex": "Two nonmetals → molecular.",
"s": "u6-33"
},
{
"q": "What is the name of PCl₅?",
"o": [
"phosphorus chloride",
"monophosphorus pentachloride",
"phosphorus pentachloride",
"phosphorus(V) chloride"
],
"a": 2,
"ex": "penta = 5; mono- is dropped on the first element.",
"s": "u6-42"
},
{
"q": "The prefix hexa- means",
"o": [
"4",
"6",
"5",
"8"
],
"a": 1,
"ex": "mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6.",
"s": "u6-41"
}
]
}
];
