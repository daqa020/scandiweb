<?php

declare(strict_types=1);

namespace App\GraphQL;

use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Definition\InputObjectType;
use GraphQL\Type\Definition\Type;
use App\GraphQL\Types\CategoryType;
use App\GraphQL\Types\ProductType;
use App\GraphQL\Types\AttributeSetType;
use App\GraphQL\Types\AttributeType;
use App\GraphQL\Types\PriceType;
use App\GraphQL\Types\CurrencyType;
use App\GraphQL\Types\QueryType;
use App\GraphQL\Types\MutationType;

/**
 * Lazy-loading singleton registry for all GraphQL types.
 * Prevents circular reference issues.
 */
class TypeRegistry
{
    private static ?TypeRegistry $instance = null;

    private ?ObjectType $categoryType = null;
    private ?ObjectType $productType = null;
    private ?ObjectType $attributeSetType = null;
    private ?ObjectType $attributeType = null;
    private ?ObjectType $priceType = null;
    private ?ObjectType $currencyType = null;
    private ?ObjectType $queryType = null;
    private ?ObjectType $mutationType = null;
    private ?InputObjectType $orderItemInputType = null;
    private ?InputObjectType $selectedAttributeInputType = null;

    private function __construct()
    {
    }

    public static function getInstance(): self
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function category(): ObjectType
    {
        if ($this->categoryType === null) {
            $this->categoryType = CategoryType::build();
        }
        return $this->categoryType;
    }

    public function product(): ObjectType
    {
        if ($this->productType === null) {
            $this->productType = ProductType::build($this);
        }
        return $this->productType;
    }

    public function attributeSet(): ObjectType
    {
        if ($this->attributeSetType === null) {
            $this->attributeSetType = AttributeSetType::build($this);
        }
        return $this->attributeSetType;
    }

    public function attribute(): ObjectType
    {
        if ($this->attributeType === null) {
            $this->attributeType = AttributeType::build();
        }
        return $this->attributeType;
    }

    public function price(): ObjectType
    {
        if ($this->priceType === null) {
            $this->priceType = PriceType::build($this);
        }
        return $this->priceType;
    }

    public function currency(): ObjectType
    {
        if ($this->currencyType === null) {
            $this->currencyType = CurrencyType::build();
        }
        return $this->currencyType;
    }

    public function query(): ObjectType
    {
        if ($this->queryType === null) {
            $this->queryType = QueryType::build($this);
        }
        return $this->queryType;
    }

    public function mutation(): ObjectType
    {
        if ($this->mutationType === null) {
            $this->mutationType = MutationType::build($this);
        }
        return $this->mutationType;
    }

    public function orderItemInput(): InputObjectType
    {
        if ($this->orderItemInputType === null) {
            $this->orderItemInputType = new InputObjectType([
                'name' => 'OrderItemInput',
                'fields' => [
                    'productId' => ['type' => Type::nonNull(Type::string())],
                    'quantity' => ['type' => Type::nonNull(Type::int())],
                    'selectedAttributes' => [
                        'type' => Type::listOf($this->selectedAttributeInput()),
                    ],
                ],
            ]);
        }
        return $this->orderItemInputType;
    }

    public function selectedAttributeInput(): InputObjectType
    {
        if ($this->selectedAttributeInputType === null) {
            $this->selectedAttributeInputType = new InputObjectType([
                'name' => 'SelectedAttributeInput',
                'fields' => [
                    'attributeSetId' => ['type' => Type::nonNull(Type::string())],
                    'attributeItemValue' => ['type' => Type::nonNull(Type::string())],
                ],
            ]);
        }
        return $this->selectedAttributeInputType;
    }
}
