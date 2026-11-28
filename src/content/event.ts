/**
 * EVENT DETAILS — the single place to edit the invitation's facts.
 *
 * Anything set to `null` is shown on the site as "To be confirmed".
 * Do not fill in a value until it is confirmed.
 */

export const event = {
  organiser: 'Sterling Study Abroad',
  title: 'Million Dollar Deal',
  edition: 'SUPER 27',
  fullName: 'MILLION DOLLAR DEAL — SUPER 27',
  tagline: ['Connect', 'Collaborate', 'Create Opportunities'],
  supportingPhrase: 'Building Global Education Partnerships',

  /** e.g. 'Saturday, 14 February 2027' */
  date: null as string | null,
  /** e.g. '10:00 AM – 5:00 PM IST' */
  time: null as string | null,
  /** e.g. 'Grand Hyatt, Kochi, Kerala' */
  venue: null as string | null,

  expectedAudience: {
    value: '1,600+',
    label: 'eligible and motivated students anticipated',
    disclaimer:
      'Expected attendance. This is an estimate, not a confirmed figure or guarantee.',
  },

  /** Where RSVP emails are addressed. */
  rsvpEmail: 'irm@sterlingabroad.co.uk',

  /** Optional. Leave null to hide. */
  website: 'https://www.sterlingstudyabroad.com/' as string | null,
}

export const TBC = 'To be confirmed'

export const benefits = [
  { title: 'Meet students directly', body: 'Connect face to face with prospective students who are actively planning their studies abroad.' },
  { title: 'Counsel on the spot', body: 'Conduct on-the-spot counselling and preliminary assessments at your own desk.' },
  { title: 'Raise your visibility', body: 'Strengthen your institutional brand in front of an engaged, qualified audience.' },
  { title: 'Showcase your university', body: 'Present your campus, programmes and strengths through dedicated promotional opportunities.' },
  { title: 'Generate relevant leads', body: 'Leave with prospective student leads that match your entry requirements.' },
  { title: 'Follow-up that continues', body: 'Benefit from structured post-event counselling follow-up by the Sterling team.' },
  { title: 'Grow your network', body: 'Expand your recruitment reach and institutional relationships across Kerala and neighbouring states.' },
]
