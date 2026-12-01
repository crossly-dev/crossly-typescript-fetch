import { exists } from '../../runtime.ts';
import { ListConnectionEmailItem, ListConnectionEmailItemFromJSON, ListConnectionEmailItemToJSON } from './ListConnectionEmailItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListConnectionEmailResponse {
	/** The rows. */
	data: Array<ListConnectionEmailItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListConnectionEmailResponseFromJSON(json: any): ListConnectionEmailResponse {
	return ListConnectionEmailResponseFromJSONTyped(json, false);
}
export function ListConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionEmailResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListConnectionEmailItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListConnectionEmailResponseToJSON(value?: ListConnectionEmailResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListConnectionEmailItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
