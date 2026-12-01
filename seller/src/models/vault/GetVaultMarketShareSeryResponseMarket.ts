import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryResponseMarketIndicative,
  GetVaultMarketShareSeryResponseMarketIndicativeFromJSON,
  GetVaultMarketShareSeryResponseMarketIndicativeFromJSONTyped,
  GetVaultMarketShareSeryResponseMarketIndicativeToJSON,
} from './GetVaultMarketShareSeryResponseMarketIndicative.ts';
import {
  GetVaultMarketShareSeryResponseMarketTrading,
  GetVaultMarketShareSeryResponseMarketTradingFromJSON,
  GetVaultMarketShareSeryResponseMarketTradingFromJSONTyped,
  GetVaultMarketShareSeryResponseMarketTradingToJSON,
} from './GetVaultMarketShareSeryResponseMarketTrading.ts';
import {
  ListVaultMarketShareSeryAppraisalsItem,
  ListVaultMarketShareSeryAppraisalsItemFromJSON,
  ListVaultMarketShareSeryAppraisalsItemFromJSONTyped,
  ListVaultMarketShareSeryAppraisalsItemToJSON,
} from './ListVaultMarketShareSeryAppraisalsItem.ts';

export interface GetVaultMarketShareSeryResponseMarket {
  trading: GetVaultMarketShareSeryResponseMarketTrading;
  indicative: GetVaultMarketShareSeryResponseMarketIndicative;
  holderCount: number;
  appraisals: Array<ListVaultMarketShareSeryAppraisalsItem>;
}

export function GetVaultMarketShareSeryResponseMarketFromJSON(json: any): GetVaultMarketShareSeryResponseMarket {
  return GetVaultMarketShareSeryResponseMarketFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMarket {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trading': GetVaultMarketShareSeryResponseMarketTradingFromJSON(json['trading']),
    'indicative': GetVaultMarketShareSeryResponseMarketIndicativeFromJSON(json['indicative']),
    'holderCount': json['holderCount'],
    'appraisals': ((json['appraisals'] as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemFromJSON)),
  };
}

export function GetVaultMarketShareSeryResponseMarketToJSON(value?: GetVaultMarketShareSeryResponseMarket | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trading': GetVaultMarketShareSeryResponseMarketTradingToJSON(value.trading),
    'indicative': GetVaultMarketShareSeryResponseMarketIndicativeToJSON(value.indicative),
    'holderCount': value.holderCount,
    'appraisals': ((value.appraisals as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemToJSON)),
  };
}

