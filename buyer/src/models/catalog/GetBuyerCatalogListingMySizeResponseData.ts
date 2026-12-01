import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns,
  GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSON,
  GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSONTyped,
  GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsToJSON,
} from './GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns.ts';

export interface GetBuyerCatalogListingMySizeResponseData {
  brandRuns?: GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns | null;
  domain: string;
  /**
   * Their size here, from what they kept — null when the history is silent.
   */
  yourSize?: string | null;
  /**
   * How many kept items it rests on.
   */
  basis?: number;
  /**
   * Their size in this brand specifically, when they've bought it.
   */
  brandSize?: string | null;
  /**
   * This listing against their size.
   */
  verdict?: GetBuyerCatalogListingMySizeResponseDataVerdictEnum;
  /**
   * They told us this exact brand + size ran small/large on them.
   */
  warning?: GetBuyerCatalogListingMySizeResponseDataWarningEnum;
  signedOut?: boolean;
}

export enum GetBuyerCatalogListingMySizeResponseDataVerdictEnum {
  Unknown = 'unknown',
  YourSize = 'your_size',
  Smaller = 'smaller',
  Larger = 'larger',
  Different = 'different'
}/**
*/
export enum GetBuyerCatalogListingMySizeResponseDataWarningEnum {
  Small = 'ran_small',
  Large = 'ran_large'
}

export function GetBuyerCatalogListingMySizeResponseDataFromJSON(json: any): GetBuyerCatalogListingMySizeResponseData {
  return GetBuyerCatalogListingMySizeResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingMySizeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingMySizeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brandRuns': !exists(json, 'brandRuns') ? undefined : GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSON(json['brandRuns']),
    'domain': json['domain'],
    'yourSize': !exists(json, 'yourSize') ? undefined : json['yourSize'],
    'basis': !exists(json, 'basis') ? undefined : json['basis'],
    'brandSize': !exists(json, 'brandSize') ? undefined : json['brandSize'],
    'verdict': !exists(json, 'verdict') ? undefined : json['verdict'],
    'warning': !exists(json, 'warning') ? undefined : json['warning'],
    'signedOut': !exists(json, 'signedOut') ? undefined : json['signedOut'],
  };
}

export function GetBuyerCatalogListingMySizeResponseDataToJSON(value?: GetBuyerCatalogListingMySizeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brandRuns': GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsToJSON(value.brandRuns),
    'domain': value.domain,
    'yourSize': value.yourSize,
    'basis': value.basis,
    'brandSize': value.brandSize,
    'verdict': value.verdict,
    'warning': value.warning,
    'signedOut': value.signedOut,
  };
}

