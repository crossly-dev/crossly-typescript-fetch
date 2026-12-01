/** Present only when the endpoint pages. Absent — not null — when it returns everything. */
export interface Pagination {
	/** 1-indexed page number. */
	page: number;
	/** Rows per page. */
	limit: number;
	/** Total matching rows, when the endpoint counts them. */
	total?: number;
	/** Derived from total and limit. */
	totalPages?: number;
	/** Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. */
	pages?: number;
}
export function PaginationFromJSON(json: any): Pagination {
	return PaginationFromJSONTyped(json, false);
}
export function PaginationFromJSONTyped(json: any, ignoreDiscriminator: boolean): Pagination {
	if (json == null) return json;
	return {
		'page': json['page'],
		'limit': json['limit'],
		'total': json['total'] ?? undefined,
		'totalPages': json['totalPages'] ?? undefined,
		'pages': json['pages'] ?? undefined,
	};
}
export function PaginationToJSON(value?: Pagination | null): any {
	if (value == null) return value;
	return {
		'page': value.page,
		'limit': value.limit,
		'total': value.total,
		'totalPages': value.totalPages,
		'pages': value.pages,
	};
}
