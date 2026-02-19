import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrls : [Text];
    stockQuantity : Nat;
    category : Text;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Order = {
    id : Nat;
    customerId : Text;
    items : [CartItem];
    totalPrice : Nat;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  let products = Map.empty<Nat, Product>();
  let carts = Map.empty<Text, List.List<CartItem>>();
  let orders = Map.empty<Nat, Order>();
  var nextProductId = 0;
  var nextOrderId = 0;

  public shared ({ caller }) func addProduct(name : Text, description : Text, price : Nat, imageUrls : [Text], stockQuantity : Nat, category : Text) : async () {
    if (name == "" or description == "") {
      Runtime.trap("Name and description cannot be empty");
    };
    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
      imageUrls;
      stockQuantity;
      category;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  public query ({ caller }) func searchProducts(searchText : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.name.toLower().contains(#text(searchText.toLower())) or product.description.toLower().contains(#text(searchText.toLower()));
      }
    );
  };

  public query ({ caller }) func filterProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
  };

  public shared ({ caller }) func addToCart(customerId : Text, productId : Nat, quantity : Nat) : async () {
    if (quantity == 0) {
      Runtime.trap("Quantity must be at least 1");
    };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (product.stockQuantity < quantity) {
          Runtime.trap("Not enough stock available");
        };
        let cart = switch (carts.get(customerId)) {
          case (null) { List.empty<CartItem>() };
          case (?existingCart) { existingCart };
        };
        cart.add({ productId; quantity });
        carts.add(customerId, cart);
      };
    };
  };

  public query ({ caller }) func getCart(customerId : Text) : async [CartItem] {
    switch (carts.get(customerId)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func completeOrder(customerId : Text) : async () {
    let cart = switch (carts.get(customerId)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?items) { items.toArray() };
    };
    if (cart.size() == 0) { Runtime.trap("Cart is empty") };

    var totalPrice = 0;
    cart.forEach(
      func(item) {
        switch (products.get(item.productId)) {
          case (null) { Runtime.trap("Product not found") };
          case (?product) {
            if (product.stockQuantity < item.quantity) {
              Runtime.trap("Product not found or not enough quantity available: " # product.name);
            };
            totalPrice += (product.price * item.quantity);
          };
        };
      }
    );

    let order : Order = {
      id = nextOrderId;
      customerId;
      items = cart;
      totalPrice;
    };
    orders.add(nextOrderId, order);
    carts.remove(customerId);
    nextOrderId += 1;
  };

  public query ({ caller }) func getOrders(customerId : Text) : async [Order] {
    orders.values().toArray().filter(
      func(order) { Text.equal(order.customerId, customerId) }
    );
  };
};
