import { exists } from '../../runtime.ts';
import { ListVaultMarketWorldMarketOpenItem, ListVaultMarketWorldMarketOpenItemFromJSON, ListVaultMarketWorldMarketOpenItemToJSON } from './ListVaultMarketWorldMarketOpenItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketWorldMarketOpenResponse {
	/** The rows. */
	data: Array<ListVaultMarketWorldMarketOpenItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketWorldMarketOpenResponseFromJSON(json: any): ListVaultMarketWorldMarketOpenResponse {
	return ListVaultMarketWorldMarketOpenResponseFromJSONTyped(json, false);
}
export function ListVaultMarketWorldMarketOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldMarketOpenResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketWorldMarketOpenItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketWorldMarketOpenResponseToJSON(value?: ListVaultMarketWorldMarketOpenResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketWorldMarketOpenItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
