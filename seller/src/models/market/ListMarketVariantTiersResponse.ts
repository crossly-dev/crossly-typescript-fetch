import { exists } from '../../runtime.ts';
import { ListMarketVariantTiersItem, ListMarketVariantTiersItemFromJSON, ListMarketVariantTiersItemToJSON } from './ListMarketVariantTiersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketVariantTiersResponse {
	/** The rows. */
	data: Array<ListMarketVariantTiersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketVariantTiersResponseFromJSON(json: any): ListMarketVariantTiersResponse {
	return ListMarketVariantTiersResponseFromJSONTyped(json, false);
}
export function ListMarketVariantTiersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketVariantTiersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketVariantTiersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketVariantTiersResponseToJSON(value?: ListMarketVariantTiersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketVariantTiersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
