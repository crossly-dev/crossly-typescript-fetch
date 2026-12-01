import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSON,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSONTyped,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsToJSON,
} from './CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints.ts';

export interface CreateVaultMarketOptionStrategyPreviewResponsePayoff {
  points: Array<CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints>;
  atExpiry: string;
  exact: boolean;
}

export function CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponsePayoff {
  return CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponsePayoff {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': ((json['points'] as Array<any>).map(CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSON)),
    'atExpiry': json['atExpiry'],
    'exact': json['exact'],
  };
}

export function CreateVaultMarketOptionStrategyPreviewResponsePayoffToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponsePayoff | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': ((value.points as Array<any>).map(CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsToJSON)),
    'atExpiry': value.atExpiry,
    'exact': value.exact,
  };
}

