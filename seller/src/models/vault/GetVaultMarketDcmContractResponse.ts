import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmContractBookResponseCrosslyIndex,
  GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSON,
  GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSONTyped,
  GetVaultMarketDcmContractBookResponseCrosslyIndexToJSON,
} from './GetVaultMarketDcmContractBookResponseCrosslyIndex.ts';
import {
  GetVaultMarketDcmContractResponseContract,
  GetVaultMarketDcmContractResponseContractFromJSON,
  GetVaultMarketDcmContractResponseContractFromJSONTyped,
  GetVaultMarketDcmContractResponseContractToJSON,
} from './GetVaultMarketDcmContractResponseContract.ts';
import {
  GetVaultMarketDcmContractResponseFunding,
  GetVaultMarketDcmContractResponseFundingFromJSON,
  GetVaultMarketDcmContractResponseFundingFromJSONTyped,
  GetVaultMarketDcmContractResponseFundingToJSON,
} from './GetVaultMarketDcmContractResponseFunding.ts';

export interface GetVaultMarketDcmContractResponse {
  dcm: string;
  contract: GetVaultMarketDcmContractResponseContract;
  index?: GetVaultMarketDcmContractBookResponseCrosslyIndex | null;
  readOnly: string;
  funding: GetVaultMarketDcmContractResponseFunding;
}

export function GetVaultMarketDcmContractResponseFromJSON(json: any): GetVaultMarketDcmContractResponse {
  return GetVaultMarketDcmContractResponseFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dcm': json['dcm'],
    'contract': GetVaultMarketDcmContractResponseContractFromJSON(json['contract']),
    'index': !exists(json, 'index') ? undefined : GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSON(json['index']),
    'readOnly': json['readOnly'],
    'funding': GetVaultMarketDcmContractResponseFundingFromJSON(json['funding']),
  };
}

export function GetVaultMarketDcmContractResponseToJSON(value?: GetVaultMarketDcmContractResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dcm': value.dcm,
    'contract': GetVaultMarketDcmContractResponseContractToJSON(value.contract),
    'index': GetVaultMarketDcmContractBookResponseCrosslyIndexToJSON(value.index),
    'readOnly': value.readOnly,
    'funding': GetVaultMarketDcmContractResponseFundingToJSON(value.funding),
  };
}

