import { exists } from '../../runtime.ts';
import { ListWorldStreaksItem, ListWorldStreaksItemFromJSON, ListWorldStreaksItemToJSON } from './ListWorldStreaksItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldStreaksResponse {
	/** The rows. */
	data: Array<ListWorldStreaksItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldStreaksResponseFromJSON(json: any): ListWorldStreaksResponse {
	return ListWorldStreaksResponseFromJSONTyped(json, false);
}
export function ListWorldStreaksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStreaksResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldStreaksItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldStreaksResponseToJSON(value?: ListWorldStreaksResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldStreaksItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
