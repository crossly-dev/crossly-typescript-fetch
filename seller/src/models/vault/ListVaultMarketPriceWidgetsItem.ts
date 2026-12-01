import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPriceWidgetsItemAffiliateCode,
  ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSON,
  ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSONTyped,
  ListVaultMarketPriceWidgetsItemAffiliateCodeToJSON,
} from './ListVaultMarketPriceWidgetsItemAffiliateCode.ts';
import {
  ListVaultMarketPriceWidgetsItemFrame,
  ListVaultMarketPriceWidgetsItemFrameFromJSON,
  ListVaultMarketPriceWidgetsItemFrameFromJSONTyped,
  ListVaultMarketPriceWidgetsItemFrameToJSON,
} from './ListVaultMarketPriceWidgetsItemFrame.ts';
import {
  ListVaultMarketPriceWidgetsItemSnippets,
  ListVaultMarketPriceWidgetsItemSnippetsFromJSON,
  ListVaultMarketPriceWidgetsItemSnippetsFromJSONTyped,
  ListVaultMarketPriceWidgetsItemSnippetsToJSON,
} from './ListVaultMarketPriceWidgetsItemSnippets.ts';

export interface ListVaultMarketPriceWidgetsItem {
  id: string;
  name: string;
  kind: ListVaultMarketPriceWidgetsItemKindEnum;
  bookKey?: string | null;
  indexSlug?: string | null;
  range: ListVaultMarketPriceWidgetsItemRangeEnum;
  layout: ListVaultMarketPriceWidgetsItemLayoutEnum;
  theme: ListVaultMarketPriceWidgetsItemThemeEnum;
  affiliateCode?: ListVaultMarketPriceWidgetsItemAffiliateCode | null;
  allowedOrigins: Array<string>;
  frameUrl: string;
  scriptUrl: string;
  dataUrl: string;
  snippets: ListVaultMarketPriceWidgetsItemSnippets;
  frame: ListVaultMarketPriceWidgetsItemFrame;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export enum ListVaultMarketPriceWidgetsItemKindEnum {
  Index = 'index',
  Mark = 'mark'
}/**
*/
export enum ListVaultMarketPriceWidgetsItemRangeEnum {
  _1y = '1y',
  _1m = '1m',
  _3m = '3m',
  _6m = '6m',
  _5y = '5y'
}/**
*/
export enum ListVaultMarketPriceWidgetsItemLayoutEnum {
  Chart = 'chart',
  Compact = 'compact'
}/**
*/
export enum ListVaultMarketPriceWidgetsItemThemeEnum {
  Auto = 'auto',
  Light = 'light',
  Dark = 'dark'
}

export function ListVaultMarketPriceWidgetsItemFromJSON(json: any): ListVaultMarketPriceWidgetsItem {
  return ListVaultMarketPriceWidgetsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPriceWidgetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'indexSlug': !exists(json, 'indexSlug') ? undefined : json['indexSlug'],
    'range': json['range'],
    'layout': json['layout'],
    'theme': json['theme'],
    'affiliateCode': !exists(json, 'affiliateCode') ? undefined : ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSON(json['affiliateCode']),
    'allowedOrigins': json['allowedOrigins'],
    'frameUrl': json['frameUrl'],
    'scriptUrl': json['scriptUrl'],
    'dataUrl': json['dataUrl'],
    'snippets': ListVaultMarketPriceWidgetsItemSnippetsFromJSON(json['snippets']),
    'frame': ListVaultMarketPriceWidgetsItemFrameFromJSON(json['frame']),
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function ListVaultMarketPriceWidgetsItemToJSON(value?: ListVaultMarketPriceWidgetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'bookKey': value.bookKey,
    'indexSlug': value.indexSlug,
    'range': value.range,
    'layout': value.layout,
    'theme': value.theme,
    'affiliateCode': ListVaultMarketPriceWidgetsItemAffiliateCodeToJSON(value.affiliateCode),
    'allowedOrigins': value.allowedOrigins,
    'frameUrl': value.frameUrl,
    'scriptUrl': value.scriptUrl,
    'dataUrl': value.dataUrl,
    'snippets': ListVaultMarketPriceWidgetsItemSnippetsToJSON(value.snippets),
    'frame': ListVaultMarketPriceWidgetsItemFrameToJSON(value.frame),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

