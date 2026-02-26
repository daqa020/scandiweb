<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\TypeRegistry;
use App\GraphQL\Resolvers\OrderResolver;

class MutationType
{
    public static function build(TypeRegistry $registry): ObjectType
    {
        return new ObjectType([
            'name' => 'Mutation',
            'fields' => fn () => [
                'createOrder' => [
                    'type' => new ObjectType([
                        'name' => 'OrderResult',
                        'fields' => [
                            'id' => ['type' => Type::nonNull(Type::int())],
                            'total' => ['type' => Type::nonNull(Type::float())],
                        ],
                    ]),
                    'args' => [
                        'items' => [
                            'type' => Type::nonNull(
                                Type::listOf(
                                    Type::nonNull($registry->orderItemInput())
                                )
                            ),
                        ],
                    ],
                    'resolve' => function ($root, array $args) {
                        $resolver = new OrderResolver();
                        return $resolver->createOrder($args['items']);
                    },
                ],
            ],
        ]);
    }
}
