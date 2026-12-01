import { GetVaultMarketWorldFloorBoardResponseHeat, GetVaultMarketWorldFloorBoardResponseHeatFromJSON, GetVaultMarketWorldFloorBoardResponseHeatToJSON } from './GetVaultMarketWorldFloorBoardResponseHeat.ts';
import { GetVaultMarketWorldFloorBoardResponseOdds, GetVaultMarketWorldFloorBoardResponseOddsFromJSON, GetVaultMarketWorldFloorBoardResponseOddsToJSON } from './GetVaultMarketWorldFloorBoardResponseOdds.ts';
import { GetVaultMarketWorldFloorBoardResponseShares, GetVaultMarketWorldFloorBoardResponseSharesFromJSON, GetVaultMarketWorldFloorBoardResponseSharesToJSON } from './GetVaultMarketWorldFloorBoardResponseShares.ts';
export interface GetVaultMarketWorldFloorBoardResponse {
	asOf: string;
	odds: Array<GetVaultMarketWorldFloorBoardResponseOdds>;
	heat: Array<GetVaultMarketWorldFloorBoardResponseHeat>;
	shares: Array<GetVaultMarketWorldFloorBoardResponseShares>;
	quality: string;
	note: string;
}
export function GetVaultMarketWorldFloorBoardResponseFromJSON(json: any): GetVaultMarketWorldFloorBoardResponse {
	return GetVaultMarketWorldFloorBoardResponseFromJSONTyped(json, false);
}
export function GetVaultMarketWorldFloorBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorBoardResponse {
	if (json == null) return json;
	return {
		'asOf': json['asOf'],
		'odds': ((json['odds'] as Array<any>).map(GetVaultMarketWorldFloorBoardResponseOddsFromJSON)),
		'heat': ((json['heat'] as Array<any>).map(GetVaultMarketWorldFloorBoardResponseHeatFromJSON)),
		'shares': ((json['shares'] as Array<any>).map(GetVaultMarketWorldFloorBoardResponseSharesFromJSON)),
		'quality': json['quality'],
		'note': json['note'],
	};
}
export function GetVaultMarketWorldFloorBoardResponseToJSON(value?: GetVaultMarketWorldFloorBoardResponse | null): any {
	if (value == null) return value;
	return {
		'asOf': value.asOf,
		'odds': ((value.odds as Array<any>).map(GetVaultMarketWorldFloorBoardResponseOddsToJSON)),
		'heat': ((value.heat as Array<any>).map(GetVaultMarketWorldFloorBoardResponseHeatToJSON)),
		'shares': ((value.shares as Array<any>).map(GetVaultMarketWorldFloorBoardResponseSharesToJSON)),
		'quality': value.quality,
		'note': value.note,
	};
}
