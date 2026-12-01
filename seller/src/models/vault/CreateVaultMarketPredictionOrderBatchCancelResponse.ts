import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem,
  CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSON,
  CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSONTyped,
  CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemToJSON,
} from './CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem.ts';

export interface CreateVaultMarketPredictionOrderBatchCancelResponse {
  cancelled: number;
  results: Array<CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem>;
}

export function CreateVaultMarketPredictionOrderBatchCancelResponseFromJSON(json: any): CreateVaultMarketPredictionOrderBatchCancelResponse {
  return CreateVaultMarketPredictionOrderBatchCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionOrderBatchCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderBatchCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
    'results': ((json['results'] as Array<any>).map(CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSON)),
  };
}

export function CreateVaultMarketPredictionOrderBatchCancelResponseToJSON(value?: CreateVaultMarketPredictionOrderBatchCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
    'results': ((value.results as Array<any>).map(CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemToJSON)),
  };
}

