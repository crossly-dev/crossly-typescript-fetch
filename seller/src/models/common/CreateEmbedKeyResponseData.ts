import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmbedKeyResponseData {
  id: string;
  key: string;
  name: string;
  allowedOrigins: Array<string>;
}

export function CreateEmbedKeyResponseDataFromJSON(json: any): CreateEmbedKeyResponseData {
  return CreateEmbedKeyResponseDataFromJSONTyped(json, false);
}

export function CreateEmbedKeyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmbedKeyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'name': json['name'],
    'allowedOrigins': json['allowedOrigins'],
  };
}

export function CreateEmbedKeyResponseDataToJSON(value?: CreateEmbedKeyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'name': value.name,
    'allowedOrigins': value.allowedOrigins,
  };
}

