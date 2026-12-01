import { GetWorldMarketResponseData, GetWorldMarketResponseDataFromJSON, GetWorldMarketResponseDataToJSON } from './GetWorldMarketResponseData.ts';
export interface GetWorldMarketResponse {
	data: GetWorldMarketResponseData;
}
export function GetWorldMarketResponseFromJSON(json: any): GetWorldMarketResponse {
	return GetWorldMarketResponseFromJSONTyped(json, false);
}
export function GetWorldMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponse {
	if (json == null) return json;
	return {
		'data': GetWorldMarketResponseDataFromJSON(json['data']),
	};
}
export function GetWorldMarketResponseToJSON(value?: GetWorldMarketResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldMarketResponseDataToJSON(value.data),
	};
}
