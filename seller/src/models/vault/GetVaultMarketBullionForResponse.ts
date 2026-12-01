import { exists } from '../../runtime.ts';
import { GetVaultMarketBullionForResponseFamilies, GetVaultMarketBullionForResponseFamiliesFromJSON, GetVaultMarketBullionForResponseFamiliesToJSON } from './GetVaultMarketBullionForResponseFamilies.ts';
import { GetVaultMarketBullionForResponseSpot, GetVaultMarketBullionForResponseSpotFromJSON, GetVaultMarketBullionForResponseSpotToJSON } from './GetVaultMarketBullionForResponseSpot.ts';
export interface GetVaultMarketBullionForResponse {
	bookKey: string;
	families: Array<GetVaultMarketBullionForResponseFamilies>;
	spot?: GetVaultMarketBullionForResponseSpot | null;
	meltReferenceCents?: number | null;
}
export function GetVaultMarketBullionForResponseFromJSON(json: any): GetVaultMarketBullionForResponse {
	return GetVaultMarketBullionForResponseFromJSONTyped(json, false);
}
export function GetVaultMarketBullionForResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionForResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'families': ((json['families'] as Array<any>).map(GetVaultMarketBullionForResponseFamiliesFromJSON)),
		'spot': !exists(json, 'spot') ? undefined : GetVaultMarketBullionForResponseSpotFromJSON(json['spot']),
		'meltReferenceCents': json['meltReferenceCents'] ?? undefined,
	};
}
export function GetVaultMarketBullionForResponseToJSON(value?: GetVaultMarketBullionForResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'families': ((value.families as Array<any>).map(GetVaultMarketBullionForResponseFamiliesToJSON)),
		'spot': GetVaultMarketBullionForResponseSpotToJSON(value.spot),
		'meltReferenceCents': value.meltReferenceCents,
	};
}
