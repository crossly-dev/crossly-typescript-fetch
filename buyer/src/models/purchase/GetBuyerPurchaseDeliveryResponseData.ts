import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPurchaseDeliveryResponseData {
  pickupPoint?: { [key: string]: any; } | null;
  trackingNumber?: string | null;
  carrier?: string | null;
  consolidation?: { [key: string]: any; } | null;
}

export function GetBuyerPurchaseDeliveryResponseDataFromJSON(json: any): GetBuyerPurchaseDeliveryResponseData {
  return GetBuyerPurchaseDeliveryResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPurchaseDeliveryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseDeliveryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pickupPoint': !exists(json, 'pickupPoint') ? undefined : json['pickupPoint'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'consolidation': !exists(json, 'consolidation') ? undefined : json['consolidation'],
  };
}

export function GetBuyerPurchaseDeliveryResponseDataToJSON(value?: GetBuyerPurchaseDeliveryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pickupPoint': value.pickupPoint,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'consolidation': value.consolidation,
  };
}

