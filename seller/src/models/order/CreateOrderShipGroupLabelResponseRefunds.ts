import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderShipGroupLabelResponseRefunds {
  orderId: string;
  ok: boolean;
  amount: number;
  error?: string | null;
}

export function CreateOrderShipGroupLabelResponseRefundsFromJSON(json: any): CreateOrderShipGroupLabelResponseRefunds {
  return CreateOrderShipGroupLabelResponseRefundsFromJSONTyped(json, false);
}

export function CreateOrderShipGroupLabelResponseRefundsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderShipGroupLabelResponseRefunds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'ok': json['ok'],
    'amount': json['amount'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateOrderShipGroupLabelResponseRefundsToJSON(value?: CreateOrderShipGroupLabelResponseRefunds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'ok': value.ok,
    'amount': value.amount,
    'error': value.error,
  };
}

