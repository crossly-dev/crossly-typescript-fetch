import { exists } from '../../runtime.ts';
import { CreateGroupBuyRequestPlacement, CreateGroupBuyRequestPlacementFromJSON, CreateGroupBuyRequestPlacementToJSON } from './CreateGroupBuyRequestPlacement.ts';
import { MinQtyPriceCents, MinQtyPriceCentsFromJSON, MinQtyPriceCentsToJSON } from '../common/MinQtyPriceCents.ts';
export interface CreateGroupBuyRequest {
	listingSlug: string;
	tiers: Array<MinQtyPriceCents>;
	title?: string | null;
	description?: string | null;
	/** The headline goal (units). Default: the top tier's quantity. */
	goalQty?: number | null;
	/** Fewer units committed than this at the deadline → the goal-miss policy runs. */
	minQtyToProceed?: number;
	perBuyerMax?: number;
	/** ISO deadline; or `days` from now. */
	endsAt?: string | null;
	days?: number;
	paymentMode?: CreateGroupBuyRequestPaymentModeEnum;
	goalMiss?: CreateGroupBuyRequestGoalMissEnum;
	/** Days added once by `extend_once`. */
	extendDays?: number;
	visibility?: CreateGroupBuyRequestVisibilityEnum;
	visibilityTierId?: string | null;
	placement?: CreateGroupBuyRequestPlacement;
	shareCopy?: string | null;
	shareImageUrl?: string | null;
}
export enum CreateGroupBuyRequestPaymentModeEnum {
	Authorize = 'authorize',
	PayRefund = 'pay_refund'
}/**
*/
export enum CreateGroupBuyRequestGoalMissEnum {
	Cancel = 'cancel',
	Proceed = 'proceed',
	ExtendOnce = 'extend_once'
}/**
*/
export enum CreateGroupBuyRequestVisibilityEnum {
	Link = 'link',
	Public = 'public',
	Followers = 'followers',
	LoyaltyTier = 'loyalty_tier'
}
export function CreateGroupBuyRequestFromJSON(json: any): CreateGroupBuyRequest {
	return CreateGroupBuyRequestFromJSONTyped(json, false);
}
export function CreateGroupBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyRequest {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'tiers': ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'goalQty': json['goalQty'] ?? undefined,
		'minQtyToProceed': json['minQtyToProceed'] ?? undefined,
		'perBuyerMax': json['perBuyerMax'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'days': json['days'] ?? undefined,
		'paymentMode': json['paymentMode'] ?? undefined,
		'goalMiss': json['goalMiss'] ?? undefined,
		'extendDays': json['extendDays'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'visibilityTierId': json['visibilityTierId'] ?? undefined,
		'placement': !exists(json, 'placement') ? undefined : CreateGroupBuyRequestPlacementFromJSON(json['placement']),
		'shareCopy': json['shareCopy'] ?? undefined,
		'shareImageUrl': json['shareImageUrl'] ?? undefined,
	};
}
export function CreateGroupBuyRequestToJSON(value?: CreateGroupBuyRequest | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'tiers': ((value.tiers as Array<any>).map(MinQtyPriceCentsToJSON)),
		'title': value.title,
		'description': value.description,
		'goalQty': value.goalQty,
		'minQtyToProceed': value.minQtyToProceed,
		'perBuyerMax': value.perBuyerMax,
		'endsAt': value.endsAt,
		'days': value.days,
		'paymentMode': value.paymentMode,
		'goalMiss': value.goalMiss,
		'extendDays': value.extendDays,
		'visibility': value.visibility,
		'visibilityTierId': value.visibilityTierId,
		'placement': CreateGroupBuyRequestPlacementToJSON(value.placement),
		'shareCopy': value.shareCopy,
		'shareImageUrl': value.shareImageUrl,
	};
}
