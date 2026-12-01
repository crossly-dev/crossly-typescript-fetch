import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderFulfillmentBatchResponseSkipped {
  orderHash: string;
  reason: string;
}

export function CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSON(json: any): CreateWeb3OrderFulfillmentBatchResponseSkipped {
  return CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSONTyped(json, false);
}

export function CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderFulfillmentBatchResponseSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'reason': json['reason'],
  };
}

export function CreateWeb3OrderFulfillmentBatchResponseSkippedToJSON(value?: CreateWeb3OrderFulfillmentBatchResponseSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'reason': value.reason,
  };
}

