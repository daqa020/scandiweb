<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\TypeRegistry;
use App\GraphQL\Resolvers\AttributeResolver;

class ProductType
{
    public static function build(TypeRegistry $registry): ObjectType
    {
        return new ObjectType([
            'name' => 'Product',
            'fields' => fn () => [
                'id' => ['type' => Type::nonNull(Type::string())],
                'name' => ['type' => Type::nonNull(Type::string())],
                'inStock' => [
                    'type' => Type::nonNull(Type::boolean()),
                    'resolve' => fn ($product) => (bool) ($product['in_stock'] ?? $product['inStock'] ?? false),
                ],
                'gallery' => [
                    'type' => Type::listOf(Type::string()),
                    'resolve' => function ($product) {
                        if (isset($product['gallery'])) {
                            return $product['gallery'];
                        }
                        $resolver = new AttributeResolver();
                        return $resolver->resolveGallery($product['id']);
                    },
                ],
                'description' => ['type' => Type::string()],
                'category' => [
                    'type' => Type::nonNull(Type::string()),
                    'resolve' => fn ($product) => $product['category_name'] ?? $product['category'] ?? '',
                ],
                'brand' => ['type' => Type::string()],
                'attributes' => [
                    'type' => Type::listOf($registry->attributeSet()),
                    'resolve' => function ($product) {
                        $resolver = new AttributeResolver();
                        return $resolver->resolveForProduct($product['id']);
                    },
                ],
                'prices' => [
                    'type' => Type::listOf($registry->price()),
                    'resolve' => function ($product) {
                        if (isset($product['prices'])) {
                            return $product['prices'];
                        }
                        $resolver = new AttributeResolver();
                        return $resolver->resolvePrices($product['id']);
                    },
                ],
            ],
        ]);
    }
}
