import { GetCreatorCollectionResponseData, GetCreatorCollectionResponseDataFromJSON, GetCreatorCollectionResponseDataToJSON } from './GetCreatorCollectionResponseData.ts';
export interface GetCreatorCollectionResponse {
	data: GetCreatorCollectionResponseData;
}
export function GetCreatorCollectionResponseFromJSON(json: any): GetCreatorCollectionResponse {
	return GetCreatorCollectionResponseFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorCollectionResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorCollectionResponseToJSON(value?: GetCreatorCollectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorCollectionResponseDataToJSON(value.data),
	};
}
