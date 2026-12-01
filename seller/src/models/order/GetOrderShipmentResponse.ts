import { GetOrderShipmentResponseData, GetOrderShipmentResponseDataFromJSON, GetOrderShipmentResponseDataToJSON } from './GetOrderShipmentResponseData.ts';
export interface GetOrderShipmentResponse {
	data: Array<GetOrderShipmentResponseData>;
	totalLabelCostCents: number;
}
export function GetOrderShipmentResponseFromJSON(json: any): GetOrderShipmentResponse {
	return GetOrderShipmentResponseFromJSONTyped(json, false);
}
export function GetOrderShipmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShipmentResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetOrderShipmentResponseDataFromJSON)),
		'totalLabelCostCents': json['totalLabelCostCents'],
	};
}
export function GetOrderShipmentResponseToJSON(value?: GetOrderShipmentResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetOrderShipmentResponseDataToJSON)),
		'totalLabelCostCents': value.totalLabelCostCents,
	};
}
