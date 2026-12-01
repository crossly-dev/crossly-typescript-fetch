import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLabelResponse {
  trackingNumber?: string | null;
  labelUrl?: string | null;
  carrier?: string | null;
  service?: string | null;
}

export function CreateOrderLabelResponseFromJSON(json: any): CreateOrderLabelResponse {
  return CreateOrderLabelResponseFromJSONTyped(json, false);
}

export function CreateOrderLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
  };
}

export function CreateOrderLabelResponseToJSON(value?: CreateOrderLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingNumber': value.trackingNumber,
    'labelUrl': value.labelUrl,
    'carrier': value.carrier,
    'service': value.service,
  };
}

