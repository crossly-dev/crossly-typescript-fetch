import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventEventDismissRequest {
  reason?: string;
}

export function CreateDetectedEventEventDismissRequestFromJSON(json: any): CreateDetectedEventEventDismissRequest {
  return CreateDetectedEventEventDismissRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventEventDismissRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventDismissRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateDetectedEventEventDismissRequestToJSON(value?: CreateDetectedEventEventDismissRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

