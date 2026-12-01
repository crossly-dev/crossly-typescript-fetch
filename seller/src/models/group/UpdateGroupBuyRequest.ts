import { exists, mapValues } from '../../runtime.ts';
import {
  GetGroupBuyResponseDataPlacement,
  GetGroupBuyResponseDataPlacementFromJSON,
  GetGroupBuyResponseDataPlacementFromJSONTyped,
  GetGroupBuyResponseDataPlacementToJSON,
} from './GetGroupBuyResponseDataPlacement.ts';
import {
  MinQtyPriceCents,
  MinQtyPriceCentsFromJSON,
  MinQtyPriceCentsFromJSONTyped,
  MinQtyPriceCentsToJSON,
} from '../common/MinQtyPriceCents.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tiers': !exists(json, 'tiers') ? undefined : ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
    'goalQty': !exists(json, 'goalQty') ? undefined : json['goalQty'],
    'minQtyToProceed': !exists(json, 'minQtyToProceed') ? undefined : json['minQtyToProceed'],
    'perBuyerMax': !exists(json, 'perBuyerMax') ? undefined : json['perBuyerMax'],
    'paymentMode': !exists(json, 'paymentMode') ? undefined : json['paymentMode'],
    'goalMiss': !exists(json, 'goalMiss') ? undefined : json['goalMiss'],
    'extendDays': !exists(json, 'extendDays') ? undefined : json['extendDays'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
    'visibilityTierId': !exists(json, 'visibilityTierId') ? undefined : json['visibilityTierId'],
    'placement': !exists(json, 'placement') ? undefined : GetGroupBuyResponseDataPlacementFromJSON(json['placement']),
    'shareCopy': !exists(json, 'shareCopy') ? undefined : json['shareCopy'],
    'shareImageUrl': !exists(json, 'shareImageUrl') ? undefined : json['shareImageUrl'],
  };
}

export function UpdateGroupBuyRequestToJSON(value?: UpdateGroupBuyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

