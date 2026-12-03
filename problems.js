// Practice problem data
// To add a new tag, just add a problem to this array.
// category: the heading used to group problems in the sidebar
// title: the short title shown in the problem list
// description: the problem's explanation (HTML is fine; use <br> for line breaks)
// starter: the editor's initial code (can be an empty string)
// answer: the sample answer shown by the "Show answer" button

const PROBLEMS = [
  // ===== Heading tags h1-h6 =====
  {
    id: "h1-basic",
    category: "Headings (h1-h6)",
    title: "Make a heading with h1",
    description:
      "Use &lt;h1&gt;...&lt;/h1&gt; to display a heading that says \"Hello\".",
    starter: "",
    answer: "<h1>Hello</h1>",
  },
  {
    id: "h-levels",
    category: "Headings (h1-h6)",
    title: "Use h1-h3 for different levels",
    description:
      "Display \"Site Title\" in h1, \"Section Heading\" in h2, and \"Subheading\" in h3. The larger the number, the smaller the heading.",
    starter: "",
    answer:
      "<h1>Site Title</h1>\n<h2>Section Heading</h2>\n<h3>Subheading</h3>",
  },
  {
    id: "h-all",
    category: "Headings (h1-h6)",
    title: "Try all of h1-h6",
    description:
      "Use all the tags from h1 to h6 to display \"Heading 1\" through \"Heading 6\", and check how the size changes.",
    starter: "",
    answer:
      "<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>",
  },

  // ===== Paragraph p / line break br =====
  {
    id: "p-basic",
    category: "Paragraphs (p) / Line breaks (br)",
    title: "Make a paragraph with p",
    description:
      "Use &lt;p&gt;...&lt;/p&gt; to display a sentence of your choice. A little space is added above and below a paragraph.",
    starter: "",
    answer: "<p>The weather is nice today.</p>",
  },
  {
    id: "p-multiple",
    category: "Paragraphs (p) / Line breaks (br)",
    title: "Make multiple paragraphs",
    description:
      "Use two &lt;p&gt; tags to display two sentences as separate paragraphs.",
    starter: "",
    answer: "<p>This is the first paragraph.</p>\n<p>This is the second paragraph.</p>",
  },
  {
    id: "br-basic",
    category: "Paragraphs (p) / Line breaks (br)",
    title: "Break a line with br",
    description:
      "Inside a single &lt;p&gt; tag, use &lt;br&gt; to split the text into two lines. &lt;br&gt; has no closing tag.",
    starter: "<p>\n  First line of text\n  Second line of text\n</p>",
    answer: "<p>\n  First line of text<br>\n  Second line of text\n</p>",
  },

  // ===== Link a / image img =====
  {
    id: "a-basic",
    category: "Links (a) / Images (img)",
    title: "Make a link with a",
    description:
      '&lt;a href="URL"&gt;link text&lt;/a&gt; - make a link to a site of your choice. Example: https://www.google.com',
    starter: "",
    answer: '<a href="https://www.google.com" target="_blank">Go to Google</a>',
  },
  {
    id: "img-basic",
    category: "Links (a) / Images (img)",
    title: "Display an image with img",
    description:
      '&lt;img src="image URL" alt="image description"&gt; - display an image. Use daka.png as the image. &lt;img&gt; has no closing tag.',
    starter: "",
    answer: '<img src="daka.png" alt="Sample image">',
  },
  {
    id: "a-img-combo",
    category: "Links (a) / Images (img)",
    title: "Turn an image into a link",
    description:
      "Putting an &lt;img&gt; tag inside an &lt;a&gt; tag turns the image itself into a link. Give it a try.",
    starter: "",
    answer:
      '<a href="https://www.google.com">\n  <img src="daka.png" alt="Sample image">\n</a>',
  },

  // ===== Table table / tr / td =====
  {
    id: "table-basic",
    category: "Tables (table / tr / td)",
    title: "Make a one-row table",
    description:
      "Inside a &lt;table&gt;, make one &lt;tr&gt; (row) containing two &lt;td&gt; (cells) with any text you like.",
    starter: "",
    answer: "<table>\n  <tr>\n    <td>Cell 1</td>\n    <td>Cell 2</td>\n  </tr>\n</table>",
  },
  {
    id: "table-multi-row",
    category: "Tables (table / tr / td)",
    title: "Make a multi-row table",
    description:
      "Make two or more &lt;tr&gt; rows, each containing two or three &lt;td&gt; cells, to build a simple table (e.g. a list of names and scores).",
    starter: "",
    answer:
      "<table>\n  <tr>\n    <td>Name</td>\n    <td>Score</td>\n  </tr>\n  <tr>\n    <td>John</td>\n    <td>80</td>\n  </tr>\n  <tr>\n    <td>Mary</td>\n    <td>95</td>\n  </tr>\n</table>",
  },

  // ===== List ul / ol / li =====
  {
    id: "ul-basic",
    category: "Lists (ul / ol / li)",
    title: "Make a bulleted list with ul",
    description:
      "Inside a &lt;ul&gt;, make three &lt;li&gt; items to display a bulleted list of your choice.",
    starter: "",
    answer: "<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n  <li>Item 3</li>\n</ul>",
  },
  {
    id: "ol-basic",
    category: "Lists (ul / ol / li)",
    title: "Make a numbered list with ol",
    description:
      "Inside an &lt;ol&gt;, make two or more &lt;li&gt; items to display a numbered list.",
    starter: "",
    answer: "<ol>\n  <li>First</li>\n  <li>Second</li>\n</ol>",
  },
  {
    id: "list-nested",
    category: "Lists (ul / ol / li)",
    title: "Nest a list",
    description:
      "Put another &lt;ul&gt; inside an &lt;li&gt; to nest one list inside another.",
    starter: "",
    answer:
      "<ul>\n  <li>Parent item\n    <ul>\n      <li>Child item 1</li>\n      <li>Child item 2</li>\n    </ul>\n  </li>\n</ul>",
  },

  // ===== Text emphasis strong / em =====
  {
    id: "strong-basic",
    category: "Text emphasis (strong / em)",
    title: "Emphasize text with strong",
    description:
      "Use &lt;strong&gt;...&lt;/strong&gt; to emphasize part of a sentence.",
    starter: "",
    answer: "<p>This is an <strong>important</strong> sentence.</p>",
  },
  {
    id: "em-basic",
    category: "Text emphasis (strong / em)",
    title: "Emphasize text with em",
    description:
      "Use &lt;em&gt;...&lt;/em&gt; to emphasize (italicize) part of a sentence.",
    starter: "",
    answer: "<p>This is the part I want to <em>emphasize</em>.</p>",
  },
  {
    id: "strong-em-combo",
    category: "Text emphasis (strong / em)",
    title: "Use both strong and em",
    description:
      "Use both &lt;strong&gt; and &lt;em&gt; within a single sentence.",
    starter: "",
    answer: "<p><strong>Important:</strong> please pay <em>special attention</em> to this.</p>",
  },

  // ===== Layout basics div / span =====
  {
    id: "div-basic",
    category: "Layout basics (div / span)",
    title: "Group elements with div",
    description:
      "Put an &lt;h3&gt; and a &lt;p&gt; inside a &lt;div&gt; to group a heading and a paragraph together.",
    starter: "",
    answer: "<div>\n  <h3>Notice</h3>\n  <p>We are closed today.</p>\n</div>",
  },
  {
    id: "span-basic",
    category: "Layout basics (div / span)",
    title: "Wrap part of a sentence with span",
    description:
      "Wrap just part of the text inside a &lt;p&gt; with &lt;span&gt;.",
    starter: "",
    answer: "<p>This is a <span>partly</span> special sentence.</p>",
  },
  {
    id: "div-span-combo",
    category: "Layout basics (div / span)",
    title: "Put multiple spans inside a div",
    description:
      "Put two or more &lt;span&gt;-wrapped parts inside a &lt;div&gt;.",
    starter: "",
    answer: "<div>\n  <p>We have <span>red</span> and <span>blue</span>.</p>\n</div>",
  },

  // ===== Form input / button / label =====
  {
    id: "input-basic",
    category: "Forms (input / button / label)",
    title: "Make a text field with input",
    description:
      '&lt;input type="text"&gt; - make one text input field. &lt;input&gt; has no closing tag.',
    starter: "",
    answer: '<input type="text">',
  },
  {
    id: "button-basic",
    category: "Forms (input / button / label)",
    title: "Make a button with button",
    description:
      "Use &lt;button&gt;...&lt;/button&gt; to make a button with text of your choice.",
    starter: "",
    answer: "<button>Submit</button>",
  },
  {
    id: "label-input-combo",
    category: "Forms (input / button / label)",
    title: "Label an input with label",
    description:
      "Put some descriptive text and an &lt;input&gt; inside a &lt;label&gt; to add a caption to the input field.",
    starter: "",
    answer: '<label>Name: <input type="text"></label>',
  },
  {
    id: "form-basic",
    category: "Forms (input / button / label)",
    title: "Group fields with form",
    description:
      "Put a &lt;label&gt; (containing an &lt;input&gt;) and a &lt;button&gt; inside a &lt;form&gt; to build a single input form.",
    starter: "",
    answer:
      '<form>\n  <label>Name: <input type="text"></label>\n  <button>Submit</button>\n</form>',
  },

  // ===== Parent/child elements div / class =====
  {
    id: "div-class-basic",
    category: "Parent/child elements (div / class)",
    title: "Use class for parent and child elements",
    description:
      'Put an &lt;h3&gt; and a &lt;p&gt; inside a &lt;div class="card"&gt; to create a parent (div) and child (h3, p) relationship. The class attribute lets you name a tag.',
    starter: "",
    answer:
      '<div class="card">\n  <h3>Notice</h3>\n  <p>We published a new article.</p>\n</div>',
  },

  // ===== Form attributes action / method / target =====
  {
    id: "form-attributes",
    category: "Form attributes (action / method / target)",
    title: "Specify action, method, and target",
    description:
      'Put an &lt;input&gt; and a &lt;button&gt; inside &lt;form action="URL" method="get"&gt; to build a form with a destination (action) and submission method (method).',
    starter: "",
    answer:
      '<form action="https://www.google.com/" target="_blank" method="get">\n  <input type="text" name="username" placeholder="Enter your name">\n  <button type="submit">Submit</button>\n</form>',
  },

  // ===== Linking labels for / id =====
  {
    id: "label-for-id",
    category: "Linking labels (for / id)",
    title: "Connect a label and input with for / id",
    description:
      "Connect the text inside &lt;label for=\"idName\"&gt; to an &lt;input id=\"idName\"&gt; that has the same id. Clicking the label moves focus to the input.",
    starter: "",
    answer:
      '<label for="email">Email address:</label>\n<input type="email" id="email" name="email">',
  },

  // ===== Select box select / option =====
  {
    id: "select-basic",
    category: "Select boxes (select / option)",
    title: "Make choices with select",
    description:
      "Put several &lt;option&gt; elements inside a &lt;select&gt; to create a dropdown of choices.",
    starter: "",
    answer:
      '<label for="prefecture">Prefecture:</label>\n<select id="prefecture" name="prefecture">\n  <option value="">Please select</option>\n  <option value="osaka">Osaka</option>\n  <option value="tokyo">Tokyo</option>\n</select>',
  },

  // ===== Radio buttons input type="radio" =====
  {
    id: "radio-basic",
    category: 'Radio buttons (input type="radio")',
    title: "Allow only one choice with radio buttons",
    description:
      'Make several &lt;input type="radio"&gt; elements, give them the same name attribute, and make only one selectable. The checked attribute pre-selects one.',
    starter: "",
    answer:
      '<p>Preferred contact method:</p>\n<label><input type="radio" name="contact" value="email" checked> Email</label>\n<label><input type="radio" name="contact" value="phone"> Phone</label>',
  },

  // ===== Checkboxes input type="checkbox" =====
  {
    id: "checkbox-basic",
    category: 'Checkboxes (input type="checkbox")',
    title: "Allow multiple choices with checkboxes",
    description:
      'Make several &lt;input type="checkbox"&gt; elements to create checkboxes that allow multiple selections.',
    starter: "",
    answer:
      '<p>Topics you are interested in:</p>\n<label><input type="checkbox" name="interest" value="html"> HTML</label>\n<label><input type="checkbox" name="interest" value="css"> CSS</label>',
  },

  // ===== Text area textarea =====
  {
    id: "textarea-basic",
    category: "Text areas (textarea)",
    title: "Make a multi-line field with textarea",
    description:
      "Use &lt;textarea rows=\"number of rows\" cols=\"number of columns\"&gt;&lt;/textarea&gt; to create a text area that accepts multiple lines.",
    starter: "",
    answer:
      '<label for="message">Your message:</label><br>\n<textarea id="message" name="message" rows="4" cols="40"></textarea>',
  },
];
