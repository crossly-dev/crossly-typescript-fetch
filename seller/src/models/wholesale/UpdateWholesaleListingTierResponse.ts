import { exists } from '../../runtime.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
import { UpdateWholesaleListingTierItem, UpdateWholesaleListingTierItemFromJSON, UpdateWholesaleListingTierItemToJSON } from './UpdateWholesaleListingTierItem.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface UpdateWholesaleListingTierResponse {
	/** The rows. */
	data: Array<UpdateWholesaleListingTierItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function UpdateWholesaleListingTierResponseFromJSON(json: any): UpdateWholesaleListingTierResponse {
	return UpdateWholesaleListingTierResponseFromJSONTyped(json, false);
}
export function UpdateWholesaleListingTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleListingTierResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(UpdateWholesaleListingTierItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function UpdateWholesaleListingTierResponseToJSON(value?: UpdateWholesaleListingTierResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(UpdateWholesaleListingTierItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
