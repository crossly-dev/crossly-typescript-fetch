import { exists } from '../../runtime.ts';
import { GetGroupBuyResponseDataPlacement, GetGroupBuyResponseDataPlacementFromJSON, GetGroupBuyResponseDataPlacementToJSON } from './GetGroupBuyResponseDataPlacement.ts';
import { MinQtyPriceCents, MinQtyPriceCentsFromJSON, MinQtyPriceCentsToJSON } from '../common/MinQtyPriceCents.ts';
export interface UpdateGroupBuyRequest {
	title?: string | null;
	description?: string | null;
	tiers?: Array<MinQtyPriceCents>;
	goalQty?: number | null;
	minQtyToProceed?: number;
	perBuyerMax?: number;
	paymentMode?: UpdateGroupBuyRequestPaymentModeEnum;
	goalMiss?: UpdateGroupBuyRequestGoalMissEnum;
	extendDays?: number;
	visibility?: UpdateGroupBuyRequestVisibilityEnum;
	visibilityTierId?: string | null;
	placement?: GetGroupBuyResponseDataPlacement;
	shareCopy?: string | null;
	shareImageUrl?: string | null;
}
export enum UpdateGroupBuyRequestPaymentModeEnum {
	Authorize = 'authorize',
	PayRefund = 'pay_refund'
}/**
*/
export enum UpdateGroupBuyRequestGoalMissEnum {
	Cancel = 'cancel',
	Proceed = 'proceed',
	ExtendOnce = 'extend_once'
}/**
*/
export enum UpdateGroupBuyRequestVisibilityEnum {
	Link = 'link',
	Public = 'public',
	Followers = 'followers',
	LoyaltyTier = 'loyalty_tier'
}
export function UpdateGroupBuyRequestFromJSON(json: any): UpdateGroupBuyRequest {
	return UpdateGroupBuyRequestFromJSONTyped(json, false);
}
export function UpdateGroupBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateGroupBuyRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'tiers': !exists(json, 'tiers') ? undefined : ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
		'goalQty': json['goalQty'] ?? undefined,
		'minQtyToProceed': json['minQtyToProceed'] ?? undefined,
		'perBuyerMax': json['perBuyerMax'] ?? undefined,
		'paymentMode': json['paymentMode'] ?? undefined,
		'goalMiss': json['goalMiss'] ?? undefined,
		'extendDays': json['extendDays'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'visibilityTierId': json['visibilityTierId'] ?? undefined,
		'placement': !exists(json, 'placement') ? undefined : GetGroupBuyResponseDataPlacementFromJSON(json['placement']),
		'shareCopy': json['shareCopy'] ?? undefined,
		'shareImageUrl': json['shareImageUrl'] ?? undefined,
	};
}
export function UpdateGroupBuyRequestToJSON(value?: UpdateGroupBuyRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'tiers': value.tiers === undefined ? undefined : ((value.tiers as Array<any>).map(MinQtyPriceCentsToJSON)),
		'goalQty': value.goalQty,
		'minQtyToProceed': value.minQtyToProceed,
		'perBuyerMax': value.perBuyerMax,
		'paymentMode': value.paymentMode,
		'goalMiss': value.goalMiss,
		'extendDays': value.extendDays,
		'visibility': value.visibility,
		'visibilityTierId': value.visibilityTierId,
		'placement': GetGroupBuyResponseDataPlacementToJSON(value.placement),
		'shareCopy': value.shareCopy,
		'shareImageUrl': value.shareImageUrl,
	};
}
