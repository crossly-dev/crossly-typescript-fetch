import { exists } from '../../runtime.ts';
import { ListWorldExperienceEventsItem, ListWorldExperienceEventsItemFromJSON, ListWorldExperienceEventsItemToJSON } from './ListWorldExperienceEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceEventsResponse {
	/** The rows. */
	data: Array<ListWorldExperienceEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceEventsResponseFromJSON(json: any): ListWorldExperienceEventsResponse {
	return ListWorldExperienceEventsResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceEventsResponseToJSON(value?: ListWorldExperienceEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
