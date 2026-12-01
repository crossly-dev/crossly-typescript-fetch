import { GetWorldEconomyResponseData, GetWorldEconomyResponseDataFromJSON, GetWorldEconomyResponseDataToJSON } from './GetWorldEconomyResponseData.ts';
export interface GetWorldEconomyResponse {
	data: GetWorldEconomyResponseData;
}
export function GetWorldEconomyResponseFromJSON(json: any): GetWorldEconomyResponse {
	return GetWorldEconomyResponseFromJSONTyped(json, false);
}
export function GetWorldEconomyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponse {
	if (json == null) return json;
	return {
		'data': GetWorldEconomyResponseDataFromJSON(json['data']),
	};
}
export function GetWorldEconomyResponseToJSON(value?: GetWorldEconomyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldEconomyResponseDataToJSON(value.data),
	};
}
