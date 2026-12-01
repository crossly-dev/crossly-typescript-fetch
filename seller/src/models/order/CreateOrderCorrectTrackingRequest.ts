import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderCorrectTrackingRequest {
  trackingNumber: string;
  carrier?: string;
  /**
   * Act over an acked managing-app command (409 app_command_in_flight asked).
   */
  confirm?: boolean;
}

export function CreateOrderCorrectTrackingRequestFromJSON(json: any): CreateOrderCorrectTrackingRequest {
  return CreateOrderCorrectTrackingRequestFromJSONTyped(json, false);
}

export function CreateOrderCorrectTrackingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCorrectTrackingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingNumber': json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'confirm': !exists(json, 'confirm') ? undefined : json['confirm'],
  };
}

export function CreateOrderCorrectTrackingRequestToJSON(value?: CreateOrderCorrectTrackingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'confirm': value.confirm,
  };
}

