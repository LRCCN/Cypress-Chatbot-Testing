describe('Order query in the Chatbot', () => {

  const scenarios = [

    {title: 'Must indicate that the order has already been delivered', trackingCode: 'PD123456785BR', finalMessage: 'Boa notícia! Sua encomenda já foi entregue com sucesso. 🎉 Se precisar de algo mais, é só me chamar!'},
    {title: 'It should indicate that the order is on its way', trackingCode: 'BR987654321BR', finalMessage: 'A sua encomenda já foi despachada e está a caminho! 🚚 Prazo estimado: 5 dias úteis.'},
    {title: 'Must indicate that the order is on its way to delivery', trackingCode: 'QW112233445BR', finalMessage: 'Ótima notícia! Sua encomenda está em rota de entrega e chega ainda hoje. Fique de olho! 👀📦'}
  ]

  scenarios.forEach(function (scenario) {
    it(scenario.title, () => {

      cy.OpenChatBot()
      cy.checkMessage('Olá! Tudo bem? Posso te ajudar a consultar o status da sua encomenda?')
      cy.optionSelect('Sim, por favor!')
      cy.checkMessage('Ótimo! Por favor, digite o código de rastreio da sua encomenda:')
      cy.sendMessage(scenario.trackingCode)
      cy.checkMessage(`Confirmando: você informou o código de rastreio ${scenario.trackingCode}. Está tudo certo?`)
      cy.optionSelect('Sim, está certo!')
      cy.checkMessage('Perfeito! Estou consultando as informações nos Correios... Só um instante. 📦🔍')
      cy.checkMessage(scenario.finalMessage, 7000)
    })
  })


  it('It should display the error for tracking code not found', () => {

    const trackingCode = 'AB123456789XY'

    cy.OpenChatBot()
    cy.checkMessage('Olá! Tudo bem? Posso te ajudar a consultar o status da sua encomenda?')
    cy.optionSelect('Sim, por favor!')
    cy.checkMessage('Ótimo! Por favor, digite o código de rastreio da sua encomenda:')
    cy.sendMessage(trackingCode)
    cy.checkMessage(`Confirmando: você informou o código de rastreio ${trackingCode}. Está tudo certo?`)
    cy.optionSelect('Sim, está certo!')
    cy.checkMessage('Perfeito! Estou consultando as informações nos Correios... Só um instante. 📦🔍')
    cy.checkMessage(
      'Hmm... Não encontrei uma encomenda com os dados informados. Vamos tentar de novo?',
      7000
    )
    cy.optionSelect('Encerrar atendimento')
    cy.checkMessage('Obrigado por falar comigo! 😊 Se precisar de mais alguma coisa, é só chamar.')

  })

})


Cypress.Commands.add('OpenChatBot', () => {

  cy.viewport("iphone-xr")
  cy.visit('/')

  cy.get('button[aria-label="Open Chat"]')
    .should('be.visible')
    .click()

  cy.get('.rcb-chat-header span')
    .should('be.visible')
    .and('have.text', 'Sensei')
})

Cypress.Commands.add('checkMessage', (expectedMessage, timeout = 4000) => {
  cy.contains('.rcb-bot-message', expectedMessage, { timeout: timeout })
    .should('be.visible')
})

Cypress.Commands.add('optionSelect', (option) => {
  cy.contains('.rcb-options', option)
    .click()
})

Cypress.Commands.add('sendMessage', (message) => {

  cy.get('textarea[placeholder^="Escreva sua mensagem"]')
    .type(message)

  cy.get('.rcb-send-button').click()

})