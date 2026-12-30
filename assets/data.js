/* Exam facts, books, playlists and past-paper answer keys.
   Sources: GATE 2027 information brochure and website (IIT Madras), official DA papers and keys. */
window.SECTIONS = {
  PS: { n: 'Probability and Statistics', c: 1 }, LA: { n: 'Linear Algebra', c: 2 }, CO: { n: 'Calculus and Optimization', c: 3 },
  PD: { n: 'Programming, Data Structures, Algorithms', c: 4 }, DB: { n: 'Databases and Warehousing', c: 5 },
  ML: { n: 'Machine Learning', c: 6 }, AI: { n: 'Artificial Intelligence', c: 7 }, GA: { n: 'General Aptitude', c: 8 }
};
/* Marks per section in the real papers, counted question by question. */
window.WEIGHT = { 2024: { PS: 15, LA: 10, CO: 8, PD: 20, DB: 7, ML: 15, AI: 10, GA: 15 }, 2025: { PS: 19, LA: 12, CO: 9, PD: 14, DB: 11, ML: 14, AI: 6, GA: 15 }, 2026: { PS: 21, LA: 8, CO: 2, PD: 14, DB: 18, ML: 14, AI: 8, GA: 15 } };
const G = 'https://gate2027.iitm.ac.in/static/doc/download/';
window.PAPERS = {
  2024: { pdf: G + '2024/DA24S1.pdf', key: G + '2024/DAFinalAnswerKey.pdf' },
  2025: { pdf: G + '2025/DA2025.pdf', key: G + '2025_Key/DA_Keys.pdf' },
  2026: { pdf: G + '2026/QPs/DA.pdf', key: G + '2026/Keys/DA_Keys.pdf' }
};
/* key format: letters = MCQ, "+..." = MSQ, "a:b" = numerical range, "*" = marks to all */
window.PAPERS[2024].k = 'D A B B B D A B A A A A B A A A D C D B B A D C C C B +ABC +BCD 0:0 3:3 17:17 0.24:0.24 42:42 0:0 C A D C A C A A C B +ABD +AC +BD +BCD +AB +BD +ABC +AD +AC +AB 0.125:0.125 0.2:0.2 0.25:0.25 * 0.5:0.5 55:55 0.12:0.13 5:5 0.125:0.125 0.062:0.063';
window.PAPERS[2025].k = 'A B C A C B B A C A C B C A A C C D A A A A A +ABC +BD +CD +C +AB +AC +BD 0.25:0.25 0.5:0.5 3:3 0.285:0.287 0.39:0.41 B D A C A A A C C C D B +AC +CD +AB +BCD +AD +BC +AC +BC +BC +BD +ACD 0:0 100:100 66.6:66.7 1:1 160:160 24:24 75:75';
window.PAPERS[2026].k = 'B B A C D A B D C C B C C C D B A D C A B A +B +ABC +AB +AB +BD +AC 8.9:9.1 2:2 10:10 195:195 10:10 0.34:0.36 1:1 D D B C D A D A A A C +AB +BCD +BCD +BD +A +AD +ABC +BC 6.9:7.1 135:135 0.76:0.78 8:8 2:3 3:3 4:4 10:10 0:0 0.08:0.12 1:1';
/* section of question 11 to 65 */
window.PAPERS[2024].s = 'PS PS LA PD CO PD ML ML ML ML PD ML AI AI AI DB DB PD AI PD DB PD CO PS LA PS CO PD PD PD PD ML ML AI PD DB LA LA LA CO PD PD ML AI DB PS PS PS PS CO LA ML ML AI PS'.split(' ');
window.PAPERS[2025].s = 'PS LA LA CO AI DB DB PD PS PS PS ML PD CO LA AI PD LA PD ML PS CO DB ML ML PS LA LA PS PS PS ML AI AI PS DB PD ML CO LA CO LA ML PS ML DB DB PD CO ML PS DB PD PD PD'.split(' ');
window.PAPERS[2026].s = 'ML ML AI AI PD PD DB DB PS PS LA LA ML AI PD DB CO PS ML AI PD DB PS PS CO ML ML AI PD PD DB DB DB PS PS LA ML AI PD PD DB LA PS PS ML ML PS PD DB DB DB PS PS PS LA'.split(' ');
window.BOOKS = {
  ross: ['A First Course in Probability', 'Sheldon Ross', 'PS', '', 'The standard book for GATE probability. Do the solved examples first.'],
  blitz: ['Introduction to Probability', 'Blitzstein and Hwang', 'PS', 'https://probabilitybook.net', 'Free to read online. Very clear stories behind each distribution.'],
  openstats: ['Introductory Statistics 2e', 'OpenStax', 'PS', 'https://openstax.org/details/books/introductory-statistics-2e', 'Free book. Easy English for confidence intervals and tests.'],
  strang: ['Introduction to Linear Algebra', 'Gilbert Strang', 'LA', 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', 'The link opens the free MIT course that follows this book.'],
  mml: ['Mathematics for Machine Learning', 'Deisenroth, Faisal, Ong', 'LA', 'https://mml-book.github.io/', 'Free PDF. Linear algebra, calculus and PCA in one place.'],
  openstaxcalc: ['Calculus Volume 1', 'OpenStax', 'CO', 'https://openstax.org/details/books/calculus-volume-1', 'Free book with many solved examples. NCERT Class 12 is also enough for this section.'],
  thinkpython: ['Think Python, 3rd edition', 'Allen Downey', 'PD', 'https://allendowney.github.io/ThinkPython/', 'Free online. Best first Python book.'],
  clrs: ['Introduction to Algorithms, 4th edition', 'Cormen, Leiserson, Rivest, Stein', 'PD', '', 'A reference book. Read only the chapters named in the lessons.'],
  korth: ['Database System Concepts, 7th edition', 'Silberschatz, Korth, Sudarshan', 'DB', 'https://www.db-book.com/', 'The link has free slides for every chapter.'],
  han: ['Data Mining: Concepts and Techniques, 3rd edition', 'Han, Kamber, Pei', 'DB', '', 'For warehouse, OLAP, normalisation and binning.'],
  islp: ['An Introduction to Statistical Learning', 'James, Witten, Hastie, Tibshirani, Taylor', 'ML', 'https://www.statlearning.com/', 'Free PDF. The best single book for the ML section.'],
  bishop: ['Pattern Recognition and Machine Learning', 'Christopher Bishop', 'ML', '', 'Harder. Use it for LDA, SVM and neural networks.'],
  mitchell: ['Machine Learning', 'Tom Mitchell', 'ML', '', 'Short and clear for decision trees and Naive Bayes.'],
  d2l: ['Dive into Deep Learning', 'Zhang, Lipton, Li, Smola', 'ML', 'https://d2l.ai/', 'Free online. Only the MLP chapters are needed.'],
  aima: ['Artificial Intelligence: A Modern Approach, 4th edition', 'Russell and Norvig', 'AI', 'https://aima.cs.berkeley.edu/', 'The AI section follows this book closely.'],
  aggarwal: ['Quantitative Aptitude', 'R. S. Aggarwal', 'GA', '', 'Pick the chapters named in the lessons. Do not read all of it.'],
  wren: ['High School English Grammar and Composition', 'Wren and Martin', 'GA', '', 'Only for grammar rules you find difficult.']
};
window.PLAYLISTS = [
  ['PS', 'Probability for GATE DA/CS', 'GO Classes', 'English', 'PLgjejdknTfWMQ-IofDV-3jwQkoVNTOLch'],
  ['PS', 'Counting: Permutation and Combinations', 'GO Classes', 'English', 'PLgjejdknTfWNAIcvs-Ry4Yz379rGA-qI6'],
  ['PS', 'Statistics Fundamentals', 'StatQuest', 'English', 'PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9'],
  ['LA', 'Linear Algebra for GATE DA, complete course', 'GO Classes', 'English', 'PLgjejdknTfWP9cYIHjxBRRdtGcUBLmCQC'],
  ['LA', 'Essence of linear algebra', '3Blue1Brown', 'English', 'PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab'],
  ['LA', 'MIT 18.06 Linear Algebra (Gilbert Strang)', 'MIT OpenCourseWare', 'English', 'PLE7DDD91010BC51F8'],
  ['CO', 'Essence of calculus', '3Blue1Brown', 'English', 'PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr'],
  ['CO', 'Calculus and Optimization for GATE DA', 'Piyush Wairale', 'English', 'PLNxx5gyq8aLCxDU7kDaqY_w8pEiiNWczl'],
  ['PD', 'Python and Data Structures for GATE DA', 'GeeksforGeeks GATE', 'Hindi and English', 'PLEBuowGoCtr0bSFsb8vccorTMVH80rOjV'],
  ['PD', 'Data Structures and Algorithms in Python', 'codebasics', 'English', 'PLeo1K3hjS3uu_n_a__MI_KktGTLYopZ12'],
  ['PD', 'Design and Analysis of Algorithms', 'Gate Smashers', 'Hindi', 'PLxCzCOWd7aiHcmS4i14bI0VrMbZTUvlTa'],
  ['DB', 'DBMS complete playlist', 'Gate Smashers', 'Hindi', 'PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y'],
  ['DB', 'DBMS complete playlist', 'GO Classes', 'English', 'PLIPZ2_p3RNHhUXFx03wy3uFeCXRw6qlm8'],
  ['DB', 'Data Warehousing for GATE DA', 'Piyush Wairale', 'English', 'PLNxx5gyq8aLCqLGcNTYdaDbFlujoQokmt'],
  ['ML', 'Machine Learning', 'StatQuest', 'English', 'PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF'],
  ['ML', 'Machine Learning (Balaraman Ravindran)', 'NPTEL, IIT Madras', 'English', 'PL1xHD4vteKYVpaIiy295pg6_SY5qznc77'],
  ['ML', 'Neural networks', '3Blue1Brown', 'English', 'PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi'],
  ['AI', 'Artificial Intelligence for GATE DA', 'Piyush Wairale', 'English', 'PLNxx5gyq8aLB-RAQxfyScQLV6wHue-Gj6'],
  ['AI', 'Artificial Intelligence complete playlist', 'Gate Smashers', 'Hindi', 'PLxCzCOWd7aiHGhOHV-nwb0HR5US5GFKFI'],
  ['AI', 'Search Methods (Deepak Khemani)', 'NPTEL, IIT Madras', 'English', 'PLEAYkSg4uSQ1FaQoCxoFvmMFnBsHTBokj'],
  ['GA', 'General Aptitude crash course', 'GeeksforGeeks GATE', 'Hindi and English', 'PLEBuowGoCtr2Guxf8EN7cY8NqLtW8lSJm'],
  ['GA', 'GATE DA past questions, solved', 'GeeksforGeeks GATE', 'Hindi and English', 'PLEBuowGoCtr0kqyoZmi3zCcaz69jssOQm']
];
