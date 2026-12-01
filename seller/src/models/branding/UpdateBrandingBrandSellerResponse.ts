import { UpdateBrandingBrandSellerResponseData, UpdateBrandingBrandSellerResponseDataFromJSON, UpdateBrandingBrandSellerResponseDataToJSON } from './UpdateBrandingBrandSellerResponseData.ts';
export interface UpdateBrandingBrandSellerResponse {
	data: UpdateBrandingBrandSellerResponseData;
}
export function UpdateBrandingBrandSellerResponseFromJSON(json: any): UpdateBrandingBrandSellerResponse {
	return UpdateBrandingBrandSellerResponseFromJSONTyped(json, false);
}
export function UpdateBrandingBrandSellerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingBrandSellerResponse {
	if (json == null) return json;
	return {
		'data': UpdateBrandingBrandSellerResponseDataFromJSON(json['data']),
	};
}
export function UpdateBrandingBrandSellerResponseToJSON(value?: UpdateBrandingBrandSellerResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBrandingBrandSellerResponseDataToJSON(value.data),
	};
}
