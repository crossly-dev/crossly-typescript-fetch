import { exists } from '../../runtime.ts';
import { ListVaultMarketSupplyDepositsItem, ListVaultMarketSupplyDepositsItemFromJSON, ListVaultMarketSupplyDepositsItemToJSON } from './ListVaultMarketSupplyDepositsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketSupplyDepositsResponse {
	/** The rows. */
	data: Array<ListVaultMarketSupplyDepositsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketSupplyDepositsResponseFromJSON(json: any): ListVaultMarketSupplyDepositsResponse {
	return ListVaultMarketSupplyDepositsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyDepositsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDepositsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketSupplyDepositsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketSupplyDepositsResponseToJSON(value?: ListVaultMarketSupplyDepositsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketSupplyDepositsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
