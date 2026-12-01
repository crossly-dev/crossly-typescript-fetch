import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionQuoteResponseOneOf1Payoff,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSONTyped,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON,
} from './CreateVaultMarketOptionQuoteResponseOneOf1Payoff.ts';

export interface GetVaultMarketOptionPayoffResponse {
  underlying: string;
  spotCents?: number | null;
  legs: number;
  payoff?: CreateVaultMarketOptionQuoteResponseOneOf1Payoff | null;
}

export function GetVaultMarketOptionPayoffResponseFromJSON(json: any): GetVaultMarketOptionPayoffResponse {
  return GetVaultMarketOptionPayoffResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionPayoffResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPayoffResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'underlying': json['underlying'],
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'legs': json['legs'],
    'payoff': !exists(json, 'payoff') ? undefined : CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON(json['payoff']),
  };
}

export function GetVaultMarketOptionPayoffResponseToJSON(value?: GetVaultMarketOptionPayoffResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'underlying': value.underlying,
    'spotCents': value.spotCents,
    'legs': value.legs,
    'payoff': CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON(value.payoff),
  };
}

