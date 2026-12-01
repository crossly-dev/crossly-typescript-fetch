import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionSettlementDisputeResponse {
  settlementId: string;
  status: string;
}

export function CreateVaultMarketPredictionSettlementDisputeResponseFromJSON(json: any): CreateVaultMarketPredictionSettlementDisputeResponse {
  return CreateVaultMarketPredictionSettlementDisputeResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionSettlementDisputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionSettlementDisputeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settlementId': json['settlementId'],
    'status': json['status'],
  };
}

export function CreateVaultMarketPredictionSettlementDisputeResponseToJSON(value?: CreateVaultMarketPredictionSettlementDisputeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settlementId': value.settlementId,
    'status': value.status,
  };
}

