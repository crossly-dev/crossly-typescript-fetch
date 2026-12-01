import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleRequestConfigBands,
  CreateOfferRuleRequestConfigBandsFromJSON,
  CreateOfferRuleRequestConfigBandsFromJSONTyped,
  CreateOfferRuleRequestConfigBandsToJSON,
} from './CreateOfferRuleRequestConfigBands.ts';
import {
  CreateOfferRuleRequestConfigExclusions,
  CreateOfferRuleRequestConfigExclusionsFromJSON,
  CreateOfferRuleRequestConfigExclusionsFromJSONTyped,
  CreateOfferRuleRequestConfigExclusionsToJSON,
} from './CreateOfferRuleRequestConfigExclusions.ts';
import {
  CreateOfferRuleRequestConfigFollowUps,
  CreateOfferRuleRequestConfigFollowUpsFromJSON,
  CreateOfferRuleRequestConfigFollowUpsFromJSONTyped,
  CreateOfferRuleRequestConfigFollowUpsToJSON,
} from './CreateOfferRuleRequestConfigFollowUps.ts';

export interface CreateOfferRuleRequestConfig {
  bands: Array<CreateOfferRuleRequestConfigBands>;
  basis?: CreateOfferRuleRequestConfigBasisEnum;
  exclusions?: CreateOfferRuleRequestConfigExclusions;
  delayMinutes?: number;
  followUps?: Array<CreateOfferRuleRequestConfigFollowUps>;
  /**
   * Likers only: discounted shipping on the offer, where the platform lets the seller cover it.
   */
  shippingFree?: boolean;
}

export enum CreateOfferRuleRequestConfigBasisEnum {
  Current = 'current',
  Original = 'original'
}

export function CreateOfferRuleRequestConfigFromJSON(json: any): CreateOfferRuleRequestConfig {
  return CreateOfferRuleRequestConfigFromJSONTyped(json, false);
}

export function CreateOfferRuleRequestConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bands': ((json['bands'] as Array<any>).map(CreateOfferRuleRequestConfigBandsFromJSON)),
    'basis': !exists(json, 'basis') ? undefined : json['basis'],
    'exclusions': !exists(json, 'exclusions') ? undefined : CreateOfferRuleRequestConfigExclusionsFromJSON(json['exclusions']),
    'delayMinutes': !exists(json, 'delayMinutes') ? undefined : json['delayMinutes'],
    'followUps': !exists(json, 'followUps') ? undefined : ((json['followUps'] as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsFromJSON)),
    'shippingFree': !exists(json, 'shippingFree') ? undefined : json['shippingFree'],
  };
}

export function CreateOfferRuleRequestConfigToJSON(value?: CreateOfferRuleRequestConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bands': ((value.bands as Array<any>).map(CreateOfferRuleRequestConfigBandsToJSON)),
    'basis': value.basis,
    'exclusions': CreateOfferRuleRequestConfigExclusionsToJSON(value.exclusions),
    'delayMinutes': value.delayMinutes,
    'followUps': value.followUps === undefined ? undefined : ((value.followUps as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsToJSON)),
    'shippingFree': value.shippingFree,
  };
}

