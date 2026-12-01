import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionDepthResponseAsks {
  priceWei: string;
  count: number;
  /**
   * Running total from the best price outwards.
   */
  cumulative: number;
}

export function GetWeb3CollectionDepthResponseAsksFromJSON(json: any): GetWeb3CollectionDepthResponseAsks {
  return GetWeb3CollectionDepthResponseAsksFromJSONTyped(json, false);
}

export function GetWeb3CollectionDepthResponseAsksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionDepthResponseAsks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceWei': json['priceWei'],
    'count': json['count'],
    'cumulative': json['cumulative'],
  };
}

export function GetWeb3CollectionDepthResponseAsksToJSON(value?: GetWeb3CollectionDepthResponseAsks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceWei': value.priceWei,
    'count': value.count,
    'cumulative': value.cumulative,
  };
}

