import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderPackScanRequest,
  CreateOrderPackScanRequestFromJSON,
  CreateOrderPackScanRequestFromJSONTyped,
  CreateOrderPackScanRequestToJSON,
} from './CreateOrderPackScanRequest.ts';

export interface CreateOrderDisputeResponse {
  error: CreateOrderPackScanRequest;
}

export function CreateOrderDisputeResponseFromJSON(json: any): CreateOrderDisputeResponse {
  return CreateOrderDisputeResponseFromJSONTyped(json, false);
}

export function CreateOrderDisputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderDisputeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'error': CreateOrderPackScanRequestFromJSON(json['error']),
  };
}

export function CreateOrderDisputeResponseToJSON(value?: CreateOrderDisputeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'error': CreateOrderPackScanRequestToJSON(value.error),
  };
}

