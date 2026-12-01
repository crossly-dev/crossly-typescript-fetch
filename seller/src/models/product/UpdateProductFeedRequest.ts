import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductFeedRequestFilters,
  CreateProductFeedRequestFiltersFromJSON,
  CreateProductFeedRequestFiltersFromJSONTyped,
  CreateProductFeedRequestFiltersToJSON,
} from './CreateProductFeedRequestFilters.ts';
import {
  CreateProductFeedRequestSettings,
  CreateProductFeedRequestSettingsFromJSON,
  CreateProductFeedRequestSettingsFromJSONTyped,
  CreateProductFeedRequestSettingsToJSON,
} from './CreateProductFeedRequestSettings.ts';

export interface UpdateProductFeedRequest {
  name?: string;
  format?: UpdateProductFeedRequestFormatEnum;
  enabled?: boolean;
  filters?: CreateProductFeedRequestFilters;
  settings?: CreateProductFeedRequestSettings;
}

export enum UpdateProductFeedRequestFormatEnum {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function UpdateProductFeedRequestFromJSON(json: any): UpdateProductFeedRequest {
  return UpdateProductFeedRequestFromJSONTyped(json, false);
}

export function UpdateProductFeedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'format': !exists(json, 'format') ? undefined : json['format'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'filters': !exists(json, 'filters') ? undefined : CreateProductFeedRequestFiltersFromJSON(json['filters']),
    'settings': !exists(json, 'settings') ? undefined : CreateProductFeedRequestSettingsFromJSON(json['settings']),
  };
}

export function UpdateProductFeedRequestToJSON(value?: UpdateProductFeedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'format': value.format,
    'enabled': value.enabled,
    'filters': CreateProductFeedRequestFiltersToJSON(value.filters),
    'settings': CreateProductFeedRequestSettingsToJSON(value.settings),
  };
}

