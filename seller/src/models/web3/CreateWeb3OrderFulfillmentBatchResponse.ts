import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3OrderFulfillmentBatchResponseFulfillments,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSON,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSONTyped,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsToJSON,
} from './CreateWeb3OrderFulfillmentBatchResponseFulfillments.ts';
import {
  CreateWeb3OrderFulfillmentBatchResponseSkipped,
  CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSON,
  CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSONTyped,
  CreateWeb3OrderFulfillmentBatchResponseSkippedToJSON,
} from './CreateWeb3OrderFulfillmentBatchResponseSkipped.ts';

export interface CreateWeb3OrderFulfillmentBatchResponse {
  fulfillments: Array<CreateWeb3OrderFulfillmentBatchResponseFulfillments>;
  skipped: Array<CreateWeb3OrderFulfillmentBatchResponseSkipped>;
}

export function CreateWeb3OrderFulfillmentBatchResponseFromJSON(json: any): CreateWeb3OrderFulfillmentBatchResponse {
  return CreateWeb3OrderFulfillmentBatchResponseFromJSONTyped(json, false);
}

export function CreateWeb3OrderFulfillmentBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderFulfillmentBatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fulfillments': ((json['fulfillments'] as Array<any>).map(CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(CreateWeb3OrderFulfillmentBatchResponseSkippedFromJSON)),
  };
}

export function CreateWeb3OrderFulfillmentBatchResponseToJSON(value?: CreateWeb3OrderFulfillmentBatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fulfillments': ((value.fulfillments as Array<any>).map(CreateWeb3OrderFulfillmentBatchResponseFulfillmentsToJSON)),
    'skipped': ((value.skipped as Array<any>).map(CreateWeb3OrderFulfillmentBatchResponseSkippedToJSON)),
  };
}

