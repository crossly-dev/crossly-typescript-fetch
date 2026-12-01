import { GetBrandingBrandTermResponseData, GetBrandingBrandTermResponseDataFromJSON, GetBrandingBrandTermResponseDataToJSON } from './GetBrandingBrandTermResponseData.ts';
export interface GetBrandingBrandTermResponse {
	data: GetBrandingBrandTermResponseData;
}
export function GetBrandingBrandTermResponseFromJSON(json: any): GetBrandingBrandTermResponse {
	return GetBrandingBrandTermResponseFromJSONTyped(json, false);
}
export function GetBrandingBrandTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponse {
	if (json == null) return json;
	return {
		'data': GetBrandingBrandTermResponseDataFromJSON(json['data']),
	};
}
export function GetBrandingBrandTermResponseToJSON(value?: GetBrandingBrandTermResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandingBrandTermResponseDataToJSON(value.data),
	};
}
