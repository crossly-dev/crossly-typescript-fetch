import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns {
  runs: GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsRunsEnum;
  answers: number;
}

export enum GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsRunsEnum {
  Small = 'small',
  Large = 'large',
  TrueToSize = 'true_to_size'
}

export function GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSON(json: any): GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns {
  return GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runs': json['runs'],
    'answers': json['answers'],
  };
}

export function GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsToJSON(value?: GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runs': value.runs,
    'answers': value.answers,
  };
}

