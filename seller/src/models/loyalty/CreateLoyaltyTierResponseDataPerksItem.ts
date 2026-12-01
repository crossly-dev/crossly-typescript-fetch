import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyTierResponseDataPerksItem {
  type: string;
  percentBps?: number | null;
  id: string;
  scope?: { [key: string]: any; } | null;
  amountCents?: number | null;
  minSubtotalCents?: number;
  hours?: number;
  listingIds?: Array<string>;
  tag?: string | null;
  catalogId?: string | null;
  groupId?: string | null;
  collectionId?: string;
  quantity?: number;
  multiplierBps?: number;
  cents?: number;
  cadence?: CreateLoyaltyTierResponseDataPerksItemCadenceEnum;
  validDays?: number;
  windowDays?: number;
  depositBps?: number;
  weeks?: number;
  minutes?: number;
  itemId?: string;
  eventId?: string;
  bonusBps?: number;
  days?: number;
}

export enum CreateLoyaltyTierResponseDataPerksItemCadenceEnum {
  Monthly = 'monthly',
  Once = 'once'
}

export function CreateLoyaltyTierResponseDataPerksItemFromJSON(json: any): CreateLoyaltyTierResponseDataPerksItem {
  return CreateLoyaltyTierResponseDataPerksItemFromJSONTyped(json, false);
}

export function CreateLoyaltyTierResponseDataPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyTierResponseDataPerksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'percentBps': !exists(json, 'percentBps') ? undefined : json['percentBps'],
    'id': json['id'],
    'scope': !exists(json, 'scope') ? undefined : json['scope'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'minSubtotalCents': !exists(json, 'minSubtotalCents') ? undefined : json['minSubtotalCents'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'tag': !exists(json, 'tag') ? undefined : json['tag'],
    'catalogId': !exists(json, 'catalogId') ? undefined : json['catalogId'],
    'groupId': !exists(json, 'groupId') ? undefined : json['groupId'],
    'collectionId': !exists(json, 'collectionId') ? undefined : json['collectionId'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'multiplierBps': !exists(json, 'multiplierBps') ? undefined : json['multiplierBps'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'cadence': !exists(json, 'cadence') ? undefined : json['cadence'],
    'validDays': !exists(json, 'validDays') ? undefined : json['validDays'],
    'windowDays': !exists(json, 'windowDays') ? undefined : json['windowDays'],
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
    'weeks': !exists(json, 'weeks') ? undefined : json['weeks'],
    'minutes': !exists(json, 'minutes') ? undefined : json['minutes'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'eventId': !exists(json, 'eventId') ? undefined : json['eventId'],
    'bonusBps': !exists(json, 'bonusBps') ? undefined : json['bonusBps'],
    'days': !exists(json, 'days') ? undefined : json['days'],
  };
}

export function CreateLoyaltyTierResponseDataPerksItemToJSON(value?: CreateLoyaltyTierResponseDataPerksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'percentBps': value.percentBps,
    'id': value.id,
    'scope': value.scope,
    'amountCents': value.amountCents,
    'minSubtotalCents': value.minSubtotalCents,
    'hours': value.hours,
    'listingIds': value.listingIds,
    'tag': value.tag,
    'catalogId': value.catalogId,
    'groupId': value.groupId,
    'collectionId': value.collectionId,
    'quantity': value.quantity,
    'multiplierBps': value.multiplierBps,
    'cents': value.cents,
    'cadence': value.cadence,
    'validDays': value.validDays,
    'windowDays': value.windowDays,
    'depositBps': value.depositBps,
    'weeks': value.weeks,
    'minutes': value.minutes,
    'itemId': value.itemId,
    'eventId': value.eventId,
    'bonusBps': value.bonusBps,
    'days': value.days,
  };
}

