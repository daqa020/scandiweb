<?php

declare(strict_types=1);

namespace App\Models\Product;

use App\Models\AbstractModel;

abstract class AbstractProduct extends AbstractModel
{
    protected string $productId;
    protected string $name;
    protected bool $inStock;
    protected string $description;
    protected string $brand;

    protected function getTableName(): string
    {
        return 'products';
    }

    abstract public function getCategory(): string;

    /**
     * Factory method: creates the correct product subclass based on category.
     *
     * @param array<string, mixed> $data
     */
    public static function create(array $data): self
    {
        $categoryMap = [
            'clothes' => ClothesProduct::class,
            'tech' => TechProduct::class,
        ];

        $category = $data['category_name'] ?? 'tech';
        $className = $categoryMap[$category] ?? TechProduct::class;

        $product = new $className();
        $product->hydrate($data);

        return $product;
    }

    protected function hydrate(array $data): void
    {
        $this->productId = $data['id'];
        $this->name = $data['name'];
        $this->inStock = (bool) $data['in_stock'];
        $this->description = $data['description'] ?? '';
        $this->brand = $data['brand'] ?? '';
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'id' => $this->productId,
            'name' => $this->name,
            'inStock' => $this->inStock,
            'description' => $this->description,
            'category' => $this->getCategory(),
            'brand' => $this->brand,
        ];
    }

    /**
     * Find all products, optionally filtered by category.
     *
     * @return array<int, array<string, mixed>>
     */
    public function findByCategory(?string $category = null): array
    {
        if ($category === null || $category === '' || $category === 'all') {
            return $this->findAll();
        }

        $stmt = $this->pdo->prepare(
            "SELECT * FROM products WHERE category_name = :category"
        );
        $stmt->execute(['category' => $category]);
        return $stmt->fetchAll();
    }

    /**
     * Get gallery images for a product.
     *
     * @return array<int, string>
     */
    public function getGallery(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT image_url FROM product_galleries
             WHERE product_id = :product_id
             ORDER BY position ASC"
        );
        $stmt->execute(['product_id' => $productId]);
        return $stmt->fetchAll(\PDO::FETCH_COLUMN);
    }

    /**
     * Get prices for a product.
     *
     * @return array<int, array<string, mixed>>
     */
    public function getPrices(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT amount, currency_label, currency_symbol
             FROM prices WHERE product_id = :product_id"
        );
        $stmt->execute(['product_id' => $productId]);
        return $stmt->fetchAll();
    }
}
