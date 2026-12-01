import { GetCreatorCreationResponseData, GetCreatorCreationResponseDataFromJSON, GetCreatorCreationResponseDataToJSON } from './GetCreatorCreationResponseData.ts';
export interface GetCreatorCreationResponse {
	data: GetCreatorCreationResponseData;
}
export function GetCreatorCreationResponseFromJSON(json: any): GetCreatorCreationResponse {
	return GetCreatorCreationResponseFromJSONTyped(json, false);
}
export function GetCreatorCreationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorCreationResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorCreationResponseToJSON(value?: GetCreatorCreationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorCreationResponseDataToJSON(value.data),
	};
}
