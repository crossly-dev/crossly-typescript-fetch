import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionHedgeResponseCoveredCalls {
  collateralId: string;
  vaultItemId: string;
  contractId: string;
  qtyMilli: number;
  status: string;
  auctionLotId?: string | null;
}

export function GetVaultMarketOptionHedgeResponseCoveredCallsFromJSON(json: any): GetVaultMarketOptionHedgeResponseCoveredCalls {
  return GetVaultMarketOptionHedgeResponseCoveredCallsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionHedgeResponseCoveredCallsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionHedgeResponseCoveredCalls {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collateralId': json['collateralId'],
    'vaultItemId': json['vaultItemId'],
    'contractId': json['contractId'],
    'qtyMilli': json['qtyMilli'],
    'status': json['status'],
    'auctionLotId': !exists(json, 'auctionLotId') ? undefined : json['auctionLotId'],
  };
}

export function GetVaultMarketOptionHedgeResponseCoveredCallsToJSON(value?: GetVaultMarketOptionHedgeResponseCoveredCalls | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collateralId': value.collateralId,
    'vaultItemId': value.vaultItemId,
    'contractId': value.contractId,
    'qtyMilli': value.qtyMilli,
    'status': value.status,
    'auctionLotId': value.auctionLotId,
  };
}

