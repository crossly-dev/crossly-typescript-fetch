import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingSearchParseResponseFiltersAdvanced,
  CreateListingSearchParseResponseFiltersAdvancedFromJSON,
  CreateListingSearchParseResponseFiltersAdvancedFromJSONTyped,
  CreateListingSearchParseResponseFiltersAdvancedToJSON,
} from './CreateListingSearchParseResponseFiltersAdvanced.ts';

export interface CreateListingSearchParseResponseFilters {
  search?: string | null;
  statusTab?: CreateListingSearchParseResponseFiltersStatusTabEnum;
  platformFilter?: Array<string> | null;
  platformMode?: CreateListingSearchParseResponseFiltersPlatformModeEnum;
  tagFilter?: Array<string> | null;
  scheduled?: boolean | null;
  publishState?: CreateListingSearchParseResponseFiltersPublishStateEnum;
  sort?: string | null;
  advanced?: CreateListingSearchParseResponseFiltersAdvanced | null;
}

export enum CreateListingSearchParseResponseFiltersStatusTabEnum {
  empty = '',
  active = 'active',
  draft = 'draft',
  archived = 'archived',
  sold = 'sold'
}/**
*/
export enum CreateListingSearchParseResponseFiltersPlatformModeEnum {
  Listed = 'listed',
  NotListed = 'not_listed'
}/**
*/
export enum CreateListingSearchParseResponseFiltersPublishStateEnum {
  Failed = 'failed'
}

export function CreateListingSearchParseResponseFiltersFromJSON(json: any): CreateListingSearchParseResponseFilters {
  return CreateListingSearchParseResponseFiltersFromJSONTyped(json, false);
}

export function CreateListingSearchParseResponseFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponseFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'search': !exists(json, 'search') ? undefined : json['search'],
    'statusTab': !exists(json, 'statusTab') ? undefined : json['statusTab'],
    'platformFilter': !exists(json, 'platformFilter') ? undefined : json['platformFilter'],
    'platformMode': !exists(json, 'platformMode') ? undefined : json['platformMode'],
    'tagFilter': !exists(json, 'tagFilter') ? undefined : json['tagFilter'],
    'scheduled': !exists(json, 'scheduled') ? undefined : json['scheduled'],
    'publishState': !exists(json, 'publishState') ? undefined : json['publishState'],
    'sort': !exists(json, 'sort') ? undefined : json['sort'],
    'advanced': !exists(json, 'advanced') ? undefined : CreateListingSearchParseResponseFiltersAdvancedFromJSON(json['advanced']),
  };
}

export function CreateListingSearchParseResponseFiltersToJSON(value?: CreateListingSearchParseResponseFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'search': value.search,
    'statusTab': value.statusTab,
    'platformFilter': value.platformFilter,
    'platformMode': value.platformMode,
    'tagFilter': value.tagFilter,
    'scheduled': value.scheduled,
    'publishState': value.publishState,
    'sort': value.sort,
    'advanced': CreateListingSearchParseResponseFiltersAdvancedToJSON(value.advanced),
  };
}

