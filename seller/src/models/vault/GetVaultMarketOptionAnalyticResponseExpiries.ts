import { exists } from '../../runtime.ts';
import { GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove, GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON, GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON } from './GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove.ts';
import { GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest, GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON, GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON } from './GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest.ts';
export interface GetVaultMarketOptionAnalyticResponseExpiries {
	day: string;
	daysLeft: number;
	atmIv?: number | null;
	expectedMove?: GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove | null;
	openInterest: GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest;
	volume30d: GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest;
	points: number;
}
export function GetVaultMarketOptionAnalyticResponseExpiriesFromJSON(json: any): GetVaultMarketOptionAnalyticResponseExpiries {
	return GetVaultMarketOptionAnalyticResponseExpiriesFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseExpiries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'daysLeft': json['daysLeft'],
		'atmIv': json['atmIv'] ?? undefined,
		'expectedMove': !exists(json, 'expectedMove') ? undefined : GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON(json['expectedMove']),
		'openInterest': GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json['openInterest']),
		'volume30d': GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json['volume30d']),
		'points': json['points'],
	};
}
export function GetVaultMarketOptionAnalyticResponseExpiriesToJSON(value?: GetVaultMarketOptionAnalyticResponseExpiries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'daysLeft': value.daysLeft,
		'atmIv': value.atmIv,
		'expectedMove': GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON(value.expectedMove),
		'openInterest': GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value.openInterest),
		'volume30d': GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value.volume30d),
		'points': value.points,
	};
}
