import { exists } from '../../runtime.ts';
import { ListLookbookCampaignRecipientsItem, ListLookbookCampaignRecipientsItemFromJSON, ListLookbookCampaignRecipientsItemToJSON } from './ListLookbookCampaignRecipientsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListLookbookCampaignRecipientsResponse {
	/** The rows. */
	data: Array<ListLookbookCampaignRecipientsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListLookbookCampaignRecipientsResponseFromJSON(json: any): ListLookbookCampaignRecipientsResponse {
	return ListLookbookCampaignRecipientsResponseFromJSONTyped(json, false);
}
export function ListLookbookCampaignRecipientsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbookCampaignRecipientsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListLookbookCampaignRecipientsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListLookbookCampaignRecipientsResponseToJSON(value?: ListLookbookCampaignRecipientsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListLookbookCampaignRecipientsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
