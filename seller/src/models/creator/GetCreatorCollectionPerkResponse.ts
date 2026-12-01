import { GetCreatorCollectionPerkResponseData, GetCreatorCollectionPerkResponseDataFromJSON, GetCreatorCollectionPerkResponseDataToJSON } from './GetCreatorCollectionPerkResponseData.ts';
export interface GetCreatorCollectionPerkResponse {
	data: GetCreatorCollectionPerkResponseData;
}
export function GetCreatorCollectionPerkResponseFromJSON(json: any): GetCreatorCollectionPerkResponse {
	return GetCreatorCollectionPerkResponseFromJSONTyped(json, false);
}
export function GetCreatorCollectionPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionPerkResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorCollectionPerkResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorCollectionPerkResponseToJSON(value?: GetCreatorCollectionPerkResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorCollectionPerkResponseDataToJSON(value.data),
	};
}
