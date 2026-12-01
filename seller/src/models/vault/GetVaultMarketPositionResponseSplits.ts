import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseSplits {
  slicePositionId: string;
  parentPositionId: string;
  units: number;
  reason: GetVaultMarketPositionResponseSplitsReasonEnum;
  status: GetVaultMarketPositionResponseSplitsStatusEnum;
  action?: GetVaultMarketPositionResponseSplitsActionEnum;
  acted: boolean;
  createdAt: string;
}

export enum GetVaultMarketPositionResponseSplitsReasonEnum {
  Close = 'close',
  Auction = 'auction',
  Recall = 'recall'
}/**
*/
export enum GetVaultMarketPositionResponseSplitsStatusEnum {
  Split = 'split',
  Pending = 'pending',
  Refused = 'refused',
  Merged = 'merged'
}/**
*/
export enum GetVaultMarketPositionResponseSplitsActionEnum {
  Close = 'close',
  Auction = 'auction'
}

export function GetVaultMarketPositionResponseSplitsFromJSON(json: any): GetVaultMarketPositionResponseSplits {
  return GetVaultMarketPositionResponseSplitsFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseSplitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseSplits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slicePositionId': json['slicePositionId'],
    'parentPositionId': json['parentPositionId'],
    'units': json['units'],
    'reason': json['reason'],
    'status': json['status'],
    'action': !exists(json, 'action') ? undefined : json['action'],
    'acted': json['acted'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketPositionResponseSplitsToJSON(value?: GetVaultMarketPositionResponseSplits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slicePositionId': value.slicePositionId,
    'parentPositionId': value.parentPositionId,
    'units': value.units,
    'reason': value.reason,
    'status': value.status,
    'action': value.action,
    'acted': value.acted,
    'createdAt': value.createdAt,
  };
}

