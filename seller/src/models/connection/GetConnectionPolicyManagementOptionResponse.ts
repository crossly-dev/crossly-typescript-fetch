import { exists } from '../../runtime.ts';
import { GetConnectionPolicyManagementOptionItem, GetConnectionPolicyManagementOptionItemFromJSON, GetConnectionPolicyManagementOptionItemToJSON } from './GetConnectionPolicyManagementOptionItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface GetConnectionPolicyManagementOptionResponse {
	/** The rows. */
	data: Array<GetConnectionPolicyManagementOptionItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function GetConnectionPolicyManagementOptionResponseFromJSON(json: any): GetConnectionPolicyManagementOptionResponse {
	return GetConnectionPolicyManagementOptionResponseFromJSONTyped(json, false);
}
export function GetConnectionPolicyManagementOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionPolicyManagementOptionResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetConnectionPolicyManagementOptionItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function GetConnectionPolicyManagementOptionResponseToJSON(value?: GetConnectionPolicyManagementOptionResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetConnectionPolicyManagementOptionItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
