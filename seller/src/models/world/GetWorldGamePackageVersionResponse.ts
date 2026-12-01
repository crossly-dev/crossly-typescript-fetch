import { GetWorldGamePackageVersionResponseData, GetWorldGamePackageVersionResponseDataFromJSON, GetWorldGamePackageVersionResponseDataToJSON } from './GetWorldGamePackageVersionResponseData.ts';
export interface GetWorldGamePackageVersionResponse {
	data: GetWorldGamePackageVersionResponseData;
}
export function GetWorldGamePackageVersionResponseFromJSON(json: any): GetWorldGamePackageVersionResponse {
	return GetWorldGamePackageVersionResponseFromJSONTyped(json, false);
}
export function GetWorldGamePackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageVersionResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGamePackageVersionResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGamePackageVersionResponseToJSON(value?: GetWorldGamePackageVersionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGamePackageVersionResponseDataToJSON(value.data),
	};
}
