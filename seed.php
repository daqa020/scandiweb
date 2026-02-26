<?php

declare(strict_types=1);

/**
 * Seed script: reads data.json and populates the MySQL database.
 * Usage: php seed.php [path/to/data.json]
 */

require_once __DIR__ . '/vendor/autoload.php';

use App\Database\Connection;

$jsonPath = $argv[1] ?? __DIR__ . '/data.json';

if (!file_exists($jsonPath)) {
    echo "Error: data.json not found at {$jsonPath}\n";
    echo "Usage: php seed.php [path/to/data.json]\n";
    exit(1);
}

$jsonData = json_decode(file_get_contents($jsonPath), true);

if ($jsonData === null) {
    echo "Error: Invalid JSON in {$jsonPath}\n";
    exit(1);
}

$data = $jsonData['data'];
$pdo = Connection::getInstance()->getPdo();

// Clear existing data
$pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
$pdo->exec('TRUNCATE TABLE order_item_attributes');
$pdo->exec('TRUNCATE TABLE order_items');
$pdo->exec('TRUNCATE TABLE orders');
$pdo->exec('TRUNCATE TABLE attribute_items');
$pdo->exec('TRUNCATE TABLE attribute_sets');
$pdo->exec('TRUNCATE TABLE prices');
$pdo->exec('TRUNCATE TABLE product_galleries');
$pdo->exec('TRUNCATE TABLE products');
$pdo->exec('TRUNCATE TABLE categories');
$pdo->exec('SET FOREIGN_KEY_CHECKS = 1');

echo "Seeding categories...\n";

// Insert categories
$stmtCat = $pdo->prepare('INSERT INTO categories (name) VALUES (:name)');
foreach ($data['categories'] as $category) {
    $stmtCat->execute(['name' => $category['name']]);
}
echo "  Inserted " . count($data['categories']) . " categories.\n";

echo "Seeding products...\n";

$stmtProduct = $pdo->prepare(
    'INSERT INTO products (id, name, in_stock, description, category_name, brand)
     VALUES (:id, :name, :in_stock, :description, :category_name, :brand)'
);

$stmtGallery = $pdo->prepare(
    'INSERT INTO product_galleries (product_id, image_url, position)
     VALUES (:product_id, :image_url, :position)'
);

$stmtAttrSet = $pdo->prepare(
    'INSERT INTO attribute_sets (product_id, attribute_id, name, type)
     VALUES (:product_id, :attribute_id, :name, :type)'
);

$stmtAttrItem = $pdo->prepare(
    'INSERT INTO attribute_items (attribute_set_id, display_value, value, item_id)
     VALUES (:attribute_set_id, :display_value, :value, :item_id)'
);

$stmtPrice = $pdo->prepare(
    'INSERT INTO prices (product_id, amount, currency_label, currency_symbol)
     VALUES (:product_id, :amount, :currency_label, :currency_symbol)'
);

foreach ($data['products'] as $product) {
    // Insert product
    $stmtProduct->execute([
        'id' => $product['id'],
        'name' => $product['name'],
        'in_stock' => $product['inStock'] ? 1 : 0,
        'description' => $product['description'],
        'category_name' => $product['category'],
        'brand' => $product['brand'] ?? null,
    ]);

    // Insert gallery images
    foreach ($product['gallery'] as $position => $imageUrl) {
        $stmtGallery->execute([
            'product_id' => $product['id'],
            'image_url' => $imageUrl,
            'position' => $position,
        ]);
    }

    // Insert attributes
    foreach ($product['attributes'] as $attrSet) {
        $stmtAttrSet->execute([
            'product_id' => $product['id'],
            'attribute_id' => $attrSet['id'],
            'name' => $attrSet['name'],
            'type' => $attrSet['type'],
        ]);

        $attrSetId = (int) $pdo->lastInsertId();

        foreach ($attrSet['items'] as $item) {
            $stmtAttrItem->execute([
                'attribute_set_id' => $attrSetId,
                'display_value' => $item['displayValue'],
                'value' => $item['value'],
                'item_id' => $item['id'],
            ]);
        }
    }

    // Insert prices
    foreach ($product['prices'] as $price) {
        $stmtPrice->execute([
            'product_id' => $product['id'],
            'amount' => $price['amount'],
            'currency_label' => $price['currency']['label'],
            'currency_symbol' => $price['currency']['symbol'],
        ]);
    }

    echo "  Inserted product: {$product['name']}\n";
}

echo "\nSeeding complete! " . count($data['products']) . " products inserted.\n";
