import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmPegsItem {
  id: string;
  platformListingId: string;
  enabled: boolean;
  targetCents: number;
  currentBaseUnits: string;
  floorBaseUnits?: string | null;
  ceilingBaseUnits?: string | null;
  maxChangeBps: number;
  minChangeBps: number;
  lastRepricedAt?: string | null;
  lastReason?: string | null;
}

export function ListCosmPegsItemFromJSON(json: any): ListCosmPegsItem {
  return ListCosmPegsItemFromJSONTyped(json, false);
}

export function ListCosmPegsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmPegsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'enabled': json['enabled'],
    'targetCents': json['targetCents'],
    'currentBaseUnits': json['currentBaseUnits'],
    'floorBaseUnits': !exists(json, 'floorBaseUnits') ? undefined : json['floorBaseUnits'],
    'ceilingBaseUnits': !exists(json, 'ceilingBaseUnits') ? undefined : json['ceilingBaseUnits'],
    'maxChangeBps': json['maxChangeBps'],
    'minChangeBps': json['minChangeBps'],
    'lastRepricedAt': !exists(json, 'lastRepricedAt') ? undefined : json['lastRepricedAt'],
    'lastReason': !exists(json, 'lastReason') ? undefined : json['lastReason'],
  };
}

export function ListCosmPegsItemToJSON(value?: ListCosmPegsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'enabled': value.enabled,
    'targetCents': value.targetCents,
    'currentBaseUnits': value.currentBaseUnits,
    'floorBaseUnits': value.floorBaseUnits,
    'ceilingBaseUnits': value.ceilingBaseUnits,
    'maxChangeBps': value.maxChangeBps,
    'minChangeBps': value.minChangeBps,
    'lastRepricedAt': value.lastRepricedAt,
    'lastReason': value.lastReason,
  };
}

