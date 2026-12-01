import { exists } from '../../runtime.ts';
import { ListCbxRedemptionServicesItem, ListCbxRedemptionServicesItemFromJSON, ListCbxRedemptionServicesItemToJSON } from './ListCbxRedemptionServicesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCbxRedemptionServicesResponse {
	/** The rows. */
	data: Array<ListCbxRedemptionServicesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCbxRedemptionServicesResponseFromJSON(json: any): ListCbxRedemptionServicesResponse {
	return ListCbxRedemptionServicesResponseFromJSONTyped(json, false);
}
export function ListCbxRedemptionServicesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxRedemptionServicesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCbxRedemptionServicesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCbxRedemptionServicesResponseToJSON(value?: ListCbxRedemptionServicesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCbxRedemptionServicesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
