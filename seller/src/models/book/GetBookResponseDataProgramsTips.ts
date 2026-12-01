import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataProgramsTips {
  count: number;
  cents: number;
  feesCents: number;
}

export function GetBookResponseDataProgramsTipsFromJSON(json: any): GetBookResponseDataProgramsTips {
  return GetBookResponseDataProgramsTipsFromJSONTyped(json, false);
}

export function GetBookResponseDataProgramsTipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataProgramsTips {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'cents': json['cents'],
    'feesCents': json['feesCents'],
  };
}

export function GetBookResponseDataProgramsTipsToJSON(value?: GetBookResponseDataProgramsTips | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'cents': value.cents,
    'feesCents': value.feesCents,
  };
}

