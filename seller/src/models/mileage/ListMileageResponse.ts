import { exists } from '../../runtime.ts';
import { ListMileageItem, ListMileageItemFromJSON, ListMileageItemToJSON } from './ListMileageItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMileageResponse {
	/** The rows. */
	data: Array<ListMileageItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMileageResponseFromJSON(json: any): ListMileageResponse {
	return ListMileageResponseFromJSONTyped(json, false);
}
export function ListMileageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMileageResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMileageItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMileageResponseToJSON(value?: ListMileageResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMileageItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
