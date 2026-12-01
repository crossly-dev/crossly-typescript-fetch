import { exists } from '../../runtime.ts';
import { ListWorldExperienceNotificationTemplatesItem, ListWorldExperienceNotificationTemplatesItemFromJSON, ListWorldExperienceNotificationTemplatesItemToJSON } from './ListWorldExperienceNotificationTemplatesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceNotificationTemplatesResponse {
	/** The rows. */
	data: Array<ListWorldExperienceNotificationTemplatesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceNotificationTemplatesResponseFromJSON(json: any): ListWorldExperienceNotificationTemplatesResponse {
	return ListWorldExperienceNotificationTemplatesResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceNotificationTemplatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceNotificationTemplatesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceNotificationTemplatesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceNotificationTemplatesResponseToJSON(value?: ListWorldExperienceNotificationTemplatesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceNotificationTemplatesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
