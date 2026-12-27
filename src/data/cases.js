// Case data. Add a new object to this array and a new level appears automatically.
// scene.theme picks the generated backdrop (see components/SceneArt.jsx).
import { moreCases } from './moreCases.js'

const baseCases = [
  {
    id: 1,
    title: 'The Missing Watch',
    difficulty: 'Easy',
    score: 100,
    theme: 'study',
    blurb: 'A gold pocket watch vanishes from a locked case at Varma Manor.',
    storyScenes: [
      { id: 1, theme: 'manor', narration: 'Varma Manor sits above the hills, its windows glowing against a darkening sky. Tonight the family has gathered for old Mr. Varma’s birthday, and the house smells of cardamom, rain and polished wood.' },
      { id: 2, theme: 'study', narration: 'In the study stands a glass case, and inside it rests Mr. Varma’s most treasured possession: a gold pocket watch, wound by his own hand every evening. At seven o’clock he wound it, locked the case, and hung the only key on the chain around his neck.' },
      { id: 3, theme: 'hall', narration: 'At half past seven, Mr. Varma dozed in his armchair. In the great hall, his son Rahul and daughter-in-law Meera welcomed guests, in plain sight of thirty people until a quarter past eight. In the kitchen, the butler Gopal and the cook Anita sorted the dinner trays together.' },
      { id: 4, theme: 'corridor', narration: 'At a quarter to eight, Anita carried tea into the study. She heard the watch ticking loudly inside its case, smiled, and left. A few minutes later, Dr. Sen, the family friend, stepped out of the corridor with a cup of tea from her tray. He said nothing about the study.' },
      { id: 5, theme: 'study', narration: 'At a quarter past eight, Mr. Varma woke. The case was locked, but empty. His key chain hung open at the clasp. When questioned, Dr. Sen shrugged: “I looked in at twenty to eight. The case was already empty, so I assumed you had put the watch away.”' },
    ],
    suspects: [
      { id: 'rahul', name: 'Rahul', role: 'Son', description: 'Hosting the guests. Rumoured to be deep in debt.', color: '#8a5a3c' },
      { id: 'meera', name: 'Meera', role: 'Daughter-in-law', description: 'Argued with Mr. Varma about who inherits the watch.', color: '#7b4a63' },
      { id: 'gopal', name: 'Gopal', role: 'Butler', description: 'Has a spare key to the study door, not the case.', color: '#4f6a5a' },
      { id: 'anita', name: 'Anita', role: 'Cook', description: 'Last person known to enter the study with tea.', color: '#9a6b2f' },
      { id: 'sen', name: 'Dr. Sen', role: 'Family friend', description: 'A physician who visits Mr. Varma every week.', color: '#3f5b7a' },
    ],
    correctSuspectId: 'sen',
    solutionExplanation: 'Dr. Sen took the watch. While Mr. Varma slept, he unclasped the key chain, opened the case, and put the key back. Anita heard the watch still ticking at a quarter to eight, so Dr. Sen’s claim that the case was empty at twenty to eight was a lie, and only the thief would need to invent it.',
    clueReview: [
      'Anita heard the watch ticking at 7:45, so it was still in the case.',
      'Dr. Sen claimed the case was empty at 7:40, which cannot be true.',
      'Rahul and Meera were in front of thirty guests, and Gopal was with Anita in the kitchen.',
      'Anita left the study with the watch still ticking inside.',
    ],
    wrongReasons: {
      rahul: 'Rahul was in the great hall in front of thirty guests the entire time.',
      meera: 'Meera was hosting beside Rahul, in sight of every guest, until after the theft.',
      gopal: 'Gopal was in the kitchen with Anita, and his spare key opens only the room, not the case.',
      anita: 'Anita left the watch ticking in its case, and she was then with Gopal in the kitchen.',
    },
  },
  {
    id: 2,
    title: 'The Last Message',
    difficulty: 'Medium',
    score: 150,
    theme: 'office',
    blurb: 'A midnight message from a locked office moves four crore rupees.',
    storyScenes: [
      { id: 1, theme: 'tower', narration: 'Mehta Industries occupies the top floors of a glass tower in Pune. By night the building is nearly silent, its lifts open only to cards, every swipe recorded.' },
      { id: 2, theme: 'office', narration: 'At 11:42 p.m., a message from chairman Arvind Mehta’s own tablet ordered a transfer of 4.8 crore rupees to an unfamiliar account. The tablet sat in his locked office. Arvind had been asleep at home and swears he never sent it.' },
      { id: 3, theme: 'boardroom', narration: 'That evening at six, Arvind and his CFO Karan met privately to settle a revised payment, the figure of 4.8 crore, and wrote it down only in a sealed folder. Nobody else attended. His assistant Neha had not even been told the amount.' },
      { id: 4, theme: 'night', narration: 'Neha left at eight to attend her cousin’s wedding, where photographs place her on stage at 11:45. Lata, the IT administrator, was logged in remotely from home all night to run updates, and the system shows she never touched the tablet itself. Rival partner Vikram had stormed out at nine after a public argument.' },
      { id: 5, theme: 'lift', narration: 'The lift log shows Arvind’s spare card used at 11:38 to reach the ninth floor. Neha later admitted: “At five I lent that spare card to Karan, who said he needed some files. He promised to return it.” Karan insists he was asleep at home.' },
    ],
    suspects: [
      { id: 'neha', name: 'Neha', role: 'Personal assistant', description: 'Knows the chairman’s schedule and the tablet’s passcode.', color: '#7b4a63' },
      { id: 'karan', name: 'Karan', role: 'Chief financial officer', description: 'Controls the company accounts. Calm and precise.', color: '#3f5b7a' },
      { id: 'vikram', name: 'Vikram', role: 'Rival partner', description: 'Openly threatened to take over the board.', color: '#8a5a3c' },
      { id: 'lata', name: 'Lata', role: 'IT administrator', description: 'Has administrator access to every system.', color: '#4f6a5a' },
    ],
    correctSuspectId: 'karan',
    solutionExplanation: 'Karan sent the message. The amount, 4.8 crore, was known only to Arvind and Karan. Karan held the chairman’s spare lift card from five o’clock, and that card was used at 11:38, four minutes before the message. His claim to be home asleep collapses against the lift log.',
    clueReview: [
      'Only Arvind and Karan knew the figure of 4.8 crore.',
      'The spare card was lent to Karan at 5 p.m. and used at 11:38 p.m.',
      'Neha was on stage at a wedding, and Lata was logged in remotely.',
      'Vikram left the building at nine and was never told the figure.',
    ],
    wrongReasons: {
      neha: 'Neha was photographed on a wedding stage at 11:45 and never knew the amount.',
      vikram: 'Vikram left at nine and could not have known the secret figure.',
      lata: 'Lata was logged in remotely, so she could not touch the tablet, and she did not know the figure.',
    },
  },
  {
    id: 3,
    title: 'The Vanishing Guest',
    difficulty: 'Medium',
    score: 200,
    theme: 'hotel',
    blurb: 'At a masquerade in the hills, a guest disappears before the fireworks.',
    storyScenes: [
      { id: 1, theme: 'hotel', narration: 'The Hotel Kasturi clings to a hillside above the mist. Tonight it hosts its yearly masquerade, with lanterns on every balcony and a hundred masked guests drifting through the ballroom.' },
      { id: 2, theme: 'stairs', narration: 'At ten to midnight, wealthy collector Dev Kapoor was last seen at the foot of the grand staircase, speaking quietly to someone beyond the lantern light. By the time the fireworks began, he was gone.' },
      { id: 3, theme: 'ballroom', narration: 'At 11:50, singer Zara was on stage before the entire room until the stroke of midnight. Colonel Bakshi and Dr. Menon were playing cards in the lounge, and a waiter served them drinks at 11:52. Waiter Tarun was carrying trays through the ballroom in front of everyone.' },
      { id: 4, theme: 'lobby', narration: 'Journalist Priya was interviewing the hotel owner, Mrs. Iyer, in the lobby from 11:30 until five to twelve. At 11:58, Mrs. Iyer herself unlocked the terrace doors for the surprise fireworks. Until then the doors had been locked, and no guest could step outside.' },
      { id: 5, theme: 'terrace', narration: 'Dev was found at dawn, unharmed, in the old cellar, its door bolted from the outside. Photographer Samir told the police: “I was on the terrace from 11:30, setting up my tripod for the fireworks. I never went near the stairs.”' },
    ],
    suspects: [
      { id: 'zara', name: 'Zara', role: 'Singer', description: 'Headlining the evening. Owes Dev a large sum.', color: '#7b4a63' },
      { id: 'bakshi', name: 'Colonel Bakshi', role: 'Retired officer', description: 'Old rival of Dev at the auction house.', color: '#4f6a5a' },
      { id: 'iyer', name: 'Mrs. Iyer', role: 'Hotel owner', description: 'Holds every key in the building.', color: '#9a6b2f' },
      { id: 'tarun', name: 'Tarun', role: 'Waiter', description: 'Was fired once after Dev complained.', color: '#8a5a3c' },
      { id: 'priya', name: 'Priya', role: 'Journalist', description: 'Writing an exposé on Dev’s collection.', color: '#3f5b7a' },
      { id: 'menon', name: 'Dr. Menon', role: 'Physician', description: 'Dev’s doctor, travelling with him.', color: '#5c5a82' },
      { id: 'samir', name: 'Samir', role: 'Photographer', description: 'Hired to photograph the masquerade.', color: '#6b4f3a' },
    ],
    correctSuspectId: 'samir',
    solutionExplanation: 'Samir lured Dev away from the staircase and locked him in the cellar. He claimed to be on the terrace from 11:30, but the terrace was locked until 11:58, when Mrs. Iyer opened it. His alibi is impossible, while every other suspect was seen by others during the critical minutes.',
    clueReview: [
      'Dev vanished around 11:50, and the terrace stayed locked until 11:58.',
      'Samir claimed to be on the terrace from 11:30, which was impossible.',
      'Zara, Tarun, Priya, Mrs. Iyer, the Colonel and Dr. Menon all had witnesses.',
    ],
    wrongReasons: {
      zara: 'Zara was on stage in front of the entire ballroom until midnight.',
      bakshi: 'Colonel Bakshi was playing cards with Dr. Menon and was served drinks at 11:52.',
      iyer: 'Mrs. Iyer was interviewed in the lobby by Priya until five to twelve.',
      tarun: 'Tarun carried trays through the ballroom in front of the whole crowd.',
      priya: 'Priya was in the lobby with Mrs. Iyer, who confirms it.',
      menon: 'Dr. Menon was in the lounge with the Colonel and a waiter saw them both.',
    },
  },
]

export const cases = [...baseCases, ...moreCases]
