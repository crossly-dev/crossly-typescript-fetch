import { exists, mapValues } from '../../runtime.ts';
export interface CodeName {
  code: string;
  name: string;
}

export function CodeNameFromJSON(json: any): CodeName {
  return CodeNameFromJSONTyped(json, false);
}

export function CodeNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): CodeName {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'name': json['name'],
  };
}

export function CodeNameToJSON(value?: CodeName | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'name': value.name,
  };
}

