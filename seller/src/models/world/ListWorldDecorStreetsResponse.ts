import { exists } from '../../runtime.ts';
import { ListWorldDecorStreetsItem, ListWorldDecorStreetsItemFromJSON, ListWorldDecorStreetsItemToJSON } from './ListWorldDecorStreetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldDecorStreetsResponse {
	/** The rows. */
	data: Array<ListWorldDecorStreetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldDecorStreetsResponseFromJSON(json: any): ListWorldDecorStreetsResponse {
	return ListWorldDecorStreetsResponseFromJSONTyped(json, false);
}
export function ListWorldDecorStreetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorStreetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldDecorStreetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldDecorStreetsResponseToJSON(value?: ListWorldDecorStreetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldDecorStreetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
