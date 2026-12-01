import { ListOrderShipGroupsItem, ListOrderShipGroupsItemFromJSON, ListOrderShipGroupsItemToJSON } from './ListOrderShipGroupsItem.ts';
export interface GetOrderShipGroupResponse {
	data: ListOrderShipGroupsItem;
}
export function GetOrderShipGroupResponseFromJSON(json: any): GetOrderShipGroupResponse {
	return GetOrderShipGroupResponseFromJSONTyped(json, false);
}
export function GetOrderShipGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShipGroupResponse {
	if (json == null) return json;
	return {
		'data': ListOrderShipGroupsItemFromJSON(json['data']),
	};
}
export function GetOrderShipGroupResponseToJSON(value?: GetOrderShipGroupResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListOrderShipGroupsItemToJSON(value.data),
	};
}
