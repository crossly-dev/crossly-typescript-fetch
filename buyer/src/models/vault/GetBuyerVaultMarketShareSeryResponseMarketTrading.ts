import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseMarketTrading {
  mode: GetBuyerVaultMarketShareSeryResponseMarketTradingModeEnum;
  windows: Array<{ [key: string]: any; }>;
  tz?: string | null;
  open: boolean;
  opensAt?: string | null;
  closesAt?: string | null;
  text: string;
}

export enum GetBuyerVaultMarketShareSeryResponseMarketTradingModeEnum {
  Continuous = 'continuous',
  Windows = 'windows'
}

export function GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMarketTrading {
  return GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMarketTrading {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'windows': json['windows'],
    'tz': !exists(json, 'tz') ? undefined : json['tz'],
    'open': json['open'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'closesAt': !exists(json, 'closesAt') ? undefined : json['closesAt'],
    'text': json['text'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseMarketTradingToJSON(value?: GetBuyerVaultMarketShareSeryResponseMarketTrading | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'windows': value.windows,
    'tz': value.tz,
    'open': value.open,
    'opensAt': value.opensAt,
    'closesAt': value.closesAt,
    'text': value.text,
  };
}

