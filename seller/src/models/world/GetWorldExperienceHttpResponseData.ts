import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceHttpDomainResponseData,
  CreateWorldExperienceHttpDomainResponseDataFromJSON,
  CreateWorldExperienceHttpDomainResponseDataFromJSONTyped,
  CreateWorldExperienceHttpDomainResponseDataToJSON,
} from './CreateWorldExperienceHttpDomainResponseData.ts';
import {
  GetWorldExperienceHttpResponseDataLimits,
  GetWorldExperienceHttpResponseDataLimitsFromJSON,
  GetWorldExperienceHttpResponseDataLimitsFromJSONTyped,
  GetWorldExperienceHttpResponseDataLimitsToJSON,
} from './GetWorldExperienceHttpResponseDataLimits.ts';
import {
  GetWorldExperienceHttpResponseDataSecrets,
  GetWorldExperienceHttpResponseDataSecretsFromJSON,
  GetWorldExperienceHttpResponseDataSecretsFromJSONTyped,
  GetWorldExperienceHttpResponseDataSecretsToJSON,
} from './GetWorldExperienceHttpResponseDataSecrets.ts';

export interface GetWorldExperienceHttpResponseData {
  domains: Array<CreateWorldExperienceHttpDomainResponseData>;
  secrets: Array<GetWorldExperienceHttpResponseDataSecrets>;
  limits: GetWorldExperienceHttpResponseDataLimits;
  methods: Array<string>;
  /**
   * The rules in words, for the settings page and the docs.
   */
  rules: Array<string>;
}

export function GetWorldExperienceHttpResponseDataFromJSON(json: any): GetWorldExperienceHttpResponseData {
  return GetWorldExperienceHttpResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceHttpResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceHttpResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domains': ((json['domains'] as Array<any>).map(CreateWorldExperienceHttpDomainResponseDataFromJSON)),
    'secrets': ((json['secrets'] as Array<any>).map(GetWorldExperienceHttpResponseDataSecretsFromJSON)),
    'limits': GetWorldExperienceHttpResponseDataLimitsFromJSON(json['limits']),
    'methods': json['methods'],
    'rules': json['rules'],
  };
}

export function GetWorldExperienceHttpResponseDataToJSON(value?: GetWorldExperienceHttpResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domains': ((value.domains as Array<any>).map(CreateWorldExperienceHttpDomainResponseDataToJSON)),
    'secrets': ((value.secrets as Array<any>).map(GetWorldExperienceHttpResponseDataSecretsToJSON)),
    'limits': GetWorldExperienceHttpResponseDataLimitsToJSON(value.limits),
    'methods': value.methods,
    'rules': value.rules,
  };
}

