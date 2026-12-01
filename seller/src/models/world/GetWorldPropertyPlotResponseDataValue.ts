import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPropertyPlotResponseDataValue {
  lastSaleCents?: number | null;
  lastSoldAt?: string | null;
  estimateCents: number;
}

export function GetWorldPropertyPlotResponseDataValueFromJSON(json: any): GetWorldPropertyPlotResponseDataValue {
  return GetWorldPropertyPlotResponseDataValueFromJSONTyped(json, false);
}

export function GetWorldPropertyPlotResponseDataValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponseDataValue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'lastSoldAt': !exists(json, 'lastSoldAt') ? undefined : json['lastSoldAt'],
    'estimateCents': json['estimateCents'],
  };
}

export function GetWorldPropertyPlotResponseDataValueToJSON(value?: GetWorldPropertyPlotResponseDataValue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lastSaleCents': value.lastSaleCents,
    'lastSoldAt': value.lastSoldAt,
    'estimateCents': value.estimateCents,
  };
}

