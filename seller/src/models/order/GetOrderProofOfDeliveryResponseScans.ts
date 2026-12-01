import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderProofOfDeliveryResponseScans {
  status: string;
  detail?: string | null;
  date?: string | null;
  location?: string | null;
}

export function GetOrderProofOfDeliveryResponseScansFromJSON(json: any): GetOrderProofOfDeliveryResponseScans {
  return GetOrderProofOfDeliveryResponseScansFromJSONTyped(json, false);
}

export function GetOrderProofOfDeliveryResponseScansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderProofOfDeliveryResponseScans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'date': !exists(json, 'date') ? undefined : json['date'],
    'location': !exists(json, 'location') ? undefined : json['location'],
  };
}

export function GetOrderProofOfDeliveryResponseScansToJSON(value?: GetOrderProofOfDeliveryResponseScans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'detail': value.detail,
    'date': value.date,
    'location': value.location,
  };
}

