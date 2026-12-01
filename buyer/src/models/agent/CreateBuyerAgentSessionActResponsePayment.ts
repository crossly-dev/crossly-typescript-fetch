import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionActResponsePayment {
  status: string;
  clientSecret?: string | null;
  paymentIntentId?: string | null;
}

export function CreateBuyerAgentSessionActResponsePaymentFromJSON(json: any): CreateBuyerAgentSessionActResponsePayment {
  return CreateBuyerAgentSessionActResponsePaymentFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponsePaymentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponsePayment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paymentIntentId': !exists(json, 'paymentIntentId') ? undefined : json['paymentIntentId'],
  };
}

export function CreateBuyerAgentSessionActResponsePaymentToJSON(value?: CreateBuyerAgentSessionActResponsePayment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
  };
}

