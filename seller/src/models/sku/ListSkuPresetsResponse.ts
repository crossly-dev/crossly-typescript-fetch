import { exists } from '../../runtime.ts';
import { ListSkuPresetsItem, ListSkuPresetsItemFromJSON, ListSkuPresetsItemToJSON } from './ListSkuPresetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSkuPresetsResponse {
	/** The rows. */
	data: Array<ListSkuPresetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSkuPresetsResponseFromJSON(json: any): ListSkuPresetsResponse {
	return ListSkuPresetsResponseFromJSONTyped(json, false);
}
export function ListSkuPresetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSkuPresetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSkuPresetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSkuPresetsResponseToJSON(value?: ListSkuPresetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSkuPresetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
