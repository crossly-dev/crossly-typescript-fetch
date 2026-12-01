import { exists, mapValues } from '../../runtime.ts';
export interface CreatePatRequest {
  name: string;
  scopes: Array<string>;
  /**
   * Omitted → this server's own environment (live on production, test in the sandbox; lib/crossly-env.ts).
   */
  environment?: CreatePatRequestEnvironmentEnum;
  /**
   * Optional expiry in ISO format. NULL = never expires (until revoked).
   */
  expiresAt?: string | null;
}

export enum CreatePatRequestEnvironmentEnum {
  Live = 'live',
  Test = 'test'
}

export function CreatePatRequestFromJSON(json: any): CreatePatRequest {
  return CreatePatRequestFromJSONTyped(json, false);
}

export function CreatePatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePatRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'scopes': json['scopes'],
    'environment': !exists(json, 'environment') ? undefined : json['environment'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function CreatePatRequestToJSON(value?: CreatePatRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'scopes': value.scopes,
    'environment': value.environment,
    'expiresAt': value.expiresAt,
  };
}

