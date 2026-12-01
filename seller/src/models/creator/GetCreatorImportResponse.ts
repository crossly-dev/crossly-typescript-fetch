import { GetCreatorImportResponseData, GetCreatorImportResponseDataFromJSON, GetCreatorImportResponseDataToJSON } from './GetCreatorImportResponseData.ts';
export interface GetCreatorImportResponse {
	data: GetCreatorImportResponseData;
}
export function GetCreatorImportResponseFromJSON(json: any): GetCreatorImportResponse {
	return GetCreatorImportResponseFromJSONTyped(json, false);
}
export function GetCreatorImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorImportResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorImportResponseToJSON(value?: GetCreatorImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorImportResponseDataToJSON(value.data),
	};
}
