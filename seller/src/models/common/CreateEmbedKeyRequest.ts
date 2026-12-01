import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmbedKeyRequest {
  /**
   * Which site this is for, e.g. "my Squarespace shop".
   */
  name: string;
  /**
   * Origins permitted to use this key, e.g. ["https://shop.example.com"]. LEAVE EMPTY to allow any origin — necessary when embedding on a platform whose domain you do not control, and the reason this is not locked by default.
   */
  allowedOrigins?: Array<string>;
  /**
   * Omit for this server's own: live on crossly.net, test on sandbox.crossly.net. The other one is refused.
   */
  environment?: CreateEmbedKeyRequestEnvironmentEnum;
}

export enum CreateEmbedKeyRequestEnvironmentEnum {
  Live = 'live',
  Test = 'test'
}

export function CreateEmbedKeyRequestFromJSON(json: any): CreateEmbedKeyRequest {
  return CreateEmbedKeyRequestFromJSONTyped(json, false);
}

export function CreateEmbedKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmbedKeyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'allowedOrigins': !exists(json, 'allowedOrigins') ? undefined : json['allowedOrigins'],
    'environment': !exists(json, 'environment') ? undefined : json['environment'],
  };
}

export function CreateEmbedKeyRequestToJSON(value?: CreateEmbedKeyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'allowedOrigins': value.allowedOrigins,
    'environment': value.environment,
  };
}

