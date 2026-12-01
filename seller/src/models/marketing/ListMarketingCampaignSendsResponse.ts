import { exists } from '../../runtime.ts';
import { ListMarketingCampaignSendsItem, ListMarketingCampaignSendsItemFromJSON, ListMarketingCampaignSendsItemToJSON } from './ListMarketingCampaignSendsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketingCampaignSendsResponse {
	/** The rows. */
	data: Array<ListMarketingCampaignSendsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketingCampaignSendsResponseFromJSON(json: any): ListMarketingCampaignSendsResponse {
	return ListMarketingCampaignSendsResponseFromJSONTyped(json, false);
}
export function ListMarketingCampaignSendsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignSendsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketingCampaignSendsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketingCampaignSendsResponseToJSON(value?: ListMarketingCampaignSendsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketingCampaignSendsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
