import { GetOrderWhatnotShipmentResponseShipment, GetOrderWhatnotShipmentResponseShipmentFromJSON, GetOrderWhatnotShipmentResponseShipmentToJSON } from './GetOrderWhatnotShipmentResponseShipment.ts';
export interface GetOrderWhatnotShipmentResponse {
	shipment: GetOrderWhatnotShipmentResponseShipment;
	recorded: boolean;
}
export function GetOrderWhatnotShipmentResponseFromJSON(json: any): GetOrderWhatnotShipmentResponse {
	return GetOrderWhatnotShipmentResponseFromJSONTyped(json, false);
}
export function GetOrderWhatnotShipmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderWhatnotShipmentResponse {
	if (json == null) return json;
	return {
		'shipment': GetOrderWhatnotShipmentResponseShipmentFromJSON(json['shipment']),
		'recorded': json['recorded'],
	};
}
export function GetOrderWhatnotShipmentResponseToJSON(value?: GetOrderWhatnotShipmentResponse | null): any {
	if (value == null) return value;
	return {
		'shipment': GetOrderWhatnotShipmentResponseShipmentToJSON(value.shipment),
		'recorded': value.recorded,
	};
}
