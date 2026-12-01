export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
	equityCents?: number | null;
	requirementCents?: number | null;
	excessCents?: number | null;
	floorCents?: number | null;
	grossCents?: number | null;
	state?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentStateEnum;
	calledAt?: string | null;
	callDeadline?: string | null;
	positionsToAuction: Array<string>;
	breakdown?: { [key: string]: any; } | null;
	computedAt?: string | null;
	stale: boolean;
	equityBasis?: string | null;
}
export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentStateEnum {
	Healthy = 'healthy',
	Call = 'call',
	BuyIn = 'buy_in'
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
	return CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
	if (json == null) return json;
	return {
		'equityCents': json['equityCents'] ?? undefined,
		'requirementCents': json['requirementCents'] ?? undefined,
		'excessCents': json['excessCents'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'grossCents': json['grossCents'] ?? undefined,
		'state': json['state'] ?? undefined,
		'calledAt': json['calledAt'] ?? undefined,
		'callDeadline': json['callDeadline'] ?? undefined,
		'positionsToAuction': json['positionsToAuction'],
		'breakdown': json['breakdown'] ?? undefined,
		'computedAt': json['computedAt'] ?? undefined,
		'stale': json['stale'],
		'equityBasis': json['equityBasis'] ?? undefined,
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent | null): any {
	if (value == null) return value;
	return {
		'equityCents': value.equityCents,
		'requirementCents': value.requirementCents,
		'excessCents': value.excessCents,
		'floorCents': value.floorCents,
		'grossCents': value.grossCents,
		'state': value.state,
		'calledAt': value.calledAt,
		'callDeadline': value.callDeadline,
		'positionsToAuction': value.positionsToAuction,
		'breakdown': value.breakdown,
		'computedAt': value.computedAt,
		'stale': value.stale,
		'equityBasis': value.equityBasis,
	};
}
