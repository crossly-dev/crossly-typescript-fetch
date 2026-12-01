import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmBalanceResponseDataTaper,
  GetCosmBalanceResponseDataTaperFromJSON,
  GetCosmBalanceResponseDataTaperFromJSONTyped,
  GetCosmBalanceResponseDataTaperToJSON,
} from './GetCosmBalanceResponseDataTaper.ts';

export interface GetCosmSupplyResponseData {
  decimals: number;
  /**
   * Lifetime minted. Monotonic; the taper reads this.
   */
  cumulativeMinted: string;
  /**
   * Lifetime destroyed.
   */
  cumulativeBurned: string;
  /**
   * Lifetime reversed by refund or chargeback.
   */
  cumulativeReversed: string;
  /**
   * minted − burned − reversed. What subjects hold, in total.
   */
  circulating: string;
  taper: GetCosmBalanceResponseDataTaper;
  /**
   * Burn over the trailing window that sets the epoch backstop.
   */
  trailingBurn: string;
  /**
   * Whether auction debits and credits cancel. False means a bug.
   */
  transfersBalance: boolean;
  /**
   * Whether the mint/burn identity holds. False means a bug, loudly.
   */
  reconciles: boolean;
}

export function GetCosmSupplyResponseDataFromJSON(json: any): GetCosmSupplyResponseData {
  return GetCosmSupplyResponseDataFromJSONTyped(json, false);
}

export function GetCosmSupplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmSupplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decimals': json['decimals'],
    'cumulativeMinted': json['cumulativeMinted'],
    'cumulativeBurned': json['cumulativeBurned'],
    'cumulativeReversed': json['cumulativeReversed'],
    'circulating': json['circulating'],
    'taper': GetCosmBalanceResponseDataTaperFromJSON(json['taper']),
    'trailingBurn': json['trailingBurn'],
    'transfersBalance': json['transfersBalance'],
    'reconciles': json['reconciles'],
  };
}

export function GetCosmSupplyResponseDataToJSON(value?: GetCosmSupplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decimals': value.decimals,
    'cumulativeMinted': value.cumulativeMinted,
    'cumulativeBurned': value.cumulativeBurned,
    'cumulativeReversed': value.cumulativeReversed,
    'circulating': value.circulating,
    'taper': GetCosmBalanceResponseDataTaperToJSON(value.taper),
    'trailingBurn': value.trailingBurn,
    'transfersBalance': value.transfersBalance,
    'reconciles': value.reconciles,
  };
}

