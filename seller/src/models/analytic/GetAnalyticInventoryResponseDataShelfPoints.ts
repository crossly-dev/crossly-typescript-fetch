import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticInventoryResponseDataShelfPoints {
  date: string;
  items: number;
  units: number;
  costCents: number;
  listedValueCents: number;
  marketValueCents?: number | null;
  costKnownShare: number;
  reconstructed: boolean;
}

export function GetAnalyticInventoryResponseDataShelfPointsFromJSON(json: any): GetAnalyticInventoryResponseDataShelfPoints {
  return GetAnalyticInventoryResponseDataShelfPointsFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataShelfPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataShelfPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'items': json['items'],
    'units': json['units'],
    'costCents': json['costCents'],
    'listedValueCents': json['listedValueCents'],
    'marketValueCents': !exists(json, 'marketValueCents') ? undefined : json['marketValueCents'],
    'costKnownShare': json['costKnownShare'],
    'reconstructed': json['reconstructed'],
  };
}

export function GetAnalyticInventoryResponseDataShelfPointsToJSON(value?: GetAnalyticInventoryResponseDataShelfPoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'items': value.items,
    'units': value.units,
    'costCents': value.costCents,
    'listedValueCents': value.listedValueCents,
    'marketValueCents': value.marketValueCents,
    'costKnownShare': value.costKnownShare,
    'reconstructed': value.reconstructed,
  };
}

