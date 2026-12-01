import { exists } from '../../runtime.ts';
import { ListCustomFieldsItem, ListCustomFieldsItemFromJSON, ListCustomFieldsItemToJSON } from './ListCustomFieldsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCustomFieldsResponse {
	/** The rows. */
	data: Array<ListCustomFieldsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCustomFieldsResponseFromJSON(json: any): ListCustomFieldsResponse {
	return ListCustomFieldsResponseFromJSONTyped(json, false);
}
export function ListCustomFieldsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomFieldsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCustomFieldsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCustomFieldsResponseToJSON(value?: ListCustomFieldsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCustomFieldsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
