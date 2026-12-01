import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradingResponse {
  submissionId: string;
  vaultItemId: string;
  status: string;
}

export function CreateVaultMarketGradingResponseFromJSON(json: any): CreateVaultMarketGradingResponse {
  return CreateVaultMarketGradingResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'submissionId': json['submissionId'],
    'vaultItemId': json['vaultItemId'],
    'status': json['status'],
  };
}

export function CreateVaultMarketGradingResponseToJSON(value?: CreateVaultMarketGradingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'submissionId': value.submissionId,
    'vaultItemId': value.vaultItemId,
    'status': value.status,
  };
}

