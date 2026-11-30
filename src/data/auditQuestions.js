export const auditCategories = [
  {
    id: "small-talk",
    name: "Small Talk",
    icon: "💬",
    questions: [
      { id: "st-1", text: "How comfortable are you starting a casual conversation with colleagues?" },
      { id: "st-2", text: "How confident do you feel talking about your weekend or personal life at work?" },
      { id: "st-3", text: "How natural does it feel to greet people with 'How's it going?' instead of formal greetings?" },
    ]
  },
  {
    id: "humour",
    name: "Humour",
    icon: "😄",
    questions: [
      { id: "hu-1", text: "How comfortable are you using light humour in work conversations?" },
      { id: "hu-2", text: "How comfortable are you telling when Australians are joking or being sarcastic?" },
      { id: "hu-3", text: "How comfortable are you laughing at yourself or making self-deprecating jokes?" },
    ]
  },
  {
    id: "meetings",
    name: "Meetings",
    icon: "📋",
    questions: [
      { id: "me-1", text: "How confident do you feel speaking up and sharing ideas in meetings?" },
      { id: "me-2", text: "How comfortable are you disagreeing with someone in a meeting (respectfully)?" },
      { id: "me-3", text: "How natural does it feel to use casual language in meetings rather than formal language?" },
    ]
  },
  {
    id: "social",
    name: "Social Events",
    icon: "🍻",
    questions: [
      { id: "so-1", text: "How comfortable do you feel at work social events (Friday drinks, team lunches)?" },
      { id: "so-2", text: "How confident are you mingling with people you don't know well at work events?" },
      { id: "so-3", text: "How comfortable are you suggesting or organising a social activity with colleagues?" },
    ]
  },
  {
    id: "feedback",
    name: "Feedback",
    icon: "🔄",
    questions: [
      { id: "fe-1", text: "How comfortable are you giving constructive feedback to a colleague?" },
      { id: "fe-2", text: "How comfortable are you with indirect feedback (when Australians hint instead of saying it directly)?" },
      { id: "fe-3", text: "How comfortable are you asking your manager for feedback on your work?" },
    ]
  }
]

export const scaleLabels = [
  "Not at all",
  "A little",
  "Somewhat",
  "Quite comfortable",
  "Very comfortable"
]

export function getRecommendations(scores) {
  const recommendations = []
  const categoryScores = {}

  for (const category of auditCategories) {
    const catScores = category.questions.map(q => scores[q.id] || 0)
    const avg = catScores.reduce((a, b) => a + b, 0) / catScores.length
    categoryScores[category.id] = avg

    if (avg <= 2) {
      recommendations.push({
        category: category.name,
        icon: category.icon,
        level: "focus",
        message: getAdvice(category.id, "low")
      })
    } else if (avg <= 3.5) {
      recommendations.push({
        category: category.name,
        icon: category.icon,
        level: "building",
        message: getAdvice(category.id, "mid")
      })
    } else {
      recommendations.push({
        category: category.name,
        icon: category.icon,
        level: "strong",
        message: getAdvice(category.id, "high")
      })
    }
  }

  const overall = Object.values(categoryScores).reduce((a, b) => a + b, 0) / Object.values(categoryScores).length
  return { recommendations, categoryScores, overall }
}

function getAdvice(categoryId, level) {
  const advice = {
    "small-talk": {
      low: "Small talk is the best place to start. Week 1 covers the basics: say 'How's it going?' and use the Small Talk Formula from Week 2 (Ask, Listen, Share briefly, Move on). Even 'morning!' counts.",
      mid: "You're making good progress. Practise the Small Talk Formula each day: Ask, Listen, Share, Move on. Use the Monday question 'How was your weekend?' from Week 2 until it feels natural.",
      high: "Small talk already feels natural for you! Keep using it to build closer work friendships. Try chatting with people outside your own team, like Week 3 suggests (join a lunch conversation without waiting to be invited)."
    },
    "humour": {
      low: "Aussie humour takes time to read. Week 5 shows what it actually means: 'taking the piss' means friendly teasing, and sarcasm like 'Living the dream' means the opposite. Start by noticing what makes people laugh.",
      mid: "You're starting to get how Aussie humour works. Week 5 shows why gentle jokes about yourself are the easiest way to join in. Try 'I'm hopeless before my morning coffee' and see how people respond.",
      high: "You understand Aussie humour well, and you can tell when colleagues are joking. That is a big sign of workplace confidence, as Week 5 explains."
    },
    "meetings": {
      low: "Meetings can feel intimidating, but Week 2 gives you the phrases: 'Can I jump in here?' and 'Just to add to that...' Start by making one comment per meeting.",
      mid: "You're contributing. Next step from Week 2: try softening a disagreement with 'I see it a bit differently...'",
      high: "You're confident in meetings. Great work. Week 4 takes this further with feedback and negotiation frameworks."
    },
    "social": {
      low: "Social events are where real bonds form. Week 3 covers everything from break room chats to Friday drinks. Start small: go to one event, stay for 30 minutes.",
      mid: "You're going along to social events, and that's the hardest part done. Week 3 explains 'shouting rounds' (taking turns buying drinks) and how to leave a chat politely: 'Better get back to it.'",
      high: "You're thriving socially. You're building the kind of relationships Week 3 talks about, the ones that make work feel like belonging."
    },
    "feedback": {
      low: "Feedback in Australia is often indirect. Week 4 teaches the 4 steps: Listen, Thank, Ask questions, Take time. 'Thanks for letting me know' is a great phrase to start with.",
      mid: "You're getting more comfortable giving and receiving feedback. Week 4's Feedback Sandwich (Positive, Issue, Solution, Support) gives you a clear structure to use.",
      high: "You handle feedback with real confidence. Week 4's Ask Structure (Meeting, Request, Reasoning, Listen, Negotiate) will help you ask clearly for what you need."
    }
  }
  return advice[categoryId]?.[level] || ""
}
