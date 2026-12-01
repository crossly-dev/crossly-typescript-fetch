import { ListLiveShipmentsItem, ListLiveShipmentsItemFromJSON, ListLiveShipmentsItemToJSON } from './ListLiveShipmentsItem.ts';
export interface CreateLiveShipmentShipResponse {
	data: ListLiveShipmentsItem;
}
export function CreateLiveShipmentShipResponseFromJSON(json: any): CreateLiveShipmentShipResponse {
	return CreateLiveShipmentShipResponseFromJSONTyped(json, false);
}
export function CreateLiveShipmentShipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveShipmentShipResponse {
	if (json == null) return json;
	return {
		'data': ListLiveShipmentsItemFromJSON(json['data']),
	};
}
export function CreateLiveShipmentShipResponseToJSON(value?: CreateLiveShipmentShipResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListLiveShipmentsItemToJSON(value.data),
	};
}
