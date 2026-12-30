// The pictures, in the order in which they hang. The wall has twelve columns: "start" is the first one a picture covers, "width" how many.
// "hung": false takes a picture down but keeps its words.
// "label" is right, left or below; "at" is start, center or end; "beside" hangs a picture next to the one before it.
// "details" are the parts you can point at: [left, top, width, height] in per cent of the picture, then the note.
const EXHIBITION = [
{
 "file": "006.png",
 "hung": true,
 "month": "January",
 "date": "29 January 2026",
 "text": "Google have set Gemini loose on the problems left behind by Paul Erdős (1913–1996), who offered cash for solutions. Many of those still listed as open turn out to have been so ‘through obscurity rather than difficulty’.",
 "link": "https://arxiv.org/abs/2601.22401v1",
 "start": 3,
 "width": 9,
 "label": "below",
 "at": "start",
 "beside": false,
 "shape": [1200, 133],
 "details": []
},
{
 "file": "002.png",
 "hung": true,
 "month": "April",
 "date": "15 April 2026",
 "text": "Jared Duker Lichtman gave four years to a conjecture of Erdős. GPT-5.4 dispatches a related problem, open since the 1960s, in about eighty minutes. The person at the keyboard is 23, with no graduate training in mathematics.",
 "link": "https://x.com/jdlichtman/status/2044298382852927894",
 "start": 1,
 "width": 8,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 396],
 "details": [
  [[68.3, 49.2, 19.2, 10.4], "Sets of whole numbers in which no number divides another. The primes are the best-known example."]
 ]
},
{
 "file": "010.png",
 "hung": true,
 "month": "April",
 "date": "16 April 2026",
 "text": "Terence Tao and Kevin Barreto take apart the AI’s proof. Tao is a Fields medallist at UCLA, and Barreto is a second-year undergraduate at Cambridge who uses AI to work on Erdős’s problems.",
 "link": "https://www.erdosproblems.com/forum/thread/1196#post-5458",
 "start": 8,
 "width": 5,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [905, 1200],
 "details": []
},
{
 "file": "018.jpg",
 "hung": true,
 "month": "May",
 "date": "20 May 2026",
 "text": "An OpenAI model has disproved a conjecture of Erdős from 1946, on how often the same distance can occur between points in the plane. OpenAI publish a video about it. ‘Oh, it’s very hard to sleep, man.’",
 "link": "https://www.youtube.com/watch?v=Br4l9YjCyRU",
 "start": 1,
 "width": 5,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 1196],
 "details": []
},
{
 "file": "imagined-email.png",
 "hung": true,
 "month": "May",
 "date": "28 May 2026",
 "text": "No degree? No worries. With GPT-5.5, anyone can try to improve a theorem, and professors regularly hear from strangers who have.",
 "link": "",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1600, 918],
 "details": [
  [[51.2, 56.8, 4.8, 4.6], "A language in which a computer can check a proof. It cannot tell whether the statement proved is the one that was meant."]
 ]
},
{
 "file": "current-situation-right-now-v0-kaeuf4icx27h1.jpeg.webp",
 "hung": true,
 "month": "June",
 "date": "13 June 2026",
 "text": "Claude Fable 5 lasts three days. Anthropic release it on 9 June; then the US government bars all foreign nationals from using it, and Anthropic switch it off for everybody. It’s back on 1 July.",
 "link": "https://i.redd.it/kaeuf4icx27h1.jpeg",
 "start": 7,
 "width": 5,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [928, 1152],
 "details": [
  [[56.2, 12.5, 37.6, 4.2], "The model that will find a counterexample to the Jacobian conjecture, eighteen days after its return."],
  [[52.8, 19.3, 45.6, 7.2], "The order cites national security. Researchers, reportedly at Amazon, had found a way around the model’s safeguards against cyberattacks. Anthropic calls it a misunderstanding. The ban is lifted on 30 June, after new safeguards have been added."]
 ]
},
{
 "file": "019.png",
 "hung": true,
 "month": "July",
 "date": "19 July 2026",
 "text": "Anthropic mathematician Levent Alpöge announces that the Jacobian conjecture is false; the counterexample was found by Fable. It’s the day of the World Cup final.",
 "link": "https://x.com/__alpoge__/status/2079028340955197566?lang=en",
 "start": 1,
 "width": 8,
 "label": "right",
 "at": "center",
 "beside": false,
 "shape": [1200, 311],
 "details": [
  [[16.1, 50, 31.7, 12.8], "Some formulas can be undone: from the result you can always get back to where you started. The conjecture, from 1939, was a simple test for when this is so. The test turns out to be wrong."]
 ]
},
{
 "file": "Screenshot-2026-12-24-at-12.00.47.png",
 "hung": true,
 "month": "July",
 "date": "20 July 2026",
 "text": "So far, AI’s great breakthroughs have been counterexamples: it brings conjectures down. The next day Kevin Buzzard, who teaches computers to check mathematics, takes stock on the Xena Project blog.",
 "link": "https://xenaproject.wordpress.com/2026/07/20/human-mathematicians-are-being-outcounterexampled/",
 "start": 5,
 "width": 8,
 "label": "left",
 "at": "start",
 "beside": false,
 "shape": [1354, 578],
 "details": [
  [[52.2, 17.3, 31, 8], "A counterexample is a single case in which a statement fails. One is enough to bring down a conjecture."],
  [[1.9, 73, 21.3, 7.6], "Put a number of dots on a sheet of paper. How many pairs of them can be exactly one centimetre apart? Erdős asked in 1946, and guessed the answer wrong."]
 ]
},
{
 "file": "097.jpg",
 "hung": true,
 "month": "July",
 "date": "23 July 2026",
 "text": "The International Congress of Mathematicians, Philadelphia. Jacob Tsimerman receives the Fields Medal, the highest honour in mathematics – and announces a leave from the university to work at OpenAI.",
 "link": "https://media.zenfs.com/en/moneywise_327/19420d9601c4de399496db3980051d98",
 "start": 1,
 "width": 7,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 800],
 "details": []
},
{
 "file": "Screenshot-2026-12-29-at-12.45.05.png",
 "hung": true,
 "month": "July",
 "date": "29 July 2026",
 "text": "A real exchange between two PhD students, on a Wednesday night.",
 "link": "",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1958, 542],
 "details": [
  [[9.5, 86.5, 13.3, 7.5], "An AI left to work on its own: it tries something, checks the result, and tries again."]
 ]
},
{
 "file": "Screenshot-2026-12-25-at-12.41.10.png",
 "hung": true,
 "month": "August",
 "date": "1 August 2026",
 "text": "OpenAI are back in front. Thirteen days after Anthropic’s counterexample to the Jacobian conjecture, they announce that their next model, Astra, has solved ten open problems, among them the existence of a non-sofic group. Each had been open for at least a decade.",
 "link": "https://openai.com/index/ten-advances-in-mathematics/",
 "start": 7,
 "width": 5,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1082, 1288],
 "details": [
  [[10.5, 16.9, 13.4, 11.2], "OpenAI. A group describes a set of symmetries, and it is sofic if it can be approximated by shuffling a finite deck of cards. Every group that anyone had examined was sofic. Astra has built one that is not."],
  [[54.1, 38.1, 7.5, 6.3], "Gemini, Google’s AI."],
  [[67, 33.8, 6.3, 5.2], "Claude, Anthropic’s AI."]
 ]
},
{
 "file": "032.png",
 "hung": true,
 "month": "August",
 "date": "11 August 2026",
 "text": "Daniel Litt’s talk to some forty mathematicians invited to OpenAI. The still is from ‘Time Enough at Last’ (1959): a bank clerk who only ever wanted to read survives the end of the world – and breaks his glasses.",
 "link": "https://www.daniellitt.com/blog/2026/8/11/the-end-of-mathematics/",
 "start": 1,
 "width": 9,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 587],
 "details": []
},
{
 "file": "020.png",
 "hung": true,
 "month": "August",
 "date": "12 August 2026",
 "text": "Peak Levent-posting: a result announced without a word, only signs. They describe a Hadamard matrix of order 668 – a square of plus and minus ones in which any two rows agree in exactly half of their places.",
 "link": "https://x.com/__alpoge__/status/2087504785952182273",
 "start": 2,
 "width": 10,
 "label": "below",
 "at": "start",
 "beside": false,
 "shape": [1200, 431],
 "details": []
},
{
 "file": "053.jpg",
 "hung": true,
 "month": "September",
 "date": "4 September 2026",
 "text": "A London coffee shop scoops Anthropic by an hour. The regular in its photo is Kevin Buzzard, who holds a five-year grant to have the proof of Fermat’s Last Theorem checked by a computer. Claude has done it in eleven days.",
 "link": "https://www.instagram.com/p/Dc32GtFtzak/",
 "start": 4,
 "width": 9,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1200, 587],
 "details": []
},
{
 "file": "041.png",
 "hung": true,
 "month": "September",
 "date": "8 September 2026",
 "text": "Tristan Buckmaster and Levent Alpöge publish their work on the equations of fluids; Buckmaster says that it had been leaked to OpenAI. About twelve hours later, OpenAI announce a solution to the Navier–Stokes problem.",
 "link": "https://mastodon.social/@tristanbuckmaster/117233413705701198",
 "start": 1,
 "width": 7,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 732],
 "details": [
  [[8.5, 25.7, 11.1, 5.2], "The moment at which the equations break down, because something in the flow becomes infinite."],
  [[47, 33.1, 36.5, 5.7], "The equations for an ideal fluid, one without any friction, from 1757. Real water has friction, and is described by the Navier–Stokes equations."]
 ]
},
{
 "file": "mathathon-open-letter.png",
 "hung": true,
 "month": "September",
 "date": "10 September 2026",
 "text": "Caltech undergraduates plan a hackathon: forty hours, open problems, AI. In an open letter, 771 people ask them to ‘give up this harmful enterprise entirely’. Others call the signatories paternalistic, accusing them of spoiling the undergraduates’ fun.",
 "link": "https://proofsandprompts.com/2026/09/10/open-letter-about-the-mathathon/",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1388, 972],
 "details": []
},
{
 "file": "Screenshot-2026-12-26-at-22.27.42.png",
 "hung": true,
 "month": "September",
 "date": "11 September 2026",
 "text": "Three days after the Navier–Stokes announcement, A Severe Misalignment of AI in Mathematics is published. Its signatories, now including twenty-eight Fields medallists, speak of the goals of ‘the mathematical community’. Which community is that, and who asked them to represent it?",
 "link": "https://mathandai.org/",
 "start": 6,
 "width": 4,
 "label": "left",
 "at": "start",
 "beside": false,
 "shape": [586, 1424],
 "details": [
  [[28.7, 1.6, 28.5, 1.9], "The highest honour in mathematics, given every four years to at most four people, all of them under forty."]
 ]
},
{
 "file": "059.png",
 "hung": true,
 "month": "October",
 "date": "7 October 2026",
 "text": "OpenAI empty their drawers: 722 manuscripts in one day. The Association for Human Mathematics is not grateful. Its members see AI as a threat, and many have sworn it off in their research.",
 "link": "https://www.ahmath.org/statements",
 "start": 3,
 "width": 9,
 "label": "below",
 "at": "start",
 "beside": false,
 "shape": [1200, 179],
 "details": [
  [[56.3, 78, 14.8, 17], "Nine mathematicians, who had advised OpenAI on how to publish such results."]
 ]
},
{
 "file": "061.jpg",
 "hung": true,
 "month": "October",
 "date": "10 October 2026",
 "text": "‘On Tuesday, in the night, I cried, and it woke my daughter.’ Tuesday was the day of the 722 manuscripts. Not one of the major problems that Fields medallist Hugo Duminil-Copin had spoken of in his career was left untouched.",
 "link": "https://www.lemonde.fr/sciences/article/2026/10/10/nouveau-coup-de-massue-d-openai-sur-les-mathematiciens-ils-ont-annihile-mon-domaine-de-recherche_6790951_1650684.html",
 "start": 5,
 "width": 7,
 "label": "left",
 "at": "center",
 "beside": false,
 "shape": [1000, 786],
 "details": []
},
{
 "file": "Screenshot-2026-12-24-at-12.23.30.png",
 "hung": true,
 "month": "October",
 "date": "October–December 2026",
 "text": "Mathematics as hill climbing. On the website Big O Speedrun, people and their AI agents compete to lower OpenAI’s bound on the time it takes to multiply two numbers. 580 entries later, OpenAI are back in the lead.",
 "link": "https://bigospeedrun.com/integer-multiplication",
 "start": 1,
 "width": 9,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [2486, 932],
 "details": [
  [[37.6, 5.5, 22.8, 6.5], "A formula for how the work grows when a computer multiplies longer and longer numbers. The larger κ is, the less work."],
  [[55.6, 12.8, 8, 4.6], "Checked by a computer, line by line, in a language called Lean."]
 ]
},
{
 "file": "071.jpg",
 "hung": true,
 "month": "October",
 "date": "16 October 2026",
 "text": "A viewer’s question to 3Blue1Brown. The video is called ‘There’s never been a better time to go into math’.",
 "link": "https://www.youtube.com/watch?v=LKrwhjOI8Nc",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1000, 562],
 "details": []
},
{
 "file": "096.png",
 "hung": true,
 "month": "October",
 "date": "20 October 2026",
 "text": "Peter Scholze and his coauthors disclose their conversations with Claude.",
 "link": "https://arxiv.org/pdf/2610.27918#page=12",
 "start": 1,
 "width": 8,
 "label": "right",
 "at": "start",
 "beside": false,
 "shape": [1200, 359],
 "details": [
  [[4.3, 67.2, 16.2, 9.1], "Authors are increasingly expected to state whether they have used AI, and for what."]
 ]
},
{
 "file": "058.jpg",
 "hung": true,
 "month": "October",
 "date": "21 October 2026",
 "text": "On the night of 6 October, at a party, Constantin Kogler scrolls through the 722 manuscripts on his phone. Number 148 proves the exact overlaps conjecture, which he and Samuel Kittle had proved nine days earlier. OpenAI’s proof is dated 24 September, three days before theirs.",
 "link": "https://www.youtube.com/watch?v=DSwK2el091g",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1200, 675],
 "details": []
},
{
 "file": "cfsg-blueprint-hero.png",
 "hung": true,
 "month": "October",
 "date": "26 October 2026",
 "text": "Fifteen thousand pages, about a hundred authors, one theorem. The longest proof in the history of mathematics has been checked by a computer, after the company Axiom’s AI agents spent 24 days translating it.",
 "link": "https://axiommath.ai/research/the-enormous-theorem-formalized/",
 "start": 1,
 "width": 9,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1600, 900],
 "details": [
  [[48.3, 54.2, 3.6, 2.8], "The Classification of Finite Simple Groups. These groups are the atoms of symmetry, and the theorem is the complete list of them. The proof took mathematicians most of the twentieth century."]
 ]
},
{
 "file": "093.png",
 "hung": true,
 "month": "November",
 "date": "16 November 2026",
 "text": "Terence Tao at Harvard. Tao’s opinion: the proofs that AI companies produce are like toxic waste. The companies can sit on them, release them, or pay someone to clean them up; Tao would rather they weren’t produced at all.",
 "link": "https://www.youtube.com/shorts/9zUuj_9F4ds",
 "start": 5,
 "width": 8,
 "label": "left",
 "at": "start",
 "beside": false,
 "shape": [1200, 833],
 "details": []
},
{
 "file": "084.png",
 "hung": true,
 "month": "November",
 "date": "20 November 2026",
 "text": "Levent Alpöge announces a proof of the Riemann hypothesis, found with Claude. In 2014, aged 22 and fresh out of Harvard, Alpöge told Turkish television: ‘My dream is to solve the Riemann hypothesis.’",
 "link": "https://alpo.ge/remark.pdf",
 "start": 1,
 "width": 9,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 263],
 "details": [
  [[78.7, 7.6, 16.1, 13.6], "The Riemann hypothesis, the most famous unsolved problem in mathematics, from 1859. It says how evenly the prime numbers are spread among the whole numbers."]
 ]
},
{
 "file": "047.png",
 "hung": true,
 "month": "November",
 "date": "25 November 2026",
 "text": "Computer science professor Scott Aaronson has run out of titles.",
 "link": "https://scottaaronson.blog/?p=10379",
 "start": 5,
 "width": 8,
 "label": "left",
 "at": "center",
 "beside": false,
 "shape": [1200, 182],
 "details": []
},
{
 "file": "vp-vs-vnp-omega-proof-dependency-graph.png",
 "hung": true,
 "month": "November",
 "date": "27 November 2026",
 "text": "In the summer, AI was known for its counterexamples. Now it proves theorems, and people ask: can it also build a theory? In this chart, ideas from Claude, OpenAI and a few humans lead to one result after another.",
 "link": "https://www.paradigm3.org/news/newsletter-2026-11-27",
 "start": 1,
 "width": 6,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [890, 1138],
 "details": [
  [[76.8, 28.4, 10.2, 2.4], "Some formulas are easy to write down, but take far too long to work out. A relative of the question whether P equals NP."],
  [[77.8, 63, 8.2, 2.4], "How fast two large tables of numbers can be multiplied."]
 ]
},
{
 "file": "095.png",
 "hung": true,
 "month": "November",
 "date": "November 2026",
 "text": "Mathematics papers sent to arXiv each month, from 1992. November 2025: 3,910. November 2026: 9,514.",
 "link": "https://arxiv.org/year/math/2026",
 "start": 2,
 "width": 8,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1200, 609],
 "details": [
  [[57, 4.9, 11.4, 8.2], "The website where mathematicians put their papers for everyone to read, usually long before a journal has accepted them."]
 ]
},
{
 "file": "integers.png",
 "hung": true,
 "month": "December",
 "date": "7 December 2026",
 "text": "Levent Alpöge, on finding a proof of the abc conjecture with Claude. The key was to find the right definition; nobody is told what it is.",
 "link": "https://x.com/__alpoge__/status/2130080183470411888",
 "start": 5,
 "width": 8,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1142, 258],
 "details": [
  [[54.3, 25.6, 20.4, 14.7], "The study of the whole numbers, and of the primes above all."],
  [[48.3, 81.4, 16.5, 14], "The whole numbers: …, −3, −2, −1, 0, 1, 2, 3, … Every mathematician has known them since childhood."]
 ]
},
{
 "file": "123.jpg",
 "hung": true,
 "month": "December",
 "date": "15 December 2026",
 "text": "Connecticut number theorist Álvaro Lozano-Robledo asks mathematicians to condemn Alpöge and Anthropic, and to stop working with Alpöge. ‘This has to stop.’ Hundreds sign the open letter; others call it cyberbullying.",
 "link": "https://www.youtube.com/watch?v=z8LU6oyhloM",
 "start": 1,
 "width": 7,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1000, 562],
 "details": []
},
{
 "file": "146.png",
 "hung": true,
 "month": "December",
 "date": "19 December 2026",
 "text": "OpenAI announce a proof of the Birch and Swinnerton-Dyer conjecture, open since the 1960s. AI has now solved three of the seven Millennium Problems, all since September. Humans have solved one.",
 "link": "",
 "start": 6,
 "width": 7,
 "label": "left",
 "at": "end",
 "beside": false,
 "shape": [1200, 851],
 "details": [
  [[2, 2.8, 43.3, 4.9], "A benchmark is a test on which AI models are compared. This one counts the Millennium Problems: seven great unsolved problems, chosen in 2000, with a million dollars promised for each."],
  [[48.9, 31.1, 36.9, 4.3], "Some equations have infinitely many solutions in fractions, others only a few. The conjecture says how to tell which."],
  [[2, 93.6, 22.3, 4], "Normally the score that people reach on the same test. Here it is one person, Grigori Perelman, who turned down the million-dollar prize and withdrew from mathematics."]
 ]
},
{
 "file": "Screenshot-2026-12-29-at-07.50.57.png",
 "hung": false,
 "month": "December",
 "date": "25 December 2026",
 "text": "OpenAI’s change log does not take Christmas off. Six days after the Millennium Problem comes the exact formula that Birch and Swinnerton-Dyer predicted, in every dimension.",
 "link": "https://github.com/openai/math/blob/main/history.md#december-25-2026",
 "start": 2,
 "width": 10,
 "label": "below",
 "at": "start",
 "beside": false,
 "shape": [1984, 352],
 "details": [
  [[35.1, 58.5, 12, 11.5], "The relatives, in higher dimensions, of the elliptic curves that the Millennium Problem is about."],
  [[25.8, 86, 13.1, 10], "A measure of how many solutions in fractions there are. If it is zero, there are only finitely many."]
 ]
},
{
 "file": "since-riemann.jpg",
 "hung": true,
 "month": "December",
 "date": "29 December 2026",
 "text": "At Christmas 1966, Robert Langlands glimpsed a hidden bridge between number theory and analysis. Sixty years later, a proof turns up as a GitHub repository. Its readme is a short list of results, headed: ‘12/25/66–12/25/26, anonymous’.",
 "link": "https://math.mit.edu/~drew/gln/",
 "start": 1,
 "width": 5,
 "label": "right",
 "at": "end",
 "beside": false,
 "shape": [1636, 2048],
 "details": [
  [[54.2, 63, 12.8, 3], "The year Bernhard Riemann stated his hypothesis about the prime numbers."],
  [[45.8, 96.5, 23, 3], "On 20 November, Levent Alpöge announced a proof of the Riemann hypothesis, found with Claude."]
 ]
}
];
