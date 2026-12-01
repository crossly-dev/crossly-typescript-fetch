import { exists, mapValues } from '../../runtime.ts';
export interface ListReturnsItemReturnTracking {
  carrier?: string | null;
  code?: string | null;
  status?: string | null;
  deliveredAt?: Date | null;
}

export function ListReturnsItemReturnTrackingFromJSON(json: any): ListReturnsItemReturnTracking {
  return ListReturnsItemReturnTrackingFromJSONTyped(json, false);
}

export function ListReturnsItemReturnTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReturnsItemReturnTracking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
  };
}

export function ListReturnsItemReturnTrackingToJSON(value?: ListReturnsItemReturnTracking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'carrier': value.carrier,
    'code': value.code,
    'status': value.status,
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
  };
}

