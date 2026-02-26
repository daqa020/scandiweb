<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;

class CurrencyType
{
    public static function build(): ObjectType
    {
        return new ObjectType([
            'name' => 'Currency',
            'fields' => [
                'label' => ['type' => Type::nonNull(Type::string())],
                'symbol' => ['type' => Type::nonNull(Type::string())],
            ],
        ]);
    }
}
