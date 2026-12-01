import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingSpendableResponseDataUses,
  GetFundingSpendableResponseDataUsesFromJSON,
  GetFundingSpendableResponseDataUsesFromJSONTyped,
  GetFundingSpendableResponseDataUsesToJSON,
} from './GetFundingSpendableResponseDataUses.ts';

export interface GetFundingSpendableResponseData {
  uses: Array<GetFundingSpendableResponseDataUses>;
  asOf: string;
}

export function GetFundingSpendableResponseDataFromJSON(json: any): GetFundingSpendableResponseData {
  return GetFundingSpendableResponseDataFromJSONTyped(json, false);
}

export function GetFundingSpendableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingSpendableResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uses': ((json['uses'] as Array<any>).map(GetFundingSpendableResponseDataUsesFromJSON)),
    'asOf': json['asOf'],
  };
}

export function GetFundingSpendableResponseDataToJSON(value?: GetFundingSpendableResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uses': ((value.uses as Array<any>).map(GetFundingSpendableResponseDataUsesToJSON)),
    'asOf': value.asOf,
  };
}

