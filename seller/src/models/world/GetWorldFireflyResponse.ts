import { GetWorldFireflyResponseData, GetWorldFireflyResponseDataFromJSON, GetWorldFireflyResponseDataToJSON } from './GetWorldFireflyResponseData.ts';
export interface GetWorldFireflyResponse {
	data: GetWorldFireflyResponseData;
}
export function GetWorldFireflyResponseFromJSON(json: any): GetWorldFireflyResponse {
	return GetWorldFireflyResponseFromJSONTyped(json, false);
}
export function GetWorldFireflyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFireflyResponse {
	if (json == null) return json;
	return {
		'data': GetWorldFireflyResponseDataFromJSON(json['data']),
	};
}
export function GetWorldFireflyResponseToJSON(value?: GetWorldFireflyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldFireflyResponseDataToJSON(value.data),
	};
}
