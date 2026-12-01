import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldMatureRequest {
  showMature: boolean;
}

export function UpdateWorldMatureRequestFromJSON(json: any): UpdateWorldMatureRequest {
  return UpdateWorldMatureRequestFromJSONTyped(json, false);
}

export function UpdateWorldMatureRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldMatureRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showMature': json['showMature'],
  };
}

export function UpdateWorldMatureRequestToJSON(value?: UpdateWorldMatureRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showMature': value.showMature,
  };
}

