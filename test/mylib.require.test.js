const { expect } = require("chai"); // käytetään expect
const mylib = require("../mylib");

// aloitus- ja lopetusfunktiot
describe("mylib unit tests", () => {
  before(() => {
    console.log("Testaus alkaa");
  });

  after(() => {
    console.log("Testaus päättyy");
  });

  describe("add()", () => {
    it("should add two numbers", () => {
      expect(mylib.add(2, 3)).to.equal(5);
    });
  });

  describe("subtract()", () => {
    it("should subtract two numbers", () => {
      expect(mylib.subtract(5, 3)).to.equal(2);
    });
  });

  describe("multiply()", () => {
    it("should multiply two numbers", () => {
      expect(mylib.multiply(4, 3)).to.equal(12);
    });
  });

  describe("divide()", () => {
    it("should divide two numbers", () => {
      expect(mylib.divide(10, 2)).to.equal(5);
    });

    it("should throw error when dividing by zero", () => {
      expect(() => mylib.divide(10, 0)).to.throw(Error);
    });
  });
});
