import { exists, mapValues } from '../../runtime.ts';
export interface ListAutomationSharingSchedulesItemConfigFilters {
  priceMinCents?: number | null;
  priceMaxCents?: number | null;
  minAgeDays?: number | null;
  maxAgeDays?: number | null;
  category?: string | null;
}

export function ListAutomationSharingSchedulesItemConfigFiltersFromJSON(json: any): ListAutomationSharingSchedulesItemConfigFilters {
  return ListAutomationSharingSchedulesItemConfigFiltersFromJSONTyped(json, false);
}

export function ListAutomationSharingSchedulesItemConfigFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingSchedulesItemConfigFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceMinCents': !exists(json, 'priceMinCents') ? undefined : json['priceMinCents'],
    'priceMaxCents': !exists(json, 'priceMaxCents') ? undefined : json['priceMaxCents'],
    'minAgeDays': !exists(json, 'minAgeDays') ? undefined : json['minAgeDays'],
    'maxAgeDays': !exists(json, 'maxAgeDays') ? undefined : json['maxAgeDays'],
    'category': !exists(json, 'category') ? undefined : json['category'],
  };
}

export function ListAutomationSharingSchedulesItemConfigFiltersToJSON(value?: ListAutomationSharingSchedulesItemConfigFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceMinCents': value.priceMinCents,
    'priceMaxCents': value.priceMaxCents,
    'minAgeDays': value.minAgeDays,
    'maxAgeDays': value.maxAgeDays,
    'category': value.category,
  };
}

