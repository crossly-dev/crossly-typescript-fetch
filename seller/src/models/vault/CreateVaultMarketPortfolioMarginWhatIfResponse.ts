import { CreateVaultMarketPortfolioMarginWhatIfResponseBefore, CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSON, CreateVaultMarketPortfolioMarginWhatIfResponseBeforeToJSON } from './CreateVaultMarketPortfolioMarginWhatIfResponseBefore.ts';
export interface CreateVaultMarketPortfolioMarginWhatIfResponse {
	bookKey: string;
	side: CreateVaultMarketPortfolioMarginWhatIfResponseSideEnum;
	units: number;
	markCents: number;
	before: CreateVaultMarketPortfolioMarginWhatIfResponseBefore;
	after: CreateVaultMarketPortfolioMarginWhatIfResponseBefore;
	changeCents: number;
	note: string;
}
export enum CreateVaultMarketPortfolioMarginWhatIfResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function CreateVaultMarketPortfolioMarginWhatIfResponseFromJSON(json: any): CreateVaultMarketPortfolioMarginWhatIfResponse {
	return CreateVaultMarketPortfolioMarginWhatIfResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginWhatIfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginWhatIfResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'side': json['side'],
		'units': json['units'],
		'markCents': json['markCents'],
		'before': CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSON(json['before']),
		'after': CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSON(json['after']),
		'changeCents': json['changeCents'],
		'note': json['note'],
	};
}
export function CreateVaultMarketPortfolioMarginWhatIfResponseToJSON(value?: CreateVaultMarketPortfolioMarginWhatIfResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'side': value.side,
		'units': value.units,
		'markCents': value.markCents,
		'before': CreateVaultMarketPortfolioMarginWhatIfResponseBeforeToJSON(value.before),
		'after': CreateVaultMarketPortfolioMarginWhatIfResponseBeforeToJSON(value.after),
		'changeCents': value.changeCents,
		'note': value.note,
	};
}
