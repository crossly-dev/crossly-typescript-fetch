import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventEventConfirmRequest {
  itemId?: string;
  actions?: Array<{ [key: string]: any; }>;
}

export function CreateDetectedEventEventConfirmRequestFromJSON(json: any): CreateDetectedEventEventConfirmRequest {
  return CreateDetectedEventEventConfirmRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventEventConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'actions': !exists(json, 'actions') ? undefined : json['actions'],
  };
}

export function CreateDetectedEventEventConfirmRequestToJSON(value?: CreateDetectedEventEventConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'actions': value.actions,
  };
}

