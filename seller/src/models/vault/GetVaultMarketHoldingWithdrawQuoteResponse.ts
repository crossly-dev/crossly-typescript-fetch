import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHoldingWithdrawQuoteResponseStandard,
  GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON,
  GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSONTyped,
  GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON,
} from './GetVaultMarketHoldingWithdrawQuoteResponseStandard.ts';

export interface GetVaultMarketHoldingWithdrawQuoteResponse {
  id: string;
  standard: GetVaultMarketHoldingWithdrawQuoteResponseStandard;
  expedited: GetVaultMarketHoldingWithdrawQuoteResponseStandard;
}

export function GetVaultMarketHoldingWithdrawQuoteResponseFromJSON(json: any): GetVaultMarketHoldingWithdrawQuoteResponse {
  return GetVaultMarketHoldingWithdrawQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketHoldingWithdrawQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHoldingWithdrawQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'standard': GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON(json['standard']),
    'expedited': GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON(json['expedited']),
  };
}

export function GetVaultMarketHoldingWithdrawQuoteResponseToJSON(value?: GetVaultMarketHoldingWithdrawQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'standard': GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON(value.standard),
    'expedited': GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON(value.expedited),
  };
}

