import { exists } from '../../runtime.ts';
import { ListVaultMarketSupplyEligibilityItem, ListVaultMarketSupplyEligibilityItemFromJSON, ListVaultMarketSupplyEligibilityItemToJSON } from './ListVaultMarketSupplyEligibilityItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketSupplyEligibilityResponse {
	/** The rows. */
	data: Array<ListVaultMarketSupplyEligibilityItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketSupplyEligibilityResponseFromJSON(json: any): ListVaultMarketSupplyEligibilityResponse {
	return ListVaultMarketSupplyEligibilityResponseFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyEligibilityResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketSupplyEligibilityItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketSupplyEligibilityResponseToJSON(value?: ListVaultMarketSupplyEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketSupplyEligibilityItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
