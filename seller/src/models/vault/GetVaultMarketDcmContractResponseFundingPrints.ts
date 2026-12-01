import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmContractResponseFundingPrints {
  periodStart: string;
  rateBps: number;
  premiumBps?: number | null;
  indexLevel?: number | null;
  printedAt?: string | null;
}

export function GetVaultMarketDcmContractResponseFundingPrintsFromJSON(json: any): GetVaultMarketDcmContractResponseFundingPrints {
  return GetVaultMarketDcmContractResponseFundingPrintsFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractResponseFundingPrintsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponseFundingPrints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'periodStart': json['periodStart'],
    'rateBps': json['rateBps'],
    'premiumBps': !exists(json, 'premiumBps') ? undefined : json['premiumBps'],
    'indexLevel': !exists(json, 'indexLevel') ? undefined : json['indexLevel'],
    'printedAt': !exists(json, 'printedAt') ? undefined : json['printedAt'],
  };
}

export function GetVaultMarketDcmContractResponseFundingPrintsToJSON(value?: GetVaultMarketDcmContractResponseFundingPrints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'periodStart': value.periodStart,
    'rateBps': value.rateBps,
    'premiumBps': value.premiumBps,
    'indexLevel': value.indexLevel,
    'printedAt': value.printedAt,
  };
}

