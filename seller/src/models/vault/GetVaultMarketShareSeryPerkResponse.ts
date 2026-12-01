import { exists } from '../../runtime.ts';
import { GetVaultMarketShareSeryPerkResponseBadge, GetVaultMarketShareSeryPerkResponseBadgeFromJSON, GetVaultMarketShareSeryPerkResponseBadgeToJSON } from './GetVaultMarketShareSeryPerkResponseBadge.ts';
import { GetVaultMarketShareSeryPerkResponseViewingDays, GetVaultMarketShareSeryPerkResponseViewingDaysFromJSON, GetVaultMarketShareSeryPerkResponseViewingDaysToJSON } from './GetVaultMarketShareSeryPerkResponseViewingDays.ts';
import { GetVaultMarketShareSeryPerkResponseVisit, GetVaultMarketShareSeryPerkResponseVisitFromJSON, GetVaultMarketShareSeryPerkResponseVisitToJSON } from './GetVaultMarketShareSeryPerkResponseVisit.ts';
export interface GetVaultMarketShareSeryPerkResponse {
	holder: boolean;
	shares: number;
	since?: string | null;
	pctText?: string | null;
	badge?: GetVaultMarketShareSeryPerkResponseBadge | null;
	visit?: GetVaultMarketShareSeryPerkResponseVisit | null;
	viewingDays: Array<GetVaultMarketShareSeryPerkResponseViewingDays>;
	roomOpen: boolean;
	perks: Array<string>;
}
export function GetVaultMarketShareSeryPerkResponseFromJSON(json: any): GetVaultMarketShareSeryPerkResponse {
	return GetVaultMarketShareSeryPerkResponseFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponse {
	if (json == null) return json;
	return {
		'holder': json['holder'],
		'shares': json['shares'],
		'since': json['since'] ?? undefined,
		'pctText': json['pctText'] ?? undefined,
		'badge': !exists(json, 'badge') ? undefined : GetVaultMarketShareSeryPerkResponseBadgeFromJSON(json['badge']),
		'visit': !exists(json, 'visit') ? undefined : GetVaultMarketShareSeryPerkResponseVisitFromJSON(json['visit']),
		'viewingDays': ((json['viewingDays'] as Array<any>).map(GetVaultMarketShareSeryPerkResponseViewingDaysFromJSON)),
		'roomOpen': json['roomOpen'],
		'perks': json['perks'],
	};
}
export function GetVaultMarketShareSeryPerkResponseToJSON(value?: GetVaultMarketShareSeryPerkResponse | null): any {
	if (value == null) return value;
	return {
		'holder': value.holder,
		'shares': value.shares,
		'since': value.since,
		'pctText': value.pctText,
		'badge': GetVaultMarketShareSeryPerkResponseBadgeToJSON(value.badge),
		'visit': GetVaultMarketShareSeryPerkResponseVisitToJSON(value.visit),
		'viewingDays': ((value.viewingDays as Array<any>).map(GetVaultMarketShareSeryPerkResponseViewingDaysToJSON)),
		'roomOpen': value.roomOpen,
		'perks': value.perks,
	};
}
