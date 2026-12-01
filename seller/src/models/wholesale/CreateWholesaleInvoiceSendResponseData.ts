import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleInvoiceSendResponseData {
  sent: boolean;
}

export function CreateWholesaleInvoiceSendResponseDataFromJSON(json: any): CreateWholesaleInvoiceSendResponseData {
  return CreateWholesaleInvoiceSendResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceSendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceSendResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
  };
}

export function CreateWholesaleInvoiceSendResponseDataToJSON(value?: CreateWholesaleInvoiceSendResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
  };
}

