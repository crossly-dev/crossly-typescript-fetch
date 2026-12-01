import { GetCosmSupplyResponseData, GetCosmSupplyResponseDataFromJSON, GetCosmSupplyResponseDataToJSON } from './GetCosmSupplyResponseData.ts';
export interface GetCosmSupplyResponse {
	data: GetCosmSupplyResponseData;
}
export function GetCosmSupplyResponseFromJSON(json: any): GetCosmSupplyResponse {
	return GetCosmSupplyResponseFromJSONTyped(json, false);
}
export function GetCosmSupplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmSupplyResponse {
	if (json == null) return json;
	return {
		'data': GetCosmSupplyResponseDataFromJSON(json['data']),
	};
}
export function GetCosmSupplyResponseToJSON(value?: GetCosmSupplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmSupplyResponseDataToJSON(value.data),
	};
}
