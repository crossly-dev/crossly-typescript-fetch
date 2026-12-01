import { exists } from '../../runtime.ts';
import { ListTcgCreatorMineItem, ListTcgCreatorMineItemFromJSON, ListTcgCreatorMineItemToJSON } from './ListTcgCreatorMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTcgCreatorMineResponse {
	/** The rows. */
	data: Array<ListTcgCreatorMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTcgCreatorMineResponseFromJSON(json: any): ListTcgCreatorMineResponse {
	return ListTcgCreatorMineResponseFromJSONTyped(json, false);
}
export function ListTcgCreatorMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTcgCreatorMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTcgCreatorMineResponseToJSON(value?: ListTcgCreatorMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTcgCreatorMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
