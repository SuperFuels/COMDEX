const tradeCampaigns = {
  plumbers: {
    label: "Plumbing and heating",
    audience: "For UK plumbers and heating engineers",
    headline: "Keep the plumbing jobs moving while you’re on the tools.",
    summary: "Give enquiries, open quotes and finished jobs one place to go. Tessaris helps you keep up with the office work between call-outs, boiler services and installations.",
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
    headline: "Keep your electrical jobs moving from quote to invoice.",
    summary: "Keep track of site visits, outstanding quotes and extras agreed on the job. Tessaris helps your team stay on top of the office work while you’re on site.",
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
