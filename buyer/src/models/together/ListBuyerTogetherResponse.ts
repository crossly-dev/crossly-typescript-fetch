import { exists } from '../../runtime.ts';
import { ListBuyerTogetherItem, ListBuyerTogetherItemFromJSON, ListBuyerTogetherItemToJSON } from './ListBuyerTogetherItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerTogetherResponse {
	/** The rows. */
	data: Array<ListBuyerTogetherItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerTogetherResponseFromJSON(json: any): ListBuyerTogetherResponse {
	return ListBuyerTogetherResponseFromJSONTyped(json, false);
}
export function ListBuyerTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTogetherResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerTogetherItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerTogetherResponseToJSON(value?: ListBuyerTogetherResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerTogetherItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
