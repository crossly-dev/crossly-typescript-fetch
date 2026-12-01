import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderTrackingResponse {
  jobId?: string | null;
}

export function CreateOrderTrackingResponseFromJSON(json: any): CreateOrderTrackingResponse {
  return CreateOrderTrackingResponseFromJSONTyped(json, false);
}

export function CreateOrderTrackingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTrackingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
  };
}

export function CreateOrderTrackingResponseToJSON(value?: CreateOrderTrackingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
  };
}

