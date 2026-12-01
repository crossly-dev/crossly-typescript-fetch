import { GetVaultMarketBullionPegPreviewResponseSpot, GetVaultMarketBullionPegPreviewResponseSpotFromJSON, GetVaultMarketBullionPegPreviewResponseSpotToJSON } from './GetVaultMarketBullionPegPreviewResponseSpot.ts';
export interface GetVaultMarketBullionPegPreviewResponse {
	bookKey: string;
	spot: GetVaultMarketBullionPegPreviewResponseSpot;
	priceCents?: number | null;
	peg: string;
	/** Why there is no price: spot is stale or missing, so a pegged quote would be pulled. */
	note?: string | null;
}
export function GetVaultMarketBullionPegPreviewResponseFromJSON(json: any): GetVaultMarketBullionPegPreviewResponse {
	return GetVaultMarketBullionPegPreviewResponseFromJSONTyped(json, false);
}
export function GetVaultMarketBullionPegPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionPegPreviewResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'spot': GetVaultMarketBullionPegPreviewResponseSpotFromJSON(json['spot']),
		'priceCents': json['priceCents'] ?? undefined,
		'peg': json['peg'],
		'note': json['note'] ?? undefined,
	};
}
export function GetVaultMarketBullionPegPreviewResponseToJSON(value?: GetVaultMarketBullionPegPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'spot': GetVaultMarketBullionPegPreviewResponseSpotToJSON(value.spot),
		'priceCents': value.priceCents,
		'peg': value.peg,
		'note': value.note,
	};
}
