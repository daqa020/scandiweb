<?php

declare(strict_types=1);

namespace App\Models;

class Category extends AbstractModel
{
    protected function getTableName(): string
    {
        return 'categories';
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function findAll(): array
    {
        $stmt = $this->pdo->query("SELECT * FROM categories ORDER BY id ASC");
        return $stmt->fetchAll();
    }
}
