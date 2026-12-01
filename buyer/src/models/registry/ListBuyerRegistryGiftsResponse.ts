import { exists } from '../../runtime.ts';
import { ListBuyerRegistryGiftsItem, ListBuyerRegistryGiftsItemFromJSON, ListBuyerRegistryGiftsItemToJSON } from './ListBuyerRegistryGiftsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerRegistryGiftsResponse {
	/** The rows. */
	data: Array<ListBuyerRegistryGiftsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerRegistryGiftsResponseFromJSON(json: any): ListBuyerRegistryGiftsResponse {
	return ListBuyerRegistryGiftsResponseFromJSONTyped(json, false);
}
export function ListBuyerRegistryGiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistryGiftsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerRegistryGiftsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerRegistryGiftsResponseToJSON(value?: ListBuyerRegistryGiftsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerRegistryGiftsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
