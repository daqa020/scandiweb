<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\TypeRegistry;
use App\GraphQL\Resolvers\CategoryResolver;
use App\GraphQL\Resolvers\ProductResolver;

class QueryType
{
    public static function build(TypeRegistry $registry): ObjectType
    {
        return new ObjectType([
            'name' => 'Query',
            'fields' => fn () => [
                'categories' => [
                    'type' => Type::listOf($registry->category()),
                    'resolve' => function () {
                        $resolver = new CategoryResolver();
                        return $resolver->resolveAll();
                    },
                ],
                'products' => [
                    'type' => Type::listOf($registry->product()),
                    'args' => [
                        'category' => ['type' => Type::string()],
                    ],
                    'resolve' => function ($root, array $args) {
                        $resolver = new ProductResolver();
                        return $resolver->resolveByCategory($args['category'] ?? null);
                    },
                ],
                'product' => [
                    'type' => $registry->product(),
                    'args' => [
                        'id' => ['type' => Type::nonNull(Type::string())],
                    ],
                    'resolve' => function ($root, array $args) {
                        $resolver = new ProductResolver();
                        return $resolver->resolveById($args['id']);
                    },
                ],
            ],
        ]);
    }
}
