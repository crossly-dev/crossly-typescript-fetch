import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdRuleRequestFilters {
  minDaysListed?: number;
  category?: string;
  priceMinCents?: number;
  priceMaxCents?: number;
  labels?: Array<string>;
}

export function CreateMarketplaceAdRuleRequestFiltersFromJSON(json: any): CreateMarketplaceAdRuleRequestFilters {
  return CreateMarketplaceAdRuleRequestFiltersFromJSONTyped(json, false);
}

export function CreateMarketplaceAdRuleRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRequestFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minDaysListed': !exists(json, 'minDaysListed') ? undefined : json['minDaysListed'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'priceMinCents': !exists(json, 'priceMinCents') ? undefined : json['priceMinCents'],
    'priceMaxCents': !exists(json, 'priceMaxCents') ? undefined : json['priceMaxCents'],
    'labels': !exists(json, 'labels') ? undefined : json['labels'],
  };
}

export function CreateMarketplaceAdRuleRequestFiltersToJSON(value?: CreateMarketplaceAdRuleRequestFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minDaysListed': value.minDaysListed,
    'category': value.category,
    'priceMinCents': value.priceMinCents,
    'priceMaxCents': value.priceMaxCents,
    'labels': value.labels,
  };
}

