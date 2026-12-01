import { GetStorefrontResponseData, GetStorefrontResponseDataFromJSON, GetStorefrontResponseDataToJSON } from './GetStorefrontResponseData.ts';
export interface GetStorefrontResponse {
	data: GetStorefrontResponseData;
}
export function GetStorefrontResponseFromJSON(json: any): GetStorefrontResponse {
	return GetStorefrontResponseFromJSONTyped(json, false);
}
export function GetStorefrontResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontResponseToJSON(value?: GetStorefrontResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontResponseDataToJSON(value.data),
	};
}
