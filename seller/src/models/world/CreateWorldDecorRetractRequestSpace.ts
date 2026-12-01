import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldDecorRetractRequestSpace {
  kind: CreateWorldDecorRetractRequestSpaceKindEnum;
  id: string;
}

export enum CreateWorldDecorRetractRequestSpaceKindEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Stall = 'stall'
}

export function CreateWorldDecorRetractRequestSpaceFromJSON(json: any): CreateWorldDecorRetractRequestSpace {
  return CreateWorldDecorRetractRequestSpaceFromJSONTyped(json, false);
}

export function CreateWorldDecorRetractRequestSpaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractRequestSpace {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function CreateWorldDecorRetractRequestSpaceToJSON(value?: CreateWorldDecorRetractRequestSpace | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
  };
}

