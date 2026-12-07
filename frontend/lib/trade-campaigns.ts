const tradeCampaigns = {
  plumbers: {
    label: "Plumbing and heating",
    audience: "For UK plumbers and plumbing firms",
    headline: "You fix the leaks.",
    emphasis: "We help with the paperwork.",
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
    headline: "You do the wiring.",
    emphasis: "The AI does the paperwork.",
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
  roofers: {
    label: "Roofers",
    audience: "For UK roofers and roofing firms",
    headline: "You fix the roof.",
    emphasis: "The AI does the paperwork.",
    summary: "Follow up survey quotes, record extras and keep invoices moving.",
    photoAlt: "A roofer inspecting a slate roof from a scaffold",
    exampleNote: "The team found rotten timber once the old tiles came off.",
    example: "Extra timber needs adding to the job",
    workflow: [
      ["Log what changed", "Record the site note and photos against the job."],
      ["Get the extra agreed", "Draft a message explaining the work and cost for your approval."],
      ["Get it onto the invoice", "Carry the agreed charge into the invoice draft."],
    ],
    priorities: [
      ["Chase survey quotes", "See which roof surveys still need a quote or a follow-up."],
      ["Capture extras on site", "Keep notes and photos with the job when the scope changes."],
      ["Get finished jobs invoiced", "Flag completed roofs still waiting to be billed."],
    ],
  },
  "gas-engineers": {
    label: "Gas engineers",
    audience: "For UK gas and heating engineers",
    headline: "You service the boiler.",
    emphasis: "The AI does the paperwork.",
    summary: "Keep track of annual services, appointment reminders and the records you already issue.",
    photoAlt: "A heating engineer checking a wall-mounted boiler with a tablet",
    exampleNote: "The boiler service at a rental property is due next month.",
    example: "An annual boiler service is due",
    workflow: [
      ["Spot the due date", "Flag the next service date from the property record."],
      ["Draft a reminder", "Prepare a message asking the landlord or tenant to arrange a visit."],
      ["File the visit records", "Link the engineer’s completed report or certificate to the property."],
    ],
    priorities: [
      ["Stay ahead of recurring visits", "See which customers are due for a service."],
      ["Arrange access", "Keep appointment messages and access instructions together."],
      ["Find existing certificates", "Retrieve the records your engineers have already issued."],
    ],
  },
  "fire-safety-engineers": {
    label: "Fire safety engineers",
    audience: "For UK fire safety service firms",
    headline: "You inspect the site.",
    emphasis: "The AI does the paperwork.",
    summary: "Stay on top of repeat visits, site reports and quotes for remedial work.",
    photoAlt: "A technician checking a fire extinguisher in a commercial corridor",
    exampleNote: "The engineer has recorded a fault during a routine service.",
    example: "A site visit turns up a remedial job",
    workflow: [
      ["Log the finding", "Attach the engineer’s notes and photos to the site record."],
      ["Draft a follow-up", "Prepare the customer update and flag the remedial quote."],
      ["Track the response", "Keep the issue open until the next visit or decision is recorded."],
    ],
    priorities: [
      ["Track recurring visits", "Flag service dates across customer sites."],
      ["Keep reports together", "Find completed visit reports and customer correspondence by site."],
      ["Follow up remedials", "See which findings still need a quote or customer decision."],
    ],
  },
  "security-system-installers": {
    label: "Security system installers",
    audience: "For UK alarm and CCTV installers",
    headline: "You fit the system.",
    emphasis: "The AI does the paperwork.",
    summary: "Keep surveys, installation dates and maintenance follow-ups together.",
    photoAlt: "A security installer fitting a dome CCTV camera in a shop",
    exampleNote: "The shop’s CCTV survey is complete and the owner is waiting for a quote.",
    example: "A CCTV survey is ready to quote",
    workflow: [
      ["Save the survey notes", "Record the agreed coverage and equipment requirements."],
      ["Prepare the follow-up", "Draft the customer message from your notes and agreed prices."],
      ["Keep the job moving", "Flag the next step once the customer replies."],
    ],
    priorities: [
      ["Track surveys and quotes", "See which surveys are booked and which quotes are still open."],
      ["Organise handovers", "Keep manuals and completed service reports by site."],
      ["Remember maintenance visits", "Flag service renewals and draft customer reminders."],
    ],
  },
  contractors: {
    label: "Contractors",
    audience: "For UK builders and general contractors",
    headline: "You run the build.",
    emphasis: "The AI does the paperwork.",
    summary: "Keep site updates, agreed changes and payment milestones from getting lost.",
    photoAlt: "Two contractors reviewing plans on a house extension",
    exampleNote: "The client has approved a change halfway through an extension.",
    example: "An agreed change needs billing",
    workflow: [
      ["Record the change", "Keep the revised scope and client approval with the job."],
      ["Update the office", "Flag the change for the person tracking costs and invoices."],
      ["Prepare the next bill", "Include the agreed extra in the next payment draft for review."],
    ],
    priorities: [
      ["Follow up quotes", "Keep open estimates and replies visible."],
      ["Track agreed changes", "Keep site notes and variation approvals with the project."],
      ["Keep payments moving", "Flag completed milestones that are ready to bill."],
    ],
  },
  landscapers: {
    label: "Landscapers",
    audience: "For UK landscapers and garden maintenance firms",
    headline: "You do the landscaping.",
    emphasis: "The AI does the paperwork.",
    summary: "Keep garden quotes, changes and recurring visits organised while you’re out on jobs.",
    photoAlt: "A landscaper aligning paving on a garden path",
    exampleNote: "The customer wants a larger patio after seeing the layout.",
    example: "A patio job grows halfway through",
    workflow: [
      ["Capture the request", "Keep the revised measurements and photos with the job."],
      ["Confirm the price", "Prepare the update using the labour and materials you’ve priced."],
      ["Carry the extra through", "Add the agreed change to the handover for invoicing."],
    ],
    priorities: [
      ["Chase garden quotes", "See which surveys and quotes are waiting for a reply."],
      ["Manage regular visits", "Track recurring maintenance dates and rescheduling requests."],
      ["Keep materials and extras together", "Record additions before the job is ready to invoice."],
    ],
  },
} as const;

export type TradeSlug = keyof typeof tradeCampaigns;

export const tradeSlugs = Object.keys(tradeCampaigns) as TradeSlug[];

export function isTradeSlug(slug: unknown): slug is TradeSlug {
  return typeof slug === "string" && Object.prototype.hasOwnProperty.call(tradeCampaigns, slug);
}

export function tradeCampaign(slug: string) {
  return isTradeSlug(slug) ? tradeCampaigns[slug] : undefined;
}

export { tradeCampaigns };
