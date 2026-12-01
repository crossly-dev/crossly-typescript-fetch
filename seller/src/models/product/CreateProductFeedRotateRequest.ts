import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedRotateRequest {
  /**
   * Keep the old URL answering this many hours (0 = dead at once). Absent = the feed's own setting.
   */
  graceHours?: number;
}

export function CreateProductFeedRotateRequestFromJSON(json: any): CreateProductFeedRotateRequest {
  return CreateProductFeedRotateRequestFromJSONTyped(json, false);
}

export function CreateProductFeedRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRotateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graceHours': !exists(json, 'graceHours') ? undefined : json['graceHours'],
  };
}

export function CreateProductFeedRotateRequestToJSON(value?: CreateProductFeedRotateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graceHours': value.graceHours,
  };
}

