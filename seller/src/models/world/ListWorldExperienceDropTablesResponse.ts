import { exists } from '../../runtime.ts';
import { ListWorldExperienceDropTablesItem, ListWorldExperienceDropTablesItemFromJSON, ListWorldExperienceDropTablesItemToJSON } from './ListWorldExperienceDropTablesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceDropTablesResponse {
	/** The rows. */
	data: Array<ListWorldExperienceDropTablesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceDropTablesResponseFromJSON(json: any): ListWorldExperienceDropTablesResponse {
	return ListWorldExperienceDropTablesResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceDropTablesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDropTablesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceDropTablesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceDropTablesResponseToJSON(value?: ListWorldExperienceDropTablesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceDropTablesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
