import { exists } from '../../runtime.ts';
import { ListMarketplaceAdsItem, ListMarketplaceAdsItemFromJSON, ListMarketplaceAdsItemToJSON } from './ListMarketplaceAdsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketplaceAdsResponse {
	/** The rows. */
	data: Array<ListMarketplaceAdsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketplaceAdsResponseFromJSON(json: any): ListMarketplaceAdsResponse {
	return ListMarketplaceAdsResponseFromJSONTyped(json, false);
}
export function ListMarketplaceAdsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketplaceAdsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketplaceAdsResponseToJSON(value?: ListMarketplaceAdsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketplaceAdsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
