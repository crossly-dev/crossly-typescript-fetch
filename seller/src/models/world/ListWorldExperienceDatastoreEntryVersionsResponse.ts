import { exists } from '../../runtime.ts';
import { ListWorldExperienceDatastoreEntryVersionsItem, ListWorldExperienceDatastoreEntryVersionsItemFromJSON, ListWorldExperienceDatastoreEntryVersionsItemToJSON } from './ListWorldExperienceDatastoreEntryVersionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceDatastoreEntryVersionsResponse {
	/** The rows. */
	data: Array<ListWorldExperienceDatastoreEntryVersionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceDatastoreEntryVersionsResponseFromJSON(json: any): ListWorldExperienceDatastoreEntryVersionsResponse {
	return ListWorldExperienceDatastoreEntryVersionsResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceDatastoreEntryVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoreEntryVersionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceDatastoreEntryVersionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceDatastoreEntryVersionsResponseToJSON(value?: ListWorldExperienceDatastoreEntryVersionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceDatastoreEntryVersionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
