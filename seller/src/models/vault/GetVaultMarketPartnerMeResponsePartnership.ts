import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPartnerApplyResponsePartner,
  CreateVaultMarketPartnerApplyResponsePartnerFromJSON,
  CreateVaultMarketPartnerApplyResponsePartnerFromJSONTyped,
  CreateVaultMarketPartnerApplyResponsePartnerToJSON,
} from './CreateVaultMarketPartnerApplyResponsePartner.ts';
import {
  GetVaultMarketPartnerMeResponsePartnershipBatches,
  GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSON,
  GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSONTyped,
  GetVaultMarketPartnerMeResponsePartnershipBatchesToJSON,
} from './GetVaultMarketPartnerMeResponsePartnershipBatches.ts';
import {
  GetVaultMarketPartnerMeResponsePartnershipTotals,
  GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSON,
  GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSONTyped,
  GetVaultMarketPartnerMeResponsePartnershipTotalsToJSON,
} from './GetVaultMarketPartnerMeResponsePartnershipTotals.ts';

export interface GetVaultMarketPartnerMeResponsePartnership {
  partner: CreateVaultMarketPartnerApplyResponsePartner;
  totals: GetVaultMarketPartnerMeResponsePartnershipTotals;
  batches: Array<GetVaultMarketPartnerMeResponsePartnershipBatches>;
}

export function GetVaultMarketPartnerMeResponsePartnershipFromJSON(json: any): GetVaultMarketPartnerMeResponsePartnership {
  return GetVaultMarketPartnerMeResponsePartnershipFromJSONTyped(json, false);
}

export function GetVaultMarketPartnerMeResponsePartnershipFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponsePartnership {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partner': CreateVaultMarketPartnerApplyResponsePartnerFromJSON(json['partner']),
    'totals': GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSON(json['totals']),
    'batches': ((json['batches'] as Array<any>).map(GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSON)),
  };
}

export function GetVaultMarketPartnerMeResponsePartnershipToJSON(value?: GetVaultMarketPartnerMeResponsePartnership | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partner': CreateVaultMarketPartnerApplyResponsePartnerToJSON(value.partner),
    'totals': GetVaultMarketPartnerMeResponsePartnershipTotalsToJSON(value.totals),
    'batches': ((value.batches as Array<any>).map(GetVaultMarketPartnerMeResponsePartnershipBatchesToJSON)),
  };
}

