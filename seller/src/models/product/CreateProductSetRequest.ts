import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductSetRequestFilters,
  CreateProductSetRequestFiltersFromJSON,
  CreateProductSetRequestFiltersFromJSONTyped,
  CreateProductSetRequestFiltersToJSON,
} from './CreateProductSetRequestFilters.ts';

export interface CreateProductSetRequest {
  name: string;
  description?: string | null;
  filters?: CreateProductSetRequestFilters | null;
  /**
   * Explicit picks added on create.
   */
  listingIds?: Array<string>;
}

export function CreateProductSetRequestFromJSON(json: any): CreateProductSetRequest {
  return CreateProductSetRequestFromJSONTyped(json, false);
}

export function CreateProductSetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'filters': !exists(json, 'filters') ? undefined : CreateProductSetRequestFiltersFromJSON(json['filters']),
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
  };
}

export function CreateProductSetRequestToJSON(value?: CreateProductSetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'filters': CreateProductSetRequestFiltersToJSON(value.filters),
    'listingIds': value.listingIds,
  };
}

