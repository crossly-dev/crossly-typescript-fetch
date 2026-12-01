import { CreateLoyaltyAirdropPrepareResponseData, CreateLoyaltyAirdropPrepareResponseDataFromJSON, CreateLoyaltyAirdropPrepareResponseDataToJSON } from './CreateLoyaltyAirdropPrepareResponseData.ts';
export interface CreateLoyaltyAirdropPrepareResponse {
	data: CreateLoyaltyAirdropPrepareResponseData;
}
export function CreateLoyaltyAirdropPrepareResponseFromJSON(json: any): CreateLoyaltyAirdropPrepareResponse {
	return CreateLoyaltyAirdropPrepareResponseFromJSONTyped(json, false);
}
export function CreateLoyaltyAirdropPrepareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropPrepareResponse {
	if (json == null) return json;
	return {
		'data': CreateLoyaltyAirdropPrepareResponseDataFromJSON(json['data']),
	};
}
export function CreateLoyaltyAirdropPrepareResponseToJSON(value?: CreateLoyaltyAirdropPrepareResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLoyaltyAirdropPrepareResponseDataToJSON(value.data),
	};
}
