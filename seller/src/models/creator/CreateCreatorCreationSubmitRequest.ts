import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorCreationSubmitRequest {
  previewImageUrl?: string;
}

export function CreateCreatorCreationSubmitRequestFromJSON(json: any): CreateCreatorCreationSubmitRequest {
  return CreateCreatorCreationSubmitRequestFromJSONTyped(json, false);
}

export function CreateCreatorCreationSubmitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCreationSubmitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
  };
}

export function CreateCreatorCreationSubmitRequestToJSON(value?: CreateCreatorCreationSubmitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'previewImageUrl': value.previewImageUrl,
  };
}

