import { exists } from '../../runtime.ts';
import { GetVaultMarketMarketModelResponseLuldBand, GetVaultMarketMarketModelResponseLuldBandFromJSON, GetVaultMarketMarketModelResponseLuldBandToJSON } from './GetVaultMarketMarketModelResponseLuldBand.ts';
export interface GetVaultMarketMarketModelResponseLuld {
	referenceCents?: number | null;
	band?: GetVaultMarketMarketModelResponseLuldBand | null;
	opening: boolean;
	phase: GetVaultMarketMarketModelResponseLuldPhaseEnum;
	limitSince?: string | null;
	pausedUntil?: string | null;
}
export enum GetVaultMarketMarketModelResponseLuldPhaseEnum {
	Limit = 'limit',
	Paused = 'paused',
	Normal = 'normal'
}
export function GetVaultMarketMarketModelResponseLuldFromJSON(json: any): GetVaultMarketMarketModelResponseLuld {
	return GetVaultMarketMarketModelResponseLuldFromJSONTyped(json, false);
}
export function GetVaultMarketMarketModelResponseLuldFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseLuld {
	if (json == null) return json;
	return {
		'referenceCents': json['referenceCents'] ?? undefined,
		'band': !exists(json, 'band') ? undefined : GetVaultMarketMarketModelResponseLuldBandFromJSON(json['band']),
		'opening': json['opening'],
		'phase': json['phase'],
		'limitSince': json['limitSince'] ?? undefined,
		'pausedUntil': json['pausedUntil'] ?? undefined,
	};
}
export function GetVaultMarketMarketModelResponseLuldToJSON(value?: GetVaultMarketMarketModelResponseLuld | null): any {
	if (value == null) return value;
	return {
		'referenceCents': value.referenceCents,
		'band': GetVaultMarketMarketModelResponseLuldBandToJSON(value.band),
		'opening': value.opening,
		'phase': value.phase,
		'limitSince': value.limitSince,
		'pausedUntil': value.pausedUntil,
	};
}
