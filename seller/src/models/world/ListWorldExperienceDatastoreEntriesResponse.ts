import { exists } from '../../runtime.ts';
import { ListWorldExperienceDatastoreEntriesItem, ListWorldExperienceDatastoreEntriesItemFromJSON, ListWorldExperienceDatastoreEntriesItemToJSON } from './ListWorldExperienceDatastoreEntriesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceDatastoreEntriesResponse {
	/** The rows. */
	data: Array<ListWorldExperienceDatastoreEntriesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceDatastoreEntriesResponseFromJSON(json: any): ListWorldExperienceDatastoreEntriesResponse {
	return ListWorldExperienceDatastoreEntriesResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceDatastoreEntriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoreEntriesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceDatastoreEntriesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceDatastoreEntriesResponseToJSON(value?: ListWorldExperienceDatastoreEntriesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceDatastoreEntriesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
