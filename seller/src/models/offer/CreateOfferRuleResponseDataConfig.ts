import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleResponseDataConfigExclusions,
  CreateOfferRuleResponseDataConfigExclusionsFromJSON,
  CreateOfferRuleResponseDataConfigExclusionsFromJSONTyped,
  CreateOfferRuleResponseDataConfigExclusionsToJSON,
} from './CreateOfferRuleResponseDataConfigExclusions.ts';

export interface CreateOfferRuleResponseDataConfig {
  bands: Array<{ [key: string]: any; }>;
  basis: CreateOfferRuleResponseDataConfigBasisEnum;
  exclusions: CreateOfferRuleResponseDataConfigExclusions;
  delayMinutes: number;
  followUps: Array<{ [key: string]: any; }>;
  /**
   * Likers only: discounted shipping on the offer, where the platform lets the seller cover it.
   */
  shippingFree: boolean;
}

export enum CreateOfferRuleResponseDataConfigBasisEnum {
  Current = 'current',
  Original = 'original'
}

export function CreateOfferRuleResponseDataConfigFromJSON(json: any): CreateOfferRuleResponseDataConfig {
  return CreateOfferRuleResponseDataConfigFromJSONTyped(json, false);
}

export function CreateOfferRuleResponseDataConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponseDataConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bands': json['bands'],
    'basis': json['basis'],
    'exclusions': CreateOfferRuleResponseDataConfigExclusionsFromJSON(json['exclusions']),
    'delayMinutes': json['delayMinutes'],
    'followUps': json['followUps'],
    'shippingFree': json['shippingFree'],
  };
}

export function CreateOfferRuleResponseDataConfigToJSON(value?: CreateOfferRuleResponseDataConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bands': value.bands,
    'basis': value.basis,
    'exclusions': CreateOfferRuleResponseDataConfigExclusionsToJSON(value.exclusions),
    'delayMinutes': value.delayMinutes,
    'followUps': value.followUps,
    'shippingFree': value.shippingFree,
  };
}

