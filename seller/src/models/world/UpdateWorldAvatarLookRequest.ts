import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldAvatarLookRequest {
  look: any | null;
  appearance: { [key: string]: any; };
}

export function UpdateWorldAvatarLookRequestFromJSON(json: any): UpdateWorldAvatarLookRequest {
  return UpdateWorldAvatarLookRequestFromJSONTyped(json, false);
}

export function UpdateWorldAvatarLookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'look': json['look'],
    'appearance': json['appearance'],
  };
}

export function UpdateWorldAvatarLookRequestToJSON(value?: UpdateWorldAvatarLookRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'look': value.look,
    'appearance': value.appearance,
  };
}

