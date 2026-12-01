import { exists } from '../../runtime.ts';
import { GetWorldExperienceMemoryMapItem, GetWorldExperienceMemoryMapItemFromJSON, GetWorldExperienceMemoryMapItemToJSON } from './GetWorldExperienceMemoryMapItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface GetWorldExperienceMemoryMapResponse {
	/** The rows. */
	data: Array<GetWorldExperienceMemoryMapItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function GetWorldExperienceMemoryMapResponseFromJSON(json: any): GetWorldExperienceMemoryMapResponse {
	return GetWorldExperienceMemoryMapResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceMemoryMapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryMapResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetWorldExperienceMemoryMapItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function GetWorldExperienceMemoryMapResponseToJSON(value?: GetWorldExperienceMemoryMapResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetWorldExperienceMemoryMapItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
