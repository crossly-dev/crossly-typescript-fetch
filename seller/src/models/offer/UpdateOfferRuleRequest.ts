import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleRequestConfig,
  CreateOfferRuleRequestConfigFromJSON,
  CreateOfferRuleRequestConfigFromJSONTyped,
  CreateOfferRuleRequestConfigToJSON,
} from './CreateOfferRuleRequestConfig.ts';

export interface UpdateOfferRuleRequest {
  name?: string;
  config?: CreateOfferRuleRequestConfig;
  active?: boolean;
}

export function UpdateOfferRuleRequestFromJSON(json: any): UpdateOfferRuleRequest {
  return UpdateOfferRuleRequestFromJSONTyped(json, false);
}

export function UpdateOfferRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOfferRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'config': !exists(json, 'config') ? undefined : CreateOfferRuleRequestConfigFromJSON(json['config']),
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateOfferRuleRequestToJSON(value?: UpdateOfferRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'config': CreateOfferRuleRequestConfigToJSON(value.config),
    'active': value.active,
  };
}

