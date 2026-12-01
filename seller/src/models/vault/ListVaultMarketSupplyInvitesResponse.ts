import { exists } from '../../runtime.ts';
import { ListVaultMarketSupplyInvitesItem, ListVaultMarketSupplyInvitesItemFromJSON, ListVaultMarketSupplyInvitesItemToJSON } from './ListVaultMarketSupplyInvitesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketSupplyInvitesResponse {
	/** The rows. */
	data: Array<ListVaultMarketSupplyInvitesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketSupplyInvitesResponseFromJSON(json: any): ListVaultMarketSupplyInvitesResponse {
	return ListVaultMarketSupplyInvitesResponseFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyInvitesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyInvitesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketSupplyInvitesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketSupplyInvitesResponseToJSON(value?: ListVaultMarketSupplyInvitesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketSupplyInvitesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
