import { CreateVaultMarketOptionQuoteResponseOneOfContract, CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON, CreateVaultMarketOptionQuoteResponseOneOfContractToJSON } from './CreateVaultMarketOptionQuoteResponseOneOfContract.ts';
export interface CreateVaultMarketOptionStrategyPreviewResponseLegs {
	contract: CreateVaultMarketOptionQuoteResponseOneOfContract;
	side: CreateVaultMarketOptionStrategyPreviewResponseLegsSideEnum;
	ratio: number;
	bidCents?: number | null;
	askCents?: number | null;
	refCents: number;
	marketCents: number;
	iv?: number | null;
}
export enum CreateVaultMarketOptionStrategyPreviewResponseLegsSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponseLegs {
	return CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponseLegs {
	if (json == null) return json;
	return {
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json['contract']),
		'side': json['side'],
		'ratio': json['ratio'],
		'bidCents': json['bidCents'] ?? undefined,
		'askCents': json['askCents'] ?? undefined,
		'refCents': json['refCents'],
		'marketCents': json['marketCents'],
		'iv': json['iv'] ?? undefined,
	};
}
export function CreateVaultMarketOptionStrategyPreviewResponseLegsToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponseLegs | null): any {
	if (value == null) return value;
	return {
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value.contract),
		'side': value.side,
		'ratio': value.ratio,
		'bidCents': value.bidCents,
		'askCents': value.askCents,
		'refCents': value.refCents,
		'marketCents': value.marketCents,
		'iv': value.iv,
	};
}
