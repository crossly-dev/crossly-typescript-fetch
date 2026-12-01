import { GetImportSiteResponseData, GetImportSiteResponseDataFromJSON, GetImportSiteResponseDataToJSON } from './GetImportSiteResponseData.ts';
export interface GetImportSiteResponse {
	data: GetImportSiteResponseData;
}
export function GetImportSiteResponseFromJSON(json: any): GetImportSiteResponse {
	return GetImportSiteResponseFromJSONTyped(json, false);
}
export function GetImportSiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetImportSiteResponse {
	if (json == null) return json;
	return {
		'data': GetImportSiteResponseDataFromJSON(json['data']),
	};
}
export function GetImportSiteResponseToJSON(value?: GetImportSiteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetImportSiteResponseDataToJSON(value.data),
	};
}
