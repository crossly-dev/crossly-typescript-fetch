import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderCancelRequest {
  reason?: string;
  /**
   * Already cancelled on the marketplace itself: record it in Crossly, send nothing.
   */
  recordOnly?: boolean;
}

export function CreateOrderCancelRequestFromJSON(json: any): CreateOrderCancelRequest {
  return CreateOrderCancelRequestFromJSONTyped(json, false);
}

export function CreateOrderCancelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'recordOnly': !exists(json, 'recordOnly') ? undefined : json['recordOnly'],
  };
}

export function CreateOrderCancelRequestToJSON(value?: CreateOrderCancelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'recordOnly': value.recordOnly,
  };
}

