import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalResponsePhygitalRedemption {
  id: string;
  status: string;
  carrier?: string | null;
  trackingNumber?: string | null;
  createdAt: string;
  shippedAt?: string | null;
}

export function CreateWeb3PhygitalResponsePhygitalRedemptionFromJSON(json: any): CreateWeb3PhygitalResponsePhygitalRedemption {
  return CreateWeb3PhygitalResponsePhygitalRedemptionFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalResponsePhygitalRedemptionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponsePhygitalRedemption {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'createdAt': json['createdAt'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
  };
}

export function CreateWeb3PhygitalResponsePhygitalRedemptionToJSON(value?: CreateWeb3PhygitalResponsePhygitalRedemption | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'carrier': value.carrier,
    'trackingNumber': value.trackingNumber,
    'createdAt': value.createdAt,
    'shippedAt': value.shippedAt,
  };
}

