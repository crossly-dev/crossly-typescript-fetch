import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketIndexBuyResponseResults,
  CreateVaultMarketIndexBuyResponseResultsFromJSON,
  CreateVaultMarketIndexBuyResponseResultsFromJSONTyped,
  CreateVaultMarketIndexBuyResponseResultsToJSON,
} from './CreateVaultMarketIndexBuyResponseResults.ts';

export interface CreateVaultMarketIndexBuyResponse {
  index: string;
  basketId: string;
  unitsPerKey: number;
  maxBpsOverMark: number;
  tif: CreateVaultMarketIndexBuyResponseTifEnum;
  maxTotalCents: number;
  placed: number;
  failed: number;
  filledUnits: number;
  results: Array<CreateVaultMarketIndexBuyResponseResults>;
}

export enum CreateVaultMarketIndexBuyResponseTifEnum {
  Gtc = 'gtc',
  Ioc = 'ioc'
}

export function CreateVaultMarketIndexBuyResponseFromJSON(json: any): CreateVaultMarketIndexBuyResponse {
  return CreateVaultMarketIndexBuyResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketIndexBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'basketId': json['basketId'],
    'unitsPerKey': json['unitsPerKey'],
    'maxBpsOverMark': json['maxBpsOverMark'],
    'tif': json['tif'],
    'maxTotalCents': json['maxTotalCents'],
    'placed': json['placed'],
    'failed': json['failed'],
    'filledUnits': json['filledUnits'],
    'results': ((json['results'] as Array<any>).map(CreateVaultMarketIndexBuyResponseResultsFromJSON)),
  };
}

export function CreateVaultMarketIndexBuyResponseToJSON(value?: CreateVaultMarketIndexBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'basketId': value.basketId,
    'unitsPerKey': value.unitsPerKey,
    'maxBpsOverMark': value.maxBpsOverMark,
    'tif': value.tif,
    'maxTotalCents': value.maxTotalCents,
    'placed': value.placed,
    'failed': value.failed,
    'filledUnits': value.filledUnits,
    'results': ((value.results as Array<any>).map(CreateVaultMarketIndexBuyResponseResultsToJSON)),
  };
}

