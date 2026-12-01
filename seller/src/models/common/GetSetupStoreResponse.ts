import { GetSetupStoreResponseData, GetSetupStoreResponseDataFromJSON, GetSetupStoreResponseDataToJSON } from './GetSetupStoreResponseData.ts';
export interface GetSetupStoreResponse {
	data: GetSetupStoreResponseData;
}
export function GetSetupStoreResponseFromJSON(json: any): GetSetupStoreResponse {
	return GetSetupStoreResponseFromJSONTyped(json, false);
}
export function GetSetupStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSetupStoreResponse {
	if (json == null) return json;
	return {
		'data': GetSetupStoreResponseDataFromJSON(json['data']),
	};
}
export function GetSetupStoreResponseToJSON(value?: GetSetupStoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSetupStoreResponseDataToJSON(value.data),
	};
}
