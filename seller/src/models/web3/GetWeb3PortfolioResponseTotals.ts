export interface GetWeb3PortfolioResponseTotals {
	valueUsd?: number | null;
	costUsd?: number | null;
	unrealizedUsd?: number | null;
	realizedUsd?: number | null;
	holdings: number;
	valued: number;
}
export function GetWeb3PortfolioResponseTotalsFromJSON(json: any): GetWeb3PortfolioResponseTotals {
	return GetWeb3PortfolioResponseTotalsFromJSONTyped(json, false);
}
export function GetWeb3PortfolioResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseTotals {
	if (json == null) return json;
	return {
		'valueUsd': json['valueUsd'] ?? undefined,
		'costUsd': json['costUsd'] ?? undefined,
		'unrealizedUsd': json['unrealizedUsd'] ?? undefined,
		'realizedUsd': json['realizedUsd'] ?? undefined,
		'holdings': json['holdings'],
		'valued': json['valued'],
	};
}
export function GetWeb3PortfolioResponseTotalsToJSON(value?: GetWeb3PortfolioResponseTotals | null): any {
	if (value == null) return value;
	return {
		'valueUsd': value.valueUsd,
		'costUsd': value.costUsd,
		'unrealizedUsd': value.unrealizedUsd,
		'realizedUsd': value.realizedUsd,
		'holdings': value.holdings,
		'valued': value.valued,
	};
}
