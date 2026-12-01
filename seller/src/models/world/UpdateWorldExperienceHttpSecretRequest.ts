import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceHttpSecretRequest {
  value: string;
  hosts?: Array<string>;
}

export function UpdateWorldExperienceHttpSecretRequestFromJSON(json: any): UpdateWorldExperienceHttpSecretRequest {
  return UpdateWorldExperienceHttpSecretRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceHttpSecretRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceHttpSecretRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'hosts': !exists(json, 'hosts') ? undefined : json['hosts'],
  };
}

export function UpdateWorldExperienceHttpSecretRequestToJSON(value?: UpdateWorldExperienceHttpSecretRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'hosts': value.hosts,
  };
}

