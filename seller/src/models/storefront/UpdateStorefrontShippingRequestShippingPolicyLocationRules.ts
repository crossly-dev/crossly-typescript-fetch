import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontShippingRequestShippingPolicyLocationRules {
  version?: number;
  include?: Array<any>;
  exclude?: Array<any>;
  onUnsupported?: UpdateStorefrontShippingRequestShippingPolicyLocationRulesOnUnsupportedEnum;
  source?: UpdateStorefrontShippingRequestShippingPolicyLocationRulesSourceEnum;
}

export enum UpdateStorefrontShippingRequestShippingPolicyLocationRulesOnUnsupportedEnum {
  Block = 'block',
  Closest = 'closest'
}/**
*/
export enum UpdateStorefrontShippingRequestShippingPolicyLocationRulesSourceEnum {
  Legacy = 'legacy',
  Seller = 'seller'
}

export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyLocationRules {
  return UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyLocationRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': !exists(json, 'version') ? undefined : json['version'],
    'include': !exists(json, 'include') ? undefined : json['include'],
    'exclude': !exists(json, 'exclude') ? undefined : json['exclude'],
    'onUnsupported': !exists(json, 'onUnsupported') ? undefined : json['onUnsupported'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyLocationRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'include': value.include,
    'exclude': value.exclude,
    'onUnsupported': value.onUnsupported,
    'source': value.source,
  };
}

