import { exists, mapValues } from '../../runtime.ts';
export interface CreateProfilePublishRequest {
  label?: string;
}

export function CreateProfilePublishRequestFromJSON(json: any): CreateProfilePublishRequest {
  return CreateProfilePublishRequestFromJSONTyped(json, false);
}

export function CreateProfilePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function CreateProfilePublishRequestToJSON(value?: CreateProfilePublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
  };
}

