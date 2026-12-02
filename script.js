// ===== Battle timeline data =====
// theater: "atlantic" (open ocean), "lakes" (Great Lakes & Lake Champlain), "coast" (Chesapeake & Gulf coast)
// winner:  "us" (American), "uk" (British), or "mixed"
const battles = [
  {
    date: "August 19, 1812", theater: "atlantic", winner: "us",
    title: "USS Constitution vs. HMS Guerrière",
    commanders: "Capt. Isaac Hull (U.S.) vs. Capt. James Dacres (Britain)",
    summary: "The Constitution shot away the Guerrière's masts in about half an hour, east of Boston. It was the first time an American ship had beaten a British frigate in this war.",
    details: "A month earlier, Hull had escaped a whole British squadron off New Jersey during a calm by rowing anchors ahead of the ship and hauling her up to them, a trick called kedging. In August he found the Guerrière alone. Hull held his fire until the ships were close, then the Constitution's 24-pounders brought down the Guerrière's mizzenmast, and soon her foremast and mainmast went over the side too. Dacres surrendered. The Guerrière was too badly damaged to tow home, so Hull burned her.",
    why: "Americans had not expected their navy to win at all. The news set off celebrations in Boston and gave the Constitution her nickname, \"Old Ironsides.\""
  },
  {
    date: "October 18, 1812", theater: "atlantic", winner: "mixed",
    title: "USS Wasp vs. HMS Frolic",
    commanders: "Master Commandant Jacob Jones (U.S.) vs. Cdr. Thomas Whinyates (Britain)",
    summary: "The sloop Wasp captured the brig Frolic in rough seas, then lost both ships to a British 74 a few hours later.",
    details: "The Frolic was escorting a convoy of merchant ships home from the Caribbean. In heavy seas, the American gunners fired as their ship rolled down, which sent their shot into the Frolic's hull. When the Americans boarded, they found almost no one left standing on the Frolic's deck. Before the damaged Wasp could get away with her prize, the 74-gun HMS Poictiers came over the horizon and took them both.",
    why: "Even though both ships ended up in British hands, the fight showed that the American advantage in gunnery held for small ships as well as frigates."
  },
  {
    date: "October 25, 1812", theater: "atlantic", winner: "us",
    title: "USS United States vs. HMS Macedonian",
    commanders: "Capt. Stephen Decatur (U.S.) vs. Capt. John Carden (Britain)",
    summary: "Decatur stayed at long range and pounded the Macedonian with his 24-pounders, then sailed her home as a prize.",
    details: "Carden tried to get close, but Decatur kept his distance, where his heavier long guns did the most damage and the Macedonian's carronades could not reach. The British frigate lost her mizzenmast and took more than 100 casualties. The Americans had about a dozen. Decatur sailed the Macedonian across the Atlantic to New London and New York.",
    why: "She was the only British frigate in the war brought into an American port as a prize. The Navy put her into service as USS Macedonian."
  },
  {
    date: "December 29, 1812", theater: "atlantic", winner: "us",
    title: "USS Constitution vs. HMS Java",
    commanders: "Commodore William Bainbridge (U.S.) vs. Capt. Henry Lambert (Britain)",
    summary: "Off the coast of Brazil, the Constitution dismasted the Java in a long, hard fight. It was the third British frigate lost in four months.",
    details: "The Java was carrying the new British governor of Bombay and extra crew to India. Early in the fight a shot destroyed the Constitution's steering wheel, and Bainbridge, wounded twice, had to steer by shouting orders down to men working the tiller below. Lambert was mortally wounded. The Java was too wrecked to save, so the Americans burned her.",
    why: "After three frigate losses, London newspapers asked how the Royal Navy kept losing. In 1813 the Admiralty told its frigates not to fight the American 44s one on one."
  },
  {
    date: "February 24, 1813", theater: "atlantic", winner: "us",
    title: "USS Hornet vs. HMS Peacock",
    commanders: "Master Commandant James Lawrence (U.S.) vs. Cdr. William Peake (Britain)",
    summary: "Lawrence's Hornet sank the brig Peacock off the coast of present-day Guyana in less than half an hour.",
    details: "The Peacock was known for her polished, good-looking decks more than her gunnery. The Hornet's fire was so heavy that the Peacock sank while the Americans were taking off her crew, and some British sailors and three Americans went down with her.",
    why: "The victory made Lawrence famous and got him command of the frigate Chesapeake, which led to his death a few months later."
  },
  {
    date: "April 27, 1813", theater: "lakes", winner: "us",
    title: "Raid on York (Toronto)",
    commanders: "Commodore Isaac Chauncey and Gen. Zebulon Pike (U.S.)",
    summary: "Chauncey's squadron carried American troops across Lake Ontario to attack York, the capital of Upper Canada.",
    details: "The troops captured the town, but Pike was killed when the retreating British blew up a powder magazine. American soldiers burned the colonial parliament buildings. The British burned a warship they were building there so it would not be captured.",
    why: "When the British burned Washington in 1814, they pointed to York as the reason. After the raid, Lake Ontario turned into a shipbuilding race, and neither commander would risk his fleet in a big battle."
  },
  {
    date: "Spring 1813", theater: "coast", winner: "uk",
    title: "Cockburn's Chesapeake raids",
    commanders: "Rear Adm. George Cockburn (Britain)",
    summary: "British forces raided towns around the Chesapeake Bay, including Havre de Grace, Maryland, which they burned on May 3.",
    details: "Cockburn's sailors and marines moved up and down the bay in small boats. They burned houses, ships, and a cannon foundry, and took supplies. Local militia often ran. The U.S. Navy's frigate Constellation was stuck in Norfolk, and gunboats could not stop the raids.",
    why: "The raids showed that the U.S. Navy could not defend its own coast, and they pushed Americans on the Chesapeake to demand better defenses."
  },
  {
    date: "June 1, 1813", theater: "atlantic", winner: "uk",
    title: "HMS Shannon vs. USS Chesapeake",
    commanders: "Capt. Philip Broke (Britain) vs. Capt. James Lawrence (U.S.)",
    summary: "Broke's Shannon captured the Chesapeake in about 15 minutes just outside Boston harbor.",
    details: "Broke had spent years drilling his gun crews. Lawrence had just taken command, and many of his crew were new. He sailed out to accept the challenge anyway. The Shannon's first broadsides swept the Chesapeake's deck, and the ships locked together. Broke led a boarding party and took the ship, though he was badly wounded by a sword cut to the head. Lawrence was shot and carried below, saying \"Don't give up the ship!\" He died on the way to Halifax.",
    why: "It was the only frigate fight between equal ships that Britain won in the war, and it ended the American winning streak. Lawrence's last words became a Navy rallying cry that is still used today."
  },
  {
    date: "June 22, 1813", theater: "coast", winner: "us",
    title: "Battle of Craney Island",
    commanders: "Sailors and marines from USS Constellation and Virginia militia (U.S.) vs. Adm. John Borlase Warren (Britain)",
    summary: "American defenders turned back a British attack on Norfolk, Virginia, where the frigate Constellation was blockaded.",
    details: "The British tried to land troops near Craney Island and row boats across the shallows to attack its battery. Sailors from the Constellation worked the guns and sank several boats stuck in the mud, and the attack fell apart.",
    why: "Norfolk's shipyard and the Constellation were saved. Three days later, the British turned on the nearby town of Hampton and looted it."
  },
  {
    date: "September 10, 1813", theater: "lakes", winner: "us",
    title: "Battle of Lake Erie",
    commanders: "Master Commandant Oliver Hazard Perry (U.S.) vs. Cdr. Robert Barclay (Britain)",
    summary: "Perry's flagship was shot to pieces, so he rowed to another ship and captured the entire British squadron.",
    details: "Perry's ships were built in a few months at Presque Isle, Pennsylvania. His flagship Lawrence flew a blue flag reading \"DON'T GIVE UP THE SHIP.\" The Lawrence took the brunt of the British fire, and most of her crew were killed or wounded, while the Niagara, under Jesse Elliott, stayed out of close range. Perry took his flag, got into a rowboat, and crossed to the Niagara under fire. He then sailed her straight through the British line and forced all six British ships to surrender.",
    why: "With Lake Erie in American hands, the British could no longer supply their army in the west. Gen. William Henry Harrison retook Detroit and won the Battle of the Thames in October, where the Shawnee leader Tecumseh was killed."
  },
  {
    date: "March 28, 1814", theater: "atlantic", winner: "uk",
    title: "Loss of USS Essex at Valparaíso",
    commanders: "Capt. David Porter (U.S.) vs. Capt. James Hillyar (Britain)",
    summary: "The Essex had wrecked the British whaling fleet in the Pacific. Off Chile, two British ships destroyed her from long range.",
    details: "Porter sailed around Cape Horn in 1813 and captured about a dozen British whaling ships. HMS Phoebe and Cherub trapped him in the neutral harbor of Valparaíso. When the Essex tried to escape, a squall broke her main topmast. Hillyar then stayed out of range of her carronades and shot her apart with his long guns. More than half the Essex's crew were killed, wounded, or missing before Porter surrendered. One of her midshipmen was 12-year-old David Farragut, who became the Navy's first admiral during the Civil War.",
    why: "The Essex showed both the damage one raider could do and the risk of arming a ship mostly with carronades, which Roosevelt points out in his account."
  },
  {
    date: "August 22 to 24, 1814", theater: "coast", winner: "uk",
    title: "Chesapeake Flotilla and the burning of Washington",
    commanders: "Commodore Joshua Barney (U.S.) vs. Adm. Alexander Cochrane, Rear Adm. George Cockburn, and Gen. Robert Ross (Britain)",
    summary: "Barney had to destroy his own flotilla, the British burned Washington, and the Americans burned their own Navy Yard.",
    details: "Barney's barges were trapped up the Patuxent River, so he blew them up on August 22 to keep them out of British hands. He led his sailors and marines overland to Bladensburg, where they made the last stand of the battle after the militia ran. Barney was wounded and captured. That night the British burned the Capitol and the President's House. Commodore Thomas Tingey set fire to the Washington Navy Yard and the ships there so the British could not have them.",
    why: "It was the worst humiliation of the war for the United States. It also made Americans angry enough to fight harder at Baltimore three weeks later."
  },
  {
    date: "September 11, 1814", theater: "lakes", winner: "us",
    title: "Battle of Lake Champlain (Plattsburgh Bay)",
    commanders: "Master Commandant Thomas Macdonough (U.S.) vs. Capt. George Downie (Britain)",
    summary: "Macdonough's anchored squadron beat the British squadron, and a British army of about 10,000 men invading New York turned back to Canada.",
    details: "Macdonough anchored his ships in a line in Plattsburgh Bay, so the British had to sail in against the wind to reach him. He also set extra anchors with lines so his crew could turn the flagship Saratoga in place. Downie was killed in the first minutes when a cannon was knocked off its carriage onto him. When most of the Saratoga's guns on one side were out of action, Macdonough had his crew haul on the anchor lines and spin the ship around, putting a fresh broadside toward the British flagship Confiance, which soon surrendered. Gen. George Prevost, waiting on shore with the British army, gave up the invasion.",
    why: "Roosevelt called Macdonough the greatest figure in American naval history up to the Civil War. His victory ended the biggest British invasion of the United States, and the news helped convince British negotiators at Ghent to drop their demand for American land."
  },
  {
    date: "September 13 to 14, 1814", theater: "coast", winner: "us",
    title: "Bombardment of Fort McHenry",
    commanders: "Maj. George Armistead (U.S.) vs. Adm. Alexander Cochrane (Britain)",
    summary: "British bomb ships and a rocket ship shelled Baltimore's harbor fort for about 25 hours and could not force it to surrender.",
    details: "The Americans sank merchant ships across the harbor entrance so British warships could not get past the fort. The British fired well over a thousand heavy shells and many rockets from out of range of the fort's guns, but only four defenders were killed. Francis Scott Key watched from a ship where he had been held while negotiating a prisoner's release. In the morning he saw the big American flag still flying and wrote the poem that became \"The Star-Spangled Banner.\"",
    why: "Together with Plattsburgh, Baltimore showed British leaders that the war in America was not going to get them anything more."
  },
  {
    date: "December 14, 1814", theater: "coast", winner: "uk",
    title: "Battle of Lake Borgne",
    commanders: "Lt. Thomas ap Catesby Jones (U.S.) vs. Cdr. Nicholas Lockyer (Britain)",
    summary: "British sailors in rowboats captured the five American gunboats guarding the water approach to New Orleans.",
    details: "The gunboats tried to get away but were stuck when the wind died. The British rowed more than 40 boats at them for hours, then boarded. Jones was badly wounded. With the gunboats gone, the British could land their army on the shore below New Orleans.",
    why: "It opened the way for the British attack on New Orleans. Andrew Jackson's army beat that attack on January 8, 1815, two weeks after the peace treaty had been signed."
  },
  {
    date: "January 15, 1815", theater: "atlantic", winner: "uk",
    title: "Capture of USS President",
    commanders: "Commodore Stephen Decatur (U.S.) vs. Capt. Henry Hope of HMS Endymion and a British squadron",
    summary: "The President ran aground trying to slip out of New York, then was chased down by a British squadron and forced to surrender.",
    details: "Decatur tried to get through the blockade on a stormy night, but his pilots ran the President onto a sandbar, where she pounded for about two hours and was badly strained. In the morning the British squadron chased her. Decatur fought and silenced the frigate Endymion, but two more British frigates caught up and he surrendered.",
    why: "Decatur's loss showed how tight the blockade had become. By 1815 hardly any big American warship could get to sea."
  },
  {
    date: "February 20, 1815", theater: "atlantic", winner: "us",
    title: "USS Constitution vs. HMS Cyane and HMS Levant",
    commanders: "Capt. Charles Stewart (U.S.) vs. Capt. Gordon Falcon and Capt. George Douglas (Britain)",
    summary: "Weeks after the peace treaty, but before the news reached the ship, the Constitution captured two British warships at once near Madeira.",
    details: "Fighting two ships at once by moonlight, Stewart kept backing and turning the Constitution so neither British ship could rake her, while she raked each of them in turn. Both surrendered. A British squadron later recaptured the Levant in the Cape Verde Islands.",
    why: "It was the last of the Constitution's victories, and it sent the war at sea out on an American win."
  }
];

const theaterNames = { atlantic: "Open Ocean", lakes: "Lakes", coast: "Chesapeake & Coast" };
const winnerText  = { us: "American victory", uk: "British victory", mixed: "American victory, then both ships captured" };

// Build the timeline list, showing only the chosen theater
function showTimeline(theater) {
  const list = document.getElementById("timeline");
  list.innerHTML = "";

  const shown = battles.filter(b => theater === "all" || b.theater === theater);

  shown.forEach(b => {
    const item = document.createElement("li");
    item.className = "win-" + b.winner;
    item.innerHTML = `
      <span class="date">${b.date}</span><span class="tag">${theaterNames[b.theater]}</span>
      <h3>${b.title}</h3>
      <p class="commanders">${b.commanders}</p>
      <p>${b.summary}</p>
      <details>
        <summary>More about this battle</summary>
        <p>${b.details}</p>
        <p><strong>Why it mattered:</strong> ${b.why}</p>
      </details>
      <p class="winner">${winnerText[b.winner]}</p>`;
    list.appendChild(item);
  });

  // Count wins for the battles currently shown
  const usWins = shown.filter(b => b.winner === "us").length;
  const ukWins = shown.filter(b => b.winner === "uk").length;
  document.getElementById("scorecard").textContent =
    `Showing ${shown.length} battles: ${usWins} American wins, ${ukWins} British wins`;
}

// Filter buttons
document.querySelectorAll("#filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    showTimeline(button.dataset.theater);
  });
});

showTimeline("all");


// ===== Quiz =====
const questions = [
  {
    q: "What was the British practice of taking sailors off American ships called?",
    choices: ["Privateering", "Impressment", "Embargo", "Blockade"],
    answer: 1,
    explain: "Impressment. Royal Navy officers took sailors off American ships, saying they were British subjects."
  },
  {
    q: "What gave the Humphreys frigates like the Constitution an edge?",
    choices: ["They were steam-powered", "They had iron hulls", "They were bigger and carried heavier guns than most frigates", "They had more sails than ships of the line"],
    answer: 2,
    explain: "Humphreys designed long, heavily built frigates that carried 24-pounders. Most British frigates carried 18-pounders."
  },
  {
    q: "Which source of federal income did the British blockade wipe out?",
    choices: ["Income tax", "Land sales", "Customs duties on imports", "Privateer prize money"],
    answer: 2,
    explain: "The government lived on customs duties. When trade stopped, so did most of its income."
  },
  {
    q: "How does Faye Kert describe privateering?",
    choices: ["As a business", "As a branch of the U.S. Navy", "As illegal piracy", "As something only Americans did"],
    answer: 0,
    explain: "Kert treats privateering as an investment, with shareholders and prize courts, and shows that many cruises lost money."
  },
  {
    q: "How did Macdonough turn the Saratoga around during the Battle of Lake Champlain?",
    choices: ["He used a steam engine", "His crew hauled on anchor lines", "He cut the anchor and drifted", "Rowboats towed her"],
    answer: 1,
    explain: "He set extra anchors before the battle, and his crew hauled on the lines to spin the ship and bring a fresh broadside into action."
  },
  {
    q: "Which victory helped persuade British negotiators at Ghent to drop their demand for American land?",
    choices: ["Constitution vs. Guerrière", "Battle of Lake Champlain", "Shannon vs. Chesapeake", "Lake Borgne"],
    answer: 1,
    explain: "Macdonough's win on Lake Champlain turned back the British invasion of New York in September 1814."
  }
];

let score = 0;
let answered = 0;
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("quiz-score");

questions.forEach((item, i) => {
  const block = document.createElement("div");
  block.className = "quiz-q";
  block.innerHTML = `<p>${i + 1}. ${item.q}</p><div class="choices"></div><p class="explain" hidden></p>`;

  const choicesDiv = block.querySelector(".choices");
  const explain = block.querySelector(".explain");

  item.choices.forEach((choice, c) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.addEventListener("click", () => {
      // lock all buttons for this question
      choicesDiv.querySelectorAll("button").forEach(b => (b.disabled = true));
      choicesDiv.children[item.answer].classList.add("right");

      if (c === item.answer) {
        score++;
      } else {
        btn.classList.add("wrong");
      }
      explain.textContent = item.explain;
      explain.hidden = false;

      answered++;
      if (answered === questions.length) {
        scoreText.textContent = `You scored ${score} out of ${questions.length}.`;
      }
    });
    choicesDiv.appendChild(btn);
  });

  quizBox.appendChild(block);
});


// ===== Lightbox: click a painting to see it bigger =====
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
const lbCaption = lightbox.querySelector(".lb-caption");

document.querySelectorAll(".art").forEach(fig => {
  fig.addEventListener("click", () => {
    const img = fig.querySelector("img");
    lbImg.src = fig.dataset.full;
    lbImg.alt = img.alt;
    lbCaption.innerHTML = fig.querySelector("figcaption").innerHTML;
    lightbox.hidden = false;
  });
});

function closeLightbox() { lightbox.hidden = true; }
lightbox.addEventListener("click", e => {
  if (e.target !== lbImg) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});


// ===== Highlight the nav link for the section you're reading =====
const navLinks = document.querySelectorAll("#navbar ul a");
const sections = [...navLinks].map(a => document.querySelector(a.getAttribute("href")));

window.addEventListener("scroll", () => {
  let current = null;
  sections.forEach((sec, i) => {
    if (sec.getBoundingClientRect().top < 120) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("current", i === current));
});
