import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderRefundRequest,
  CreateOrderRefundRequestFromJSON,
  CreateOrderRefundRequestFromJSONTyped,
  CreateOrderRefundRequestToJSON,
} from '../order/CreateOrderRefundRequest.ts';

export interface CreateReturnAcceptRequest {
  refund?: CreateOrderRefundRequest;
}

export function CreateReturnAcceptRequestFromJSON(json: any): CreateReturnAcceptRequest {
  return CreateReturnAcceptRequestFromJSONTyped(json, false);
}

export function CreateReturnAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnAcceptRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refund': !exists(json, 'refund') ? undefined : CreateOrderRefundRequestFromJSON(json['refund']),
  };
}

export function CreateReturnAcceptRequestToJSON(value?: CreateReturnAcceptRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refund': CreateOrderRefundRequestToJSON(value.refund),
  };
}

