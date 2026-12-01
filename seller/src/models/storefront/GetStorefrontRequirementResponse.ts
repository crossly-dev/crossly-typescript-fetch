import { GetStorefrontRequirementResponseData, GetStorefrontRequirementResponseDataFromJSON, GetStorefrontRequirementResponseDataToJSON } from './GetStorefrontRequirementResponseData.ts';
export interface GetStorefrontRequirementResponse {
	data: GetStorefrontRequirementResponseData;
}
export function GetStorefrontRequirementResponseFromJSON(json: any): GetStorefrontRequirementResponse {
	return GetStorefrontRequirementResponseFromJSONTyped(json, false);
}
export function GetStorefrontRequirementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontRequirementResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontRequirementResponseToJSON(value?: GetStorefrontRequirementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontRequirementResponseDataToJSON(value.data),
	};
}
