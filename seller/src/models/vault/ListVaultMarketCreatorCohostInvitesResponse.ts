import { exists } from '../../runtime.ts';
import { ListVaultMarketCreatorCohostInvitesItem, ListVaultMarketCreatorCohostInvitesItemFromJSON, ListVaultMarketCreatorCohostInvitesItemToJSON } from './ListVaultMarketCreatorCohostInvitesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketCreatorCohostInvitesResponse {
	/** The rows. */
	data: Array<ListVaultMarketCreatorCohostInvitesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketCreatorCohostInvitesResponseFromJSON(json: any): ListVaultMarketCreatorCohostInvitesResponse {
	return ListVaultMarketCreatorCohostInvitesResponseFromJSONTyped(json, false);
}
export function ListVaultMarketCreatorCohostInvitesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreatorCohostInvitesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketCreatorCohostInvitesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketCreatorCohostInvitesResponseToJSON(value?: ListVaultMarketCreatorCohostInvitesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketCreatorCohostInvitesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
