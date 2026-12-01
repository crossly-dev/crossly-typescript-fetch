import { GetWorldGamePackageStatResponseData, GetWorldGamePackageStatResponseDataFromJSON, GetWorldGamePackageStatResponseDataToJSON } from './GetWorldGamePackageStatResponseData.ts';
export interface GetWorldGamePackageStatResponse {
	data: GetWorldGamePackageStatResponseData;
}
export function GetWorldGamePackageStatResponseFromJSON(json: any): GetWorldGamePackageStatResponse {
	return GetWorldGamePackageStatResponseFromJSONTyped(json, false);
}
export function GetWorldGamePackageStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGamePackageStatResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGamePackageStatResponseToJSON(value?: GetWorldGamePackageStatResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGamePackageStatResponseDataToJSON(value.data),
	};
}
