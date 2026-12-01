import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductSetsItemFilters,
  ListProductSetsItemFiltersFromJSON,
  ListProductSetsItemFiltersFromJSONTyped,
  ListProductSetsItemFiltersToJSON,
} from './ListProductSetsItemFilters.ts';

export interface ListProductSetsItem {
  id: string;
  name: string;
  description?: string | null;
  filters?: ListProductSetsItemFilters | null;
  includedCount: number;
  excludedCount: number;
  memberCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export function ListProductSetsItemFromJSON(json: any): ListProductSetsItem {
  return ListProductSetsItemFromJSONTyped(json, false);
}

export function ListProductSetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'filters': !exists(json, 'filters') ? undefined : ListProductSetsItemFiltersFromJSON(json['filters']),
    'includedCount': json['includedCount'],
    'excludedCount': json['excludedCount'],
    'memberCount': json['memberCount'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function ListProductSetsItemToJSON(value?: ListProductSetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'filters': ListProductSetsItemFiltersToJSON(value.filters),
    'includedCount': value.includedCount,
    'excludedCount': value.excludedCount,
    'memberCount': value.memberCount,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

