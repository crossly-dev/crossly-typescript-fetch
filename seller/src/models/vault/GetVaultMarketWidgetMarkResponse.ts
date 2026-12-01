import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWidgetMarkResponsePoints,
  GetVaultMarketWidgetMarkResponsePointsFromJSON,
  GetVaultMarketWidgetMarkResponsePointsFromJSONTyped,
  GetVaultMarketWidgetMarkResponsePointsToJSON,
} from './GetVaultMarketWidgetMarkResponsePoints.ts';
import {
  ListVaultMarketOpeningItemMark,
  ListVaultMarketOpeningItemMarkFromJSON,
  ListVaultMarketOpeningItemMarkFromJSONTyped,
  ListVaultMarketOpeningItemMarkToJSON,
} from './ListVaultMarketOpeningItemMark.ts';

export interface GetVaultMarketWidgetMarkResponse {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  condition: string;
  gradeKey?: string | null;
  mark: ListVaultMarketOpeningItemMark;
  trades30d: number;
  insufficient: boolean;
  points: Array<GetVaultMarketWidgetMarkResponsePoints>;
  href: string;
}

export function GetVaultMarketWidgetMarkResponseFromJSON(json: any): GetVaultMarketWidgetMarkResponse {
  return GetVaultMarketWidgetMarkResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetMarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetMarkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
    'trades30d': json['trades30d'],
    'insufficient': json['insufficient'],
    'points': ((json['points'] as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsFromJSON)),
    'href': json['href'],
  };
}

export function GetVaultMarketWidgetMarkResponseToJSON(value?: GetVaultMarketWidgetMarkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
    'trades30d': value.trades30d,
    'insufficient': value.insufficient,
    'points': ((value.points as Array<any>).map(GetVaultMarketWidgetMarkResponsePointsToJSON)),
    'href': value.href,
  };
}

