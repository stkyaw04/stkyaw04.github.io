import placeholder from '../assets/placeholder.png'
import privy from '../assets/privy_prototype.png'
import sickDrift from '../assets/sick_drift.jpeg'
import thirdLimb from '../assets/third_limb.png'
import skinLesionClassifier from '../assets/skin_lesion_classifier.png'
import draftRace from '../assets/draft_race.png'
import micromouse from '../assets/micromouse.png'
import thinkneuro from '../assets/thinkneuro.png'

export const projects = [
  {
    id: 'privy',
    title: 'Privy',
    context: 'Macathon Entrepreneurship and Innovation Competition',
    description: 'A bathroom stall privacy cover for uncomfortable gaps.',
    summary: 'A bathroom stall privacy cover for uncomfortable gaps.',
    role: 'Designer, builder',
    team: '4 students',
    timeline: '24 hours',
    tools: '3D printing, CAD',
    media: privy,
    tags: ['design'],
    sections: [
      { heading: 'Problem', body: 'Gaps in stall doors make people uneasy...' },
      {
        heading: 'Process',
        body: 'We started with sketches...',
        images: [
          // { src: sketchImg, caption: 'Early sketches' },
          // { src: printImg, caption: 'First print' },
        ],
      },
      { heading: 'Result', body: 'What shipped and what you learned...' },
    ],
  },
  {
    id: 'sick-drift',
    title: 'Sick Drift',
    context: 'Human-Computer Interaction Course Design Sprint',
    description: 'Accessible Game Controller for Single-Handed Gamers',
    media: sickDrift,
    tags: ['design'],
    details: 'More details about Sick Drift go here.',
  },
  {
    id: 'third-limb',
    title: 'The Third Limb Cane',
    context: 'IB Design Technology HL Internal Assessment',
    description: 'Cane with a Grabber for Users with Limited Mobility',
    media: thirdLimb,
    tags: ['design'],
    details: 'More details about The Third Limb Cane go here.',
  },
  {
    id: 'skin_lesion_classifier',
    title: 'Skin Lesion Malignancy Classifier',
    context: 'Introduction to AI Capstone',
    description: 'AI model for classifying skin lesions as malignant or benign',
    media: skinLesionClassifier,
    tags: ['technical'],
    details: 'More details about the Skin Lesion Malignancy Classifier go here.',
  },
  {
    id: 'draft_race',
    title: 'Draft Race',
    context: 'Software Development & Design Course Project',
    description: 'A text editor encourages writing through a competitive race against time with the tortoise and hare story',
    media: draftRace,
    tags: ['technical'],
    details: 'More details about the Draft Race go here.',
  },
  {
    id: 'micromouse',
    title: 'Micromouse: Autonomous Mobile Robot',
    context: 'Robotics: Bodies & Mind Capstone',
    description: 'A small robot designed to navigate its surroundings autonomously',
    media: micromouse,
    tags: ['technical'],
    details: 'More details about the Micromouse go here.',
  },
  {
    id: 'thinkneuro',
    title: 'Neuroscience Bibliometrics Research',
    context: 'ThinkNeuro LLC. Research',
    description: "EEG-Based Wearable Devices for Early Detection and Digital Therapeutics in Alzheimer's Disease",
    media: thinkneuro,
    tags: ['research'],
    details: 'More details about the ThinkNeuro Bibliometrics Research go here.',
  },
  {
    id: 'honors',
    title: 'Braille-based Adaptable Keyboard',
    context: 'MSCS Honors Thesis',
    description: "An open-source, braille-based adaptable keyboard for visually impaired users",
    media: placeholder,
    tags: ['research'],
    details: 'More details about the Honors Research go here.',
  },
]
