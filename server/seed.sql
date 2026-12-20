INSERT OR IGNORE INTO categories (id, name) VALUES
(1, 'Women Fashion'),
(2, 'Men Fashion'),
(3, 'Accessories');

INSERT OR IGNORE INTO products
(id, category_id, name, description, price, stock, image_url)
VALUES
(1, 1, 'Women Kurti', 'Stylish cotton kurti', 799, 20, ''),
(2, 1, 'Designer Saree', 'Beautiful designer saree', 1499, 15, ''),
(3, 1, 'Women Top', 'Casual fashion top', 499, 25, ''),
(4, 1, 'Women Jeans', 'Comfortable denim jeans', 999, 20, ''),
(5, 1, 'Handbag', 'Trendy ladies handbag', 899, 10, ''),
(6, 2, 'Men T-Shirt', 'Casual cotton T-shirt', 499, 30, ''),
(7, 2, 'Men Shirt', 'Formal stylish shirt', 899, 20, ''),
(8, 2, 'Men Jeans', 'Regular fit jeans', 1199, 15, ''),
(9, 2, 'Men Shoes', 'Comfortable casual shoes', 1499, 12, ''),
(10, 2, 'Men Jacket', 'Stylish winter jacket', 1999, 8, ''),
(11, 3, 'Watch', 'Classic wrist watch', 1299, 10, ''),
(12, 3, 'Sunglasses', 'Fashion sunglasses', 599, 20, ''),
(13, 3, 'Wallet', 'Premium wallet', 399, 25, ''),
(14, 3, 'Earrings', 'Beautiful fashion earrings', 299, 30, ''),
(15, 3, 'Necklace', 'Elegant fashion necklace', 699, 15, '');