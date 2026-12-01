export interface GetVaultMarketNavResponseOptionsPositions {
	symbol: string;
	underlying: string;
	venue: GetVaultMarketNavResponseOptionsPositionsVenueEnum;
	qtyMilli: number;
	markCents?: number | null;
	valueCents?: number | null;
	unrealizedCents?: number | null;
}
export enum GetVaultMarketNavResponseOptionsPositionsVenueEnum {
	Self = 'self',
	Partner = 'partner'
}
export function GetVaultMarketNavResponseOptionsPositionsFromJSON(json: any): GetVaultMarketNavResponseOptionsPositions {
	return GetVaultMarketNavResponseOptionsPositionsFromJSONTyped(json, false);
}
export function GetVaultMarketNavResponseOptionsPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseOptionsPositions {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'underlying': json['underlying'],
		'venue': json['venue'],
		'qtyMilli': json['qtyMilli'],
		'markCents': json['markCents'] ?? undefined,
		'valueCents': json['valueCents'] ?? undefined,
		'unrealizedCents': json['unrealizedCents'] ?? undefined,
	};
}
export function GetVaultMarketNavResponseOptionsPositionsToJSON(value?: GetVaultMarketNavResponseOptionsPositions | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'underlying': value.underlying,
		'venue': value.venue,
		'qtyMilli': value.qtyMilli,
		'markCents': value.markCents,
		'valueCents': value.valueCents,
		'unrealizedCents': value.unrealizedCents,
	};
}
