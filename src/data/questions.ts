/**
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 * 60 Questions Dataset (Strictly typed)
 */

import { Question } from '../types';

export const EXAM_QUESTIONS: Question[] = [
  // ==========================================
  // HTML — QUESTIONS 1–20
  // ==========================================
  {
    id: 1,
    subject: 'HTML',
    question: 'HTML ka full form kya hai?',
    options: [
      { id: 'A', text: 'Hyper Text Markup Language' },
      { id: 'B', text: 'High Text Machine Language' },
      { id: 'C', text: 'Hyperlink Text Management Language' },
      { id: 'D', text: 'Home Tool Markup Language' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 2,
    subject: 'HTML',
    question: 'HTML5 document start karne ke liye sab se pehli line kaunsi likhi jati hai?',
    options: [
      { id: 'A', text: '<html5>' },
      { id: 'B', text: '<!DOCTYPE html>' },
      { id: 'C', text: '<doctype>' },
      { id: 'D', text: '<!HTML5>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 3,
    subject: 'HTML',
    question: 'HTML page ka sab se main (parent) tag kaunsa hota hai jisme baki sab tags aate hain?',
    options: [
      { id: 'A', text: '<body>' },
      { id: 'B', text: '<head>' },
      { id: 'C', text: '<html>' },
      { id: 'D', text: '<main>' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 4,
    subject: 'HTML',
    question: 'Page title aur metadata jaisi information aam tor par kis section mein hoti hai?',
    options: [
      { id: 'A', text: '<body>' },
      { id: 'B', text: '<head>' },
      { id: 'C', text: '<footer>' },
      { id: 'D', text: '<section>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 5,
    subject: 'HTML',
    question: 'Sab se bari heading banane ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<heading>' },
      { id: 'B', text: '<h6>' },
      { id: 'C', text: '<h1>' },
      { id: 'D', text: '<head>' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 6,
    subject: 'HTML',
    question: 'Paragraph banane ke liye kaunsa HTML tag use hota hai?',
    options: [
      { id: 'A', text: '<para>' },
      { id: 'B', text: '<p>' },
      { id: 'C', text: '<paragraph>' },
      { id: 'D', text: '<text>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 7,
    subject: 'HTML',
    question: 'HTML mein Google ka clickable link banane ka sahi code kaunsa hai?',
    options: [
      { id: 'A', text: '<link>Google</link>' },
      { id: 'B', text: '<a href="https://google.com">Google</a>' },
      { id: 'C', text: '<a src="https://google.com">Google</a>' },
      { id: 'D', text: '<href="https://google.com">Google</href>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 8,
    subject: 'HTML',
    question: 'Link ki destination batane ke liye kaunsa attribute use hota hai?',
    options: [
      { id: 'A', text: 'src' },
      { id: 'B', text: 'link' },
      { id: 'C', text: 'href' },
      { id: 'D', text: 'target' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 9,
    subject: 'HTML',
    question: 'HTML mein line break (agli line par jane) ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<break>' },
      { id: 'B', text: '<lb>' },
      { id: 'C', text: '<br>' },
      { id: 'D', text: '<newline>' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 10,
    subject: 'HTML',
    question: 'Image ki file location batane ke liye kaunsa attribute use hota hai?',
    options: [
      { id: 'A', text: 'href' },
      { id: 'B', text: 'src' },
      { id: 'C', text: 'alt' },
      { id: 'D', text: 'file' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 11,
    subject: 'HTML',
    question: 'Image mein alt attribute ka kya purpose hai?',
    options: [
      { id: 'A', text: 'Image ka color change karna' },
      { id: 'B', text: 'Image ke liye alternative text provide karna' },
      { id: 'C', text: 'Image ka size barhana' },
      { id: 'D', text: 'Image ko link banana' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 12,
    subject: 'HTML',
    question: 'HTML mein bullet wali (un-numbered) list banane ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<ol>' },
      { id: 'B', text: '<list>' },
      { id: 'C', text: '<ul>' },
      { id: 'D', text: '<li>' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 13,
    subject: 'HTML',
    question: 'List ke ek item ko show karne ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<item>' },
      { id: 'B', text: '<li>' },
      { id: 'C', text: '<list>' },
      { id: 'D', text: '<ul>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 14,
    subject: 'HTML',
    question: 'Ordered list banane ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<ul>' },
      { id: 'B', text: '<ol>' },
      { id: 'C', text: '<li>' },
      { id: 'D', text: '<order>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 15,
    subject: 'HTML',
    question: 'Table mein ek row banane ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<td>' },
      { id: 'B', text: '<th>' },
      { id: 'C', text: '<tr>' },
      { id: 'D', text: '<row>' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 16,
    subject: 'HTML',
    question: 'Table ke normal data cell ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<cell>' },
      { id: 'B', text: '<td>' },
      { id: 'C', text: '<tr>' },
      { id: 'D', text: '<data>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 17,
    subject: 'HTML',
    question: 'HTML mein form banane ke liye kaunsa tag use hota hai?',
    options: [
      { id: 'A', text: '<input>' },
      { id: 'B', text: '<form>' },
      { id: 'C', text: '<field>' },
      { id: 'D', text: '<submit>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 18,
    subject: 'HTML',
    question: 'HTML form mein password enter karne ke liye input type kya likha jata hai?',
    options: [
      { id: 'A', text: '<input type="text">' },
      { id: 'B', text: '<input type="password">' },
      { id: 'C', text: '<input type="secure">' },
      { id: 'D', text: '<input type="pin">' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 19,
    subject: 'HTML',
    question: 'Link (URL) ka address dene ke liye kaunsa attribute use hota hai?',
    options: [
      { id: 'A', text: 'href' },
      { id: 'B', text: 'style' },
      { id: 'C', text: 'font' },
      { id: 'D', text: 'color' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 20,
    subject: 'HTML',
    question: 'In mein se basic HTML structure kaunsa sahi hai?',
    options: [
      { id: 'A', text: '<body><head>Content</head></body>' },
      { id: 'B', text: '<html><body><head>Content</head></body></html>' },
      { id: 'C', text: '<!DOCTYPE html><html><head></head><body></body></html>' },
      { id: 'D', text: '<!DOCTYPE html><head><html><body></body></html></head>' },
    ],
    correctAnswer: 'C',
  },

  // ==========================================
  // BASIC CSS — QUESTIONS 21–40
  // ==========================================
  {
    id: 21,
    subject: 'CSS',
    question: 'CSS ka full form kya hai?',
    options: [
      { id: 'A', text: 'Computer Style Sheets' },
      { id: 'B', text: 'Cascading Style Sheets' },
      { id: 'C', text: 'Creative Style System' },
      { id: 'D', text: 'Colorful Style Sheets' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 22,
    subject: 'CSS',
    question: 'CSS ka istemal web page par kis kaam ke liye hota hai?',
    options: [
      { id: 'A', text: 'Database create karne ke liye' },
      { id: 'B', text: 'Web page ko design aur style karne ke liye' },
      { id: 'C', text: 'Computer restart karne ke liye' },
      { id: 'D', text: 'Internet connect karne ke liye' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 23,
    subject: 'CSS',
    question: 'In mein se correct CSS syntax kaunsa hai?',
    options: [
      { id: 'A', text: 'p = color: red;' },
      { id: 'B', text: 'p { color: red; }' },
      { id: 'C', text: 'p: color = red;' },
      { id: 'D', text: '<p color="red">' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 24,
    subject: 'CSS',
    question: 'Web page ka background color change karne ke liye kaunsi CSS property use hoti hai?',
    options: [
      { id: 'A', text: 'background-color' },
      { id: 'B', text: 'page-color' },
      { id: 'C', text: 'bg-image' },
      { id: 'D', text: 'color-background' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 25,
    subject: 'CSS',
    question: 'color: red; mein color kya hai?',
    options: [
      { id: 'A', text: 'Selector' },
      { id: 'B', text: 'Property' },
      { id: 'C', text: 'Value' },
      { id: 'D', text: 'Class' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 26,
    subject: 'CSS',
    question: 'color: red; mein red kya hai?',
    options: [
      { id: 'A', text: 'Selector' },
      { id: 'B', text: 'Property' },
      { id: 'C', text: 'Value' },
      { id: 'D', text: 'Element' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 27,
    subject: 'CSS',
    question: 'CSS mein Paragraph (<p>) tag ko select karne ke liye kaunsa selector likhte hain?',
    options: [
      { id: 'A', text: '.p' },
      { id: 'B', text: '#p' },
      { id: 'C', text: 'p' },
      { id: 'D', text: '@p' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 28,
    subject: 'CSS',
    question: 'Page ke tamam elements ko select karne ke liye kaunsa selector use hota hai?',
    options: [
      { id: 'A', text: 'all' },
      { id: 'B', text: '#' },
      { id: 'C', text: '.' },
      { id: 'D', text: '*' },
    ],
    correctAnswer: 'D',
  },
  {
    id: 29,
    subject: 'CSS',
    question: 'box naam ki class ko select karne ke liye kaunsa selector sahi hai?',
    options: [
      { id: 'A', text: '#box' },
      { id: 'B', text: '.box' },
      { id: 'C', text: 'box' },
      { id: 'D', text: '*box' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 30,
    subject: 'CSS',
    question: 'header ID wale element ko select karne ke liye kaunsa selector sahi hai?',
    options: [
      { id: 'A', text: '.header' },
      { id: 'B', text: 'header' },
      { id: 'C', text: '#header' },
      { id: 'D', text: '*header' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 31,
    subject: 'CSS',
    question: '.title class ko HTML element mein use karne ka sahi tareeqa kya hai?',
    options: [
      { id: 'A', text: '<p id="title">Hello</p>' },
      { id: 'B', text: '<p class="title">Hello</p>' },
      { id: 'C', text: '<p .title="true">Hello</p>' },
      { id: 'D', text: '<p selector="title">Hello</p>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 32,
    subject: 'CSS',
    question: '#main ID ko HTML element mein use karne ka sahi tareeqa kya hai?',
    options: [
      { id: 'A', text: '<div class="main">Content</div>' },
      { id: 'B', text: '<div id="main">Content</div>' },
      { id: 'C', text: '<div #main="true">Content</div>' },
      { id: 'D', text: '<div name="main">Content</div>' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 33,
    subject: 'CSS',
    question: 'In mein se inline CSS ki example kaunsi hai?',
    options: [
      { id: 'A', text: '<p style="color: red;">Hello</p>' },
      { id: 'B', text: '<style>p { color: red; }</style>' },
      { id: 'C', text: '<link rel="stylesheet" href="style.css">' },
      { id: 'D', text: '<css>p { color: red; }</css>' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 34,
    subject: 'CSS',
    question: 'Internal CSS aam tor par kahan likhi jati hai?',
    options: [
      { id: 'A', text: '<style> element ke andar' },
      { id: 'B', text: '<img> element ke andar' },
      { id: 'C', text: '<table> element ke andar' },
      { id: 'D', text: '<script> element ke andar' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 35,
    subject: 'CSS',
    question: 'CSS mein text ko BOLD (mota) karne ke liye kaunsi property use hoti hai?',
    options: [
      { id: 'A', text: 'font-style: bold;' },
      { id: 'B', text: 'text-thick: true;' },
      { id: 'C', text: 'font-weight: bold;' },
      { id: 'D', text: 'bold: on;' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 36,
    subject: 'CSS',
    question: 'CSS mein text ka color red karne ke liye sahi code kaunsa hai?',
    options: [
      { id: 'A', text: 'font-color: red;' },
      { id: 'B', text: 'text: red;' },
      { id: 'C', text: 'color: red;' },
      { id: 'D', text: 'paint: red;' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 37,
    subject: 'CSS',
    question: 'Element ka background color change karne ke liye kaunsi property use hoti hai?',
    options: [
      { id: 'A', text: 'background-color' },
      { id: 'B', text: 'bg-color' },
      { id: 'C', text: 'color-background' },
      { id: 'D', text: 'background' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 38,
    subject: 'CSS',
    question: 'Text ka size change karne ke liye kaunsi CSS property use hoti hai?',
    options: [
      { id: 'A', text: 'text-size' },
      { id: 'B', text: 'font-size' },
      { id: 'C', text: 'size-font' },
      { id: 'D', text: 'font-height' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 39,
    subject: 'CSS',
    question: 'text-align: center; ka kya matlab hai?',
    options: [
      { id: 'A', text: 'Text ko bold karna' },
      { id: 'B', text: 'Text ka color change karna' },
      { id: 'C', text: 'Text ko center mein align karna' },
      { id: 'D', text: 'Text ke around space add karna' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 40,
    subject: 'CSS',
    question: 'Margin aur padding ke bare mein kaunsa statement sahi hai?',
    options: [
      { id: 'A', text: 'Margin element ke andar aur padding bahar hoti hai' },
      { id: 'B', text: 'Margin aur padding bilkul same cheez hain' },
      { id: 'C', text: 'Margin border ke bahar aur padding border ke andar hoti hai' },
      { id: 'D', text: 'Padding text ka color aur margin font size change karti hai' },
    ],
    correctAnswer: 'C',
  },

  // ==========================================
  // MICROSOFT EXCEL — QUESTIONS 41–60
  // ==========================================
  {
    id: 41,
    subject: 'Excel',
    question: 'Excel ki file jisme worksheets hoti hain, use kya kehte hain?',
    options: [
      { id: 'A', text: 'Workbook' },
      { id: 'B', text: 'Database' },
      { id: 'C', text: 'Document' },
      { id: 'D', text: 'Presentation' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 42,
    subject: 'Excel',
    question: 'Workbook ke andar ek spreadsheet page ko kya kehte hain?',
    options: [
      { id: 'A', text: 'Workbook' },
      { id: 'B', text: 'Worksheet' },
      { id: 'C', text: 'Database' },
      { id: 'D', text: 'Slide' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 43,
    subject: 'Excel',
    question: 'Excel mein columns ko kis tarah identify kiya jata hai?',
    options: [
      { id: 'A', text: 'Numbers se' },
      { id: 'B', text: 'Letters se' },
      { id: 'C', text: 'Symbols se' },
      { id: 'D', text: 'Colors se' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 44,
    subject: 'Excel',
    question: 'Excel mein rows ko kis tarah identify kiya jata hai?',
    options: [
      { id: 'A', text: 'Letters se' },
      { id: 'B', text: 'Numbers se' },
      { id: 'C', text: 'Colors se' },
      { id: 'D', text: 'Formulas se' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 45,
    subject: 'Excel',
    question: 'Row aur column ke intersection ko kya kehte hain?',
    options: [
      { id: 'A', text: 'Worksheet' },
      { id: 'B', text: 'Range' },
      { id: 'C', text: 'Cell' },
      { id: 'D', text: 'Workbook' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 46,
    subject: 'Excel',
    question: 'In mein se valid cell reference kaunsa hai?',
    options: [
      { id: 'A', text: '12A' },
      { id: 'B', text: 'Row5' },
      { id: 'C', text: 'A5' },
      { id: 'D', text: 'Column-A' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 47,
    subject: 'Excel',
    question: 'Jab aap Excel ke kisi cell mein data enter karte hain to kya hota hai?',
    options: [
      { id: 'A', text: 'Data automatically delete ho jata hai' },
      { id: 'B', text: 'Data us cell mein store ho jata hai' },
      { id: 'C', text: 'Worksheet close ho jati hai' },
      { id: 'D', text: 'Workbook delete ho jati hai' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 48,
    subject: 'Excel',
    question: 'Excel mein formula aam tor par kis symbol se start hota hai?',
    options: [
      { id: 'A', text: '+' },
      { id: 'B', text: '#' },
      { id: 'C', text: '=' },
      { id: 'D', text: '@' },
    ],
    correctAnswer: 'C',
  },
  {
    id: 49,
    subject: 'Excel',
    question: '=A1+B1 formula kya karta hai?',
    options: [
      { id: 'A', text: 'A1 ko B1 se divide karta hai' },
      { id: 'B', text: 'A1 aur B1 ki values ko add karta hai' },
      { id: 'C', text: 'A1 aur B1 ko delete karta hai' },
      { id: 'D', text: 'Sirf A1 aur B1 ko compare karta hai' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 50,
    subject: 'Excel',
    question: 'A1 se A5 tak ki values ko add karne ke liye kaunsa formula sahi hai?',
    options: [
      { id: 'A', text: '=ADD(A1:A5)' },
      { id: 'B', text: '=SUM(A1:A5)' },
      { id: 'C', text: '=TOTAL(A1-A5)' },
      { id: 'D', text: '=PLUS(A1:A5)' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 51,
    subject: 'Excel',
    question: 'Agar A1 mein 20 aur A2 mein 30 hai, to =SUM(A1:A2) ka result kya hoga?',
    options: [
      { id: 'A', text: '10' },
      { id: 'B', text: '20' },
      { id: 'C', text: '30' },
      { id: 'D', text: '50' },
    ],
    correctAnswer: 'D',
  },
  {
    id: 52,
    subject: 'Excel',
    question: 'Excel mein numbers ka average (ausat) nikalne ke liye kaunsa formula use hota hai?',
    options: [
      { id: 'A', text: '=SUM()' },
      { id: 'B', text: '=AVERAGE()' },
      { id: 'C', text: '=COUNT()' },
      { id: 'D', text: '=TOTAL()' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 53,
    subject: 'Excel',
    question: 'Excel sheet mein total rows aur columns ke milne se jo box banta hai use kya kehte hain?',
    options: [
      { id: 'A', text: 'Cell' },
      { id: 'B', text: 'Folder' },
      { id: 'C', text: 'Document' },
      { id: 'D', text: 'Slide' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 54,
    subject: 'Excel',
    question: 'Excel mein percentage (%) calculate karne ka simple tarika kaunsa hai?',
    options: [
      { id: 'A', text: '=Obtained_Marks + Total_Marks * 100' },
      { id: 'B', text: '=Obtained_Marks / Total_Marks * 100' },
      { id: 'C', text: '=Obtained_Marks - Total_Marks * 100' },
      { id: 'D', text: '=Obtained_Marks * Total_Marks * 100' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 55,
    subject: 'Excel',
    question: 'Excel file ko save karne ke liye standard keyboard shortcut kaunsa hai?',
    options: [
      { id: 'A', text: 'Ctrl + S' },
      { id: 'B', text: 'Ctrl + P' },
      { id: 'C', text: 'Ctrl + Z' },
      { id: 'D', text: 'Ctrl + X' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 56,
    subject: 'Excel',
    question: 'Data ko smallest se largest ya A se Z arrange karne ke liye kaunsa feature use hota hai?',
    options: [
      { id: 'A', text: 'Filtering' },
      { id: 'B', text: 'Sorting' },
      { id: 'C', text: 'Formatting' },
      { id: 'D', text: 'Merging' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 57,
    subject: 'Excel',
    question: 'Excel mein Filter feature ka main purpose kya hai?',
    options: [
      { id: 'A', text: 'Tamam data permanently delete karna' },
      { id: 'B', text: 'Sirf woh data show karna jo selected condition ko meet karta ho' },
      { id: 'C', text: 'Workbook ka naam change karna' },
      { id: 'D', text: 'Font size barhana' },
    ],
    correctAnswer: 'B',
  },
  {
    id: 58,
    subject: 'Excel',
    question: 'Dataset mein repeated records ko remove karne ke liye kaunsa feature use kiya ja sakta hai?',
    options: [
      { id: 'A', text: 'Remove Duplicates' },
      { id: 'B', text: 'Find & Replace' },
      { id: 'C', text: 'AutoSum' },
      { id: 'D', text: 'Wrap Text' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 59,
    subject: 'Excel',
    question: 'In mein se basic cell formatting ki example kaunsi hai?',
    options: [
      { id: 'A', text: 'Font size change karna' },
      { id: 'B', text: 'Windows install karna' },
      { id: 'C', text: 'New computer banana' },
      { id: 'D', text: 'Printer connect karna' },
    ],
    correctAnswer: 'A',
  },
  {
    id: 60,
    subject: 'Excel',
    question: 'Agar A1 mein 10 aur A2 mein 5 hai, to =A1-A2 ka result kya hoga?',
    options: [
      { id: 'A', text: '2' },
      { id: 'B', text: '5' },
      { id: 'C', text: '15' },
      { id: 'D', text: '50' },
    ],
    correctAnswer: 'B',
  },
];

import { ADVANCED_EXAM_QUESTIONS } from './advancedQuestions';
import { ExamTrack } from '../types';

export function getQuestionsForTrack(track: ExamTrack = 'standard'): Question[] {
  return track === 'advanced' ? ADVANCED_EXAM_QUESTIONS : EXAM_QUESTIONS;
}

/**
 * Returns sanitized questions for client without correct answers
 */
export function getClientQuestions(track: ExamTrack = 'standard') {
  const source = getQuestionsForTrack(track);
  return source.map(({ id, subject, question, options }) => ({
    id,
    subject,
    question,
    options,
  }));
}
