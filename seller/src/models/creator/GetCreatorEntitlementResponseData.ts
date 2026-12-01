import { exists } from '../../runtime.ts';
import { GetCreatorEntitlementResponseDataLimits, GetCreatorEntitlementResponseDataLimitsFromJSON, GetCreatorEntitlementResponseDataLimitsToJSON } from './GetCreatorEntitlementResponseDataLimits.ts';
export interface GetCreatorEntitlementResponseData {
	tier?: string;
	requiredTier?: string;
	canAuthor?: boolean;
	grandfathered?: boolean;
	canReadAndGetPaid?: boolean;
	toolboxPaidAssets?: boolean;
	limits?: GetCreatorEntitlementResponseDataLimits;
	upgradeTier?: string | null;
	upgradeUrl?: string;
}
export function GetCreatorEntitlementResponseDataFromJSON(json: any): GetCreatorEntitlementResponseData {
	return GetCreatorEntitlementResponseDataFromJSONTyped(json, false);
}
export function GetCreatorEntitlementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponseData {
	if (json == null) return json;
	return {
		'tier': json['tier'] ?? undefined,
		'requiredTier': json['requiredTier'] ?? undefined,
		'canAuthor': json['canAuthor'] ?? undefined,
		'grandfathered': json['grandfathered'] ?? undefined,
		'canReadAndGetPaid': json['canReadAndGetPaid'] ?? undefined,
		'toolboxPaidAssets': json['toolboxPaidAssets'] ?? undefined,
		'limits': !exists(json, 'limits') ? undefined : GetCreatorEntitlementResponseDataLimitsFromJSON(json['limits']),
		'upgradeTier': json['upgradeTier'] ?? undefined,
		'upgradeUrl': json['upgradeUrl'] ?? undefined,
	};
}
export function GetCreatorEntitlementResponseDataToJSON(value?: GetCreatorEntitlementResponseData | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'requiredTier': value.requiredTier,
		'canAuthor': value.canAuthor,
		'grandfathered': value.grandfathered,
		'canReadAndGetPaid': value.canReadAndGetPaid,
		'toolboxPaidAssets': value.toolboxPaidAssets,
		'limits': GetCreatorEntitlementResponseDataLimitsToJSON(value.limits),
		'upgradeTier': value.upgradeTier,
		'upgradeUrl': value.upgradeUrl,
	};
}
