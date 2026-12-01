export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents {
	categoriesCents: number;
	cbxCents: number;
	liquidityCents: number;
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents {
	return CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents {
	if (json == null) return json;
	return {
		'categoriesCents': json['categoriesCents'],
		'cbxCents': json['cbxCents'],
		'liquidityCents': json['liquidityCents'],
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents | null): any {
	if (value == null) return value;
	return {
		'categoriesCents': value.categoriesCents,
		'cbxCents': value.cbxCents,
		'liquidityCents': value.liquidityCents,
	};
}
