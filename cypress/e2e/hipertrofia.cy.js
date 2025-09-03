describe("Tela de login", () => {
    beforeEach(() => {
        cy.visit("https://www.hipertrofia.org/forum/")
    })

    it("Login no hipertrofia.org com sucesso", () => {
        cy.get("#elUserSignIn").click()
        cy.get("#login_popup_email").type("marcela-barreira@tuamaeaquelaursa.com")
        cy.get("#login_popup_password").type("~9E;E9=+U;$g_r3")

        cy.contains('button[name="_processLogin"]', 'Entrar').click()
        cy.url().should("include", "?_fromLogin=1")
    })
   

})