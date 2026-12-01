export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
	usdCents: number;
	cbxValueCents: number;
	basis?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashBasisEnum;
	freeCents?: number | null;
	lockedCents?: number | null;
}
export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashBasisEnum {
	CustodianSplit = 'custodian_split',
	AssumedFree = 'assumed_free'
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
	return CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
	if (json == null) return json;
	return {
		'usdCents': json['usdCents'],
		'cbxValueCents': json['cbxValueCents'],
		'basis': json['basis'] ?? undefined,
		'freeCents': json['freeCents'] ?? undefined,
		'lockedCents': json['lockedCents'] ?? undefined,
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash | null): any {
	if (value == null) return value;
	return {
		'usdCents': value.usdCents,
		'cbxValueCents': value.cbxValueCents,
		'basis': value.basis,
		'freeCents': value.freeCents,
		'lockedCents': value.lockedCents,
	};
}
