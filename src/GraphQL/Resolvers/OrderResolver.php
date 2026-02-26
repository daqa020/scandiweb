<?php

declare(strict_types=1);

namespace App\GraphQL\Resolvers;

use App\Models\Order;

class OrderResolver
{
    private Order $model;

    public function __construct()
    {
        $this->model = new Order();
    }

    /**
     * Create an order from cart items.
     *
     * @param array<int, array<string, mixed>> $items
     * @return array<string, mixed>
     */
    public function createOrder(array $items): array
    {
        return $this->model->createOrder($items);
    }
}
