import { exists } from '../../runtime.ts';
import { ListMarketplaceAdCampaignCandidatesItem, ListMarketplaceAdCampaignCandidatesItemFromJSON, ListMarketplaceAdCampaignCandidatesItemToJSON } from './ListMarketplaceAdCampaignCandidatesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketplaceAdCampaignCandidatesResponse {
	/** The rows. */
	data: Array<ListMarketplaceAdCampaignCandidatesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketplaceAdCampaignCandidatesResponseFromJSON(json: any): ListMarketplaceAdCampaignCandidatesResponse {
	return ListMarketplaceAdCampaignCandidatesResponseFromJSONTyped(json, false);
}
export function ListMarketplaceAdCampaignCandidatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignCandidatesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketplaceAdCampaignCandidatesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketplaceAdCampaignCandidatesResponseToJSON(value?: ListMarketplaceAdCampaignCandidatesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketplaceAdCampaignCandidatesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
