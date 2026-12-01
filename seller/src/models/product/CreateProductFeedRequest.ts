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

export interface CreateProductFeedRequest {
  channel: CreateProductFeedRequestChannelEnum;
  name?: string;
  format?: CreateProductFeedRequestFormatEnum;
  enabled?: boolean;
  filters?: CreateProductFeedRequestFilters;
  settings?: CreateProductFeedRequestSettings;
}

export enum CreateProductFeedRequestChannelEnum {
  Json = 'json',
  Google = 'google',
  Csv = 'csv',
  Tiktok = 'tiktok',
  Meta = 'meta',
  Pinterest = 'pinterest',
  Bing = 'bing',
  Snapchat = 'snapchat',
  Rss = 'rss'
}/**
*/
export enum CreateProductFeedRequestFormatEnum {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function CreateProductFeedRequestFromJSON(json: any): CreateProductFeedRequest {
  return CreateProductFeedRequestFromJSONTyped(json, false);
}

export function CreateProductFeedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channel': json['channel'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'format': !exists(json, 'format') ? undefined : json['format'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'filters': !exists(json, 'filters') ? undefined : CreateProductFeedRequestFiltersFromJSON(json['filters']),
    'settings': !exists(json, 'settings') ? undefined : CreateProductFeedRequestSettingsFromJSON(json['settings']),
  };
}

export function CreateProductFeedRequestToJSON(value?: CreateProductFeedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channel': value.channel,
    'name': value.name,
    'format': value.format,
    'enabled': value.enabled,
    'filters': CreateProductFeedRequestFiltersToJSON(value.filters),
    'settings': CreateProductFeedRequestSettingsToJSON(value.settings),
  };
}

