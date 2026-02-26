<?php

declare(strict_types=1);

namespace App\GraphQL\Resolvers;

use App\Models\Attribute\AbstractAttribute;
use App\Models\Attribute\TextAttribute;
use App\Database\Connection;
use PDO;

class AttributeResolver
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Connection::getInstance()->getPdo();
    }

    /**
     * Resolve attribute sets for a product, using polymorphism.
     *
     * @return array<int, array<string, mixed>>
     */
    public function resolveForProduct(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT id, attribute_id, name, type
             FROM attribute_sets
             WHERE product_id = :product_id"
        );
        $stmt->execute(['product_id' => $productId]);
        $sets = $stmt->fetchAll();

        $result = [];
        foreach ($sets as $set) {
            // Use factory to create the correct attribute type
            $attribute = AbstractAttribute::create($set);

            $items = $attribute->getItemsForAttributeSet((int) $set['id']);

            $result[] = [
                'id' => $set['id'],
                'attribute_id' => $set['attribute_id'],
                'name' => $set['name'],
                'type' => $attribute->getType(),
                'items' => $items,
            ];
        }

        return $result;
    }

    /**
     * Resolve items for an attribute set.
     *
     * @return array<int, array<string, mixed>>
     */
    public function resolveItems(int $attributeSetId): array
    {
        $attr = new TextAttribute();
        return $attr->getItemsForAttributeSet($attributeSetId);
    }

    /**
     * Resolve gallery images for a product.
     *
     * @return array<int, string>
     */
    public function resolveGallery(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT image_url FROM product_galleries
             WHERE product_id = :product_id
             ORDER BY position ASC"
        );
        $stmt->execute(['product_id' => $productId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    /**
     * Resolve prices for a product.
     *
     * @return array<int, array<string, mixed>>
     */
    public function resolvePrices(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT amount, currency_label, currency_symbol
             FROM prices WHERE product_id = :product_id"
        );
        $stmt->execute(['product_id' => $productId]);
        return $stmt->fetchAll();
    }
}
