import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCaseResponseDataReturnShipment {
  trackingCode: string;
  carrier?: string | null;
  trackingUrl?: string | null;
  labelUrl?: string | null;
  status?: string | null;
  statusDetail?: string | null;
  updatedAt?: string | null;
  deliveredAt?: string | null;
}

export function GetBuyerCaseResponseDataReturnShipmentFromJSON(json: any): GetBuyerCaseResponseDataReturnShipment {
  return GetBuyerCaseResponseDataReturnShipmentFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseDataReturnShipmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataReturnShipment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingCode': json['trackingCode'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'trackingUrl': !exists(json, 'trackingUrl') ? undefined : json['trackingUrl'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'statusDetail': !exists(json, 'statusDetail') ? undefined : json['statusDetail'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
  };
}

export function GetBuyerCaseResponseDataReturnShipmentToJSON(value?: GetBuyerCaseResponseDataReturnShipment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingCode': value.trackingCode,
    'carrier': value.carrier,
    'trackingUrl': value.trackingUrl,
    'labelUrl': value.labelUrl,
    'status': value.status,
    'statusDetail': value.statusDetail,
    'updatedAt': value.updatedAt,
    'deliveredAt': value.deliveredAt,
  };
}

