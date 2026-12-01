import { exists, mapValues } from '../../runtime.ts';
/**
 * stars → how many (1..5).
 */
export interface GetToolboxAssetRatingResponseDataBreakdown {
  _1: number;
  _2: number;
  _3: number;
  _4: number;
  _5: number;
}

export function GetToolboxAssetRatingResponseDataBreakdownFromJSON(json: any): GetToolboxAssetRatingResponseDataBreakdown {
  return GetToolboxAssetRatingResponseDataBreakdownFromJSONTyped(json, false);
}

export function GetToolboxAssetRatingResponseDataBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponseDataBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_1': json['1'],
    '_2': json['2'],
    '_3': json['3'],
    '_4': json['4'],
    '_5': json['5'],
  };
}

export function GetToolboxAssetRatingResponseDataBreakdownToJSON(value?: GetToolboxAssetRatingResponseDataBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '1': value._1,
    '2': value._2,
    '3': value._3,
    '4': value._4,
    '5': value._5,
  };
}

