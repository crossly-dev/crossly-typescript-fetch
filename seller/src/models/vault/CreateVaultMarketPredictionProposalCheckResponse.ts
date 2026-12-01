import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionProposalCheckResponse {
  ok: boolean;
  problems: Array<string>;
  underlyingName?: string | null;
  referenceValue?: number | null;
}

export function CreateVaultMarketPredictionProposalCheckResponseFromJSON(json: any): CreateVaultMarketPredictionProposalCheckResponse {
  return CreateVaultMarketPredictionProposalCheckResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionProposalCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionProposalCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'problems': json['problems'],
    'underlyingName': !exists(json, 'underlyingName') ? undefined : json['underlyingName'],
    'referenceValue': !exists(json, 'referenceValue') ? undefined : json['referenceValue'],
  };
}

export function CreateVaultMarketPredictionProposalCheckResponseToJSON(value?: CreateVaultMarketPredictionProposalCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'problems': value.problems,
    'underlyingName': value.underlyingName,
    'referenceValue': value.referenceValue,
  };
}

