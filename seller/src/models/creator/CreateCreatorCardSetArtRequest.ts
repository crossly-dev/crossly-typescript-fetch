import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorCardSetArtRequest {
  pngBase64: string;
}

export function CreateCreatorCardSetArtRequestFromJSON(json: any): CreateCreatorCardSetArtRequest {
  return CreateCreatorCardSetArtRequestFromJSONTyped(json, false);
}

export function CreateCreatorCardSetArtRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetArtRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pngBase64': json['pngBase64'],
  };
}

export function CreateCreatorCardSetArtRequestToJSON(value?: CreateCreatorCardSetArtRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pngBase64': value.pngBase64,
  };
}

