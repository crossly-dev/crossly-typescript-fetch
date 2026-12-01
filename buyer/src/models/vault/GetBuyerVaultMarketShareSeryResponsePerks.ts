import { exists } from '../../runtime.ts';
import { GetBuyerVaultMarketShareSeryPerkResponseBadge, GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSON, GetBuyerVaultMarketShareSeryPerkResponseBadgeToJSON } from './GetBuyerVaultMarketShareSeryPerkResponseBadge.ts';
import { GetBuyerVaultMarketShareSeryPerkResponseVisit, GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSON, GetBuyerVaultMarketShareSeryPerkResponseVisitToJSON } from './GetBuyerVaultMarketShareSeryPerkResponseVisit.ts';
import { GetBuyerVaultMarketShareSeryResponsePerksViewingDays, GetBuyerVaultMarketShareSeryResponsePerksViewingDaysFromJSON, GetBuyerVaultMarketShareSeryResponsePerksViewingDaysToJSON } from './GetBuyerVaultMarketShareSeryResponsePerksViewingDays.ts';
export interface GetBuyerVaultMarketShareSeryResponsePerks {
	holder: boolean;
	shares: number;
	since?: string | null;
	pctText?: string | null;
	badge?: GetBuyerVaultMarketShareSeryPerkResponseBadge | null;
	visit?: GetBuyerVaultMarketShareSeryPerkResponseVisit | null;
	viewingDays: Array<GetBuyerVaultMarketShareSeryResponsePerksViewingDays>;
	roomOpen: boolean;
	perks: Array<string>;
}
export function GetBuyerVaultMarketShareSeryResponsePerksFromJSON(json: any): GetBuyerVaultMarketShareSeryResponsePerks {
	return GetBuyerVaultMarketShareSeryResponsePerksFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponsePerksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponsePerks {
	if (json == null) return json;
	return {
		'holder': json['holder'],
		'shares': json['shares'],
		'since': json['since'] ?? undefined,
		'pctText': json['pctText'] ?? undefined,
		'badge': !exists(json, 'badge') ? undefined : GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSON(json['badge']),
		'visit': !exists(json, 'visit') ? undefined : GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSON(json['visit']),
		'viewingDays': ((json['viewingDays'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponsePerksViewingDaysFromJSON)),
		'roomOpen': json['roomOpen'],
		'perks': json['perks'],
	};
}
export function GetBuyerVaultMarketShareSeryResponsePerksToJSON(value?: GetBuyerVaultMarketShareSeryResponsePerks | null): any {
	if (value == null) return value;
	return {
		'holder': value.holder,
		'shares': value.shares,
		'since': value.since,
		'pctText': value.pctText,
		'badge': GetBuyerVaultMarketShareSeryPerkResponseBadgeToJSON(value.badge),
		'visit': GetBuyerVaultMarketShareSeryPerkResponseVisitToJSON(value.visit),
		'viewingDays': ((value.viewingDays as Array<any>).map(GetBuyerVaultMarketShareSeryResponsePerksViewingDaysToJSON)),
		'roomOpen': value.roomOpen,
		'perks': value.perks,
	};
}
