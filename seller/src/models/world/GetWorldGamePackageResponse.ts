import { GetWorldGamePackageResponseData, GetWorldGamePackageResponseDataFromJSON, GetWorldGamePackageResponseDataToJSON } from './GetWorldGamePackageResponseData.ts';
export interface GetWorldGamePackageResponse {
	data: GetWorldGamePackageResponseData;
}
export function GetWorldGamePackageResponseFromJSON(json: any): GetWorldGamePackageResponse {
	return GetWorldGamePackageResponseFromJSONTyped(json, false);
}
export function GetWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGamePackageResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGamePackageResponseToJSON(value?: GetWorldGamePackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGamePackageResponseDataToJSON(value.data),
	};
}
