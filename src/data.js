// All the content of the site lives here.
// Edit this file to update your portfolio; the components read from it.

export const profile = {
  name: 'Chashara',
  role: 'Software engineer & full-stack developer',
  tagline: 'I build full-stack web apps that make everyday tasks simpler, using AI where it genuinely helps.',
  linkedin: 'https://www.linkedin.com/in/chashara/',
  github: 'https://github.com/chashara',
  email: 'chashara.@gmail.com',
}

export const projects = [
  {
    name: 'Food Waste Tracker',
    description: 'Staff log waste in seconds, costs are calculated from ingredient prices, and managers get a dashboard with PDF and CSV exports.',
    tech: ['FastAPI', 'React', 'Python'],
    demo: 'https://track-waste.onrender.com',
    code: 'https://github.com/chashara/waste-tracker', // TODO: link to the repo
  },
  {
    name: 'AI Task Manager',
    description: 'Type a task in plain language and Gemini turns it into a structured task or breaks it into subtasks, with an evaluation of the parsing prompts.',
    tech: ['React', 'Express', 'Gemini'],
    demo: 'https://ai-task-manager-yh7s.onrender.com/',
    code: 'https://github.com/chashara', // TODO: link to the repo
  },
  {
    name: 'Document Q&A',
    description: 'Ask questions about your documents and get answers with citations, built on retrieval-augmented generation.',
    tech: ['React', 'Express', 'Gemini'],
    demo: 'https://rag-app-17nt.onrender.com/',
    code: 'https://github.com/chashara/rag-app', // TODO: link to the repo
  },
  {
    name: 'Travel Planner',
    description: 'Enter a destination, trip length, budget and interests for a day-by-day itinerary you can edit and take with you as a PDF.',
    tech: ['React', 'Gemini'],
    demo: 'https://travel-planner-7aze.onrender.com/',
    code: 'https://github.com/chashara/Travel-Planner', // TODO: link to the repo
  },
]

export const about = [
  "I'm a software engineer with a Bachelor's degree in Software Engineering from Tampere University of Applied Sciences. I build apps end to end, with React on the front, Node.js/Express or FastAPI on the back, and large language models like Gemini where they add real value.",
  'What drives me is solving real-world problems. When I see something done the slow, tedious way, I start thinking about how it could be done better, and then I build it.',
]

export const quote = "I'm always thinking about how something could be done better."

export const stack = [
  { group: 'Languages', items: ['JavaScript', 'Python', 'HTML', 'CSS', 'SQL'] },
  { group: 'Frontend', items: ['React', 'D3.js'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs'] },
  { group: 'AI', items: ['Google Gemini', 'RAG'] },
]

export const education = [
  { degree: "Bachelor's in Software Engineering", school: 'Tampere University of Applied Sciences' },
]
