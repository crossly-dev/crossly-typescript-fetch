import { exists } from '../../runtime.ts';
import { GetVaultMarketWorthResponseMineSellNow, GetVaultMarketWorthResponseMineSellNowFromJSON, GetVaultMarketWorthResponseMineSellNowToJSON } from './GetVaultMarketWorthResponseMineSellNow.ts';
/** Null when signed out. */
export interface GetVaultMarketWorthResponseMine {
	units: number;
	sellableUnits: number;
	/** The unit Instant Exit would sell first (the oldest free one), or null. */
	sellUnitId?: string | null;
	sellableUnitIds: Array<string>;
	atMarkCents?: number | null;
	sellNow?: GetVaultMarketWorthResponseMineSellNow | null;
}
export function GetVaultMarketWorthResponseMineFromJSON(json: any): GetVaultMarketWorthResponseMine {
	return GetVaultMarketWorthResponseMineFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMine {
	if (json == null) return json;
	return {
		'units': json['units'],
		'sellableUnits': json['sellableUnits'],
		'sellUnitId': json['sellUnitId'] ?? undefined,
		'sellableUnitIds': json['sellableUnitIds'],
		'atMarkCents': json['atMarkCents'] ?? undefined,
		'sellNow': !exists(json, 'sellNow') ? undefined : GetVaultMarketWorthResponseMineSellNowFromJSON(json['sellNow']),
	};
}
export function GetVaultMarketWorthResponseMineToJSON(value?: GetVaultMarketWorthResponseMine | null): any {
	if (value == null) return value;
	return {
		'units': value.units,
		'sellableUnits': value.sellableUnits,
		'sellUnitId': value.sellUnitId,
		'sellableUnitIds': value.sellableUnitIds,
		'atMarkCents': value.atMarkCents,
		'sellNow': GetVaultMarketWorthResponseMineSellNowToJSON(value.sellNow),
	};
}
