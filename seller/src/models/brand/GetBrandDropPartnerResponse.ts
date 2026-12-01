import { GetBrandDropPartnerResponseData, GetBrandDropPartnerResponseDataFromJSON, GetBrandDropPartnerResponseDataToJSON } from './GetBrandDropPartnerResponseData.ts';
export interface GetBrandDropPartnerResponse {
	data: GetBrandDropPartnerResponseData;
}
export function GetBrandDropPartnerResponseFromJSON(json: any): GetBrandDropPartnerResponse {
	return GetBrandDropPartnerResponseFromJSONTyped(json, false);
}
export function GetBrandDropPartnerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponse {
	if (json == null) return json;
	return {
		'data': GetBrandDropPartnerResponseDataFromJSON(json['data']),
	};
}
export function GetBrandDropPartnerResponseToJSON(value?: GetBrandDropPartnerResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandDropPartnerResponseDataToJSON(value.data),
	};
}
