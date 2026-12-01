import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGroupBuyRequestPlacement,
  CreateGroupBuyRequestPlacementFromJSON,
  CreateGroupBuyRequestPlacementFromJSONTyped,
  CreateGroupBuyRequestPlacementToJSON,
} from './CreateGroupBuyRequestPlacement.ts';
import {
  MinQtyPriceCents,
  MinQtyPriceCentsFromJSON,
  MinQtyPriceCentsFromJSONTyped,
  MinQtyPriceCentsToJSON,
} from '../common/MinQtyPriceCents.ts';

export interface CreateGroupBuyRequest {
  listingSlug: string;
  tiers: Array<MinQtyPriceCents>;
  title?: string | null;
  description?: string | null;
  /**
   * The headline goal (units). Default: the top tier's quantity.
   */
  goalQty?: number | null;
  /**
   * Fewer units committed than this at the deadline → the goal-miss policy runs.
   */
  minQtyToProceed?: number;
  perBuyerMax?: number;
  /**
   * ISO deadline; or `days` from now.
   */
  endsAt?: string | null;
  days?: number;
  paymentMode?: CreateGroupBuyRequestPaymentModeEnum;
  goalMiss?: CreateGroupBuyRequestGoalMissEnum;
  /**
   * Days added once by `extend_once`.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'tiers': ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'goalQty': !exists(json, 'goalQty') ? undefined : json['goalQty'],
    'minQtyToProceed': !exists(json, 'minQtyToProceed') ? undefined : json['minQtyToProceed'],
    'perBuyerMax': !exists(json, 'perBuyerMax') ? undefined : json['perBuyerMax'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'paymentMode': !exists(json, 'paymentMode') ? undefined : json['paymentMode'],
    'goalMiss': !exists(json, 'goalMiss') ? undefined : json['goalMiss'],
    'extendDays': !exists(json, 'extendDays') ? undefined : json['extendDays'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
    'visibilityTierId': !exists(json, 'visibilityTierId') ? undefined : json['visibilityTierId'],
    'placement': !exists(json, 'placement') ? undefined : CreateGroupBuyRequestPlacementFromJSON(json['placement']),
    'shareCopy': !exists(json, 'shareCopy') ? undefined : json['shareCopy'],
    'shareImageUrl': !exists(json, 'shareImageUrl') ? undefined : json['shareImageUrl'],
  };
}

export function CreateGroupBuyRequestToJSON(value?: CreateGroupBuyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

