/// <reference types="cypress"/>

describe(' task1 - DEMO WEB SHOP', ()=> {
  it('test selectors', () => {
    cy.visit('https://demowebshop.tricentis.com/register')
    cy.get("a").first()
    cy.get(".header-links li").eq(1)
    cy.get("#small-searchterms")
    cy.contains(".page-title","Register")
    cy.get("[type=radio]").first()
    cy.get(".inputs").eq(3).find("label")
    cy.get(".inactive ").eq(6)
    cy.get(".block-manufacturer-navigation").children().contains('Manufacturers')
    cy.get("[name='register-button']")
    cy.get("div").filter(".buttons").children().first()
    cy.get("h3").eq(2)
    cy.get("li a[href='/contactus']")

  })
})