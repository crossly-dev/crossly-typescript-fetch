import { GetWorldEmoteShowableResponseData, GetWorldEmoteShowableResponseDataFromJSON, GetWorldEmoteShowableResponseDataToJSON } from './GetWorldEmoteShowableResponseData.ts';
export interface GetWorldEmoteShowableResponse {
	data: GetWorldEmoteShowableResponseData;
}
export function GetWorldEmoteShowableResponseFromJSON(json: any): GetWorldEmoteShowableResponse {
	return GetWorldEmoteShowableResponseFromJSONTyped(json, false);
}
export function GetWorldEmoteShowableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponse {
	if (json == null) return json;
	return {
		'data': GetWorldEmoteShowableResponseDataFromJSON(json['data']),
	};
}
export function GetWorldEmoteShowableResponseToJSON(value?: GetWorldEmoteShowableResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldEmoteShowableResponseDataToJSON(value.data),
	};
}
