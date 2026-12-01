import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeries,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON,
} from './GetVaultMarketOptionAnalyticResponseHistoricalVolSeries.ts';

export interface GetVaultMarketWidgetIndexResponse {
  slug: string;
  name: string;
  description?: string | null;
  kind: GetVaultMarketWidgetIndexResponseKindEnum;
  weighting: GetVaultMarketWidgetIndexResponseWeightingEnum;
  baseValue: number;
  inceptionDay?: string | null;
  level?: number | null;
  changeBps?: number | null;
  sinceInceptionBps?: number | null;
  points: Array<GetVaultMarketOptionAnalyticResponseHistoricalVolSeries>;
  quality: GetVaultMarketWidgetIndexResponseQualityEnum;
  n: number;
  members: number;
  asOf?: string | null;
  insufficient: boolean;
  href: string;
}

export enum GetVaultMarketWidgetIndexResponseKindEnum {
  Custom = 'custom',
  Brand = 'brand',
  Category = 'category',
  Segment = 'segment',
  Curated = 'curated',
  Composite = 'composite'
}/**
*/
export enum GetVaultMarketWidgetIndexResponseWeightingEnum {
  Mark = 'mark',
  Equal = 'equal',
  VaultCap = 'vault_cap',
  Turnover = 'turnover'
}/**
*/
export enum GetVaultMarketWidgetIndexResponseQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketWidgetIndexResponseFromJSON(json: any): GetVaultMarketWidgetIndexResponse {
  return GetVaultMarketWidgetIndexResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetIndexResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetIndexResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'kind': json['kind'],
    'weighting': json['weighting'],
    'baseValue': json['baseValue'],
    'inceptionDay': !exists(json, 'inceptionDay') ? undefined : json['inceptionDay'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
    'sinceInceptionBps': !exists(json, 'sinceInceptionBps') ? undefined : json['sinceInceptionBps'],
    'points': ((json['points'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON)),
    'quality': json['quality'],
    'n': json['n'],
    'members': json['members'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'insufficient': json['insufficient'],
    'href': json['href'],
  };
}

export function GetVaultMarketWidgetIndexResponseToJSON(value?: GetVaultMarketWidgetIndexResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'description': value.description,
    'kind': value.kind,
    'weighting': value.weighting,
    'baseValue': value.baseValue,
    'inceptionDay': value.inceptionDay,
    'level': value.level,
    'changeBps': value.changeBps,
    'sinceInceptionBps': value.sinceInceptionBps,
    'points': ((value.points as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON)),
    'quality': value.quality,
    'n': value.n,
    'members': value.members,
    'asOf': value.asOf,
    'insufficient': value.insufficient,
    'href': value.href,
  };
}

