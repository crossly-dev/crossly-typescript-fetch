import { CreateFundingPayVaultFeeResponseData, CreateFundingPayVaultFeeResponseDataFromJSON, CreateFundingPayVaultFeeResponseDataToJSON } from './CreateFundingPayVaultFeeResponseData.ts';
export interface CreateFundingPayVaultFeeResponse {
	data: CreateFundingPayVaultFeeResponseData;
}
export function CreateFundingPayVaultFeeResponseFromJSON(json: any): CreateFundingPayVaultFeeResponse {
	return CreateFundingPayVaultFeeResponseFromJSONTyped(json, false);
}
export function CreateFundingPayVaultFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayVaultFeeResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingPayVaultFeeResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingPayVaultFeeResponseToJSON(value?: CreateFundingPayVaultFeeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingPayVaultFeeResponseDataToJSON(value.data),
	};
}
