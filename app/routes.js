//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Start page
router.get('/', (req, res) => {
  res.render('start')
})

// Question 1 - How many balls
router.post('/question-1', (req, res) => {
  const howManyBalls = req.session.data['how-many-balls']

  if (howManyBalls === '3-or-more') {
    res.redirect('/question-2')
  } else {
    res.redirect('/ineligible')
  }
})

// Question 2 - Most impressive trick
router.post('/question-2', (req, res) => {
  res.redirect('/check-answers')
})

// Check answers
router.post('/confirmation', (req, res) => {
  // Generate a reference number
  req.session.data.referenceNumber = 'LDXAHLA8'
  res.redirect('/confirmation')
})

// Add catch-all route to render pages
router.get('/:page', (req, res) => {
  res.render(req.params.page)
})
