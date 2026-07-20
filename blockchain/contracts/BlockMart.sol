// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract BlockMart {
    enum OrderStatus {
        Created,
        Paid,
        Shipped,
        Delivered,
        Completed,
        Disputed,
        Refunded
    }

    struct Product {
        uint256 id;
        address seller;
        uint256 price;
        uint256 stock;
        bool isActive;
    }

    struct Order {
        uint256 id;
        uint256 productId;
        address buyer;
        address seller;
        uint256 quantity;
        uint256 totalPrice;
        OrderStatus status;
        bool paymentReleased;
    }

    uint256 public productCount;
    uint256 public orderCount;

    mapping(uint256 => Product) public products;
    mapping(uint256 => Order) public orders;

    event ProductListed(
        uint256 indexed productId,
        address indexed seller,
        uint256 price,
        uint256 stock
    );

    event ProductPurchased(
        uint256 indexed orderId,
        uint256 indexed productId,
        address indexed buyer,
        uint256 quantity,
        uint256 totalPrice
    );

    event ProductShipped(uint256 indexed orderId);

    event OrderCompleted(uint256 indexed orderId);

    function listProduct(uint256 _price, uint256 _stock) public {
        require(_price > 0, "Price must be greater than zero");
        require(_stock > 0, "Stock must be greater than zero");

        productCount++;

        products[productCount] = Product({
            id: productCount,
            seller: msg.sender,
            price: _price,
            stock: _stock,
            isActive: true
        });

        emit ProductListed(productCount, msg.sender, _price, _stock);
    }

    function buyProduct(uint256 _productId, uint256 _quantity) public payable {
        require(
            _productId > 0 && _productId <= productCount,
            "Invalid product"
        );

        require(_quantity > 0, "Invalid quantity");

        Product storage product = products[_productId];

        require(product.isActive, "Inactive product");
        require(product.stock >= _quantity, "Insufficient stock");
        require(product.seller != msg.sender, "Cannot buy own product");

        uint256 totalPrice = product.price * _quantity;

        require(msg.value == totalPrice, "Incorrect payment");

        product.stock -= _quantity;

        orderCount++;

        orders[orderCount] = Order({
            id: orderCount,
            productId: _productId,
            buyer: msg.sender,
            seller: product.seller,
            quantity: _quantity,
            totalPrice: totalPrice,
            status: OrderStatus.Paid,
            paymentReleased: false
        });

        emit ProductPurchased(
            orderCount,
            _productId,
            msg.sender,
            _quantity,
            totalPrice
        );
    }

    function markShipped(uint256 _orderId) public {
        require(_orderId > 0 && _orderId <= orderCount, "Invalid order");

        Order storage order = orders[_orderId];

        require(msg.sender == order.seller, "Only seller");

        require(order.status == OrderStatus.Paid, "Order not paid");

        order.status = OrderStatus.Shipped;

        emit ProductShipped(_orderId);
    }

    function confirmDelivery(uint256 _orderId) public {
        require(_orderId > 0 && _orderId <= orderCount, "Invalid order");

        Order storage order = orders[_orderId];

        require(msg.sender == order.buyer, "Only buyer");

        require(order.status == OrderStatus.Shipped, "Order not shipped");

        require(!order.paymentReleased, "Already released");

        order.status = OrderStatus.Completed;
        order.paymentReleased = true;

        (bool success, ) = payable(order.seller).call{value: order.totalPrice}(
            ""
        );

        require(success, "Payment failed");

        emit OrderCompleted(_orderId);
    }
}
