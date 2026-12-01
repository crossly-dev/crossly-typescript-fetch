import { exists, mapValues } from '../../runtime.ts';
import {
  GetGroupBuyResponseDataEvents,
  GetGroupBuyResponseDataEventsFromJSON,
  GetGroupBuyResponseDataEventsFromJSONTyped,
  GetGroupBuyResponseDataEventsToJSON,
} from './GetGroupBuyResponseDataEvents.ts';
import {
  GetGroupBuyResponseDataNext,
  GetGroupBuyResponseDataNextFromJSON,
  GetGroupBuyResponseDataNextFromJSONTyped,
  GetGroupBuyResponseDataNextToJSON,
} from './GetGroupBuyResponseDataNext.ts';
import {
  GetGroupBuyResponseDataParticipants,
  GetGroupBuyResponseDataParticipantsFromJSON,
  GetGroupBuyResponseDataParticipantsFromJSONTyped,
  GetGroupBuyResponseDataParticipantsToJSON,
} from './GetGroupBuyResponseDataParticipants.ts';
import {
  GetGroupBuyResponseDataPlacement,
  GetGroupBuyResponseDataPlacementFromJSON,
  GetGroupBuyResponseDataPlacementFromJSONTyped,
  GetGroupBuyResponseDataPlacementToJSON,
} from './GetGroupBuyResponseDataPlacement.ts';
import {
  GetGroupBuyResponseDataProgress,
  GetGroupBuyResponseDataProgressFromJSON,
  GetGroupBuyResponseDataProgressFromJSONTyped,
  GetGroupBuyResponseDataProgressToJSON,
} from './GetGroupBuyResponseDataProgress.ts';
import {
  MinQtyPriceCents,
  MinQtyPriceCentsFromJSON,
  MinQtyPriceCentsFromJSONTyped,
  MinQtyPriceCentsToJSON,
} from '../common/MinQtyPriceCents.ts';

export interface GetGroupBuyResponseData {
  revenueAtCurrentCents: number;
  revenueAtGoalCents: number;
  linkToken?: string | null;
  participants: Array<GetGroupBuyResponseDataParticipants>;
  events: Array<GetGroupBuyResponseDataEvents>;
  id: string;
  slug?: string | null;
  title?: string | null;
  listingTitle?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  status: string;
  closedReason?: string | null;
  createdAt: string;
  endsAt: string;
  msLeft: number;
  opensToAllAt?: string | null;
  basePriceCents: number;
  tiers: Array<MinQtyPriceCents>;
  progress: Array<GetGroupBuyResponseDataProgress>;
  goalQty: number;
  minQtyToProceed: number;
  perBuyerMax: number;
  maxQty: number;
  paymentMode: string;
  goalMiss: string;
  extendDays: number;
  extended: boolean;
  visibility: string;
  visibilityTierId?: string | null;
  placement: GetGroupBuyResponseDataPlacement;
  shareCopy?: string | null;
  shareImageUrl?: string | null;
  committedQty: number;
  buyers: number;
  currentPriceCents: number;
  finalPriceCents?: number | null;
  next?: GetGroupBuyResponseDataNext | null;
  minimumMet: boolean;
}

export function GetGroupBuyResponseDataFromJSON(json: any): GetGroupBuyResponseData {
  return GetGroupBuyResponseDataFromJSONTyped(json, false);
}

export function GetGroupBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'revenueAtCurrentCents': json['revenueAtCurrentCents'],
    'revenueAtGoalCents': json['revenueAtGoalCents'],
    'linkToken': !exists(json, 'linkToken') ? undefined : json['linkToken'],
    'participants': ((json['participants'] as Array<any>).map(GetGroupBuyResponseDataParticipantsFromJSON)),
    'events': ((json['events'] as Array<any>).map(GetGroupBuyResponseDataEventsFromJSON)),
    'id': json['id'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'status': json['status'],
    'closedReason': !exists(json, 'closedReason') ? undefined : json['closedReason'],
    'createdAt': json['createdAt'],
    'endsAt': json['endsAt'],
    'msLeft': json['msLeft'],
    'opensToAllAt': !exists(json, 'opensToAllAt') ? undefined : json['opensToAllAt'],
    'basePriceCents': json['basePriceCents'],
    'tiers': ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
    'progress': ((json['progress'] as Array<any>).map(GetGroupBuyResponseDataProgressFromJSON)),
    'goalQty': json['goalQty'],
    'minQtyToProceed': json['minQtyToProceed'],
    'perBuyerMax': json['perBuyerMax'],
    'maxQty': json['maxQty'],
    'paymentMode': json['paymentMode'],
    'goalMiss': json['goalMiss'],
    'extendDays': json['extendDays'],
    'extended': json['extended'],
    'visibility': json['visibility'],
    'visibilityTierId': !exists(json, 'visibilityTierId') ? undefined : json['visibilityTierId'],
    'placement': GetGroupBuyResponseDataPlacementFromJSON(json['placement']),
    'shareCopy': !exists(json, 'shareCopy') ? undefined : json['shareCopy'],
    'shareImageUrl': !exists(json, 'shareImageUrl') ? undefined : json['shareImageUrl'],
    'committedQty': json['committedQty'],
    'buyers': json['buyers'],
    'currentPriceCents': json['currentPriceCents'],
    'finalPriceCents': !exists(json, 'finalPriceCents') ? undefined : json['finalPriceCents'],
    'next': !exists(json, 'next') ? undefined : GetGroupBuyResponseDataNextFromJSON(json['next']),
    'minimumMet': json['minimumMet'],
  };
}

export function GetGroupBuyResponseDataToJSON(value?: GetGroupBuyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'revenueAtCurrentCents': value.revenueAtCurrentCents,
    'revenueAtGoalCents': value.revenueAtGoalCents,
    'linkToken': value.linkToken,
    'participants': ((value.participants as Array<any>).map(GetGroupBuyResponseDataParticipantsToJSON)),
    'events': ((value.events as Array<any>).map(GetGroupBuyResponseDataEventsToJSON)),
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'listingTitle': value.listingTitle,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'status': value.status,
    'closedReason': value.closedReason,
    'createdAt': value.createdAt,
    'endsAt': value.endsAt,
    'msLeft': value.msLeft,
    'opensToAllAt': value.opensToAllAt,
    'basePriceCents': value.basePriceCents,
    'tiers': ((value.tiers as Array<any>).map(MinQtyPriceCentsToJSON)),
    'progress': ((value.progress as Array<any>).map(GetGroupBuyResponseDataProgressToJSON)),
    'goalQty': value.goalQty,
    'minQtyToProceed': value.minQtyToProceed,
    'perBuyerMax': value.perBuyerMax,
    'maxQty': value.maxQty,
    'paymentMode': value.paymentMode,
    'goalMiss': value.goalMiss,
    'extendDays': value.extendDays,
    'extended': value.extended,
    'visibility': value.visibility,
    'visibilityTierId': value.visibilityTierId,
    'placement': GetGroupBuyResponseDataPlacementToJSON(value.placement),
    'shareCopy': value.shareCopy,
    'shareImageUrl': value.shareImageUrl,
    'committedQty': value.committedQty,
    'buyers': value.buyers,
    'currentPriceCents': value.currentPriceCents,
    'finalPriceCents': value.finalPriceCents,
    'next': GetGroupBuyResponseDataNextToJSON(value.next),
    'minimumMet': value.minimumMet,
  };
}

