import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseLegs {
  id: string;
  side: GetVaultMarketPositionResponseLegsSideEnum;
  status: GetVaultMarketPositionResponseLegsStatusEnum;
  priceCents?: number | null;
  proceedsCents?: number | null;
  poolLoanCents: number;
  filledAt?: string | null;
  movedToPositionId?: string | null;
}

export enum GetVaultMarketPositionResponseLegsSideEnum {
  Ask = 'ask',
  Bid = 'bid'
}/**
*/
export enum GetVaultMarketPositionResponseLegsStatusEnum {
  Cancelled = 'cancelled',
  Filled = 'filled',
  Working = 'working',
  Busted = 'busted'
}

export function GetVaultMarketPositionResponseLegsFromJSON(json: any): GetVaultMarketPositionResponseLegs {
  return GetVaultMarketPositionResponseLegsFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'side': json['side'],
    'status': json['status'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'proceedsCents': !exists(json, 'proceedsCents') ? undefined : json['proceedsCents'],
    'poolLoanCents': json['poolLoanCents'],
    'filledAt': !exists(json, 'filledAt') ? undefined : json['filledAt'],
    'movedToPositionId': !exists(json, 'movedToPositionId') ? undefined : json['movedToPositionId'],
  };
}

export function GetVaultMarketPositionResponseLegsToJSON(value?: GetVaultMarketPositionResponseLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'side': value.side,
    'status': value.status,
    'priceCents': value.priceCents,
    'proceedsCents': value.proceedsCents,
    'poolLoanCents': value.poolLoanCents,
    'filledAt': value.filledAt,
    'movedToPositionId': value.movedToPositionId,
  };
}

