import { CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown, CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOf1Preview {
	equityCents: number;
	requirementCents: number;
	excessCents: number;
	breakdown: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown;
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1Preview {
	return CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1Preview {
	if (json == null) return json;
	return {
		'equityCents': json['equityCents'],
		'requirementCents': json['requirementCents'],
		'excessCents': json['excessCents'],
		'breakdown': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownFromJSON(json['breakdown']),
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1Preview | null): any {
	if (value == null) return value;
	return {
		'equityCents': value.equityCents,
		'requirementCents': value.requirementCents,
		'excessCents': value.excessCents,
		'breakdown': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownToJSON(value.breakdown),
	};
}
