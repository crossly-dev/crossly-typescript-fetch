import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionOrderBatchResponseResultsItem,
  CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSON,
  CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSONTyped,
  CreateVaultMarketPredictionOrderBatchResponseResultsItemToJSON,
} from './CreateVaultMarketPredictionOrderBatchResponseResultsItem.ts';

export interface CreateVaultMarketPredictionOrderBatchResponse {
  placed: number;
  results: Array<CreateVaultMarketPredictionOrderBatchResponseResultsItem>;
}

export function CreateVaultMarketPredictionOrderBatchResponseFromJSON(json: any): CreateVaultMarketPredictionOrderBatchResponse {
  return CreateVaultMarketPredictionOrderBatchResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionOrderBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderBatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placed': json['placed'],
    'results': ((json['results'] as Array<any>).map(CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSON)),
  };
}

export function CreateVaultMarketPredictionOrderBatchResponseToJSON(value?: CreateVaultMarketPredictionOrderBatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placed': value.placed,
    'results': ((value.results as Array<any>).map(CreateVaultMarketPredictionOrderBatchResponseResultsItemToJSON)),
  };
}

