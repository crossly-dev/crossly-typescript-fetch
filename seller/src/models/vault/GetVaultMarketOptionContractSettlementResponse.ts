import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionContractResponseSettlement,
  GetVaultMarketOptionContractResponseSettlementFromJSON,
  GetVaultMarketOptionContractResponseSettlementFromJSONTyped,
  GetVaultMarketOptionContractResponseSettlementToJSON,
} from './GetVaultMarketOptionContractResponseSettlement.ts';

export interface GetVaultMarketOptionContractSettlementResponse {
  settlement?: GetVaultMarketOptionContractResponseSettlement | null;
}

export function GetVaultMarketOptionContractSettlementResponseFromJSON(json: any): GetVaultMarketOptionContractSettlementResponse {
  return GetVaultMarketOptionContractSettlementResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionContractSettlementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractSettlementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settlement': !exists(json, 'settlement') ? undefined : GetVaultMarketOptionContractResponseSettlementFromJSON(json['settlement']),
  };
}

export function GetVaultMarketOptionContractSettlementResponseToJSON(value?: GetVaultMarketOptionContractSettlementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settlement': GetVaultMarketOptionContractResponseSettlementToJSON(value.settlement),
  };
}

