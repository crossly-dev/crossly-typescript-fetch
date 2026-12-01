import { exists } from '../../runtime.ts';
import { GetVaultMarketShareSeryPerkResponseBadge, GetVaultMarketShareSeryPerkResponseBadgeFromJSON, GetVaultMarketShareSeryPerkResponseBadgeToJSON } from './GetVaultMarketShareSeryPerkResponseBadge.ts';
import { GetVaultMarketShareSeryPerkResponseVisit, GetVaultMarketShareSeryPerkResponseVisitFromJSON, GetVaultMarketShareSeryPerkResponseVisitToJSON } from './GetVaultMarketShareSeryPerkResponseVisit.ts';
import { GetVaultMarketShareSeryResponsePerksViewingDays, GetVaultMarketShareSeryResponsePerksViewingDaysFromJSON, GetVaultMarketShareSeryResponsePerksViewingDaysToJSON } from './GetVaultMarketShareSeryResponsePerksViewingDays.ts';
export interface GetVaultMarketShareSeryResponsePerks {
	holder: boolean;
	shares: number;
	since?: string | null;
	pctText?: string | null;
	badge?: GetVaultMarketShareSeryPerkResponseBadge | null;
	visit?: GetVaultMarketShareSeryPerkResponseVisit | null;
	viewingDays: Array<GetVaultMarketShareSeryResponsePerksViewingDays>;
	roomOpen: boolean;
	perks: Array<string>;
}
export function GetVaultMarketShareSeryResponsePerksFromJSON(json: any): GetVaultMarketShareSeryResponsePerks {
	return GetVaultMarketShareSeryResponsePerksFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponsePerksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponsePerks {
	if (json == null) return json;
	return {
		'holder': json['holder'],
		'shares': json['shares'],
		'since': json['since'] ?? undefined,
		'pctText': json['pctText'] ?? undefined,
		'badge': !exists(json, 'badge') ? undefined : GetVaultMarketShareSeryPerkResponseBadgeFromJSON(json['badge']),
		'visit': !exists(json, 'visit') ? undefined : GetVaultMarketShareSeryPerkResponseVisitFromJSON(json['visit']),
		'viewingDays': ((json['viewingDays'] as Array<any>).map(GetVaultMarketShareSeryResponsePerksViewingDaysFromJSON)),
		'roomOpen': json['roomOpen'],
		'perks': json['perks'],
	};
}
export function GetVaultMarketShareSeryResponsePerksToJSON(value?: GetVaultMarketShareSeryResponsePerks | null): any {
	if (value == null) return value;
	return {
		'holder': value.holder,
		'shares': value.shares,
		'since': value.since,
		'pctText': value.pctText,
		'badge': GetVaultMarketShareSeryPerkResponseBadgeToJSON(value.badge),
		'visit': GetVaultMarketShareSeryPerkResponseVisitToJSON(value.visit),
		'viewingDays': ((value.viewingDays as Array<any>).map(GetVaultMarketShareSeryResponsePerksViewingDaysToJSON)),
		'roomOpen': value.roomOpen,
		'perks': value.perks,
	};
}
