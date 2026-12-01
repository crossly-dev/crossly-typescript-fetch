import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleRequestConfig,
  CreateOfferRuleRequestConfigFromJSON,
  CreateOfferRuleRequestConfigFromJSONTyped,
  CreateOfferRuleRequestConfigToJSON,
} from './CreateOfferRuleRequestConfig.ts';

export interface CreateOfferRuleRequest {
  platform: string;
  config: CreateOfferRuleRequestConfig;
  name?: string;
  active?: boolean;
}

export function CreateOfferRuleRequestFromJSON(json: any): CreateOfferRuleRequest {
  return CreateOfferRuleRequestFromJSONTyped(json, false);
}

export function CreateOfferRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'config': CreateOfferRuleRequestConfigFromJSON(json['config']),
    'name': !exists(json, 'name') ? undefined : json['name'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function CreateOfferRuleRequestToJSON(value?: CreateOfferRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'config': CreateOfferRuleRequestConfigToJSON(value.config),
    'name': value.name,
    'active': value.active,
  };
}

