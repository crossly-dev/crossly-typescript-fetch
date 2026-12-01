import { exists } from '../../runtime.ts';
import { GetVaultMarketWorthResponseMarkImpliedFrom, GetVaultMarketWorthResponseMarkImpliedFromFromJSON, GetVaultMarketWorthResponseMarkImpliedFromToJSON } from './GetVaultMarketWorthResponseMarkImpliedFrom.ts';
export interface GetVaultMarketWorthResponseMark {
	cents?: number | null;
	quality: GetVaultMarketWorthResponseMarkQualityEnum;
	confidenceBps?: number | null;
	/** ± band in cents around the mark (cents x confidence), or null. */
	bandCents?: number | null;
	asOf?: string | null;
	seasoned: boolean;
	usableForRisk: boolean;
	impliedFrom?: GetVaultMarketWorthResponseMarkImpliedFrom | null;
}
export enum GetVaultMarketWorthResponseMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketWorthResponseMarkFromJSON(json: any): GetVaultMarketWorthResponseMark {
	return GetVaultMarketWorthResponseMarkFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMark {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'bandCents': json['bandCents'] ?? undefined,
		'asOf': json['asOf'] ?? undefined,
		'seasoned': json['seasoned'],
		'usableForRisk': json['usableForRisk'],
		'impliedFrom': !exists(json, 'impliedFrom') ? undefined : GetVaultMarketWorthResponseMarkImpliedFromFromJSON(json['impliedFrom']),
	};
}
export function GetVaultMarketWorthResponseMarkToJSON(value?: GetVaultMarketWorthResponseMark | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'quality': value.quality,
		'confidenceBps': value.confidenceBps,
		'bandCents': value.bandCents,
		'asOf': value.asOf,
		'seasoned': value.seasoned,
		'usableForRisk': value.usableForRisk,
		'impliedFrom': GetVaultMarketWorthResponseMarkImpliedFromToJSON(value.impliedFrom),
	};
}
