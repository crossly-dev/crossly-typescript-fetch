import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldNeighbourhoodClaimResponseData {
  eligible: boolean;
  why: GetWorldNeighbourhoodClaimResponseDataWhyEnum;
  /**
   * 1-based; ties share a rank. Null when the seller is not ranked here.
   */
  rank?: number | null;
  /**
   * How many shops on the street were ranked.
   */
  of: number;
  sales: number;
  topN: number;
  neighbourhood: string;
  message: string;
}

export enum GetWorldNeighbourhoodClaimResponseDataWhyEnum {
  Ok = 'ok',
  NotANeighbourhoodSeller = 'not-a-neighbourhood-seller',
  NoSales = 'no-sales',
  Outranked = 'outranked'
}

export function GetWorldNeighbourhoodClaimResponseDataFromJSON(json: any): GetWorldNeighbourhoodClaimResponseData {
  return GetWorldNeighbourhoodClaimResponseDataFromJSONTyped(json, false);
}

export function GetWorldNeighbourhoodClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldNeighbourhoodClaimResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'why': json['why'],
    'rank': !exists(json, 'rank') ? undefined : json['rank'],
    'of': json['of'],
    'sales': json['sales'],
    'topN': json['topN'],
    'neighbourhood': json['neighbourhood'],
    'message': json['message'],
  };
}

export function GetWorldNeighbourhoodClaimResponseDataToJSON(value?: GetWorldNeighbourhoodClaimResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'why': value.why,
    'rank': value.rank,
    'of': value.of,
    'sales': value.sales,
    'topN': value.topN,
    'neighbourhood': value.neighbourhood,
    'message': value.message,
  };
}

