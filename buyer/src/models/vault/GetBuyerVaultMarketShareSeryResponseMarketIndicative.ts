import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseMarketIndicative {
  perShareCents: number;
  source: GetBuyerVaultMarketShareSeryResponseMarketIndicativeSourceEnum;
  spreadBps?: number | null;
  impliedItemValueCents: number;
  quality: string;
  usableForRisk: boolean;
  label: string;
}

export enum GetBuyerVaultMarketShareSeryResponseMarketIndicativeSourceEnum {
  Mid = 'mid',
  Last = 'last',
  Offering = 'offering'
}

export function GetBuyerVaultMarketShareSeryResponseMarketIndicativeFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMarketIndicative {
  return GetBuyerVaultMarketShareSeryResponseMarketIndicativeFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseMarketIndicativeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMarketIndicative {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'perShareCents': json['perShareCents'],
    'source': json['source'],
    'spreadBps': !exists(json, 'spreadBps') ? undefined : json['spreadBps'],
    'impliedItemValueCents': json['impliedItemValueCents'],
    'quality': json['quality'],
    'usableForRisk': json['usableForRisk'],
    'label': json['label'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseMarketIndicativeToJSON(value?: GetBuyerVaultMarketShareSeryResponseMarketIndicative | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'perShareCents': value.perShareCents,
    'source': value.source,
    'spreadBps': value.spreadBps,
    'impliedItemValueCents': value.impliedItemValueCents,
    'quality': value.quality,
    'usableForRisk': value.usableForRisk,
    'label': value.label,
  };
}

