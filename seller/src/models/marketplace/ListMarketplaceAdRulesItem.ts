import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketplaceAdRulesItemFilters,
  ListMarketplaceAdRulesItemFiltersFromJSON,
  ListMarketplaceAdRulesItemFiltersFromJSONTyped,
  ListMarketplaceAdRulesItemFiltersToJSON,
} from './ListMarketplaceAdRulesItemFilters.ts';
import {
  ListMarketplaceAdRulesItemLastRunSummary,
  ListMarketplaceAdRulesItemLastRunSummaryFromJSON,
  ListMarketplaceAdRulesItemLastRunSummaryFromJSONTyped,
  ListMarketplaceAdRulesItemLastRunSummaryToJSON,
} from './ListMarketplaceAdRulesItemLastRunSummary.ts';

export interface ListMarketplaceAdRulesItem {
  id: string;
  name: string;
  platform: string;
  campaignId: string;
  campaignName?: string | null;
  filters: ListMarketplaceAdRulesItemFilters;
  ratePct?: number | null;
  maxRateByMargin: boolean;
  enabled: boolean;
  lastRunAt?: string | null;
  lastRunSummary?: ListMarketplaceAdRulesItemLastRunSummary | null;
  createdAt: string;
  updatedAt: string;
}

export function ListMarketplaceAdRulesItemFromJSON(json: any): ListMarketplaceAdRulesItem {
  return ListMarketplaceAdRulesItemFromJSONTyped(json, false);
}

export function ListMarketplaceAdRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'platform': json['platform'],
    'campaignId': json['campaignId'],
    'campaignName': !exists(json, 'campaignName') ? undefined : json['campaignName'],
    'filters': ListMarketplaceAdRulesItemFiltersFromJSON(json['filters']),
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'maxRateByMargin': json['maxRateByMargin'],
    'enabled': json['enabled'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'lastRunSummary': !exists(json, 'lastRunSummary') ? undefined : ListMarketplaceAdRulesItemLastRunSummaryFromJSON(json['lastRunSummary']),
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListMarketplaceAdRulesItemToJSON(value?: ListMarketplaceAdRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'platform': value.platform,
    'campaignId': value.campaignId,
    'campaignName': value.campaignName,
    'filters': ListMarketplaceAdRulesItemFiltersToJSON(value.filters),
    'ratePct': value.ratePct,
    'maxRateByMargin': value.maxRateByMargin,
    'enabled': value.enabled,
    'lastRunAt': value.lastRunAt,
    'lastRunSummary': ListMarketplaceAdRulesItemLastRunSummaryToJSON(value.lastRunSummary),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

