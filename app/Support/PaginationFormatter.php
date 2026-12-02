<?php

namespace App\Support;

use Illuminate\Pagination\LengthAwarePaginator;

class PaginationFormatter
{
    public static function resourceFormat(
        LengthAwarePaginator $paginator,
        $items = null,
    ) {
        return [
            "data" => $items ?? $paginator->items(),
            "links" => [
                "first" => $paginator->url(1),
                "last" => $paginator->url($paginator->lastPage()),
                "prev" => $paginator->previousPageUrl(),
                "next" => $paginator->nextPageUrl(),
            ],
            "meta" => [
                "current_page" => $paginator->currentPage(),
                "from" => $paginator->firstItem(),
                "last_page" => $paginator->lastPage(),
                "links" => $paginator->linkCollection()->toArray(),
                "path" => $paginator->path(),
                "per_page" => $paginator->perPage(),
                "to" => $paginator->lastItem(),
                "total" => $paginator->total(),
            ],
        ];
    }
}
