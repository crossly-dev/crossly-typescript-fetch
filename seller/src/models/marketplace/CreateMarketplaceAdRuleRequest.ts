import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdRuleRequestFilters,
  CreateMarketplaceAdRuleRequestFiltersFromJSON,
  CreateMarketplaceAdRuleRequestFiltersFromJSONTyped,
  CreateMarketplaceAdRuleRequestFiltersToJSON,
} from './CreateMarketplaceAdRuleRequestFilters.ts';

export interface CreateMarketplaceAdRuleRequest {
  name: string;
  platform: string;
  campaignId: string;
  filters?: CreateMarketplaceAdRuleRequestFilters;
  ratePct?: number | null;
  maxRateByMargin?: boolean;
  enabled?: boolean;
}

export function CreateMarketplaceAdRuleRequestFromJSON(json: any): CreateMarketplaceAdRuleRequest {
  return CreateMarketplaceAdRuleRequestFromJSONTyped(json, false);
}

export function CreateMarketplaceAdRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'platform': json['platform'],
    'campaignId': json['campaignId'],
    'filters': !exists(json, 'filters') ? undefined : CreateMarketplaceAdRuleRequestFiltersFromJSON(json['filters']),
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'maxRateByMargin': !exists(json, 'maxRateByMargin') ? undefined : json['maxRateByMargin'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function CreateMarketplaceAdRuleRequestToJSON(value?: CreateMarketplaceAdRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'platform': value.platform,
    'campaignId': value.campaignId,
    'filters': CreateMarketplaceAdRuleRequestFiltersToJSON(value.filters),
    'ratePct': value.ratePct,
    'maxRateByMargin': value.maxRateByMargin,
    'enabled': value.enabled,
  };
}

