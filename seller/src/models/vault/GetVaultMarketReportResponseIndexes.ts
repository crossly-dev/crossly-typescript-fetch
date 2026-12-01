import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketReportResponseIndexes {
  slug: string;
  name: string;
  kind: string;
  startLevel?: number | null;
  endLevel: number;
  endDay?: string | null;
  constituents: number;
  changeBps?: number | null;
}

export function GetVaultMarketReportResponseIndexesFromJSON(json: any): GetVaultMarketReportResponseIndexes {
  return GetVaultMarketReportResponseIndexesFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseIndexesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseIndexes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'kind': json['kind'],
    'startLevel': !exists(json, 'startLevel') ? undefined : json['startLevel'],
    'endLevel': json['endLevel'],
    'endDay': !exists(json, 'endDay') ? undefined : json['endDay'],
    'constituents': json['constituents'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
  };
}

export function GetVaultMarketReportResponseIndexesToJSON(value?: GetVaultMarketReportResponseIndexes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'kind': value.kind,
    'startLevel': value.startLevel,
    'endLevel': value.endLevel,
    'endDay': value.endDay,
    'constituents': value.constituents,
    'changeBps': value.changeBps,
  };
}

