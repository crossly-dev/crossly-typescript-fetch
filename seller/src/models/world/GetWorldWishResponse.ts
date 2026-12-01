import { GetWorldWishResponseData, GetWorldWishResponseDataFromJSON, GetWorldWishResponseDataToJSON } from './GetWorldWishResponseData.ts';
export interface GetWorldWishResponse {
	data: GetWorldWishResponseData;
}
export function GetWorldWishResponseFromJSON(json: any): GetWorldWishResponse {
	return GetWorldWishResponseFromJSONTyped(json, false);
}
export function GetWorldWishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWishResponse {
	if (json == null) return json;
	return {
		'data': GetWorldWishResponseDataFromJSON(json['data']),
	};
}
export function GetWorldWishResponseToJSON(value?: GetWorldWishResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldWishResponseDataToJSON(value.data),
	};
}
