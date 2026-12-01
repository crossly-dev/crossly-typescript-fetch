import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductSetRequestFilters,
  CreateProductSetRequestFiltersFromJSON,
  CreateProductSetRequestFiltersFromJSONTyped,
  CreateProductSetRequestFiltersToJSON,
} from './CreateProductSetRequestFilters.ts';

export interface UpdateProductSetRequest {
  name?: string;
  description?: string | null;
  filters?: CreateProductSetRequestFilters | null;
}

export function UpdateProductSetRequestFromJSON(json: any): UpdateProductSetRequest {
  return UpdateProductSetRequestFromJSONTyped(json, false);
}

export function UpdateProductSetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductSetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'filters': !exists(json, 'filters') ? undefined : CreateProductSetRequestFiltersFromJSON(json['filters']),
  };
}

export function UpdateProductSetRequestToJSON(value?: UpdateProductSetRequest | null): any {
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
  };
}

