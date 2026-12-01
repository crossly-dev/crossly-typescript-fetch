import { exists } from '../../runtime.ts';
import { ListMarketplaceAdCampaignListingsItem, ListMarketplaceAdCampaignListingsItemFromJSON, ListMarketplaceAdCampaignListingsItemToJSON } from './ListMarketplaceAdCampaignListingsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketplaceAdCampaignListingsResponse {
	/** The rows. */
	data: Array<ListMarketplaceAdCampaignListingsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketplaceAdCampaignListingsResponseFromJSON(json: any): ListMarketplaceAdCampaignListingsResponse {
	return ListMarketplaceAdCampaignListingsResponseFromJSONTyped(json, false);
}
export function ListMarketplaceAdCampaignListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignListingsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketplaceAdCampaignListingsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketplaceAdCampaignListingsResponseToJSON(value?: ListMarketplaceAdCampaignListingsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketplaceAdCampaignListingsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
