import { GetWorldPackageResponseData, GetWorldPackageResponseDataFromJSON, GetWorldPackageResponseDataToJSON } from './GetWorldPackageResponseData.ts';
export interface GetWorldPackageResponse {
	data: GetWorldPackageResponseData;
}
export function GetWorldPackageResponseFromJSON(json: any): GetWorldPackageResponse {
	return GetWorldPackageResponseFromJSONTyped(json, false);
}
export function GetWorldPackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPackageResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPackageResponseToJSON(value?: GetWorldPackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPackageResponseDataToJSON(value.data),
	};
}
