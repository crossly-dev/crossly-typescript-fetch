import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmBalanceResponseDataTaper {
  rateMultiplierBps: number;
  label: string;
}

export function GetCosmBalanceResponseDataTaperFromJSON(json: any): GetCosmBalanceResponseDataTaper {
  return GetCosmBalanceResponseDataTaperFromJSONTyped(json, false);
}

export function GetCosmBalanceResponseDataTaperFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmBalanceResponseDataTaper {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rateMultiplierBps': json['rateMultiplierBps'],
    'label': json['label'],
  };
}

export function GetCosmBalanceResponseDataTaperToJSON(value?: GetCosmBalanceResponseDataTaper | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rateMultiplierBps': value.rateMultiplierBps,
    'label': value.label,
  };
}

