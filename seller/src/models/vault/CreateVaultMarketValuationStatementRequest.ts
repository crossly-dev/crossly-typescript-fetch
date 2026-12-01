export interface CreateVaultMarketValuationStatementRequest {
	purpose: CreateVaultMarketValuationStatementRequestPurposeEnum;
	asOf?: any | null;
	subaccountId?: any | null;
	preparedFor?: any | null;
	policyRef?: any | null;
}
export enum CreateVaultMarketValuationStatementRequestPurposeEnum {
	Appraisal = 'appraisal',
	Insurance = 'insurance'
}
export function CreateVaultMarketValuationStatementRequestFromJSON(json: any): CreateVaultMarketValuationStatementRequest {
	return CreateVaultMarketValuationStatementRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementRequest {
	if (json == null) return json;
	return {
		'purpose': json['purpose'],
		'asOf': json['asOf'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
		'preparedFor': json['preparedFor'] ?? undefined,
		'policyRef': json['policyRef'] ?? undefined,
	};
}
export function CreateVaultMarketValuationStatementRequestToJSON(value?: CreateVaultMarketValuationStatementRequest | null): any {
	if (value == null) return value;
	return {
		'purpose': value.purpose,
		'asOf': value.asOf,
		'subaccountId': value.subaccountId,
		'preparedFor': value.preparedFor,
		'policyRef': value.policyRef,
	};
}
