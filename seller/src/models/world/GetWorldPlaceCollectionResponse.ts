import { GetWorldPlaceCollectionResponseData, GetWorldPlaceCollectionResponseDataFromJSON, GetWorldPlaceCollectionResponseDataToJSON } from './GetWorldPlaceCollectionResponseData.ts';
export interface GetWorldPlaceCollectionResponse {
	data: GetWorldPlaceCollectionResponseData;
}
export function GetWorldPlaceCollectionResponseFromJSON(json: any): GetWorldPlaceCollectionResponse {
	return GetWorldPlaceCollectionResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceCollectionResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlaceCollectionResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlaceCollectionResponseToJSON(value?: GetWorldPlaceCollectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlaceCollectionResponseDataToJSON(value.data),
	};
}
