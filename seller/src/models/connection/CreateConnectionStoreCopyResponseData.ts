import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionStoreCopyResponseData {
  added: Array<string>;
}

export function CreateConnectionStoreCopyResponseDataFromJSON(json: any): CreateConnectionStoreCopyResponseData {
  return CreateConnectionStoreCopyResponseDataFromJSONTyped(json, false);
}

export function CreateConnectionStoreCopyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreCopyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'added': json['added'],
  };
}

export function CreateConnectionStoreCopyResponseDataToJSON(value?: CreateConnectionStoreCopyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'added': value.added,
  };
}

