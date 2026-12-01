import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPickupLabelResponseData {
  trackingNumber?: string | null;
  labelUrl?: string | null;
}

export function CreateOrderPickupLabelResponseDataFromJSON(json: any): CreateOrderPickupLabelResponseData {
  return CreateOrderPickupLabelResponseDataFromJSONTyped(json, false);
}

export function CreateOrderPickupLabelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
  };
}

export function CreateOrderPickupLabelResponseDataToJSON(value?: CreateOrderPickupLabelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingNumber': value.trackingNumber,
    'labelUrl': value.labelUrl,
  };
}

