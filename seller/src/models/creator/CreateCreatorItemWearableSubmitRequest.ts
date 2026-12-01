import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorItemWearableSubmitRequest {
  previewImageUrl: string;
}

export function CreateCreatorItemWearableSubmitRequestFromJSON(json: any): CreateCreatorItemWearableSubmitRequest {
  return CreateCreatorItemWearableSubmitRequestFromJSONTyped(json, false);
}

export function CreateCreatorItemWearableSubmitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemWearableSubmitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'previewImageUrl': json['previewImageUrl'],
  };
}

export function CreateCreatorItemWearableSubmitRequestToJSON(value?: CreateCreatorItemWearableSubmitRequest | null): any {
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

