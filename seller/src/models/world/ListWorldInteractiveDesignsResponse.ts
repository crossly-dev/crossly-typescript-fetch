import { exists } from '../../runtime.ts';
import { ListWorldInteractiveDesignsItem, ListWorldInteractiveDesignsItemFromJSON, ListWorldInteractiveDesignsItemToJSON } from './ListWorldInteractiveDesignsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldInteractiveDesignsResponse {
	/** The rows. */
	data: Array<ListWorldInteractiveDesignsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldInteractiveDesignsResponseFromJSON(json: any): ListWorldInteractiveDesignsResponse {
	return ListWorldInteractiveDesignsResponseFromJSONTyped(json, false);
}
export function ListWorldInteractiveDesignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveDesignsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldInteractiveDesignsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldInteractiveDesignsResponseToJSON(value?: ListWorldInteractiveDesignsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldInteractiveDesignsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
