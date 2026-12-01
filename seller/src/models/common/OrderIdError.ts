import { exists, mapValues } from '../../runtime.ts';
export interface OrderIdError {
  orderId?: string | null;
  error?: string | null;
}

export function OrderIdErrorFromJSON(json: any): OrderIdError {
  return OrderIdErrorFromJSONTyped(json, false);
}

export function OrderIdErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrderIdError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function OrderIdErrorToJSON(value?: OrderIdError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'error': value.error,
  };
}

