<?php

declare(strict_types=1);

namespace App\GraphQL\Types;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\TypeRegistry;
use App\GraphQL\Resolvers\AttributeResolver;

class AttributeSetType
{
    public static function build(TypeRegistry $registry): ObjectType
    {
        return new ObjectType([
            'name' => 'AttributeSet',
            'fields' => fn () => [
                'id' => [
                    'type' => Type::nonNull(Type::string()),
                    'resolve' => fn ($attrSet) => $attrSet['attribute_id'] ?? $attrSet['id'] ?? '',
                ],
                'name' => ['type' => Type::nonNull(Type::string())],
                'type' => ['type' => Type::nonNull(Type::string())],
                'items' => [
                    'type' => Type::listOf($registry->attribute()),
                    'resolve' => function ($attrSet) {
                        if (isset($attrSet['items'])) {
                            return $attrSet['items'];
                        }
                        $resolver = new AttributeResolver();
                        return $resolver->resolveItems((int) $attrSet['id']);
                    },
                ],
            ],
        ]);
    }
}
