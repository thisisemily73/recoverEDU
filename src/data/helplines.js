// Help numbers (US). Check them before every launch.
// The help cards and the footer both read from this file,
// so a number only ever needs fixing in one place.

export const crisisLine = {
  name: '988 Suicide & Crisis Lifeline',
  number: '988',
  call: 'tel:988',
  text: 'sms:988',
  hours: 'Any time, day or night',
}

// Eating disorder helplines are NOT 24/7, so always show their hours.
export const edLines = [
  {
    name: 'National Alliance for Eating Disorders',
    number: '866-662-1235',
    call: 'tel:+18666621235',
    hours: 'Weekdays, 9 am to 7 pm ET',
  },
  {
    name: 'ANAD',
    number: '1-888-375-7767',
    call: 'tel:+18883757767',
    hours: 'Weekdays, 9 am to 9 pm CT',
  },
]

export const emergency = {
  number: '911',
  call: 'tel:911',
}
