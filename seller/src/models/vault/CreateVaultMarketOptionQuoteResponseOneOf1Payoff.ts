import { CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints, CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSON, CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsToJSON } from './CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints.ts';
export interface CreateVaultMarketOptionQuoteResponseOneOf1Payoff {
	points: Array<CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints>;
	breakevens: Array<number>;
	maxGainCents?: number | null;
	maxLossCents?: number | null;
}
export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON(json: any): CreateVaultMarketOptionQuoteResponseOneOf1Payoff {
	return CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponseOneOf1Payoff {
	if (json == null) return json;
	return {
		'points': ((json['points'] as Array<any>).map(CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSON)),
		'breakevens': json['breakevens'],
		'maxGainCents': json['maxGainCents'] ?? undefined,
		'maxLossCents': json['maxLossCents'] ?? undefined,
	};
}
export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON(value?: CreateVaultMarketOptionQuoteResponseOneOf1Payoff | null): any {
	if (value == null) return value;
	return {
		'points': ((value.points as Array<any>).map(CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsToJSON)),
		'breakevens': value.breakevens,
		'maxGainCents': value.maxGainCents,
		'maxLossCents': value.maxLossCents,
	};
}
