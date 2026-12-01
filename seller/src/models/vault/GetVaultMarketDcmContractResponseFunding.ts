import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmContractResponseFundingPrints,
  GetVaultMarketDcmContractResponseFundingPrintsFromJSON,
  GetVaultMarketDcmContractResponseFundingPrintsFromJSONTyped,
  GetVaultMarketDcmContractResponseFundingPrintsToJSON,
} from './GetVaultMarketDcmContractResponseFundingPrints.ts';

export interface GetVaultMarketDcmContractResponseFunding {
  prints: Array<GetVaultMarketDcmContractResponseFundingPrints>;
  annualisedBps?: number | null;
  periodsPerDay: number;
  settledBy: string;
}

export function GetVaultMarketDcmContractResponseFundingFromJSON(json: any): GetVaultMarketDcmContractResponseFunding {
  return GetVaultMarketDcmContractResponseFundingFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractResponseFundingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponseFunding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prints': ((json['prints'] as Array<any>).map(GetVaultMarketDcmContractResponseFundingPrintsFromJSON)),
    'annualisedBps': !exists(json, 'annualisedBps') ? undefined : json['annualisedBps'],
    'periodsPerDay': json['periodsPerDay'],
    'settledBy': json['settledBy'],
  };
}

export function GetVaultMarketDcmContractResponseFundingToJSON(value?: GetVaultMarketDcmContractResponseFunding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prints': ((value.prints as Array<any>).map(GetVaultMarketDcmContractResponseFundingPrintsToJSON)),
    'annualisedBps': value.annualisedBps,
    'periodsPerDay': value.periodsPerDay,
    'settledBy': value.settledBy,
  };
}

