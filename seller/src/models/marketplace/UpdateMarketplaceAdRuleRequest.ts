import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdRuleRequestFilters,
  CreateMarketplaceAdRuleRequestFiltersFromJSON,
  CreateMarketplaceAdRuleRequestFiltersFromJSONTyped,
  CreateMarketplaceAdRuleRequestFiltersToJSON,
} from './CreateMarketplaceAdRuleRequestFilters.ts';

export interface UpdateMarketplaceAdRuleRequest {
  name?: string;
  campaignId?: string;
  filters?: CreateMarketplaceAdRuleRequestFilters;
  ratePct?: number | null;
  maxRateByMargin?: boolean;
  enabled?: boolean;
}

export function UpdateMarketplaceAdRuleRequestFromJSON(json: any): UpdateMarketplaceAdRuleRequest {
  return UpdateMarketplaceAdRuleRequestFromJSONTyped(json, false);
}

export function UpdateMarketplaceAdRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMarketplaceAdRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'campaignId': !exists(json, 'campaignId') ? undefined : json['campaignId'],
    'filters': !exists(json, 'filters') ? undefined : CreateMarketplaceAdRuleRequestFiltersFromJSON(json['filters']),
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'maxRateByMargin': !exists(json, 'maxRateByMargin') ? undefined : json['maxRateByMargin'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function UpdateMarketplaceAdRuleRequestToJSON(value?: UpdateMarketplaceAdRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'campaignId': value.campaignId,
    'filters': CreateMarketplaceAdRuleRequestFiltersToJSON(value.filters),
    'ratePct': value.ratePct,
    'maxRateByMargin': value.maxRateByMargin,
    'enabled': value.enabled,
  };
}

