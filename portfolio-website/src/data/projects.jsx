import placeholder from '../assets/placeholder.png'

import privy from '../assets/the_privy/privy_prototype.png'
import privy_first_place from '../assets/the_privy/first_place.jpeg'
import privy_demo from '../assets/the_privy/demo_1.jpg'
import privy_demo_2 from '../assets/the_privy/demo_2.jpg'
import privy_model from '../assets/the_privy/privy_model.png'
import privyDemo from '../assets/the_privy/privy_demo_vid.MOV'
import privyAward from '../assets/the_privy/first_place_video.mov'

import sickDriftHifi from '../assets/sick_stick/final_prototype.jpeg'
import sickDriftHifi2 from '../assets/sick_stick/final_prototype_2.jpeg'
import sickDriftHifi3 from '../assets/sick_stick/first_iteration.jpeg'
import sickDriftUserTesting from '../assets/sick_stick/user_testing.jpeg'
import sickDriftLofi from '../assets/sick_stick/lofi.jpeg'
import finalPresentationVid from '../assets/sick_stick/final_presentation.mov'

import thirdLimb from '../assets/third_limb.png'
import skinLesionClassifier from '../assets/skin_lesion_classifier.png'
import draftRace from '../assets/draft_race.png'
import micromouse from '../assets/micromouse.png'
import thinkneuro from '../assets/thinkneuro.png'
import honors from '../assets/braille_keyboard_hifi.jpeg'

const projectDetails = [
  {
    id: "privy",
    title: "The Privy",
    description: "A portable, key-chain compatible tool for restroom stall gaps to build a comfortable bathroom experience anywhere",
    overview: "The Privy is a keychain-sized prototype that unrolls a screen across a restroom stall gap. We built it during Macalester’s 24-hour innovation competition and won first place among 18 teams.",
    tags: ["design"],
    gallery: [
      {
        src: privy,
        alt: "The Privy prototype",
        caption: "The Privy prototype built during Macathon."
      },
      {
        src: privy_first_place,
        alt: "The Privy winning the first place award",
        caption: "Our team, Team Pangea, celebrating our first-place win at Macathon."
      },
      {
        src: privy_demo,
        alt: "The Privy in action",
        caption: "The Privy being demoed at Macathon final presentations on stage."
      },
      {
        src: privy_demo_2,
        alt: "The Privy in action",
        caption: "The Privy being demoed at Macathon final presentations on stage."
      },
      {
        src: privy_model,
        alt: "The Privy model",
        caption: "The 3D model of The Privy prototype used for printing the parts."
      }
    ],
    context: "Macathon 24-Hour Innovation & Entrepreneurship Competition",
    collaboration: "Team of Six Members",
    timeline: "~24 hours",
    status: "Completed",
    role: "Prototyping lead",
    tools: "Shapr3D, Bambu & Prusa 3D printers",
    links: [
      {
        label: "Team Pangea takes first place at Macathon — Macalester News",
        url: "https://www.macalester.edu/news/2026/11/team-pangea-takes-first-place-in-macathon-2026/"
      }
    ],
    embeds: [
      {
        kind: "iframe",
        title: "Check out our final presentation!",
        src: "https://www.canva.com/design/DAHaPhVMK6c/Wjz9iEoXcgHC0jYvKwwSTw/view?embed",
        ratio: "16 / 9"
      },
      {
        kind: "video",
        title: "Prototype Demonstration",
        src: privyDemo,
        ratio: "16 / 9"
      },
      {
        kind: "video",
        title: "Award Ceremony",
        src: privyAward,
        ratio: "16 / 9"
      }
    ],
    sections: [
      {
        heading: "Problem Statement",
        body: "When using the women's bathrooms on campus, I noticed that the stall doors often had gaps in between the door and the wall, leaving an uncomfortable vertical gap large enough to see in and out. Beyond the campus buildings, this is also a common problem in public restrooms that is often a discourse topic on social media, especially amongst travelers to the United States. We wanted to explore how to address the gap problem in a way that was portable and could be used in any public restroom.",
        images: [
          {}
        ]
      },
      {
        heading: "Development",
        body: "We assigned each of our 6 member roles and split into prototyping and pitch teams. As the prototype lead, I coordinated the efforts of ideating and building our physical prototypes where we explored several mechanisms, starting with the retraction of tape measures. I took one apart and found that recreating its retraction mechanism was beyond what we could build during the timeline. Our first prototype used cloth wrapped around a spool and we physically tested it on stalls, working through each problem as it came up, including how to mount the cover at the door and how to rewind it. After many iterations with different found materials and learning from each failure, I designed and 3D modeled a housing that could be printed and assembled with a hand crank to retract a cloth cover. Me and my team troubleshooted 3D prints and assembled the prototype using spare materials from the library to stand in for missing parts which included the cloth cover and the suction cups to mount the housing to the stall door and wall.",
      },
      {
        heading: "Outcome",
        body: "The final prototype had a keychain hole that could hang from a carabiner. In use, it fit between the stall door and the wall, and the user could pull a paper screen from the housing to cover the gap and a hand crank to roll it back in afterwards. This manual mechanism is simple and effective to use but it is treated as a temporary prototype for our goal which is an automated solution. We won first place among 18 teams, with the judges highlighting our prototype iterations and how the pitch got people outside our initial audience to notice the problem and care about it. We also received a lot of positive feedback from the audience and other teams about how they had noticed the problem themselves and were excited to see a solution and we were thrilled to hear people talk about it in the restrooms after the event.",
      },
      {
        heading: "Future Development",
        body: "If given more time and resources, we would explore an automated mechanism to retract the screen and a more durable material for the screen itself. We would also explore how to make the housing more compact and easier to carry since it is currently bulkier than we would like for a keychain-sized device but the trade-off between screen size and durability is a challenge itself."
      },
      {
        heading: "Reflection",
        body: "I learned and gained experience on rapid prototyping, 3D modeling, and troubleshooting 3D printing issues. I also learned how to work with a team under a tight timeline and how to communicate effectively with my teammates to make sure we were all on the same page and working towards the same goal. I also learned the power of storytelling andhow to pitch our idea effectively and how to present our prototype in a way that was engaging and informative. One of the most valuable advice from a judge was that we could have the best product in the world but if we can't tell the story of why it matters, no one will care. I will carry this advice with me in future projects and presentations."
      }
    ]
  },
  {
    id: 'sick-stick',
    title: 'Sick Stick: One-Handed Game Controller',
    description: 'Sick Stick is a one-handed controller currently developed to play Minecraft with a single hand for users with disability or situational impairment.',
    tags: [
      'design',
      'technical'
    ],
    gallery: [
      {
        src: sickDriftHifi,
        alt: 'Final Hi-fidelity prototype of the Sick Stick controller',
        caption: 'Final Hi-fidelity prototype of the Sick Stick controller'
      },
      {
        src: sickDriftHifi2,
        alt: 'Final Hi-fidelity prototype of the Sick Stick controller with hand holding it',
        caption: 'Final Hi-fidelity prototype of the Sick Stick controller with hand placement'
      },
      {
        src: sickDriftHifi3,
        alt: 'First iteration of the Hifi Sick Stick controller prototype',
        caption: 'First iteration of the Hifi Sick Stick controller prototype'
      },
      {
        src: sickDriftUserTesting,
        alt: 'User testing session for the Sick Stick controller',
        caption: 'User testing session for the Sick Stick controller'
      }
    ],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/stkyaw04/OpenAT_Sick-Stick'
      },
      {
        label: "Designing for One-Handed Gaming—The Sick Stick - Medium Article",
        url: "https://medium.com/macalester-hci/designing-for-one-handed-gaming-the-sick-stick-9641fa91a517"
      }
    ],
    context: 'Human-Computer Interaction Coursework',
    collaboration: 'Team of Four Members',
    timeline: 'Multiple Design Sprints over 2 months',
    role: 'Designer and Hardware Lead',
    tools: 'CircuitPython, Arduino IDE, Shapr3D, Soldering Kit, Bambu 3D Printer, Prusa 3D Printer',
    status: 'In Progress',
    sections: [
      {
        heading: 'Problem Statement',
        body: 'Conventional game controllers and keyboards require two hands to operate, which can be difficult or impossible for users with disability or situational impairment. We wanted to explore how to design a one-handed controller, picking Minecraft as a test game because it is widely played and has a variety of controls that can be mapped to a single hand.',
      },
      {
        heading: 'The Process',
        body: 'We developed low- and high-fidelity prototypes and iterated on the handle and button placement. For evaluation, we planned to compare the same gameplay sequence before and after remapping the controls, watching for grip shifts, missed inputs, accidental presses, and fatigue.\n' +
          '\n' +
          'We focused the sprint on a right-handed layout for players with enough finger mobility to reach the switches. The breakout boards constrained how closely we could place the buttons, so we planned to use remapping to see which reach issues would still require a hardware change.',
        images: [
          {
            src: sickDriftLofi,
            alt: 'First Low-fidelity prototype of the Sick Stick controller',
            caption: 'First Low-fidelity prototype of the Sick Stick controller'
          },
          {
            src: sickDriftHifi3,
            alt: 'First iteration of the Hifi Sick Stick controller prototype from the first Design Sprint',
            caption: 'First iteration of the Hifi Sick Stick controller prototype from the first Design Sprint'
          },
          {
            src: sickDriftHifi2,
            alt: 'Final Hi-fidelity prototype of the Sick Stick controller with hand holding it',
            caption: 'Final Hi-fidelity prototype of the Sick Stick controller with hand placement'
          }
        ]
      },
      {
        heading: 'Hardware and Software Development',
        body: 'As the hardware lead due to prior experience, I was in charge of designing and testing the electrical components of the controller to imform the technical feasibility of the design. I designed the circuitry where we tested different microcontrollers and breakout boards to find the best fit for our design. I also designed the PCB layout and soldered the components onto the board. I also worked on the software side, programming the microcontroller to read the button inputs and send them to the computer as keyboard inputs.',
      },
      {
        heading: 'Outcomes',
        body: 'Built a right-handed prototype with ten mechanical buttons and CircuitPython keyboard input.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      },
      {
        heading: 'Reflections',
        body: 'The right-handed layout and fixed button spacing limit who can use the prototype. I would involve left-handed players and players with limited reach or grip earlier in the next iteration.'
      }
    ],
    embeds: [
      {
        kind: 'video',
        title: 'Snipppet of the final presentation',
        src: finalPresentationVid,
        ratio: '16 / 9'
      },
    ]
  },
  {
    id: 'third-limb',
    title: 'The Third Limb Cane',
    description: 'A mobility cane with a built-in grabber for picking up objects.',
    overview: "The built-in grabber lets a user carry a reach aid and a mobility cane as one device.",
    tags: [
      'design'
    ],
    gallery: [
      {
        src: thirdLimb,
        alt: 'Cane and grabber prototype',
        caption: 'Cane and grabber prototype'
      }
    ],
    context: 'Design Technology',
    role: 'Designer and prototyper',
    tools: 'CAD, physical prototyping, user interviews',
    status: 'Completed',
    sections: [
      {
        heading: 'The Project',
        body: 'Picking up a dropped object can be difficult when bending is uncomfortable or when one hand is already holding a cane for balance.',
        contribution: 'Conducted interviews, modeled the design in CAD, and refined and documented the prototype.'
      },
      {
        heading: 'The Process',
        body: 'I used interviews to understand how people approached reaching and picking up objects. I translated the design into CAD, refined the prototype, and documented the iterations as part of the assessment.\n' +
          '\n' +
          'I integrated the grabber into the cane so the two functions could travel together in one device.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          }, 
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Outcomes',
        body: 'Developed and documented a prototype that combines a cane and a grabber.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ],
    embeds: [
      {}
    ]
  },
  {
    id: 'skin_lesion_classifier',
    title: 'Skin Lesion Malignancy Classifier',
    description: 'An image classifier for benign and malignant skin lesions, with an evaluation across skin tones.',
    overview: "We trained an image classifier and evaluated malignant-lesion recall alongside overall accuracy.",
    tags: [
      'technical',
      'data'
    ],
    gallery: [
      {
        src: skinLesionClassifier,
        alt: 'Skin lesion classifier project visual',
        caption: 'Skin lesion classifier project visual'
      }
    ],
    context: 'Artificial Intelligence',
    role: 'Machine learning project contributor',
    tools: 'Python, TensorFlow, HAM10000, Diverse Dermatology Images (DDI)',
    status: 'Completed',
    sections: [
      {
        heading: 'The Project',
        body: 'We wanted to understand how well a skin lesion classifier performed across skin tones and how often it missed malignant lesions.',
        contribution: 'Worked on image augmentation, TensorFlow model development, and evaluation of classification performance.'
      },
      {
        heading: 'The Process',
        body: 'We used HAM10000 and DDI in our experiments, expanded approximately 650 images to 10,000 through augmentation, and tracked validation recall alongside accuracy.\n' +
          '\n' +
          'We tracked malignant-lesion recall because it measures how many malignant examples the model correctly identifies. Overall accuracy alone can obscure those misses.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          },
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Outcomes',
        body: 'Validation recall increased from 34% to 78%, with approximately 82% accuracy. The project poster was accepted to Rice AI in Health 2026.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ]
  },
  {
    id: 'draft_race',
    title: 'Draft Race',
    description: 'A text editor that turns a timed writing session into a race inspired by The Tortoise and the Hare.',
    overview: "The editor pairs a countdown with a race inspired by The Tortoise and the Hare to give writers a finish line for a drafting session.",
    tags: [
      'technical'
    ],
    gallery: [
      {
        src: draftRace,
        alt: 'Draft Race writing editor',
        caption: 'Draft Race writing editor'
      }
    ],
    context: 'Software Development & Design',
    sections: [
      {
        heading: 'The Project',
        body: 'Draft Race explores whether a short, playful challenge can make it easier to get a first draft started.'
      },
      {
        heading: 'The Process',
        body: 'The project combined a text editor with a timed writing challenge and used The Tortoise and the Hare as the premise for the race.\n' +
          '\n' +
          'The countdown gives writers a clear finish line for the session, and the fable makes the timer part of the experience.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          },
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Outcomes',
        body: 'Developed a text editor with a timed race mechanic.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ]
  },
  {
    id: 'micromouse',
    title: 'Micromouse: Autonomous Mobile Robot',
    description: 'A small autonomous robot built to navigate a maze.',
    overview: "The capstone explored how navigation decisions translate into movement when a small robot traverses a physical maze.",
    tags: [
      'technical'
    ],
    gallery: [
      {
        src: micromouse,
        alt: 'Micromouse robot prototype',
        caption: 'Micromouse robot prototype'
      }
    ],
    context: 'Robotics: Bodies & Mind',
    role: 'Robotics project contributor',
    status: 'Completed',
    sections: [
      {
        heading: 'The Project',
        body: 'We wanted to see how a small robot could use information about its surroundings to decide where to move through a maze.',
        contribution: 'Helped build and test the Micromouse and investigate maze traversal.'
      },
      {
        heading: 'The Process',
        body: 'We built the robot and tested maze traversal on the physical platform to observe how its navigation decisions translated into movement.\n' +
          '\n' +
          'We used a physical maze to evaluate navigation so the robot had to make decisions and carry them out through its own movement.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          },
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Outcomes',
        body: 'Built a Micromouse prototype and tested its maze traversal behavior.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ]
  },
  {
    id: 'thinkneuro',
    title: 'Neuroscience Bibliometrics Research',
    description: 'A literature study of EEG-based wearables for early detection and digital therapeutics in Alzheimer’s disease.',
    overview: "I built an interactive filter to help the team narrow roughly 5,000 publication records to about 100 papers for closer review.",
    tags: [
      'research'
    ],
    gallery: [
      {
        src: thinkneuro,
        alt: 'ThinkNeuro research project visual',
        caption: 'ThinkNeuro research project visual'
      }
    ],
    context: 'ThinkNeuro LLC Research',
    role: 'Research contributor and developer',
    timeline: '2 weeks',
    tools: 'Python, Streamlit, pandas, NumPy',
    status: 'Completed',
    sections: [
      {
        heading: 'The Project',
        body: 'We wanted to identify studies relevant to Alzheimer’s disease within the broader literature on wearable devices.',
        contribution: 'Built a Streamlit application to filter publication records and helped narrow the literature for review.'
      },
      {
        heading: 'The Process',
        body: 'I built an interactive filtering tool for the publication dataset. The team used the narrowed set of articles for closer review and summarized the work in an internal research poster.\n' +
          '\n' +
          'I made the filters interactive so the research team could refine the criteria and review the resulting article set in the same interface.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          },
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Outcomes',
        body: 'Narrowed approximately 5,000 articles to about 100 highly relevant papers and contributed to an internal research poster.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ]
  },
  {
    id: 'honors',
    title: 'Braille-based Adaptable Keyboard',
    description: 'An open-source braille chording keyboard that explores how people can adapt the layout of their input device.',
    overview: "The micro:bit prototype uses six braille dot inputs and plug-in switches that users can move to try different layouts.",
    tags: [
      'research'
    ],
    gallery: [
      {
        src: honors,
        alt: 'Adaptable braille keyboard prototype',
        caption: 'Adaptable braille keyboard prototype'
      }
    ],
    context: 'MSCS Honors Thesis',
    collaboration: 'Individual thesis advised by Prof. Lauren Milne',
    role: 'Undergraduate honors researcher and designer',
    timeline: 'Ongoing through spring 2027',
    tools: 'BBC micro:bit, MakeCode, Bluetooth Low Energy HID, modular switches',
    status: 'In progress',
    sections: [
      {
        heading: 'The Project',
        body: 'A fixed keyboard layout assumes that users can comfortably reach and press the same keys. I wanted to explore what happens when people can arrange the controls around their own reach and preferences.',
        contribution: 'Designed a micro:bit-based prototype with movable switches and developed a participatory research plan for blind, low-vision, and sighted participants.'
      },
      {
        heading: 'The Process',
        body: 'I developed a prototype with six braille dot inputs and separate controls for common editing commands. For the planned study, participants will try a baseline layout and then experiment with their own configurations. I plan to use input tasks, interviews, and surveys to examine preferences, input errors, and how people recover from them.\n' +
          '\n' +
          'I used plug-in switches so participants can physically rearrange the controls during a session. This lets them try a layout and revise it themselves as they learn what feels comfortable.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for an early sketch or prototype'
          },
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for a revised prototype or workflow'
          }
        ]
      },
      {
        heading: 'Current Progress',
        body: 'Developed a configurable braille chording prototype and designed a workshop to study how participants try and revise their layouts.',
        images: [
          {
            src: placeholder,
            alt: '',
            caption: 'Placeholder for the final prototype, screenshot, or results figure'
          }
        ]
      }
    ]
  },
  {
    id: 'database',
    title: 'Modeling Art: A Museum Collection Da  tabase',
    description: 'Exploring how art, authorship, and cultural heritage can be represented through relational database design.',
    overview: 'A database design project using the Minneapolis Institute of Art (MIA) collection to explore entity-relationship modeling, data integrity, and the challenges of structuring real-world cultural data.',
    tags: [
      'data'
    ],
    gallery: [
      {
        src: placeholder,
        alt: 'Entity-relationship diagram for the Minneapolis Institute of Art collection',
        caption: 'Final entity-relationship model for the MIA collection'
      }
    ],
    context: 'Database Management Systems',
    collaboration: 'Team of three with Wesley Henry-Mitchell and Tanya Nangpal',
    role: 'Database designer and data modeler',
    timeline: 'Spring 2025',
    tools: 'Entity-Relationship Modeling, Relational Database Design, Data Modeling',
    status: 'Completed',
    sections: [
      {
        heading: 'The Project',
        body: 'How do you fit something as complicated as art into a database? At first glance, describing an artwork seems fairly straightforward. You have a title, an artist, a date, and perhaps a medium. But what happens when an artwork has multiple creators? What if its creator is unknown? What if it belongs to more than one culture?\n\n' +
          'Using the Minneapolis Institute of Art collection, our team explored how to structure artwork metadata in a way that preserves these complexities while making the collection easier to navigate, query, and understand.',
        contribution: 'Collaborated on analyzing collection metadata, identifying entities and relationships, defining integrity constraints, and refining our conceptual database schema through iterative modeling.'
      },
      {
        heading: 'The Process',
        body: 'Interestingly, none of us knew particularly much about art when we started this project. We realized that this made us fairly representative of one group of potential users: curious museum visitors who wanted to explore the collection without necessarily knowing what to look for.\n\n' +
          'We began by examining the dataset and identifying three central entities: artworks, creators, and images. From there, we considered how different users, from casual visitors to art students and curators, might interact with the collection and what kinds of questions our database should accommodate.\n\n' +
          'As we developed our entity-relationship model, we encountered several interesting modeling challenges. We introduced many-to-many relationships to accommodate collaborative works, multivalued attributes to represent multiple mediums and cultural affiliations, and a recursive relationship to connect related artworks.\n\n' +
          'We also revisited several of our initial assumptions. For instance, using an artist’s name as a unique identifier seemed reasonable until we considered the possibility of multiple artists sharing the same name. This prompted us to introduce a composite key using the creator’s name and birth date.',
        images: [
          {
            src: placeholder,
            alt: 'Initial entity-relationship diagram for the museum collection',
            caption: 'Our initial conceptual database model'
          },
          {
            src: placeholder,
            alt: 'Revised entity-relationship diagram with updated keys and relationship constraints',
            caption: 'Refining entity identifiers, attributes, and relationship constraints'
          }
        ]
      },
      {
        heading: 'The Final Design',
        body: 'Our final conceptual schema represented artworks, creators, and images through a combination of composite, multivalued, and derived attributes, alongside recursive and many-to-many relationships. We defined cardinality and participation constraints to accommodate incomplete attribution, collaborative authorship, and works without available images.\n\n' +
          'Beyond the technical design, we considered the broader implications of making cultural information publicly accessible, including artist visibility, intellectual property, ownership history, and the potential consequences of distributing digital reproductions of artwork.',
        images: [
          {
            src: placeholder,
            alt: 'Complete entity-relationship diagram showing artwork, creator, and image entities',
            caption: 'Final entity-relationship model for the Minneapolis Institute of Art collection'
          }
        ]
      },
      {
        heading: 'What I Learned',
        body: 'One of my favorite realizations from this project was how much interpretation goes into designing a database. Every decision about what constitutes an entity, which attributes matter, and how relationships are defined reflects an assumption about the world we are trying to represent.\n\n' +
          'I also came to appreciate how closely database design is tied to user experience. The decisions we make at the schema level ultimately determine what people can discover, what questions they can ask, and what information might inadvertently become difficult to find.'
      }
    ]
  }
]

export const projects = projectDetails.map((project) => ({
  ...project,
  media: project.gallery?.[0]?.src
}))