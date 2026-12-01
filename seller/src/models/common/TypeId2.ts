import { exists, mapValues } from '../../runtime.ts';
export interface TypeId2 {
  type: TypeId2TypeEnum;
  id: string;
}

export enum TypeId2TypeEnum {
  Brand = 'brand',
  Line = 'line'
}

export function TypeId2FromJSON(json: any): TypeId2 {
  return TypeId2FromJSONTyped(json, false);
}

export function TypeId2FromJSONTyped(json: any, ignoreDiscriminator: boolean): TypeId2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'id': json['id'],
  };
}

export function TypeId2ToJSON(value?: TypeId2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'id': value.id,
  };
}

