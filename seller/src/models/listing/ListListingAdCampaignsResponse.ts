import { exists } from '../../runtime.ts';
import { ListListingAdCampaignsItem, ListListingAdCampaignsItemFromJSON, ListListingAdCampaignsItemToJSON } from './ListListingAdCampaignsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListListingAdCampaignsResponse {
	/** The rows. */
	data: Array<ListListingAdCampaignsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListListingAdCampaignsResponseFromJSON(json: any): ListListingAdCampaignsResponse {
	return ListListingAdCampaignsResponseFromJSONTyped(json, false);
}
export function ListListingAdCampaignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAdCampaignsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListListingAdCampaignsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListListingAdCampaignsResponseToJSON(value?: ListListingAdCampaignsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListListingAdCampaignsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
