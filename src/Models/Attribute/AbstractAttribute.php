<?php

declare(strict_types=1);

namespace App\Models\Attribute;

use App\Database\Connection;
use PDO;

abstract class AbstractAttribute
{
    protected PDO $pdo;

    public function __construct()
    {
        $this->pdo = Connection::getInstance()->getPdo();
    }

    abstract public function getType(): string;

    /**
     * Factory method: creates the correct attribute subclass based on type.
     *
     * @param array<string, mixed> $data
     */
    public static function create(array $data): self
    {
        $typeMap = [
            'text' => TextAttribute::class,
            'swatch' => SwatchAttribute::class,
        ];

        $type = $data['type'] ?? 'text';
        $className = $typeMap[$type] ?? TextAttribute::class;

        return new $className();
    }

    /**
     * Get attribute sets for a product.
     *
     * @return array<int, array<string, mixed>>
     */
    public function getAttributeSetsForProduct(string $productId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT id, attribute_id, name, type
             FROM attribute_sets
             WHERE product_id = :product_id"
        );
        $stmt->execute(['product_id' => $productId]);
        return $stmt->fetchAll();
    }

    /**
     * Get attribute items for an attribute set.
     *
     * @return array<int, array<string, mixed>>
     */
    public function getItemsForAttributeSet(int $attributeSetId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT item_id as id, display_value as displayValue, value
             FROM attribute_items
             WHERE attribute_set_id = :attribute_set_id"
        );
        $stmt->execute(['attribute_set_id' => $attributeSetId]);
        return $stmt->fetchAll();
    }
}
