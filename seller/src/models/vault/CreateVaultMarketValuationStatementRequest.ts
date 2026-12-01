import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketValuationStatementRequest {
  purpose: CreateVaultMarketValuationStatementRequestPurposeEnum;
  asOf?: any | null;
  subaccountId?: any | null;
  preparedFor?: any | null;
  policyRef?: any | null;
}

export enum CreateVaultMarketValuationStatementRequestPurposeEnum {
  Appraisal = 'appraisal',
  Insurance = 'insurance'
}

export function CreateVaultMarketValuationStatementRequestFromJSON(json: any): CreateVaultMarketValuationStatementRequest {
  return CreateVaultMarketValuationStatementRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purpose': json['purpose'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'preparedFor': !exists(json, 'preparedFor') ? undefined : json['preparedFor'],
    'policyRef': !exists(json, 'policyRef') ? undefined : json['policyRef'],
  };
}

export function CreateVaultMarketValuationStatementRequestToJSON(value?: CreateVaultMarketValuationStatementRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purpose': value.purpose,
    'asOf': value.asOf,
    'subaccountId': value.subaccountId,
    'preparedFor': value.preparedFor,
    'policyRef': value.policyRef,
  };
}

