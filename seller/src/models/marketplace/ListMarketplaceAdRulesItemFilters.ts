import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketplaceAdRulesItemFilters {
  /**
   * Listed on the marketplace at least this many days.
   */
  minDaysListed?: number | null;
  /**
   * The master listing's category contains this text (case-insensitive).
   */
  category?: string | null;
  priceMinCents?: number | null;
  priceMaxCents?: number | null;
  /**
   * The listing carries at least one of these labels (its tags).
   */
  labels?: Array<string> | null;
}

export function ListMarketplaceAdRulesItemFiltersFromJSON(json: any): ListMarketplaceAdRulesItemFilters {
  return ListMarketplaceAdRulesItemFiltersFromJSONTyped(json, false);
}

export function ListMarketplaceAdRulesItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesItemFilters {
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

export function ListMarketplaceAdRulesItemFiltersToJSON(value?: ListMarketplaceAdRulesItemFilters | null): any {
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

