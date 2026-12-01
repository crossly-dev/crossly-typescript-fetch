import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalRedemptionShipRequest {
  carrier: string;
  trackingNumber: string;
}

export function CreateWeb3PhygitalRedemptionShipRequestFromJSON(json: any): CreateWeb3PhygitalRedemptionShipRequest {
  return CreateWeb3PhygitalRedemptionShipRequestFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalRedemptionShipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedemptionShipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'carrier': json['carrier'],
    'trackingNumber': json['trackingNumber'],
  };
}

export function CreateWeb3PhygitalRedemptionShipRequestToJSON(value?: CreateWeb3PhygitalRedemptionShipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'carrier': value.carrier,
    'trackingNumber': value.trackingNumber,
  };
}

