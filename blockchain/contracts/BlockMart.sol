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
        string name;
        string description;
        string image;
        uint256 price;
        uint256 stock;
        bool isActive;
        uint256 createdAt;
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

    mapping(address => uint256[]) public buyerOrders;
    mapping(address => uint256[]) public sellerOrders;

    // NEW
    mapping(address => uint256[]) public sellerProducts;

    event ProductListed(
        uint256 indexed productId,
        address indexed seller,
        string name,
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

    function listProduct(
        string memory _name,
        string memory _description,
        string memory _image,
        uint256 _price,
        uint256 _stock
    ) public {
        require(bytes(_name).length > 0, "Product name required");
        require(_price > 0, "Price must be greater than zero");
        require(_stock > 0, "Stock must be greater than zero");

        productCount++;

        products[productCount] = Product({
            id: productCount,
            seller: msg.sender,
            name: _name,
            description: _description,
            image: _image,
            price: _price,
            stock: _stock,
            isActive: true,
            createdAt: block.timestamp
        });

        // NEW
        sellerProducts[msg.sender].push(productCount);

        emit ProductListed(productCount, msg.sender, _name, _price, _stock);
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

        buyerOrders[msg.sender].push(orderCount);
        sellerOrders[product.seller].push(orderCount);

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

    // =========================
    // PRODUCT MANAGEMENT
    // =========================

    function updateProduct(
        uint256 _productId,
        string memory _name,
        string memory _description,
        string memory _image,
        uint256 _price,
        uint256 _stock
    ) public {
        require(
            _productId > 0 && _productId <= productCount,
            "Invalid product"
        );

        Product storage product = products[_productId];

        require(product.seller == msg.sender, "Only seller");

        require(bytes(_name).length > 0, "Product name required");

        require(_price > 0, "Invalid price");

        require(_stock > 0, "Invalid stock");

        product.name = _name;
        product.description = _description;
        product.image = _image;
        product.price = _price;
        product.stock = _stock;
    }

    function toggleProductStatus(uint256 _productId) public {
        require(
            _productId > 0 && _productId <= productCount,
            "Invalid product"
        );

        Product storage product = products[_productId];

        require(product.seller == msg.sender, "Only seller");

        product.isActive = !product.isActive;
    }

    function increaseStock(uint256 _productId, uint256 _quantity) public {
        require(
            _productId > 0 && _productId <= productCount,
            "Invalid product"
        );

        require(_quantity > 0, "Invalid quantity");

        Product storage product = products[_productId];

        require(product.seller == msg.sender, "Only seller");

        product.stock += _quantity;
    }
    // =========================
    // VIEW FUNCTIONS
    // =========================

    function getProduct(
        uint256 _productId
    ) public view returns (Product memory) {
        require(
            _productId > 0 && _productId <= productCount,
            "Invalid product"
        );

        return products[_productId];
    }

    function getOrder(uint256 _orderId) public view returns (Order memory) {
        require(_orderId > 0 && _orderId <= orderCount, "Invalid order");

        return orders[_orderId];
    }

    function getBuyerOrders(
        address _buyer
    ) public view returns (uint256[] memory) {
        return buyerOrders[_buyer];
    }

    function getSellerOrders(
        address _seller
    ) public view returns (uint256[] memory) {
        return sellerOrders[_seller];
    }

    // NEW
    function getSellerProducts(
        address _seller
    ) public view returns (uint256[] memory) {
        return sellerProducts[_seller];
    }

    function getAllProducts() public view returns (Product[] memory) {
        Product[] memory allProducts = new Product[](productCount);

        for (uint256 i = 1; i <= productCount; i++) {
            allProducts[i - 1] = products[i];
        }

        return allProducts;
    }
}
