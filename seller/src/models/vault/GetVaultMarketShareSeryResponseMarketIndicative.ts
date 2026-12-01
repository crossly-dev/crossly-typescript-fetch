import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryResponseMarketIndicative {
  perShareCents: number;
  source: GetVaultMarketShareSeryResponseMarketIndicativeSourceEnum;
  spreadBps?: number | null;
  impliedItemValueCents: number;
  quality: string;
  usableForRisk: boolean;
  label: string;
}

export enum GetVaultMarketShareSeryResponseMarketIndicativeSourceEnum {
  Mid = 'mid',
  Last = 'last',
  Offering = 'offering'
}

export function GetVaultMarketShareSeryResponseMarketIndicativeFromJSON(json: any): GetVaultMarketShareSeryResponseMarketIndicative {
  return GetVaultMarketShareSeryResponseMarketIndicativeFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseMarketIndicativeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMarketIndicative {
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

export function GetVaultMarketShareSeryResponseMarketIndicativeToJSON(value?: GetVaultMarketShareSeryResponseMarketIndicative | null): any {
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

