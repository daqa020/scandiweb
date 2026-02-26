<?php

declare(strict_types=1);

namespace App\Models;

class Order extends AbstractModel
{
    protected function getTableName(): string
    {
        return 'orders';
    }

    /**
     * Create order with items and their selected attributes.
     *
     * @param array<int, array{productId: string, quantity: int, selectedAttributes: array}> $items
     * @return array<string, mixed>
     */
    public function createOrder(array $items): array
    {
        $this->pdo->beginTransaction();

        try {
            // Calculate total
            $total = 0.0;
            foreach ($items as $item) {
                $stmt = $this->pdo->prepare(
                    "SELECT amount FROM prices WHERE product_id = :product_id LIMIT 1"
                );
                $stmt->execute(['product_id' => $item['productId']]);
                $price = $stmt->fetch();
                if ($price) {
                    $total += (float) $price['amount'] * (int) $item['quantity'];
                }
            }

            // Create order
            $stmt = $this->pdo->prepare(
                "INSERT INTO orders (total) VALUES (:total)"
            );
            $stmt->execute(['total' => $total]);
            $orderId = (int) $this->pdo->lastInsertId();

            // Create order items
            $stmtItem = $this->pdo->prepare(
                "INSERT INTO order_items (order_id, product_id, quantity)
                 VALUES (:order_id, :product_id, :quantity)"
            );

            $stmtAttr = $this->pdo->prepare(
                "INSERT INTO order_item_attributes (order_item_id, attribute_set_id, selected_value)
                 VALUES (:order_item_id, :attribute_set_id, :selected_value)"
            );

            foreach ($items as $item) {
                $stmtItem->execute([
                    'order_id' => $orderId,
                    'product_id' => $item['productId'],
                    'quantity' => $item['quantity'],
                ]);

                $orderItemId = (int) $this->pdo->lastInsertId();

                if (!empty($item['selectedAttributes'])) {
                    foreach ($item['selectedAttributes'] as $attr) {
                        $stmtAttr->execute([
                            'order_item_id' => $orderItemId,
                            'attribute_set_id' => $attr['attributeSetId'],
                            'selected_value' => $attr['attributeItemValue'],
                        ]);
                    }
                }
            }

            $this->pdo->commit();

            return [
                'id' => $orderId,
                'total' => $total,
            ];
        } catch (\Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }
    }
}
