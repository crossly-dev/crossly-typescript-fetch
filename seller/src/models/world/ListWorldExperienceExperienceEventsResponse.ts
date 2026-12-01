import { exists } from '../../runtime.ts';
import { ListWorldExperienceExperienceEventsItem, ListWorldExperienceExperienceEventsItemFromJSON, ListWorldExperienceExperienceEventsItemToJSON } from './ListWorldExperienceExperienceEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceExperienceEventsResponse {
	/** The rows. */
	data: Array<ListWorldExperienceExperienceEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceExperienceEventsResponseFromJSON(json: any): ListWorldExperienceExperienceEventsResponse {
	return ListWorldExperienceExperienceEventsResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceExperienceEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperienceEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceExperienceEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceExperienceEventsResponseToJSON(value?: ListWorldExperienceExperienceEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceExperienceEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
