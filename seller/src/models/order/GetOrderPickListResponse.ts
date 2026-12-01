import { GetOrderPickListResponseGroups, GetOrderPickListResponseGroupsFromJSON, GetOrderPickListResponseGroupsToJSON } from './GetOrderPickListResponseGroups.ts';
export interface GetOrderPickListResponse {
	groups: Array<GetOrderPickListResponseGroups>;
	orderCount: number;
	itemCount: number;
}
export function GetOrderPickListResponseFromJSON(json: any): GetOrderPickListResponse {
	return GetOrderPickListResponseFromJSONTyped(json, false);
}
export function GetOrderPickListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPickListResponse {
	if (json == null) return json;
	return {
		'groups': ((json['groups'] as Array<any>).map(GetOrderPickListResponseGroupsFromJSON)),
		'orderCount': json['orderCount'],
		'itemCount': json['itemCount'],
	};
}
export function GetOrderPickListResponseToJSON(value?: GetOrderPickListResponse | null): any {
	if (value == null) return value;
	return {
		'groups': ((value.groups as Array<any>).map(GetOrderPickListResponseGroupsToJSON)),
		'orderCount': value.orderCount,
		'itemCount': value.itemCount,
	};
}
