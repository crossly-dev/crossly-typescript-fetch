import { exists, mapValues } from '../../runtime.ts';
export interface UpdateCosmPegRequest {
  platformListingId: string;
  sellerUserId: string;
  enabled: boolean;
  targetCents: number;
  floorBaseUnits?: string;
  ceilingBaseUnits?: string;
  maxChangeBps?: number;
  minChangeBps?: number;
}

export function UpdateCosmPegRequestFromJSON(json: any): UpdateCosmPegRequest {
  return UpdateCosmPegRequestFromJSONTyped(json, false);
}

export function UpdateCosmPegRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmPegRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'sellerUserId': json['sellerUserId'],
    'enabled': json['enabled'],
    'targetCents': json['targetCents'],
    'floorBaseUnits': !exists(json, 'floorBaseUnits') ? undefined : json['floorBaseUnits'],
    'ceilingBaseUnits': !exists(json, 'ceilingBaseUnits') ? undefined : json['ceilingBaseUnits'],
    'maxChangeBps': !exists(json, 'maxChangeBps') ? undefined : json['maxChangeBps'],
    'minChangeBps': !exists(json, 'minChangeBps') ? undefined : json['minChangeBps'],
  };
}

export function UpdateCosmPegRequestToJSON(value?: UpdateCosmPegRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'sellerUserId': value.sellerUserId,
    'enabled': value.enabled,
    'targetCents': value.targetCents,
    'floorBaseUnits': value.floorBaseUnits,
    'ceilingBaseUnits': value.ceilingBaseUnits,
    'maxChangeBps': value.maxChangeBps,
    'minChangeBps': value.minChangeBps,
  };
}

