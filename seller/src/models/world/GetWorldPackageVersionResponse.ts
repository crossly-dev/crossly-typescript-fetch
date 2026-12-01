import { GetWorldPackageVersionResponseData, GetWorldPackageVersionResponseDataFromJSON, GetWorldPackageVersionResponseDataToJSON } from './GetWorldPackageVersionResponseData.ts';
export interface GetWorldPackageVersionResponse {
	data: GetWorldPackageVersionResponseData;
}
export function GetWorldPackageVersionResponseFromJSON(json: any): GetWorldPackageVersionResponse {
	return GetWorldPackageVersionResponseFromJSONTyped(json, false);
}
export function GetWorldPackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageVersionResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPackageVersionResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPackageVersionResponseToJSON(value?: GetWorldPackageVersionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPackageVersionResponseDataToJSON(value.data),
	};
}
