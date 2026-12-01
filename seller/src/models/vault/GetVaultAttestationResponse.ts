import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultAttestationResponseAttestations,
  GetVaultAttestationResponseAttestationsFromJSON,
  GetVaultAttestationResponseAttestationsFromJSONTyped,
  GetVaultAttestationResponseAttestationsToJSON,
} from './GetVaultAttestationResponseAttestations.ts';
import {
  GetVaultAttestationResponseInsurance,
  GetVaultAttestationResponseInsuranceFromJSON,
  GetVaultAttestationResponseInsuranceFromJSONTyped,
  GetVaultAttestationResponseInsuranceToJSON,
} from './GetVaultAttestationResponseInsurance.ts';
import {
  GetVaultAttestationResponseKindsItem,
  GetVaultAttestationResponseKindsItemFromJSON,
  GetVaultAttestationResponseKindsItemFromJSONTyped,
  GetVaultAttestationResponseKindsItemToJSON,
} from './GetVaultAttestationResponseKindsItem.ts';
import {
  GetVaultAttestationResponseLatest,
  GetVaultAttestationResponseLatestFromJSON,
  GetVaultAttestationResponseLatestFromJSONTyped,
  GetVaultAttestationResponseLatestToJSON,
} from './GetVaultAttestationResponseLatest.ts';

export interface GetVaultAttestationResponse {
  latest: GetVaultAttestationResponseLatest;
  attestations: Array<GetVaultAttestationResponseAttestations>;
  insurance: GetVaultAttestationResponseInsurance;
  kinds: Array<GetVaultAttestationResponseKindsItem>;
}

export function GetVaultAttestationResponseFromJSON(json: any): GetVaultAttestationResponse {
  return GetVaultAttestationResponseFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'latest': GetVaultAttestationResponseLatestFromJSON(json['latest']),
    'attestations': ((json['attestations'] as Array<any>).map(GetVaultAttestationResponseAttestationsFromJSON)),
    'insurance': GetVaultAttestationResponseInsuranceFromJSON(json['insurance']),
    'kinds': ((json['kinds'] as Array<any>).map(GetVaultAttestationResponseKindsItemFromJSON)),
  };
}

export function GetVaultAttestationResponseToJSON(value?: GetVaultAttestationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'latest': GetVaultAttestationResponseLatestToJSON(value.latest),
    'attestations': ((value.attestations as Array<any>).map(GetVaultAttestationResponseAttestationsToJSON)),
    'insurance': GetVaultAttestationResponseInsuranceToJSON(value.insurance),
    'kinds': ((value.kinds as Array<any>).map(GetVaultAttestationResponseKindsItemToJSON)),
  };
}

