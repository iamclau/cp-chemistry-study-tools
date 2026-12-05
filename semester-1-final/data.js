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
"q": "Which is the SI base unit of mass?",
"o": [
"gram",
"kilogram",
"pound",
"newton"
],
"a": 1,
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
"1 × 10⁹",
"1 × 10⁻⁹"
],
"a": 2,
"ex": "nano = 10⁻⁹, so 1 m = 10⁹ nm.",
"s": "u1s3-09"
},
{
"q": "Which list goes from largest to smallest?",
"o": [
"milli, centi, kilo",
"nano, micro, milli",
"centi, kilo, milli",
"kilo, centi, milli"
],
"a": 3,
"ex": "kilo (10³) > centi (10⁻²) > milli (10⁻³).",
"s": "u1s3-09"
},
{
"q": "The prefix mega- (M) means",
"o": [
"10³",
"10⁶",
"10⁹",
"10⁻⁶"
],
"a": 1,
"ex": "mega = 10⁶.",
"s": "u1s3-10"
},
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
"q": "What is 0.000528 m in scientific notation?",
"o": [
"5.28 × 10⁴ m",
"52.8 × 10⁻⁵ m",
"5.28 × 10⁻³ m",
"5.28 × 10⁻⁴ m"
],
"a": 3,
"ex": "Decimal moves 4 places right → 10⁻⁴.",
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
"3,050",
"30,500",
"0.00305"
],
"a": 1,
"ex": "Move the decimal 3 places right: 3,050.",
"s": "u1s3-12"
},
{
"q": "In correct scientific notation, the first number must be",
"o": [
"a whole number",
"between 0 and 1",
"between 1 and 10",
"larger than 10"
],
"a": 2,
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
"q": "Convert 452 cm to km.",
"o": [
"0.00452 km",
"4.52 × 10⁵ km",
"4.52 × 10⁻⁵ km",
"4.52 km"
],
"a": 0,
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
"q": "A runner moves at 8.0 m/s. What is this speed in km/h?",
"o": [
"29 km/h",
"2.2 km/h",
"480 km/h",
"0.48 km/h"
],
"a": 0,
"ex": "8.0 × 3600 s/h ÷ 1000 m/km = 28.8 → 29 km/h.",
"s": "u1s3-40"
},
{
"q": "Which conversion factor changes grams to kilograms?",
"o": [
"1000 g / 1 kg",
"1 g / 1000 kg",
"1 kg / 1000 g",
"1000 kg / 1 g"
],
"a": 2,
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
},
{
"q": "How many micrometers (μm) are in 0.035 m?",
"o": [
"3.5 × 10⁴ μm",
"35 μm",
"3.5 × 10⁻⁸ μm",
"350 μm"
],
"a": 0,
"ex": "1 m = 10⁶ μm: 0.035 × 10⁶ = 3.5 × 10⁴ μm.",
"s": "u1s3-09"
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
"2",
"1",
"6",
"none"
],
"a": 2,
"ex": "The last digit recorded is the estimated one.",
"s": "u1s3-24"
},
{
"q": "A volume is read at the",
"o": [
"top of the meniscus",
"bottom of the meniscus",
"top of the cylinder",
"highest mark"
],
"a": 1,
"ex": "Read the bottom of the curved surface at eye level.",
"s": "u1s3-21"
},
{
"q": "A ruler is marked only every 1 cm. An object ends between 7 and 8 cm. The best reading is",
"o": [
"7 cm",
"7.4 cm",
"7.43 cm",
"8 cm"
],
"a": 1,
"ex": "Marks every 1 cm → estimate tenths.",
"s": "u1s3-24"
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
"q": "How many significant figures are in 0.003050 L?",
"o": [
"4",
"3",
"6",
"7"
],
"a": 0,
"ex": "3, 0, 5 and the trailing 0 → 4.",
"s": "u1s3-29"
},
{
"q": "How many significant figures are in 2,005 m?",
"o": [
"4",
"3",
"2",
"1"
],
"a": 0,
"ex": "Zeros between nonzero digits count.",
"s": "u1s3-26"
},
{
"q": "How many significant figures are in 4,300 g (no decimal point)?",
"o": [
"4",
"3",
"2",
"5"
],
"a": 2,
"ex": "Trailing zeros without a decimal point are not significant.",
"s": "u1s3-28"
},
{
"q": "How many significant figures are in 60.0 s?",
"o": [
"3",
"2",
"1",
"4"
],
"a": 0,
"ex": "Trailing zeros after a decimal point count.",
"s": "u1s3-27"
},
{
"q": "Which measurement has 3 significant figures?",
"o": [
"0.0040 m",
"1.005 m",
"500 m",
"1.20 × 10⁴ m"
],
"a": 3,
"ex": "In scientific notation every digit shown counts: 1, 2, 0.",
"s": "u1s3-28"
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
"5131.12 cm",
"5131.1 cm",
"5131 cm",
"5.1 × 10³ cm"
],
"a": 1,
"ex": "Fewest decimal places is 1 (5126.7) → 5131.1 cm.",
"s": "u1s3-36"
},
{
"q": "Multiply and round correctly: 3.61 cm × 2.4 cm =",
"o": [
"8.664 cm²",
"8.66 cm²",
"9 cm²",
"8.7 cm²"
],
"a": 3,
"ex": "2.4 has 2 sig figs → 8.7 cm².",
"s": "u1s3-35"
},
{
"q": "Subtract and round correctly: 25.60 g − 4.2 g =",
"o": [
"21.40 g",
"21 g",
"21.4 g",
"21.400 g"
],
"a": 2,
"ex": "4.2 has 1 decimal place → 21.4 g.",
"s": "u1s3-36"
},
{
"q": "When multiplying or dividing, the answer keeps the same number of",
"o": [
"decimal places as the least precise value",
"significant figures as the first value",
"digits as the largest value",
"significant figures as the value with the fewest"
],
"a": 3,
"ex": "Multiply/divide → fewest sig figs.",
"s": "u1s3-35"
},
{
"q": "Calculate the density of a 15.28 g object with a volume of 4.0 mL.",
"o": [
"3.82 g/mL",
"3.820 g/mL",
"4 g/mL",
"3.8 g/mL"
],
"a": 3,
"ex": "4.0 has 2 sig figs → 3.8 g/mL.",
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
"q": "Two balances weigh the same object twice. Balance A: 8.4021 g and 8.3870 g. Balance B: 8.4512 g and 8.4530 g. Which is more precise?",
"o": [
"Balance A",
"Balance B",
"They are equally precise",
"Cannot be determined"
],
"a": 1,
"ex": "B's readings are closer to each other.",
"s": "u1s3-30"
},
{
"q": "A 10.00 g standard mass reads 9.62 g, 9.61 g and 9.63 g. The readings are",
"o": [
"accurate and precise",
"accurate but not precise",
"precise but not accurate",
"neither accurate nor precise"
],
"a": 2,
"ex": "Close together (precise) but far from 10.00 g (not accurate).",
"s": "u1s3-31"
},
{
"q": "Accuracy describes how close a measurement is to",
"o": [
"other measurements",
"zero",
"the true (accepted) value",
"the average of the class"
],
"a": 2,
"ex": "Accuracy = close to the accepted value.",
"s": "u1s3-30"
},
{
"q": "Darts land scattered all over the board, far from the center. The throws are",
"o": [
"accurate and precise",
"precise only",
"accurate only",
"neither accurate nor precise"
],
"a": 3,
"ex": "Not close together and not on target.",
"s": "u1s3-31"
},
{
"q": "A dispenser set to 296 mL gives 296.1, 295.9 and 296.0 mL. It is",
"o": [
"neither",
"precise but not accurate",
"accurate but not precise",
"accurate and precise"
],
"a": 3,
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
"q": "An irregular solid has a density of 8.92 g/mL and a volume of 11.5 mL. What is its mass?",
"o": [
"103 g",
"0.776 g",
"1.29 g",
"20.4 g"
],
"a": 0,
"ex": "m = D × V = 8.92 × 11.5 = 103 g.",
"s": "u1s3-16"
},
{
"q": "A 40.0 mL liquid sample has a mass of 41.2 g. Its density is",
"o": [
"0.971 g/mL",
"1.03 g/mL",
"1.03 g/L",
"0.971 g/L"
],
"a": 1,
"ex": "D = 41.2 ÷ 40.0 = 1.03 g/mL.",
"s": "u1s3-16"
},
{
"q": "What volume does 54.0 g of aluminum occupy? (D = 2.70 g/cm³)",
"o": [
"146 cm³",
"20.0 cm³",
"0.0500 cm³",
"56.7 cm³"
],
"a": 1,
"ex": "V = m ÷ D = 54.0 ÷ 2.70 = 20.0 cm³.",
"s": "u1s3-16"
},
{
"q": "The accepted melting point of a solid is 80.0 °C. A student measures 71.6 °C. What is the percent error?",
"o": [
"−10.5%",
"+10.5%",
"−11.7%",
"+11.7%"
],
"a": 0,
"ex": "(71.6 − 80.0) ÷ 80.0 × 100 = −10.5%.",
"s": "u1s3-16"
},
{
"q": "A student measures the density of copper as 9.12 g/mL. The accepted value is 8.96 g/mL. What is the percent error?",
"o": [
"+0.16%",
"−1.79%",
"+1.79%",
"+1.75%"
],
"a": 2,
"ex": "(9.12 − 8.96) ÷ 8.96 × 100 = +1.79%.",
"s": "u1s3-16"
},
{
"q": "As water is heated from 4 °C to 80 °C, its density",
"o": [
"increases",
"stays the same",
"decreases",
"drops to zero"
],
"a": 2,
"ex": "Density depends on temperature; warm water expands.",
"s": "u1s3-17"
},
{
"q": "A metal block has a mass of 31.62 g and a volume of 4.10 cm³. Its density is",
"o": [
"7.71 g/cm³",
"7.7 g/cm³",
"0.130 g/cm³",
"129.6 g/cm³"
],
"a": 0,
"ex": "31.62 ÷ 4.10 = 7.712 → 3 sig figs: 7.71 g/cm³.",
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
"q": "Nitrogen dioxide (NO₂) is",
"o": [
"a compound",
"an element",
"a homogeneous mixture",
"a heterogeneous mixture"
],
"a": 0,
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
"a heterogeneous mixture",
"a compound",
"a homogeneous mixture",
"an element"
],
"a": 0,
"ex": "You can see different parts.",
"s": "u2-17"
},
{
"q": "Copper wire (pure Cu) is",
"o": [
"an element",
"a compound",
"a homogeneous mixture",
"a heterogeneous mixture"
],
"a": 0,
"ex": "One kind of atom = element.",
"s": "u2-08"
},
{
"q": "Clean, dry air is",
"o": [
"an element",
"a compound",
"a heterogeneous mixture",
"a homogeneous mixture"
],
"a": 3,
"ex": "A uniform mix of N₂, O₂ and other gases.",
"s": "u2-16"
},
{
"q": "Table sugar (C₁₂H₂₂O₁₁) is",
"o": [
"an element",
"a compound",
"a homogeneous mixture",
"a heterogeneous mixture"
],
"a": 1,
"ex": "A pure substance made of more than one element.",
"s": "u2-13"
},
{
"q": "Which can be separated by physical means?",
"o": [
"a compound",
"a mixture",
"an element",
"an atom"
],
"a": 1,
"ex": "Mixtures separate physically; compounds need a chemical change.",
"s": "u2-15"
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
"q": "Which is a chemical change?",
"o": [
"a candle wick burning",
"boiling water",
"shredding paper",
"dissolving salt in water"
],
"a": 0,
"ex": "Burning makes new substances.",
"s": "u2-23"
},
{
"q": "When ice melts, a ___ change occurs.",
"o": [
"chemical",
"physical",
"nuclear",
"no"
],
"a": 1,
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
},
{
"q": "Which is a chemical property?",
"o": [
"flammability",
"color",
"density",
"melting point"
],
"a": 0,
"ex": "Flammability can only be seen when the substance changes.",
"s": "u2-21"
},
{
"q": "Which is an intensive property (does not depend on the amount)?",
"o": [
"mass",
"volume",
"total heat",
"density"
],
"a": 3,
"ex": "Density is the same for any amount of a substance.",
"s": "u2-24"
},
{
"q": "A sign of a chemical change is",
"o": [
"a new gas forming",
"a change in shape",
"a change of state",
"a substance dissolving"
],
"a": 0,
"ex": "Gas, color change, light or heat can signal a new substance.",
"s": "u2-23"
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
"q": "In which state are particles packed tightly and only vibrating in place?",
"o": [
"gas",
"solid",
"liquid",
"plasma"
],
"a": 1,
"ex": "Solids: fixed positions, vibrate in place.",
"s": "u2-02"
},
{
"q": "Which state has a definite volume but takes the shape of its container?",
"o": [
"solid",
"plasma",
"gas",
"liquid"
],
"a": 3,
"ex": "Liquids flow but keep their volume.",
"s": "u2-04"
},
{
"q": "Dry ice turning directly into gas is",
"o": [
"sublimation",
"evaporation",
"melting",
"deposition"
],
"a": 0,
"ex": "Solid → gas = sublimation.",
"s": "u2-03"
},
{
"q": "Frost forming directly from water vapor is",
"o": [
"condensation",
"freezing",
"deposition",
"sublimation"
],
"a": 2,
"ex": "Gas → solid = deposition.",
"s": "u2-03"
},
{
"q": "Which state is easily compressed?",
"o": [
"solid",
"liquid",
"all equally",
"gas"
],
"a": 3,
"ex": "Gas particles are far apart.",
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
"q": "A ball held at the top of a staircase has mostly",
"o": [
"kinetic energy",
"thermal energy",
"potential energy",
"no energy"
],
"a": 2,
"ex": "Stored energy of position = potential.",
"s": "u2-28"
},
{
"q": "Heat always flows from",
"o": [
"hot to cold",
"cold to hot",
"large to small objects",
"liquids to solids"
],
"a": 0,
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
"releases heat",
"destroys heat",
"creates cold",
"absorbs heat from your hand"
],
"a": 3,
"ex": "Endothermic: absorbs heat from the surroundings.",
"s": "u2-37"
},
{
"q": "Temperature measures the average ___ energy of particles.",
"o": [
"potential",
"chemical",
"kinetic",
"nuclear"
],
"a": 2,
"ex": "Faster particles = higher temperature.",
"s": "u2-32"
},
{
"q": "The law of conservation of energy states that energy",
"o": [
"changes form but is not created or destroyed",
"is created by heating",
"is destroyed in reactions",
"only exists as heat"
],
"a": 0,
"ex": "Energy converts between forms; the total stays the same.",
"s": "u2-31"
},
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
"q": "Convert 35 °C to kelvin.",
"o": [
"308 K",
"238 K",
"95 K",
"−238 K"
],
"a": 0,
"ex": "K = °C + 273 = 308 K.",
"s": "u2-33"
},
{
"q": "Convert 250 K to °C.",
"o": [
"523 °C",
"23 °C",
"−23 °C",
"−523 °C"
],
"a": 2,
"ex": "°C = K − 273 = −23 °C.",
"s": "u2-33"
},
{
"q": "0 K (absolute zero) is the temperature at which",
"o": [
"water freezes",
"water boils",
"particle motion is at a minimum",
"gases expand"
],
"a": 2,
"ex": "Kelvin starts at absolute zero; no negative kelvin values.",
"s": "u1s3-41"
},
{
"q": "Water boils at",
"o": [
"100 K",
"373 K",
"212 °C",
"273 °C"
],
"a": 1,
"ex": "100 °C + 273 = 373 K (212 °F).",
"s": "u1s3-42"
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
"q": "How many calories are in 4562.8 J? (1 cal = 4.184 J)",
"o": [
"19091 cal",
"1090.5 cal",
"109.1 cal",
"19091. cal"
],
"a": 1,
"ex": "4562.8 ÷ 4.184 = 1090.5 cal.",
"s": "u2-41"
},
{
"q": "How many joules are in 400. cal?",
"o": [
"95.6 J",
"1,670 J",
"404 J",
"1.67 × 10⁵ J"
],
"a": 1,
"ex": "400. × 4.184 = 1,674 → 1,670 J.",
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
"40 Cal",
"90 Cal",
"19 Cal",
"900 Cal"
],
"a": 1,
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
"q": "How much energy is needed to raise 40.0 g of iron from 20.0 °C to 30.0 °C? (c = 0.450 J/g°C)",
"o": [
"18 J",
"4.50 J",
"400. J",
"180. J"
],
"a": 3,
"ex": "q = 40.0 × 0.450 × 10.0 = 180. J.",
"s": "u2-47"
},
{
"q": "What mass of aluminum needs 540 J to warm from 10.0 °C to 30.0 °C? (c = 0.900 J/g°C)",
"o": [
"9.72 g",
"30.0 g",
"600. g",
"0.0333 g"
],
"a": 1,
"ex": "m = q ÷ (cΔT) = 540 ÷ (0.900 × 20.0) = 30.0 g.",
"s": "u2-47"
},
{
"q": "How much energy is needed to raise 15.0 g of water from 22.0 °C to 52.0 °C? (c = 4.18 J/g°C)",
"o": [
"125 J",
"62.7 J",
"3,260 J",
"1,880 J"
],
"a": 3,
"ex": "q = 15.0 × 4.18 × 30.0 = 1,880 J.",
"s": "u2-47"
},
{
"q": "400. J is added to 20.0 g of water at 25.0 °C. What is the final temperature? (c = 4.18 J/g°C)",
"o": [
"4.78 °C",
"45.0 °C",
"20.2 °C",
"29.8 °C"
],
"a": 3,
"ex": "ΔT = 400. ÷ (20.0 × 4.18) = 4.78; 25.0 + 4.78 = 29.8 °C.",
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
},
{
"q": "Water has a high specific heat. This means water",
"o": [
"heats up quickly",
"has a low density",
"boils easily",
"needs a lot of energy to change temperature"
],
"a": 3,
"ex": "Specific heat = energy to raise 1 g by 1 °C.",
"s": "u2-44"
},
{
"q": "A 25.0 g metal absorbs 112 J and warms by 10.0 °C. What is its specific heat?",
"o": [
"0.448 J/g°C",
"2.23 J/g°C",
"28,000 J/g°C",
"4.48 J/g°C"
],
"a": 0,
"ex": "c = q ÷ (mΔT) = 112 ÷ 250 = 0.448 J/g°C.",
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
"K",
"Po",
"Pt"
],
"a": 1,
"ex": "Potassium = K (from kalium).",
"s": "u1s2-07"
},
{
"q": "What is the symbol for sodium?",
"o": [
"S",
"So",
"N",
"Na"
],
"a": 3,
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
"tin",
"silicon",
"sulfur",
"sodium"
],
"a": 0,
"ex": "Sn = tin (stannum).",
"s": "u2-25"
},
{
"q": "Which element has atomic number 79?",
"o": [
"silver",
"gold",
"lead",
"platinum"
],
"a": 1,
"ex": "Au, gold, is element 79.",
"s": "u2-25"
},
{
"q": "Fe is the symbol for",
"o": [
"fluorine",
"iron",
"fermium",
"francium"
],
"a": 1,
"ex": "Fe = iron (ferrum).",
"s": "u2-25"
},
{
"q": "What is the symbol for silver?",
"o": [
"Si",
"Ag",
"S",
"Sr"
],
"a": 1,
"ex": "Silver = Ag (argentum).",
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
"electron",
"neutron",
"proton",
"nucleus"
],
"a": 0,
"ex": "Cathode rays were negative particles lighter than atoms.",
"s": "u3s1-03"
},
{
"q": "Thomson's model of the atom is called the",
"o": [
"plum pudding model",
"planetary model",
"quantum model",
"solid sphere model"
],
"a": 0,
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
"electrons",
"empty space",
"a small, dense, positive nucleus",
"neutrons only"
],
"a": 2,
"ex": "Deflection = collision with the heavy positive nucleus.",
"s": "u3s1-12"
},
{
"q": "Millikan's oil drop experiment measured",
"o": [
"the charge of the electron",
"the mass of the proton",
"the size of the nucleus",
"the speed of light"
],
"a": 0,
"ex": "Charge of an electron = 1.6 × 10⁻¹⁹ C.",
"s": "u3s1-07"
},
{
"q": "Which scientist proposed that atoms are indivisible and that atoms of one element are identical?",
"o": [
"Bohr",
"Thomson",
"Rutherford",
"Dalton"
],
"a": 3,
"ex": "Dalton's atomic theory.",
"s": "u3s1-01"
},
{
"q": "Bohr's model placed electrons in",
"o": [
"fixed energy levels (orbits)",
"a cloud with no levels",
"the nucleus",
"a positive pudding"
],
"a": 0,
"ex": "Bohr: electrons in set energy levels around the nucleus.",
"s": "u1s2-02"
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
"q": "What two regions make up an atom?",
"o": [
"the nucleus and the electron cloud (orbitals)",
"protons and neutrons",
"the nucleus and neutron orbitals",
"protons and electron shells"
],
"a": 0,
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
"q": "Which particles are found in the nucleus?",
"o": [
"protons and electrons",
"neutrons only",
"electrons only",
"protons and neutrons"
],
"a": 3,
"ex": "Electrons are outside the nucleus.",
"s": "u3s2-01"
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
},
{
"q": "Which particle has almost no mass?",
"o": [
"proton",
"electron",
"neutron",
"nucleus"
],
"a": 1,
"ex": "An electron is about 1/1836 the mass of a proton.",
"s": "u3s2-04"
},
{
"q": "A neutral atom has equal numbers of",
"o": [
"protons and neutrons",
"protons and electrons",
"neutrons and electrons",
"all three"
],
"a": 1,
"ex": "Positive charges = negative charges.",
"s": "u3s2-06"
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
"q": "How many protons, neutrons and electrons are in bromine-81?",
"o": [
"p = 81, n = 35, e = 81",
"p = 35, n = 46, e = 35",
"p = 35, n = 45, e = 36",
"p = 35, n = 46, e = 34"
],
"a": 1,
"ex": "Z = 35; n = 81 − 35 = 46; neutral so e = 35.",
"s": "u3s2-07"
},
{
"q": "How many protons, neutrons and electrons are in a neutral atom of cobalt-59?",
"o": [
"p = 27, n = 32, e = 27",
"p = 27, n = 59, e = 27",
"p = 32, n = 27, e = 32",
"p = 27, n = 32, e = 24"
],
"a": 0,
"ex": "Z = 27; n = 59 − 27 = 32.",
"s": "u3s2-07"
},
{
"q": "An ion has 34 protons and 36 electrons. Its charge is",
"o": [
"+2",
"−36",
"−2",
"+34"
],
"a": 2,
"ex": "34 − 36 = −2.",
"s": "u3s2-08"
},
{
"q": "How many electrons does Al³⁺ have?",
"o": [
"13",
"16",
"3",
"10"
],
"a": 3,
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
},
{
"q": "Which symbol shows 17 protons, 18 neutrons and 18 electrons?",
"o": [
"³⁵Cl⁻",
"³⁵Cl",
"³⁵Ar",
"¹⁸Cl⁻"
],
"a": 0,
"ex": "Z = 17 (Cl); A = 17 + 18 = 35; one extra electron → −1.",
"s": "u3s2-10"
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
"q": "Most magnesium atoms have 12 protons and 12 neutrons. Which could be another isotope of magnesium?",
"o": [
"13 protons, 13 neutrons",
"10 protons, 14 neutrons",
"11 protons, 12 neutrons",
"12 protons, 14 neutrons"
],
"a": 3,
"ex": "Same element = same protons (12); neutrons differ.",
"s": "u3s2-11"
},
{
"q": "Isotopes of an element have different numbers of",
"o": [
"protons",
"valence electrons",
"electrons",
"neutrons"
],
"a": 3,
"ex": "Different neutrons → different mass number.",
"s": "u3s2-11"
},
{
"q": "Carbon-12 and carbon-14 differ in their",
"o": [
"mass number",
"number of protons",
"atomic number",
"chemical symbol"
],
"a": 0,
"ex": "Mass numbers 12 and 14; both have 6 protons.",
"s": "u3s2-11"
},
{
"q": "Deuterium (hydrogen-2) has",
"o": [
"1 proton, 1 neutron",
"2 protons, 0 neutrons",
"1 proton, 2 neutrons",
"0 protons, 2 neutrons"
],
"a": 0,
"ex": "Hydrogen always has 1 proton; mass 2 → 1 neutron.",
"s": "u3s2-12"
},
{
"q": "In the isotope symbol ⁵⁶Fe, the number 56 is the",
"o": [
"mass number",
"number of neutrons",
"atomic number",
"charge"
],
"a": 0,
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
"q": "Bromine has two isotopes: Br-79 (79.0 amu, 50.7%) and Br-81 (81.0 amu, 49.3%). What is the average atomic mass?",
"o": [
"80.0 amu",
"79.0 amu",
"81.0 amu",
"40.0 amu"
],
"a": 0,
"ex": "(0.507 × 79.0) + (0.493 × 81.0) = 80.0 amu.",
"s": "u3s2-14"
},
{
"q": "Element X: 70.0% has a mass of 20.0 amu and 30.0% has a mass of 22.0 amu. What is the average atomic mass?",
"o": [
"21.0 amu",
"20.6 amu",
"21.4 amu",
"42.0 amu"
],
"a": 1,
"ex": "(0.700 × 20.0) + (0.300 × 22.0) = 14.0 + 6.60 = 20.6 amu.",
"s": "u3s2-14"
},
{
"q": "The average atomic mass of chlorine is 35.45 amu. Which isotope is most common?",
"o": [
"both equally",
"Cl-37",
"Cl-35",
"Cl-36"
],
"a": 2,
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
"it is an average of the isotopes",
"electrons add mass",
"protons have decimal masses",
"it is rounded wrong"
],
"a": 0,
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
"q": "Which element is an alkaline earth metal?",
"o": [
"Na",
"Cl",
"Ca",
"S"
],
"a": 2,
"ex": "Group 2 = alkaline earth metals.",
"s": "u4s3-17"
},
{
"q": "Which halogen is in period 4?",
"o": [
"chlorine",
"selenium",
"bromine",
"iodine"
],
"a": 2,
"ex": "Group 17, row 4 = Br.",
"s": "u4s3-18"
},
{
"q": "Which is typical of metals?",
"o": [
"brittle",
"dull",
"mostly gases",
"good conductors of electricity"
],
"a": 3,
"ex": "Metals: shiny, malleable, conduct heat and electricity.",
"s": "u3s3-07"
},
{
"q": "Classify germanium (Ge).",
"o": [
"metal",
"metalloid",
"nonmetal",
"noble gas"
],
"a": 1,
"ex": "Ge sits on the staircase line.",
"s": "u3s3-07"
},
{
"q": "Classify oxygen.",
"o": [
"metal",
"transition metal",
"metalloid",
"nonmetal"
],
"a": 3,
"ex": "Right side of the staircase = nonmetals.",
"s": "u3s3-07"
},
{
"q": "Classify iron.",
"o": [
"halogen",
"nonmetal",
"metalloid",
"metal"
],
"a": 3,
"ex": "Iron is a transition metal.",
"s": "u3s3-08"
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
"q": "Light wave A has a frequency of 4.2 × 10¹⁴ Hz. Light wave B has a frequency of 6.1 × 10¹⁴ Hz. Which has more energy?",
"o": [
"A",
"B",
"They are equal",
"Cannot be determined"
],
"a": 1,
"ex": "E = hf: higher frequency → more energy.",
"s": "u4s2-08"
},
{
"q": "Red light is about 700 nm and violet light is about 400 nm. Which has the higher frequency?",
"o": [
"violet",
"red",
"same frequency",
"cannot be determined"
],
"a": 0,
"ex": "Shorter wavelength → higher frequency.",
"s": "u4s1-16"
},
{
"q": "Green light (520 nm) and red light (680 nm). Which has more energy?",
"o": [
"cannot be determined",
"red",
"the same",
"green"
],
"a": 3,
"ex": "Shorter wavelength → more energy.",
"s": "u4s1-16"
},
{
"q": "What is the frequency of light with a wavelength of 600. nm? (c = 3.00 × 10⁸ m/s)",
"o": [
"5.00 × 10⁵ Hz",
"1.80 × 10¹¹ Hz",
"2.00 × 10⁻¹⁵ Hz",
"5.00 × 10¹⁴ Hz"
],
"a": 3,
"ex": "600. nm = 6.00 × 10⁻⁷ m; f = c/λ = 5.00 × 10¹⁴ Hz.",
"s": "u4s1-21"
},
{
"q": "A photon has a frequency of 5.00 × 10¹⁴ Hz. What is its energy? (h = 6.626 × 10⁻³⁴ J·s)",
"o": [
"7.55 × 10⁴⁷ J",
"1.33 × 10⁻⁴⁸ J",
"3.31 × 10⁻¹⁹ J",
"3.31 × 10¹⁹ J"
],
"a": 2,
"ex": "E = hf = 6.626 × 10⁻³⁴ × 5.00 × 10¹⁴.",
"s": "u4s2-08"
},
{
"q": "Convert 450 nm to meters.",
"o": [
"4.5 × 10¹¹ m",
"4.5 × 10⁻⁷ m",
"4.5 × 10⁻⁹ m",
"450 × 10⁹ m"
],
"a": 1,
"ex": "1 nm = 10⁻⁹ m: 450 × 10⁻⁹ = 4.5 × 10⁻⁷ m.",
"s": "u4s1-21"
},
{
"q": "The distance between two neighboring crests of a wave is the",
"o": [
"frequency",
"amplitude",
"wavelength",
"speed"
],
"a": 2,
"ex": "Wavelength (λ): crest to crest.",
"s": "u4s1-07"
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
"q": "Which type of radiation has the highest energy?",
"o": [
"radio waves",
"visible light",
"X-rays",
"gamma rays"
],
"a": 3,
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
"has a high enough frequency",
"is red",
"shines for a long time"
],
"a": 1,
"ex": "Below the threshold frequency, no electrons, no matter how bright.",
"s": "u4s1-31"
},
{
"q": "A packet (particle) of light energy is called a",
"o": [
"photon",
"proton",
"neutron",
"quark"
],
"a": 0,
"ex": "Light acts as a wave and as a stream of photons.",
"s": "u4s2-06"
},
{
"q": "The visible spectrum runs from about",
"o": [
"4 to 7 nm",
"0.4 to 0.7 nm",
"4,000 to 7,000 nm",
"400 to 700 nm"
],
"a": 3,
"ex": "Visible light: 400 nm (violet) to 700 nm (red).",
"s": "u4s1-17"
},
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
"q": "When an electron drops from a higher energy level to a lower one, the atom",
"o": [
"releases energy as light",
"absorbs energy",
"gains a proton",
"becomes an ion"
],
"a": 0,
"ex": "Excited → ground state gives off a photon.",
"s": "u4s2-09"
},
{
"q": "Which drop releases more energy?",
"o": [
"they are equal",
"n = 3 → n = 2",
"n = 6 → n = 2",
"cannot be determined"
],
"a": 2,
"ex": "Bigger drop = more energy (shorter wavelength).",
"s": "u4s2-11"
},
{
"q": "An electron in its lowest possible energy level is in the",
"o": [
"excited state",
"ground state",
"ionized state",
"nucleus"
],
"a": 1,
"ex": "Ground state = lowest energy.",
"s": "u4s2-09"
},
{
"q": "Flame tests give different colors for different metals because",
"o": [
"each element has its own energy levels and line spectrum",
"each metal burns at a different temperature",
"the flame changes color by itself",
"metals contain different dyes"
],
"a": 0,
"ex": "Each element's electrons drop between its own set of levels.",
"s": "u4s2-11"
},
{
"q": "A neon sign glows because",
"o": [
"neon atoms burn",
"electrons leave the atom",
"excited electrons fall back to lower levels",
"neon reacts with air"
],
"a": 2,
"ex": "Electricity excites the electrons; light is emitted as they fall.",
"s": "u4s1-33"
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
"q": "What is the maximum number of electrons in one orbital?",
"o": [
"10",
"6",
"8",
"2"
],
"a": 3,
"ex": "Each orbital holds 2 electrons with opposite spins.",
"s": "u4s2-21"
},
{
"q": "Which quantum number describes the shape of an orbital (s, p, d, f)?",
"o": [
"l",
"n",
"mₗ",
"mₛ"
],
"a": 0,
"ex": "l (angular momentum) sets the sublevel shape.",
"s": "u4s2-16"
},
{
"q": "Heisenberg's uncertainty principle says we cannot know an electron's exact",
"o": [
"mass and charge",
"spin and energy",
"position and velocity at the same time",
"color and frequency"
],
"a": 2,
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
"1 orbital, 2 e⁻",
"3 orbitals, 6 e⁻",
"5 orbitals, 10 e⁻",
"7 orbitals, 14 e⁻"
],
"a": 1,
"ex": "s 1/2, p 3/6, d 5/10, f 7/14.",
"s": "u4s2-18"
},
{
"q": "Which sublevels are possible when n = 2?",
"o": [
"s only",
"s and p",
"s, p and d",
"s, p, d and f"
],
"a": 1,
"ex": "n = 2 → s and p.",
"s": "u4s2-17"
},
{
"q": "The shape of a p orbital is",
"o": [
"a sphere",
"a cloverleaf",
"a dumbbell",
"a ring"
],
"a": 2,
"ex": "s = sphere, p = dumbbell, d = mostly cloverleaf.",
"s": "u4s2-27"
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
"q": "Which is the electron configuration of nickel (Ni, 28 electrons)?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸ 4p²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸"
],
"a": 3,
"ex": "2+2+6+2+6+2+8 = 28; 4s fills before 3d.",
"s": "u4s2-29"
},
{
"q": "Which is the electron configuration of fluorine?",
"o": [
"1s² 2s² 2p⁵",
"1s² 2s² 2p⁶",
"1s² 2s² 2p³",
"1s² 2s² 2p⁶ 3s¹"
],
"a": 0,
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
},
{
"q": "Which is the electron configuration of sulfur?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶",
"1s² 2s² 2p⁶ 3s² 3p²",
"1s² 2s² 2p⁶ 3s² 3d⁴",
"1s² 2s² 2p⁶ 3s² 3p⁴"
],
"a": 3,
"ex": "16 electrons: 2 + 2 + 6 + 2 + 4.",
"s": "u4s2-29"
},
{
"q": "Which element has the configuration [Ne] 3s² 3p²?",
"o": [
"carbon",
"silicon",
"aluminum",
"phosphorus"
],
"a": 1,
"ex": "10 + 4 = 14 → silicon.",
"s": "u4s2-31"
},
{
"q": "Which configuration is written in the correct filling order for an atom with 38 electrons?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 4d¹⁰ 4p⁶ 5s²",
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁸"
],
"a": 1,
"ex": "Sr: …4s² 3d¹⁰ 4p⁶ 5s².",
"s": "u4s2-25"
},
{
"q": "The noble gas shortcut for calcium is",
"o": [
"[Ar] 4s²",
"[Ne] 4s²",
"[Ar] 3d²",
"[Kr] 4s²"
],
"a": 0,
"ex": "Ar has 18 electrons; Ca adds 4s².",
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
"q": "What is the electron configuration of Ca²⁺?",
"o": [
"1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
"1s² 2s² 2p⁶ 3s² 3p⁶",
"1s² 2s² 2p⁶ 3s² 3p⁴",
"1s² 2s² 2p⁶"
],
"a": 1,
"ex": "20 − 2 = 18 electrons (same as Ar).",
"s": "u4s2-33"
},
{
"q": "What is the electron configuration of O²⁻?",
"o": [
"1s² 2s² 2p⁴",
"1s² 2s² 2p⁶ 3s²",
"1s² 2s² 2p²",
"1s² 2s² 2p⁶"
],
"a": 3,
"ex": "8 + 2 = 10 electrons.",
"s": "u4s2-32"
},
{
"q": "The bromide ion, Br⁻, has the same electron configuration as",
"o": [
"argon",
"selenium",
"krypton",
"rubidium"
],
"a": 2,
"ex": "35 + 1 = 36 electrons = Kr.",
"s": "u4s2-32"
},
{
"q": "Which is an excited-state configuration?",
"o": [
"1s² 2s² 2p³",
"1s² 2s² 2p⁶",
"1s² 2s¹ 2p⁴",
"1s² 2s²"
],
"a": 2,
"ex": "An electron moved up from 2s to 2p before 2s was full.",
"s": "u4s2-34"
},
{
"q": "For a positive ion, electrons are",
"o": [
"removed from the outermost level",
"added to the last sublevel",
"added to the nucleus",
"unchanged"
],
"a": 0,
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
"q": "Which element has this orbital diagram?",
"o": [
"oxygen",
"nitrogen",
"carbon",
"boron"
],
"a": 2,
"ex": "2 + 2 + 2 = 6 electrons → carbon.",
"s": "u4s2-37",
"fig": "orbC"
},
{
"q": "Which element has this orbital diagram?",
"o": [
"carbon",
"nitrogen",
"oxygen",
"fluorine"
],
"a": 2,
"ex": "2 + 2 + 4 = 8 electrons → oxygen.",
"s": "u4s2-37",
"fig": "orbO"
},
{
"q": "Electrons fill orbitals of equal energy one at a time before pairing. This is",
"o": [
"the Aufbau principle",
"the Pauli exclusion principle",
"Hund's rule",
"the uncertainty principle"
],
"a": 2,
"ex": "Hund's rule: singles first, same spin.",
"s": "u4s2-38"
},
{
"q": "Two electrons in the same orbital must have opposite spins. This is",
"o": [
"Hund's rule",
"the Pauli exclusion principle",
"the Aufbau principle",
"the octet rule"
],
"a": 1,
"ex": "Pauli: max 2 per orbital, opposite spins.",
"s": "u4s2-38"
},
{
"q": "Which rule does this orbital diagram break?",
"o": [
"Aufbau principle",
"Pauli exclusion principle",
"Hund's rule",
"none"
],
"a": 0,
"ex": "3s was filled before 2p was full; fill lowest energy first.",
"s": "u4s2-38",
"fig": "orbBad"
},
{
"q": "How many unpaired electrons does phosphorus have?",
"o": [
"0",
"1",
"5",
"3"
],
"a": 3,
"ex": "3p³: one electron in each of the three p orbitals.",
"s": "u4s2-37"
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
"q": "Magnesium forms a +2 ion. What happens to its electrons?",
"o": [
"it loses 2 electrons",
"it gains 2 electrons",
"it keeps all its electrons",
"its electrons disappear"
],
"a": 0,
"ex": "Mg → Mg²⁺ + 2e⁻.",
"s": "u4s3-09"
},
{
"q": "Nitrogen forms an ion with a −3 charge. This means a nitrogen atom ___ three electrons.",
"o": [
"gains",
"loses",
"shares",
"destroys"
],
"a": 0,
"ex": "Negative ion = gained electrons.",
"s": "u4s3-13"
},
{
"q": "Electrons in the outermost energy level that can be lost, gained or shared are",
"o": [
"core electrons",
"ions",
"valence electrons",
"photons"
],
"a": 2,
"ex": "Valence electrons take part in bonding.",
"s": "u4s3-05"
},
{
"q": "How many valence electrons does a neutral sulfur atom have?",
"o": [
"2",
"4",
"6",
"16"
],
"a": 2,
"ex": "Group 16 (6A) → 6 valence electrons.",
"s": "u4s3-05"
},
{
"q": "Which ion does aluminum form?",
"o": [
"Al³⁺",
"Al⁺",
"Al³⁻",
"Al⁵⁻"
],
"a": 0,
"ex": "Group 13: loses 3 electrons.",
"s": "u4s3-13"
},
{
"q": "A period 3 element forms a −1 ion. The element is",
"o": [
"chlorine",
"sodium",
"sulfur",
"argon"
],
"a": 0,
"ex": "Group 17 gains 1 electron; period 3 → Cl.",
"s": "u4s3-15"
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
"q": "Which element is in period 3 and the p-block?",
"o": [
"magnesium",
"phosphorus",
"arsenic",
"sodium"
],
"a": 1,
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
"neon",
"iodine",
"sulfur",
"carbon"
],
"a": 1,
"ex": "H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.",
"s": "u4s3-26"
},
{
"q": "Which is more reactive?",
"o": [
"potassium",
"lithium",
"they are the same",
"neither reacts"
],
"a": 0,
"ex": "Alkali metal reactivity increases down the group.",
"s": "u4s3-21"
},
{
"q": "Noble gases rarely form ions because they",
"o": [
"have no electrons",
"already have a full octet",
"are metals",
"are radioactive"
],
"a": 1,
"ex": "8 valence electrons = stable.",
"s": "u4s3-19"
},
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
"q": "Which atom has the smallest atomic radius?",
"o": [
"sodium",
"potassium",
"cesium",
"rubidium"
],
"a": 0,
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
"q": "Which atom has the largest atomic radius?",
"o": [
"Ca",
"Mg",
"Be",
"Al"
],
"a": 0,
"ex": "Lower in the group and farther left = larger.",
"s": "u4s3-28"
},
{
"q": "Why does atomic radius increase going down a group?",
"o": [
"more protons",
"smaller nucleus",
"fewer electrons",
"more energy levels"
],
"a": 3,
"ex": "Each period adds an energy level; outer electrons are farther out.",
"s": "u4s3-27"
},
{
"q": "Why does atomic radius decrease across a period?",
"o": [
"more protons pull the same energy level closer",
"more energy levels are added",
"electrons are lost",
"shielding increases a lot"
],
"a": 0,
"ex": "Same level, greater nuclear charge.",
"s": "u4s3-27"
},
{
"q": "Which is larger?",
"o": [
"cannot be determined",
"K⁺",
"they are equal",
"K"
],
"a": 3,
"ex": "Cations are smaller than their atoms.",
"s": "u4s3-49"
},
{
"q": "Which is larger?",
"o": [
"S",
"S²⁻",
"they are equal",
"cannot be determined"
],
"a": 1,
"ex": "Anions are larger: added electrons repel.",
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
"q": "Which element has the highest first ionization energy?",
"o": [
"boron",
"neon",
"oxygen",
"nitrogen"
],
"a": 1,
"ex": "Ionization energy increases across a period.",
"s": "u4s3-31"
},
{
"q": "Which element has the lowest electronegativity?",
"o": [
"fluorine",
"magnesium",
"oxygen",
"sulfur"
],
"a": 1,
"ex": "Electronegativity is lowest at the bottom left.",
"s": "u4s3-43"
},
{
"q": "Which element has the highest ionization energy?",
"o": [
"K",
"Ca",
"Se",
"Kr"
],
"a": 3,
"ex": "Across a period, IE increases.",
"s": "u4s3-31"
},
{
"q": "Ionization energy is the energy needed to",
"o": [
"add an electron",
"remove an electron",
"break a bond",
"form an ion pair"
],
"a": 1,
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
},
{
"q": "The most electronegative element is",
"o": [
"oxygen",
"chlorine",
"fluorine",
"helium"
],
"a": 2,
"ex": "F is at the top right (noble gases excluded).",
"s": "u4s3-45"
},
{
"q": "Electronegativity is the ability of an atom to",
"o": [
"lose electrons",
"attract electrons in a bond",
"give off light",
"form isotopes"
],
"a": 1,
"ex": "Scale from 0 to 4.0.",
"s": "u4s3-42"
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
"q": "Two bonded atoms have an electronegativity difference of 1.2. The electrons are",
"o": [
"shared equally",
"transferred",
"not shared",
"shared unequally"
],
"a": 3,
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
"ΔEN less than 0.3",
"electrons are transferred (gained or lost)",
"found inside molecules",
"electrons are shared"
],
"a": 1,
"ex": "Ionic: transfer of electrons; ΔEN 1.8+.",
"s": "u5s1-07"
},
{
"q": "Using EN values H 2.1 and O 3.5, the O–H bond is",
"o": [
"polar covalent, ΔEN 1.4",
"nonpolar covalent, ΔEN 0.0",
"ionic, ΔEN 1.4",
"ionic, ΔEN 5.6"
],
"a": 0,
"ex": "3.5 − 2.1 = 1.4 → polar covalent.",
"s": "u5s1-10"
},
{
"q": "Using EN values Na 0.9 and Cl 3.0, the Na–Cl bond is",
"o": [
"nonpolar covalent",
"polar covalent",
"metallic",
"ionic"
],
"a": 3,
"ex": "3.0 − 0.9 = 2.1 → ionic.",
"s": "u5s1-10"
},
{
"q": "C (2.5) and H (2.1) form a bond with ΔEN = 0.4. It is",
"o": [
"nonpolar covalent",
"polar covalent",
"ionic",
"metallic"
],
"a": 1,
"ex": "0.4 is the low end of polar covalent on the class chart.",
"s": "u5s1-10"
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
"conduct electricity when dissolved in water",
"soft and flexible",
"exist as gases"
],
"a": 1,
"ex": "Ions are free to move when melted or dissolved.",
"s": "u5s1-15"
},
{
"q": "When sodium and chlorine form NaCl, sodium",
"o": [
"loses 1 electron",
"gains 1 electron",
"shares 1 electron",
"loses 7 electrons"
],
"a": 0,
"ex": "Metals lose valence electrons; Na → Na⁺.",
"s": "u5s1-13"
},
{
"q": "Which pair of elements most likely forms an ionic compound?",
"o": [
"C and O",
"N and H",
"K and F",
"S and O"
],
"a": 2,
"ex": "Metal + nonmetal → ionic.",
"s": "u5s1-11"
},
{
"q": "What ions form when magnesium reacts with oxygen?",
"o": [
"Mg⁺ and O⁻",
"Mg²⁻ and O²⁺",
"Mg²⁺ and O²⁻",
"Mg³⁺ and O³⁻"
],
"a": 2,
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
"q": "How many valence electrons are used for the Lewis structure of the sulfate ion, SO₄²⁻?",
"o": [
"30",
"34",
"32",
"14"
],
"a": 2,
"ex": "6 + 4(6) + 2 = 32.",
"s": "u5s2-12"
},
{
"q": "How many valence electrons are used for the Lewis structure of the nitrate ion, NO₃⁻?",
"o": [
"22",
"24",
"23",
"26"
],
"a": 1,
"ex": "5 + 3(6) + 1 = 24.",
"s": "u5s2-16"
},
{
"q": "Which Lewis structure is drawn incorrectly?",
"o": [
"N₂ with a triple bond and one lone pair on each N",
"H₂O with 2 lone pairs on O",
"NH₄⁺ drawn without brackets or a charge",
"CH₄ with four single bonds"
],
"a": 2,
"ex": "Polyatomic ions need brackets and the charge.",
"s": "u5s2-12"
},
{
"q": "Which atom is never the central atom?",
"o": [
"C",
"N",
"H",
"S"
],
"a": 2,
"ex": "Hydrogen makes only one bond.",
"s": "u5s2-09"
},
{
"q": "In CO₂, each carbon–oxygen bond is a",
"o": [
"single bond",
"double bond",
"triple bond",
"ionic bond"
],
"a": 1,
"ex": "O=C=O gives every atom an octet with 16 electrons.",
"s": "u5s2-11"
},
{
"q": "How many lone pairs are on the oxygen in H₂O?",
"o": [
"2",
"1",
"0",
"3"
],
"a": 0,
"ex": "O: 2 bonds, 2 lone pairs.",
"s": "u5s2-13"
},
{
"q": "Resonance structures show",
"o": [
"different molecules",
"electrons being lost",
"an ion changing charge",
"a double bond that could be drawn in more than one position"
],
"a": 3,
"ex": "The real structure is an average of the resonance forms.",
"s": "u5s2-14"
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
"q": "What is the molecular shape of BF₃?",
"o": [
"linear",
"bent",
"trigonal planar",
"trigonal pyramidal"
],
"a": 2,
"ex": "3 bonds, 0 lone pairs → trigonal planar, 120°.",
"s": "u5s2-20"
},
{
"q": "What is the molecular shape of CCl₄?",
"o": [
"bent",
"trigonal pyramidal",
"tetrahedral",
"linear"
],
"a": 2,
"ex": "4 bonds, 0 lone pairs → tetrahedral, 109.5°.",
"s": "u5s2-21"
},
{
"q": "NCl₃ has 3 bonds and 1 lone pair on N. Its electron geometry and molecular shape are",
"o": [
"trigonal planar; trigonal planar",
"tetrahedral; trigonal pyramidal",
"tetrahedral; tetrahedral",
"trigonal planar; bent"
],
"a": 1,
"ex": "4 domains (1 lone pair) → trigonal pyramidal.",
"s": "u5s2-26"
},
{
"q": "SF₄ has 4 bonds and 1 lone pair on S. Its molecular shape is",
"o": [
"tetrahedral",
"seesaw",
"square planar",
"trigonal bipyramidal"
],
"a": 1,
"ex": "5 domains, 1 lone pair → seesaw.",
"s": "u5s2-22"
},
{
"q": "H₂O has 2 bonds and 2 lone pairs. Its shape is",
"o": [
"linear",
"trigonal planar",
"bent",
"tetrahedral"
],
"a": 2,
"ex": "4 domains, 2 lone pairs → bent (~104.5°).",
"s": "u5s2-21"
},
{
"q": "XeF₄ has 4 bonds and 2 lone pairs on Xe. Its shape is",
"o": [
"tetrahedral",
"seesaw",
"octahedral",
"square planar"
],
"a": 3,
"ex": "6 domains, 2 lone pairs → square planar.",
"s": "u5s2-23"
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
"q": "Carbon dioxide (O=C=O) is linear. Which describes its polarity?",
"o": [
"polar bonds, polar molecule",
"polar bonds, nonpolar molecule",
"nonpolar bonds, nonpolar molecule",
"nonpolar bonds, polar molecule"
],
"a": 1,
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
"q": "Which molecule is nonpolar?",
"o": [
"H₂O",
"NH₃",
"HF",
"CH₄"
],
"a": 3,
"ex": "Symmetric tetrahedral; dipoles cancel.",
"s": "u5s3-09"
},
{
"q": "In the H–Cl bond, the partial negative charge (δ−) is on",
"o": [
"Cl",
"H",
"both",
"neither"
],
"a": 0,
"ex": "Cl is more electronegative.",
"s": "u5s3-04"
},
{
"q": "PCl₃ is polar because",
"o": [
"P–Cl bonds are nonpolar",
"the lone pair makes the shape uneven so dipoles don't cancel",
"it is ionic",
"it is linear"
],
"a": 1,
"ex": "Polar bonds + asymmetric shape = polar molecule.",
"s": "u5s3-07"
},
{
"q": "A molecule is nonpolar when",
"o": [
"it has a lone pair on the central atom",
"it is symmetric with identical outer atoms",
"it contains O–H bonds",
"it is bent"
],
"a": 1,
"ex": "Symmetric = dipoles cancel.",
"s": "u5s3-06"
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
"q": "The strongest intermolecular force between CH₄ molecules is",
"o": [
"ionic",
"dipole–dipole",
"hydrogen bonding",
"London dispersion"
],
"a": 3,
"ex": "Nonpolar molecule → only London dispersion.",
"s": "u5s3-11"
},
{
"q": "The strongest intermolecular force between HCl molecules is",
"o": [
"London dispersion",
"hydrogen bonding",
"dipole–dipole",
"covalent bonding"
],
"a": 2,
"ex": "Polar molecule, H not on N, O or F.",
"s": "u5s3-12"
},
{
"q": "The strongest intermolecular force between H₂O molecules is",
"o": [
"London dispersion",
"hydrogen bonding",
"dipole–dipole",
"ionic"
],
"a": 1,
"ex": "H bonded to O → hydrogen bonding.",
"s": "u5s3-13"
},
{
"q": "Hydrogen bonding happens when H is bonded to",
"o": [
"N, O or F",
"C, N or O",
"Cl, Br or I",
"any nonmetal"
],
"a": 0,
"ex": "H on N, O or F attracted to a lone pair on a neighboring molecule.",
"s": "u5s3-13"
},
{
"q": "Which has the highest boiling point?",
"o": [
"H₂O",
"HCl",
"CH₄",
"Ne"
],
"a": 0,
"ex": "Stronger intermolecular forces → higher boiling point.",
"s": "u5s3-16"
},
{
"q": "Intermolecular forces act",
"o": [
"between separate molecules",
"inside a molecule, between its atoms",
"only inside ions",
"only in metals"
],
"a": 0,
"ex": "Covalent bonds are inside; intermolecular forces are between.",
"s": "u5s3-15"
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
"q": "What is the formula for aluminum oxide?",
"o": [
"AlO",
"Al₂O₃",
"Al₃O₂",
"AlO₃"
],
"a": 1,
"ex": "Al³⁺ and O²⁻: 2(+3) + 3(−2) = 0.",
"s": "u6-49"
},
{
"q": "What is the formula for calcium hydroxide?",
"o": [
"CaOH",
"Ca(OH)₂",
"CaOH₂",
"Ca₂OH"
],
"a": 1,
"ex": "Ca²⁺ needs two OH⁻; use parentheses.",
"s": "u6-32"
},
{
"q": "What is the formula for ammonium sulfate?",
"o": [
"NH₄SO₄",
"NH₄(SO₄)₂",
"(NH₄)₂SO₄",
"(NH₄)₃SO₄"
],
"a": 2,
"ex": "NH₄⁺ and SO₄²⁻: two ammonium ions.",
"s": "u6-32"
},
{
"q": "What is the formula for iron(III) chloride?",
"o": [
"FeCl",
"FeCl₂",
"Fe₃Cl",
"FeCl₃"
],
"a": 3,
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
},
{
"q": "What is the formula for sodium phosphate?",
"o": [
"Na₃PO₄",
"NaPO₄",
"Na(PO₄)₃",
"Na₂PO₄"
],
"a": 0,
"ex": "PO₄³⁻ needs three Na⁺.",
"s": "u6-32"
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
"q": "What is the correct name for MgBr₂?",
"o": [
"magnesium dibromide",
"magnesium bromine",
"magnesium(II) bromide",
"magnesium bromide"
],
"a": 3,
"ex": "Group 2 metal has one charge: no prefix, no Roman numeral.",
"s": "u6-36"
},
{
"q": "What is the name of Na₂S?",
"o": [
"sodium sulfide",
"disodium sulfide",
"sodium sulfur",
"sodium sulfate"
],
"a": 0,
"ex": "Monatomic anion ends in -ide.",
"s": "u6-36"
},
{
"q": "What is the name of Fe₂O₃?",
"o": [
"iron(III) oxide",
"iron(II) oxide",
"iron oxide",
"diiron trioxide"
],
"a": 0,
"ex": "3 O²⁻ = −6, so each Fe is +3.",
"s": "u6-38"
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
},
{
"q": "Which is an ionic compound?",
"o": [
"NO₂",
"SO₃",
"CH₄",
"LiBr"
],
"a": 3,
"ex": "Li is a metal, Br is a nonmetal.",
"s": "u6-48"
},
{
"q": "What is the name of KNO₃?",
"o": [
"potassium nitride",
"potassium nitrate",
"potassium nitrite",
"potassium trioxide"
],
"a": 1,
"ex": "NO₃⁻ = nitrate.",
"s": "u6-37"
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
"q": "Which is a molecular (covalent) compound?",
"o": [
"Fe₂O₃",
"NO₂",
"MgCl₂",
"NaOH"
],
"a": 1,
"ex": "Two nonmetals → molecular.",
"s": "u6-33"
},
{
"q": "What is the name of N₂O₄?",
"o": [
"nitrogen oxide",
"dinitrogen pentoxide",
"nitrogen(IV) oxide",
"dinitrogen tetroxide"
],
"a": 3,
"ex": "di = 2, tetra = 4.",
"s": "u6-43"
},
{
"q": "What is the formula for carbon tetrachloride?",
"o": [
"CCl₄",
"C₄Cl",
"CCl₃",
"C₂Cl₄"
],
"a": 0,
"ex": "tetra = 4 Cl; no mono- on the first element.",
"s": "u6-42"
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
},
{
"q": "What is the name of CO?",
"o": [
"carbon oxide",
"carbon monoxide",
"monocarbon monoxide",
"carbon dioxide"
],
"a": 1,
"ex": "mono- is used on the second element: monoxide.",
"s": "u6-42"
}
]
}
];
