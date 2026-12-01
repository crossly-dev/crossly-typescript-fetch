import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketHallLoanResponseNext,
  CreateVaultMarketHallLoanResponseNextFromJSON,
  CreateVaultMarketHallLoanResponseNextFromJSONTyped,
  CreateVaultMarketHallLoanResponseNextToJSON,
} from './CreateVaultMarketHallLoanResponseNext.ts';

export interface GetVaultMarketHallLoanResponseEligible {
  vaultItemId: string;
  skuId: string;
  name: string;
  imageUrl?: string | null;
  grade?: string | null;
  canLend: boolean;
  blocker?: string | null;
  next: CreateVaultMarketHallLoanResponseNext;
}

export function GetVaultMarketHallLoanResponseEligibleFromJSON(json: any): GetVaultMarketHallLoanResponseEligible {
  return GetVaultMarketHallLoanResponseEligibleFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseEligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'skuId': json['skuId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'canLend': json['canLend'],
    'blocker': !exists(json, 'blocker') ? undefined : json['blocker'],
    'next': CreateVaultMarketHallLoanResponseNextFromJSON(json['next']),
  };
}

export function GetVaultMarketHallLoanResponseEligibleToJSON(value?: GetVaultMarketHallLoanResponseEligible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'skuId': value.skuId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
    'canLend': value.canLend,
    'blocker': value.blocker,
    'next': CreateVaultMarketHallLoanResponseNextToJSON(value.next),
  };
}

