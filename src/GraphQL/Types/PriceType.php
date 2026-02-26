<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\TypeRegistry;

class PriceType
{
    public static function build(TypeRegistry $registry): ObjectType
    {
        return new ObjectType([
            'name' => 'Price',
            'fields' => fn () => [
                'amount' => ['type' => Type::nonNull(Type::float())],
                'currency' => [
                    'type' => Type::nonNull($registry->currency()),
                    'resolve' => fn ($price) => [
                        'label' => $price['currency_label'] ?? $price['currency']['label'] ?? 'USD',
                        'symbol' => $price['currency_symbol'] ?? $price['currency']['symbol'] ?? '$',
                    ],
                ],
            ],
        ]);
    }
}
