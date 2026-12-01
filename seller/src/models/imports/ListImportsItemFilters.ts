import { exists, mapValues } from '../../runtime.ts';
export interface ListImportsItemFilters {
  listedAfter?: string | null;
  listedBefore?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  conditionIncludes?: Array<string> | null;
  maxImport?: number | null;
}

export function ListImportsItemFiltersFromJSON(json: any): ListImportsItemFilters {
  return ListImportsItemFiltersFromJSONTyped(json, false);
}

export function ListImportsItemFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListImportsItemFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listedAfter': !exists(json, 'listedAfter') ? undefined : json['listedAfter'],
    'listedBefore': !exists(json, 'listedBefore') ? undefined : json['listedBefore'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'conditionIncludes': !exists(json, 'conditionIncludes') ? undefined : json['conditionIncludes'],
    'maxImport': !exists(json, 'maxImport') ? undefined : json['maxImport'],
  };
}

export function ListImportsItemFiltersToJSON(value?: ListImportsItemFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listedAfter': value.listedAfter,
    'listedBefore': value.listedBefore,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'conditionIncludes': value.conditionIncludes,
    'maxImport': value.maxImport,
  };
}

