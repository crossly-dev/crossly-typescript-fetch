import { exists } from '../../runtime.ts';
import { ListStorefrontConsignmentConsignorsItem, ListStorefrontConsignmentConsignorsItemFromJSON, ListStorefrontConsignmentConsignorsItemToJSON } from './ListStorefrontConsignmentConsignorsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListStorefrontConsignmentConsignorsResponse {
	/** The rows. */
	data: Array<ListStorefrontConsignmentConsignorsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListStorefrontConsignmentConsignorsResponseFromJSON(json: any): ListStorefrontConsignmentConsignorsResponse {
	return ListStorefrontConsignmentConsignorsResponseFromJSONTyped(json, false);
}
export function ListStorefrontConsignmentConsignorsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontConsignmentConsignorsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListStorefrontConsignmentConsignorsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListStorefrontConsignmentConsignorsResponseToJSON(value?: ListStorefrontConsignmentConsignorsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListStorefrontConsignmentConsignorsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
