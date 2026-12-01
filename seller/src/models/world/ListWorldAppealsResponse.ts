import { exists } from '../../runtime.ts';
import { ListWorldAppealsItem, ListWorldAppealsItemFromJSON, ListWorldAppealsItemToJSON } from './ListWorldAppealsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldAppealsResponse {
	/** The rows. */
	data: Array<ListWorldAppealsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldAppealsResponseFromJSON(json: any): ListWorldAppealsResponse {
	return ListWorldAppealsResponseFromJSONTyped(json, false);
}
export function ListWorldAppealsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAppealsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldAppealsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldAppealsResponseToJSON(value?: ListWorldAppealsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldAppealsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
