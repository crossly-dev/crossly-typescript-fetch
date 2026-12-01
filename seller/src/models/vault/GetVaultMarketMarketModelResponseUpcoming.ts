import { exists } from '../../runtime.ts';
import { GetVaultMarketMarketModelResponseCallBand, GetVaultMarketMarketModelResponseCallBandFromJSON, GetVaultMarketMarketModelResponseCallBandToJSON } from './GetVaultMarketMarketModelResponseCallBand.ts';
export interface GetVaultMarketMarketModelResponseUpcoming {
	id: string;
	kind: GetVaultMarketMarketModelResponseUpcomingKindEnum;
	opensAt: string;
	/** The published close; the real one is up to 5 s either side of it, at random. */
	closesAt: string;
	closeJitterSeconds: number;
	indicativeCents?: number | null;
	indicativeVolume?: number | null;
	imbalanceSide?: GetVaultMarketMarketModelResponseUpcomingImbalanceSideEnum;
	indicativeAt?: string | null;
	band?: GetVaultMarketMarketModelResponseCallBand | null;
}
export enum GetVaultMarketMarketModelResponseUpcomingKindEnum {
	Daily = 'daily',
	Open = 'open',
	BuyIn = 'buy_in',
	SellOff = 'sell_off',
	Reopen = 'reopen',
	Periodic = 'periodic'
}/**
*/
export enum GetVaultMarketMarketModelResponseUpcomingImbalanceSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function GetVaultMarketMarketModelResponseUpcomingFromJSON(json: any): GetVaultMarketMarketModelResponseUpcoming {
	return GetVaultMarketMarketModelResponseUpcomingFromJSONTyped(json, false);
}
export function GetVaultMarketMarketModelResponseUpcomingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseUpcoming {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'opensAt': json['opensAt'],
		'closesAt': json['closesAt'],
		'closeJitterSeconds': json['closeJitterSeconds'],
		'indicativeCents': json['indicativeCents'] ?? undefined,
		'indicativeVolume': json['indicativeVolume'] ?? undefined,
		'imbalanceSide': json['imbalanceSide'] ?? undefined,
		'indicativeAt': json['indicativeAt'] ?? undefined,
		'band': !exists(json, 'band') ? undefined : GetVaultMarketMarketModelResponseCallBandFromJSON(json['band']),
	};
}
export function GetVaultMarketMarketModelResponseUpcomingToJSON(value?: GetVaultMarketMarketModelResponseUpcoming | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'opensAt': value.opensAt,
		'closesAt': value.closesAt,
		'closeJitterSeconds': value.closeJitterSeconds,
		'indicativeCents': value.indicativeCents,
		'indicativeVolume': value.indicativeVolume,
		'imbalanceSide': value.imbalanceSide,
		'indicativeAt': value.indicativeAt,
		'band': GetVaultMarketMarketModelResponseCallBandToJSON(value.band),
	};
}
