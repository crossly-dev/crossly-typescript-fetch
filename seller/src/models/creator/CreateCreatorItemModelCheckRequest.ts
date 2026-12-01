import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorItemModelCheckRequest {
  glbBase64: string;
  use?: CreateCreatorItemModelCheckRequestUseEnum;
}

export enum CreateCreatorItemModelCheckRequestUseEnum {
  Wearable = 'wearable',
  Prop = 'prop'
}

export function CreateCreatorItemModelCheckRequestFromJSON(json: any): CreateCreatorItemModelCheckRequest {
  return CreateCreatorItemModelCheckRequestFromJSONTyped(json, false);
}

export function CreateCreatorItemModelCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemModelCheckRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'glbBase64': json['glbBase64'],
    'use': !exists(json, 'use') ? undefined : json['use'],
  };
}

export function CreateCreatorItemModelCheckRequestToJSON(value?: CreateCreatorItemModelCheckRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'glbBase64': value.glbBase64,
    'use': value.use,
  };
}

