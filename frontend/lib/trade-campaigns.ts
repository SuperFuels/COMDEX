const tradeCampaigns = {
  plumbers: {
    label: "Plumbing and heating",
    audience: "For UK plumbers and heating engineers",
    headline: "You fix the leaks. We help with the paperwork.",
    summary: "Keep up with call-outs, chase boiler quotes and get finished jobs ready to invoice.",
    photoAlt: "A plumber tightening a pipe fitting beneath a kitchen sink",
    exampleNote: "The boiler quote went out last Tuesday. No reply yet.",
    example: "A boiler replacement quote goes quiet",
    workflow: [
      ["Quote sent", "Record who received it and when to follow up."],
      ["Follow-up due", "Prepare a reminder or send it on the schedule you approve."],
      ["Customer replies", "Stop reminders and bring the reply back to you."],
    ],
    priorities: [
      ["Triage incoming enquiries", "Keep urgent call-outs, planned installs and servicing requests in view."],
      ["Follow up quotes", "See who’s waiting on a decision and which jobs need a nudge."],
      ["Keep invoicing moving", "Use completed job details to prepare invoices and flag overdue payments."],
    ],
  },
  electricians: {
    label: "Electrical contractors",
    audience: "For UK electricians and electrical contractors",
    headline: "You do the wiring. We help with the paperwork.",
    summary: "Chase quotes, keep track of extras on site and make sure finished jobs get invoiced.",
    photoAlt: "An electrician fitting a double wall socket in a home renovation",
    exampleNote: "The customer asked for two extra sockets during the rewire.",
    example: "A rewire picks up extra work on site",
    workflow: [
      ["Extra work logged", "Capture the agreed changes with a note against the job."],
      ["Approval recorded", "Keep track of which extras the customer has agreed to."],
      ["Invoice prepared", "Pull the approved extras into the job handover for invoicing."],
    ],
    priorities: [
      ["Follow up estimates", "Keep track of who’s waiting for a quote and which estimates are still open."],
      ["Track jobs and variations", "Keep site notes and agreed extras together so they don’t get lost between visits."],
      ["Close out finished work", "Organise handover documents and flag jobs still waiting to be invoiced."],
    ],
  },
} as const;

export type TradeSlug = keyof typeof tradeCampaigns;

export function tradeCampaign(slug: string) {
  return slug === "plumbers" || slug === "electricians" ? tradeCampaigns[slug] : undefined;
}
