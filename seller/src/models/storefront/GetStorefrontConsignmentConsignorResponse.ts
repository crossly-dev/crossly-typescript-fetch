import { GetStorefrontConsignmentConsignorResponseData, GetStorefrontConsignmentConsignorResponseDataFromJSON, GetStorefrontConsignmentConsignorResponseDataToJSON } from './GetStorefrontConsignmentConsignorResponseData.ts';
export interface GetStorefrontConsignmentConsignorResponse {
	data: GetStorefrontConsignmentConsignorResponseData;
}
export function GetStorefrontConsignmentConsignorResponseFromJSON(json: any): GetStorefrontConsignmentConsignorResponse {
	return GetStorefrontConsignmentConsignorResponseFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentConsignorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontConsignmentConsignorResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontConsignmentConsignorResponseToJSON(value?: GetStorefrontConsignmentConsignorResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontConsignmentConsignorResponseDataToJSON(value.data),
	};
}
