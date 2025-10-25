# Cypress Chatbot Testing Project

## Project Overview
This is a Cypress E2E testing suite for a Brazilian Portuguese chatbot that handles package tracking queries. The chatbot is called "Sensei" and provides delivery status information based on tracking codes.

## Architecture & Key Components

### Test Structure
- **Main test file**: `cypress/e2e/tracking.cy.js` - Contains all chatbot interaction tests
- **Custom commands**: Defined inline within the test file (not in separate `commands.js`)
- **Test data**: `TestData.md` contains expected responses for different tracking codes
- **Base URL**: `http://localhost:3000` (configured in `cypress.config.js`)

### Chatbot Interaction Pattern
All tests follow this conversation flow:
1. Open chatbot → Initial greeting
2. Select "Sim, por favor!" → Prompt for tracking code  
3. Enter tracking code → Confirmation message
4. Confirm "Sim, está certo!" → Processing message
5. Wait for final status message (7s timeout for API calls)

### Custom Cypress Commands
```javascript
cy.OpenChatBot()           // Opens chatbot on mobile viewport (iPhone XR)
cy.checkMessage(text)      // Validates bot message appears
cy.optionSelect(option)    // Clicks chatbot option buttons
cy.sendMessage(text)       // Types and sends user message
```

## Development Patterns

### Test Data Management
- Use the scenarios array for data-driven tests with `scenarios.forEach()`
- Reference `TestData.md` for expected chatbot responses
- Tracking codes follow Brazilian postal format (e.g., "PD123456785BR")

### Mobile-First Testing
- Default viewport: iPhone XR (`cy.viewport("iphone-xr")`)
- All selectors target mobile-optimized chatbot UI elements
- Key selectors: `.rcb-bot-message`, `.rcb-options`, `.rcb-send-button`

### Timing & Waits
- Default command timeout: 4000ms
- API response validation: 7000ms timeout for tracking queries
- Use explicit timeouts in `cy.checkMessage()` for async operations

## Running Tests
```bash
npx cypress open    # Interactive test runner
npx cypress run     # Headless execution
```

## Common Debugging
- Check chatbot header shows "Sensei" to confirm proper initialization
- Validate Portuguese message text exactly (including emojis and punctuation)
- Use longer timeouts for API-dependent validations (tracking lookups)
- Mobile viewport issues: ensure all elements are visible before interaction