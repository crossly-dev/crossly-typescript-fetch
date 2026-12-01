import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionEventResponse,
  GetVaultMarketPredictionEventResponseFromJSON,
  GetVaultMarketPredictionEventResponseFromJSONTyped,
  GetVaultMarketPredictionEventResponseToJSON,
} from './GetVaultMarketPredictionEventResponse.ts';
import {
  ListVaultMarketPredictionConversionsItem,
  ListVaultMarketPredictionConversionsItemFromJSON,
  ListVaultMarketPredictionConversionsItemFromJSONTyped,
  ListVaultMarketPredictionConversionsItemToJSON,
} from './ListVaultMarketPredictionConversionsItem.ts';

export interface CreateVaultMarketPredictionConversionResponse {
  conversion: ListVaultMarketPredictionConversionsItem;
  event: GetVaultMarketPredictionEventResponse;
}

export function CreateVaultMarketPredictionConversionResponseFromJSON(json: any): CreateVaultMarketPredictionConversionResponse {
  return CreateVaultMarketPredictionConversionResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionConversionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionConversionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversion': ListVaultMarketPredictionConversionsItemFromJSON(json['conversion']),
    'event': GetVaultMarketPredictionEventResponseFromJSON(json['event']),
  };
}

export function CreateVaultMarketPredictionConversionResponseToJSON(value?: CreateVaultMarketPredictionConversionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversion': ListVaultMarketPredictionConversionsItemToJSON(value.conversion),
    'event': GetVaultMarketPredictionEventResponseToJSON(value.event),
  };
}

