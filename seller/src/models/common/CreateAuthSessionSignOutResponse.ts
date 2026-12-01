import { exists, mapValues } from '../../runtime.ts';
export interface CreateAuthSessionSignOutResponse {
  signedOut: Array<string>;
  notFound: Array<string>;
  failed: Array<string>;
}

export function CreateAuthSessionSignOutResponseFromJSON(json: any): CreateAuthSessionSignOutResponse {
  return CreateAuthSessionSignOutResponseFromJSONTyped(json, false);
}

export function CreateAuthSessionSignOutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAuthSessionSignOutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'signedOut': json['signedOut'],
    'notFound': json['notFound'],
    'failed': json['failed'],
  };
}

export function CreateAuthSessionSignOutResponseToJSON(value?: CreateAuthSessionSignOutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'signedOut': value.signedOut,
    'notFound': value.notFound,
    'failed': value.failed,
  };
}

