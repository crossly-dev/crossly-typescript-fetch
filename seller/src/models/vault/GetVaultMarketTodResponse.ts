import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTodMyClaimResponseGate,
  GetVaultMarketTodMyClaimResponseGateFromJSON,
  GetVaultMarketTodMyClaimResponseGateFromJSONTyped,
  GetVaultMarketTodMyClaimResponseGateToJSON,
} from './GetVaultMarketTodMyClaimResponseGate.ts';
import {
  GetVaultMarketTodResponseBeneficiaries,
  GetVaultMarketTodResponseBeneficiariesFromJSON,
  GetVaultMarketTodResponseBeneficiariesFromJSONTyped,
  GetVaultMarketTodResponseBeneficiariesToJSON,
} from './GetVaultMarketTodResponseBeneficiaries.ts';
import {
  GetVaultMarketTodResponseClaims,
  GetVaultMarketTodResponseClaimsFromJSON,
  GetVaultMarketTodResponseClaimsFromJSONTyped,
  GetVaultMarketTodResponseClaimsToJSON,
} from './GetVaultMarketTodResponseClaims.ts';
import {
  GetVaultMarketTodResponseUnits,
  GetVaultMarketTodResponseUnitsFromJSON,
  GetVaultMarketTodResponseUnitsFromJSONTyped,
  GetVaultMarketTodResponseUnitsToJSON,
} from './GetVaultMarketTodResponseUnits.ts';
import {
  GetVaultMarketTodResponseVaultShares,
  GetVaultMarketTodResponseVaultSharesFromJSON,
  GetVaultMarketTodResponseVaultSharesFromJSONTyped,
  GetVaultMarketTodResponseVaultSharesToJSON,
} from './GetVaultMarketTodResponseVaultShares.ts';

export interface GetVaultMarketTodResponse {
  gate: GetVaultMarketTodMyClaimResponseGate;
  accepted: boolean;
  acceptedVersion: string;
  acceptedAt?: string | null;
  locked: boolean;
  beneficiaries: Array<GetVaultMarketTodResponseBeneficiaries>;
  sharesProblem?: string | null;
  units: Array<GetVaultMarketTodResponseUnits>;
  claims: Array<GetVaultMarketTodResponseClaims>;
  vaultShares?: GetVaultMarketTodResponseVaultShares | null;
}

export function GetVaultMarketTodResponseFromJSON(json: any): GetVaultMarketTodResponse {
  return GetVaultMarketTodResponseFromJSONTyped(json, false);
}

export function GetVaultMarketTodResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gate': GetVaultMarketTodMyClaimResponseGateFromJSON(json['gate']),
    'accepted': json['accepted'],
    'acceptedVersion': json['acceptedVersion'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
    'locked': json['locked'],
    'beneficiaries': ((json['beneficiaries'] as Array<any>).map(GetVaultMarketTodResponseBeneficiariesFromJSON)),
    'sharesProblem': !exists(json, 'sharesProblem') ? undefined : json['sharesProblem'],
    'units': ((json['units'] as Array<any>).map(GetVaultMarketTodResponseUnitsFromJSON)),
    'claims': ((json['claims'] as Array<any>).map(GetVaultMarketTodResponseClaimsFromJSON)),
    'vaultShares': !exists(json, 'vaultShares') ? undefined : GetVaultMarketTodResponseVaultSharesFromJSON(json['vaultShares']),
  };
}

export function GetVaultMarketTodResponseToJSON(value?: GetVaultMarketTodResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gate': GetVaultMarketTodMyClaimResponseGateToJSON(value.gate),
    'accepted': value.accepted,
    'acceptedVersion': value.acceptedVersion,
    'acceptedAt': value.acceptedAt,
    'locked': value.locked,
    'beneficiaries': ((value.beneficiaries as Array<any>).map(GetVaultMarketTodResponseBeneficiariesToJSON)),
    'sharesProblem': value.sharesProblem,
    'units': ((value.units as Array<any>).map(GetVaultMarketTodResponseUnitsToJSON)),
    'claims': ((value.claims as Array<any>).map(GetVaultMarketTodResponseClaimsToJSON)),
    'vaultShares': GetVaultMarketTodResponseVaultSharesToJSON(value.vaultShares),
  };
}

