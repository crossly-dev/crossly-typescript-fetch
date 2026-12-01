export interface CreateVaultMarketShareInvestorRequest {
	acceptTerms: string;
	accredited?: boolean | null;
	annualIncomeCents?: number | null;
	netWorthCents?: number | null;
}
export function CreateVaultMarketShareInvestorRequestFromJSON(json: any): CreateVaultMarketShareInvestorRequest {
	return CreateVaultMarketShareInvestorRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareInvestorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareInvestorRequest {
	if (json == null) return json;
	return {
		'acceptTerms': json['acceptTerms'],
		'accredited': json['accredited'] ?? undefined,
		'annualIncomeCents': json['annualIncomeCents'] ?? undefined,
		'netWorthCents': json['netWorthCents'] ?? undefined,
	};
}
export function CreateVaultMarketShareInvestorRequestToJSON(value?: CreateVaultMarketShareInvestorRequest | null): any {
	if (value == null) return value;
	return {
		'acceptTerms': value.acceptTerms,
		'accredited': value.accredited,
		'annualIncomeCents': value.annualIncomeCents,
		'netWorthCents': value.netWorthCents,
	};
}
