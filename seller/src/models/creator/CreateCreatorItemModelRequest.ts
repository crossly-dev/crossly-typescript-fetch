import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorItemModelRequest {
  glbBase64: string;
  name: string;
  use?: CreateCreatorItemModelRequestUseEnum;
}

export enum CreateCreatorItemModelRequestUseEnum {
  Wearable = 'wearable',
  Prop = 'prop'
}

export function CreateCreatorItemModelRequestFromJSON(json: any): CreateCreatorItemModelRequest {
  return CreateCreatorItemModelRequestFromJSONTyped(json, false);
}

export function CreateCreatorItemModelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemModelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'glbBase64': json['glbBase64'],
    'name': json['name'],
    'use': !exists(json, 'use') ? undefined : json['use'],
  };
}

export function CreateCreatorItemModelRequestToJSON(value?: CreateCreatorItemModelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'glbBase64': value.glbBase64,
    'name': value.name,
    'use': value.use,
  };
}

