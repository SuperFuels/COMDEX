const tradeCampaigns = {
  plumbers: {
    label: "Plumbing and heating",
    audience: "For UK plumbers and plumbing firms",
    headline: "You focus on the plumbing.",
    emphasis: "Aion runs the back office.",
    summary: "Once Aion is connected to your business, it replies to enquiries, books call-outs and follows up boiler quotes. You price and do the work. When you mark a job complete, Aion sends the invoice and chases overdue payments under the rules you set.",
    photoAlt: "A plumber tightening a pipe fitting beneath a kitchen sink",
    exampleNote: "A homeowner asks for a boiler replacement while you’re on a call-out.",
    example: "A boiler enquiry becomes a paid job",
    workflow: [
      ["Enquiry comes in", "Aion replies, gathers the job details and books a visit so you can price the work."],
      ["You price the work", "Aion sends your quote, follows up if the customer goes quiet and books the installation once they accept."],
      ["You finish the installation", "Mark the job complete. Aion sends the invoice, chases it if it’s overdue and matches the payment when Xero is connected."],
    ],
    priorities: [
      ["Reply to enquiries and book visits", "Aion gathers the details and uses your diary to book a call-out, service or quote visit."],
      ["Send quotes and follow up", "You set the price. Aion sends the quote and follows up on the schedule you agree."],
      ["Send invoices and chase payment", "Aion uses the completed job details to send the invoice and follows up if payment is late."],
    ],
  },
  electricians: {
    label: "Electrical contractors",
    audience: "For UK electricians and electrical contractors",
    headline: "You do the wiring.",
    emphasis: "The AI does the paperwork.",
    summary: "Once it’s connected to your business, Aion runs the back office while you’re on site. It replies to enquiries, follows up estimates and invoices completed jobs, including the extras you’ve agreed.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion gathers enquiry details, books surveys, follows up the quotes you price and invoices completed jobs with agreed extras.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion sends annual service reminders, books appointments and shares the records you’ve already issued.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion books repeat visits, sends customer updates and follows up on the remedial quotes you price.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion books surveys, follows up quotes and confirms installation and maintenance visits with customers.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion handles routine customer updates, carries agreed changes into billing and follows up on overdue invoices.",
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
    emphasis: "Aion runs the back office.",
    summary: "Once connected, Aion follows up garden quotes, confirms recurring visits and carries agreed changes through to invoicing.",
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
