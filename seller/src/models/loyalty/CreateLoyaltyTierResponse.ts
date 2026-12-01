import { CreateLoyaltyTierResponseData, CreateLoyaltyTierResponseDataFromJSON, CreateLoyaltyTierResponseDataToJSON } from './CreateLoyaltyTierResponseData.ts';
export interface CreateLoyaltyTierResponse {
	data: CreateLoyaltyTierResponseData;
}
export function CreateLoyaltyTierResponseFromJSON(json: any): CreateLoyaltyTierResponse {
	return CreateLoyaltyTierResponseFromJSONTyped(json, false);
}
export function CreateLoyaltyTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyTierResponse {
	if (json == null) return json;
	return {
		'data': CreateLoyaltyTierResponseDataFromJSON(json['data']),
	};
}
export function CreateLoyaltyTierResponseToJSON(value?: CreateLoyaltyTierResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLoyaltyTierResponseDataToJSON(value.data),
	};
}
