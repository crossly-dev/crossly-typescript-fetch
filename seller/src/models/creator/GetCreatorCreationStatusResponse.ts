import { GetCreatorCreationStatusResponseData, GetCreatorCreationStatusResponseDataFromJSON, GetCreatorCreationStatusResponseDataToJSON } from './GetCreatorCreationStatusResponseData.ts';
export interface GetCreatorCreationStatusResponse {
	data: GetCreatorCreationStatusResponseData;
}
export function GetCreatorCreationStatusResponseFromJSON(json: any): GetCreatorCreationStatusResponse {
	return GetCreatorCreationStatusResponseFromJSONTyped(json, false);
}
export function GetCreatorCreationStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationStatusResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorCreationStatusResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorCreationStatusResponseToJSON(value?: GetCreatorCreationStatusResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorCreationStatusResponseDataToJSON(value.data),
	};
}
