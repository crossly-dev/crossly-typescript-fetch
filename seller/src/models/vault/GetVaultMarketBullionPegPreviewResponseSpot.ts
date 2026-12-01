export interface GetVaultMarketBullionPegPreviewResponseSpot {
	label: string;
	metal: GetVaultMarketBullionPegPreviewResponseSpotMetalEnum;
	/** Cents per troy ounce of pure metal. */
	priceCents?: number | null;
	source?: string | null;
	fetchedAt?: string | null;
	/** fresh | stale | none: pegged quotes rest only on fresh spot. */
	state: GetVaultMarketBullionPegPreviewResponseSpotStateEnum;
	staleAfterSeconds: number;
}
export enum GetVaultMarketBullionPegPreviewResponseSpotMetalEnum {
	Gold = 'gold',
	Silver = 'silver',
	Platinum = 'platinum',
	Palladium = 'palladium'
}/**
*/
export enum GetVaultMarketBullionPegPreviewResponseSpotStateEnum {
	None = 'none',
	Stale = 'stale',
	Fresh = 'fresh'
}
export function GetVaultMarketBullionPegPreviewResponseSpotFromJSON(json: any): GetVaultMarketBullionPegPreviewResponseSpot {
	return GetVaultMarketBullionPegPreviewResponseSpotFromJSONTyped(json, false);
}
export function GetVaultMarketBullionPegPreviewResponseSpotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionPegPreviewResponseSpot {
	if (json == null) return json;
	return {
		'label': json['label'],
		'metal': json['metal'],
		'priceCents': json['priceCents'] ?? undefined,
		'source': json['source'] ?? undefined,
		'fetchedAt': json['fetchedAt'] ?? undefined,
		'state': json['state'],
		'staleAfterSeconds': json['staleAfterSeconds'],
	};
}
export function GetVaultMarketBullionPegPreviewResponseSpotToJSON(value?: GetVaultMarketBullionPegPreviewResponseSpot | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'metal': value.metal,
		'priceCents': value.priceCents,
		'source': value.source,
		'fetchedAt': value.fetchedAt,
		'state': value.state,
		'staleAfterSeconds': value.staleAfterSeconds,
	};
}
