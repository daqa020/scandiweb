<?php

declare(strict_types=1);

namespace App\GraphQL\Resolvers;

use App\Models\Category;

class CategoryResolver
{
    private Category $model;

    public function __construct()
    {
        $this->model = new Category();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function resolveAll(): array
    {
        return $this->model->findAll();
    }
}
