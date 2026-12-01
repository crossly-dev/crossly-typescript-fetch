import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataSalesTaxCrosslyNotCollected {
  href: string;
}

export function GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSON(json: any): GetBookResponseDataSalesTaxCrosslyNotCollected {
  return GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSONTyped(json, false);
}

export function GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataSalesTaxCrosslyNotCollected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'href': json['href'],
  };
}

export function GetBookResponseDataSalesTaxCrosslyNotCollectedToJSON(value?: GetBookResponseDataSalesTaxCrosslyNotCollected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'href': value.href,
  };
}

