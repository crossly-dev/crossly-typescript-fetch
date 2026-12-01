import { GetBrandingBrandResponseData, GetBrandingBrandResponseDataFromJSON, GetBrandingBrandResponseDataToJSON } from './GetBrandingBrandResponseData.ts';
export interface GetBrandingBrandResponse {
	data: GetBrandingBrandResponseData;
}
export function GetBrandingBrandResponseFromJSON(json: any): GetBrandingBrandResponse {
	return GetBrandingBrandResponseFromJSONTyped(json, false);
}
export function GetBrandingBrandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandResponse {
	if (json == null) return json;
	return {
		'data': GetBrandingBrandResponseDataFromJSON(json['data']),
	};
}
export function GetBrandingBrandResponseToJSON(value?: GetBrandingBrandResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandingBrandResponseDataToJSON(value.data),
	};
}
