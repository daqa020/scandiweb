<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;

class AttributeType
{
    public static function build(): ObjectType
    {
        return new ObjectType([
            'name' => 'Attribute',
            'fields' => [
                'id' => [
                    'type' => Type::nonNull(Type::string()),
                    'resolve' => fn ($item) => $item['id'] ?? $item['item_id'] ?? '',
                ],
                'displayValue' => [
                    'type' => Type::nonNull(Type::string()),
                    'resolve' => fn ($item) => $item['displayValue'] ?? $item['display_value'] ?? '',
                ],
                'value' => ['type' => Type::nonNull(Type::string())],
            ],
        ]);
    }
}
