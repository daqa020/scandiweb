<?php

declare(strict_types=1);

namespace App\GraphQL\Resolvers;

use App\Models\Product\AbstractProduct;
use App\Models\Product\ClothesProduct;
use App\Models\Product\TechProduct;

class ProductResolver
{
    /**
     * Resolve products by category.
     *
     * @return array<int, array<string, mixed>>
     */
    public function resolveByCategory(?string $category = null): array
    {
        // Use any concrete product subclass to access the DB query
        $model = new TechProduct();
        return $model->findByCategory($category);
    }

    /**
     * Resolve a single product by ID.
     *
     * @return array<string, mixed>|null
     */
    public function resolveById(string $id): ?array
    {
        $model = new TechProduct();
        return $model->findById($id);
    }
}
