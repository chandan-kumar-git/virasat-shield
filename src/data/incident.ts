// Scripted incident-response scenario. Choices and feedback are fixed.

export interface IncidentChoice {
  id: string
  text: string
  points: 0 | 1 | 2
  feedback: string
}

export interface IncidentStep {
  id: string
  time: string
  situation: string
  question: string
  choices: IncidentChoice[]
}

export const incidentIntro =
  'Saturday, 9:40 pm. A community member messages you: the Sarna Grove Offering Chant, a Sacred item that only the village pahan may hear, is playing in a reel with 80,000 views.'

export const incidentSteps: IncidentStep[] = [
  {
    id: 's1',
    time: '9:45 pm',
    situation: 'You have the link. You do not yet know how the recording got out.',
    question: 'What do you do first?',
    choices: [
      { id: 'a', text: 'Post an angry public statement on the archive’s social media', points: 0, feedback: 'A public post spreads the reel further and shares that the chant exists. Contain first, communicate carefully later.' },
      { id: 'b', text: 'Save evidence (link, screenshots, time), then file a takedown with the platform', points: 2, feedback: 'Right. Evidence first, because the reel may vanish or be re-uploaded. Platforms act faster on a complete report.' },
      { id: 'c', text: 'Wait until Monday when the committee meets', points: 0, feedback: 'Every hour, more people see and copy it. Your written process should let you act tonight.' },
    ],
  },
  {
    id: 's2',
    time: '10:30 pm',
    situation: 'The takedown is filed. You check the archive: the item is still marked Sacred.',
    question: 'How do you find out how it leaked?',
    choices: [
      { id: 'a', text: 'Check the audit log for who accessed or downloaded the item', points: 2, feedback: 'Yes. The log shows an Admin account downloaded the file on Thursday from an unknown device, with no 2FA.' },
      { id: 'b', text: 'Ask in the community WhatsApp group who leaked it', points: 0, feedback: 'This creates blame and rumours before you have facts, and alerts whoever did it.' },
      { id: 'c', text: 'Delete the item from the archive so it cannot leak again', points: 1, feedback: 'Understandable, but you lose the evidence and the community’s own copy. Restrict it further instead.' },
    ],
  },
  {
    id: 's3',
    time: '11:15 pm',
    situation: 'The admin account was logged into from another city. The real owner says it was not them.',
    question: 'What now?',
    choices: [
      { id: 'a', text: 'Reset that password, sign out all sessions, and turn on 2FA for every admin', points: 2, feedback: 'Correct. Close the door that was used and the doors next to it. The password had been reused from a leaked shopping site.' },
      { id: 'b', text: 'Remove that person from the archive team', points: 0, feedback: 'They were the victim, not the attacker. Removing them doesn’t secure the account.' },
      { id: 'c', text: 'Change the password only', points: 1, feedback: 'Better than nothing, but the attacker may still be logged in, and other admins have no 2FA either.' },
    ],
  },
  {
    id: 's4',
    time: 'Sunday, 10:00 am',
    situation: 'The reel has been removed. Two copies remain on smaller sites.',
    question: 'How do you close the incident?',
    choices: [
      { id: 'a', text: 'Meet the pahan and elders, explain what happened, and agree next steps together', points: 2, feedback: 'Yes. The community holds authority over this knowledge (CARE principles). Then file takedowns for the copies and record everything in the incident log.' },
      { id: 'b', text: 'Say nothing, since the main reel is gone', points: 0, feedback: 'Hiding an incident destroys trust. If personal data was involved, the DPDP Act also requires informing those affected.' },
      { id: 'c', text: 'Publish a full technical report on the website', points: 1, feedback: 'Transparency is good, but talk to the community first and avoid naming the sacred item publicly again.' },
    ],
  },
]
