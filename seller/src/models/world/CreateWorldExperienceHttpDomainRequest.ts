import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceHttpDomainRequest {
  domain: string;
  reason?: string;
}

export function CreateWorldExperienceHttpDomainRequestFromJSON(json: any): CreateWorldExperienceHttpDomainRequest {
  return CreateWorldExperienceHttpDomainRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceHttpDomainRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceHttpDomainRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domain': json['domain'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateWorldExperienceHttpDomainRequestToJSON(value?: CreateWorldExperienceHttpDomainRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domain': value.domain,
    'reason': value.reason,
  };
}

