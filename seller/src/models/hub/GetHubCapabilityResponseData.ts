import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubCapabilityResponseDataDecor,
  GetHubCapabilityResponseDataDecorFromJSON,
  GetHubCapabilityResponseDataDecorFromJSONTyped,
  GetHubCapabilityResponseDataDecorToJSON,
} from './GetHubCapabilityResponseDataDecor.ts';
import {
  GetHubCapabilityResponseDataFunding,
  GetHubCapabilityResponseDataFundingFromJSON,
  GetHubCapabilityResponseDataFundingFromJSONTyped,
  GetHubCapabilityResponseDataFundingToJSON,
} from './GetHubCapabilityResponseDataFunding.ts';
import {
  GetHubCapabilityResponseDataInvoiceAdvance,
  GetHubCapabilityResponseDataInvoiceAdvanceFromJSON,
  GetHubCapabilityResponseDataInvoiceAdvanceFromJSONTyped,
  GetHubCapabilityResponseDataInvoiceAdvanceToJSON,
} from './GetHubCapabilityResponseDataInvoiceAdvance.ts';
import {
  GetHubCapabilityResponseDataStaking,
  GetHubCapabilityResponseDataStakingFromJSON,
  GetHubCapabilityResponseDataStakingFromJSONTyped,
  GetHubCapabilityResponseDataStakingToJSON,
} from './GetHubCapabilityResponseDataStaking.ts';

export interface GetHubCapabilityResponseData {
  funding: GetHubCapabilityResponseDataFunding;
  staking: GetHubCapabilityResponseDataStaking;
  invoiceAdvance: GetHubCapabilityResponseDataInvoiceAdvance;
  decor: GetHubCapabilityResponseDataDecor;
}

export function GetHubCapabilityResponseDataFromJSON(json: any): GetHubCapabilityResponseData {
  return GetHubCapabilityResponseDataFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'funding': GetHubCapabilityResponseDataFundingFromJSON(json['funding']),
    'staking': GetHubCapabilityResponseDataStakingFromJSON(json['staking']),
    'invoiceAdvance': GetHubCapabilityResponseDataInvoiceAdvanceFromJSON(json['invoiceAdvance']),
    'decor': GetHubCapabilityResponseDataDecorFromJSON(json['decor']),
  };
}

export function GetHubCapabilityResponseDataToJSON(value?: GetHubCapabilityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'funding': GetHubCapabilityResponseDataFundingToJSON(value.funding),
    'staking': GetHubCapabilityResponseDataStakingToJSON(value.staking),
    'invoiceAdvance': GetHubCapabilityResponseDataInvoiceAdvanceToJSON(value.invoiceAdvance),
    'decor': GetHubCapabilityResponseDataDecorToJSON(value.decor),
  };
}

