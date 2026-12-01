import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventEventRejectRequest {
  itemId?: string;
}

export function CreateDetectedEventEventRejectRequestFromJSON(json: any): CreateDetectedEventEventRejectRequest {
  return CreateDetectedEventEventRejectRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventEventRejectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventRejectRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
  };
}

export function CreateDetectedEventEventRejectRequestToJSON(value?: CreateDetectedEventEventRejectRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
  };
}

