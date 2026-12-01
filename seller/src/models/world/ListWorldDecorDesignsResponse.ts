import { exists } from '../../runtime.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldDecorDesignsResponse {
	/** The rows. */
	data: Array<{ [key: string]: any; }>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldDecorDesignsResponseFromJSON(json: any): ListWorldDecorDesignsResponse {
	return ListWorldDecorDesignsResponseFromJSONTyped(json, false);
}
export function ListWorldDecorDesignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorDesignsResponse {
	if (json == null) return json;
	return {
		'data': json['data'],
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldDecorDesignsResponseToJSON(value?: ListWorldDecorDesignsResponse | null): any {
	if (value == null) return value;
	return {
		'data': value.data,
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
