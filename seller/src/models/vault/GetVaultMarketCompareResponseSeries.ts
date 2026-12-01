import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCompareResponseSeries {
  values: Array<number>;
  changeBps?: number | null;
  id: string;
  kind: GetVaultMarketCompareResponseSeriesKindEnum;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  last?: number | null;
}

export enum GetVaultMarketCompareResponseSeriesKindEnum {
  Key = 'key',
  Index = 'index'
}

export function GetVaultMarketCompareResponseSeriesFromJSON(json: any): GetVaultMarketCompareResponseSeries {
  return GetVaultMarketCompareResponseSeriesFromJSONTyped(json, false);
}

export function GetVaultMarketCompareResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCompareResponseSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'values': json['values'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
    'id': json['id'],
    'kind': json['kind'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'last': !exists(json, 'last') ? undefined : json['last'],
  };
}

export function GetVaultMarketCompareResponseSeriesToJSON(value?: GetVaultMarketCompareResponseSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'values': value.values,
    'changeBps': value.changeBps,
    'id': value.id,
    'kind': value.kind,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'last': value.last,
  };
}

