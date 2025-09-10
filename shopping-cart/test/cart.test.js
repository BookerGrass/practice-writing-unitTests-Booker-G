/*const { addItem, removeItem, getTotalItems } = require('../cart.js');


describe("addItems", addItem(){

    test("should return the cart with a new item name and quantity",
addItem(){
    expect(addItem(cart, "Bananas", 4)).toBe([ { item: 'Bananas', quantity: 4 } ]);
    });
    test("should return nothing if quantity is 0 or less",
addItem(){
    expect(addItem(cart, "Eggs", -1)).toBe([])
    });
});


addItem(cart, "Bananas", 4);
addItem(cart, "Milk", 1);
addItem(cart, "Eggs", -1);
addItem(cart, "Apples", 0);

removeItem(cart, "Bananas");
removeItem(cart, "Peppers");
removeItem(cart, "Milk");
*/

const { addItem, removeItem, getTotalItems } = require("../cart.js");

describe("Cart functions", () => {
    let cart;

    beforeEach(() => {
        cart = []; // reset cart before each test
    });

    test("addItem should add a new item", () => {
        addItem(cart, "Bananas", 4);
        expect(cart).toEqual([{ item: "Bananas", quantity: 4 }]);
    });

    test("addItem should ignore non-positive quantity", () => {
        addItem(cart, "Eggs", 0);
        addItem(cart, "Milk", -1)
        expect(cart).toEqual([]);
    });

    test("removeItem should remove item from cart", () => {
        addItem(cart, "Apples", 3);
        removeItem(cart, "Apples");
        expect(cart).toEqual([]);
    });

    test("removeItem should not remove item that is not in cart", () => {
        addItem(cart, "Bananas", 4);
        removeItem(cart, "Apples");
        expect(cart).toEqual([{ item: "Bananas", quantity: 4 }]);
    });

    test("removeItem should remove last item in cart", () => {
        addItem(cart, "Bananas", 4);
        removeItem(cart, "Bananas");
        expect(cart).toEqual([]);
    });

    test("getTotalItems should count quantities", () => {
        addItem(cart, "Bananas", 2);
        addItem(cart, "Eggs", 3);
        expect(getTotalItems(cart)).toBe(5);
    });

    test("getTotalItems should handle a empty cart", () => {
        expect(getTotalItems(cart)).toBe(0);
    });

    test("getTotalItems should count large quantities", () => {
        addItem(cart, "Bananas", 20000000000);
        addItem(cart, "Eggs", 908237459);
        expect(getTotalItems(cart)).toBe(20908237459);
    });

});
