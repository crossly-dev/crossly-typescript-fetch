import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveShipmentShipRequest {
  trackingNumber: string;
  carrier?: string;
}

export function CreateLiveShipmentShipRequestFromJSON(json: any): CreateLiveShipmentShipRequest {
  return CreateLiveShipmentShipRequestFromJSONTyped(json, false);
}

export function CreateLiveShipmentShipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveShipmentShipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingNumber': json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
  };
}

export function CreateLiveShipmentShipRequestToJSON(value?: CreateLiveShipmentShipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
  };
}

