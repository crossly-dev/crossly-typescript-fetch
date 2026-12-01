import { exists, mapValues } from '../../runtime.ts';
export interface CreatePatResponse {
  id: string;
  prefix: string;
  token: string;
  name: string;
  scopes: Array<string>;
  environment: CreatePatResponseEnvironmentEnum;
}

export enum CreatePatResponseEnvironmentEnum {
  Live = 'live',
  Test = 'test'
}

export function CreatePatResponseFromJSON(json: any): CreatePatResponse {
  return CreatePatResponseFromJSONTyped(json, false);
}

export function CreatePatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'prefix': json['prefix'],
    'token': json['token'],
    'name': json['name'],
    'scopes': json['scopes'],
    'environment': json['environment'],
  };
}

export function CreatePatResponseToJSON(value?: CreatePatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'prefix': value.prefix,
    'token': value.token,
    'name': value.name,
    'scopes': value.scopes,
    'environment': value.environment,
  };
}

