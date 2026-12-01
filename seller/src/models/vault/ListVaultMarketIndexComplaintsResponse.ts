import { exists } from '../../runtime.ts';
import { ListVaultMarketIndexComplaintsItem, ListVaultMarketIndexComplaintsItemFromJSON, ListVaultMarketIndexComplaintsItemToJSON } from './ListVaultMarketIndexComplaintsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketIndexComplaintsResponse {
	/** The rows. */
	data: Array<ListVaultMarketIndexComplaintsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketIndexComplaintsResponseFromJSON(json: any): ListVaultMarketIndexComplaintsResponse {
	return ListVaultMarketIndexComplaintsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketIndexComplaintsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexComplaintsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexComplaintsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketIndexComplaintsResponseToJSON(value?: ListVaultMarketIndexComplaintsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketIndexComplaintsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
