import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultAttestationResponseLatestOther,
  GetVaultAttestationResponseLatestOtherFromJSON,
  GetVaultAttestationResponseLatestOtherFromJSONTyped,
  GetVaultAttestationResponseLatestOtherToJSON,
} from './GetVaultAttestationResponseLatestOther.ts';

export interface GetVaultAttestationResponseLatest {
  other?: GetVaultAttestationResponseLatestOther | null;
  physicalCount?: GetVaultAttestationResponseLatestOther | null;
  insuranceCertificate?: GetVaultAttestationResponseLatestOther | null;
  soc1Type2?: GetVaultAttestationResponseLatestOther | null;
  soc2?: GetVaultAttestationResponseLatestOther | null;
}

export function GetVaultAttestationResponseLatestFromJSON(json: any): GetVaultAttestationResponseLatest {
  return GetVaultAttestationResponseLatestFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseLatestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseLatest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'other': !exists(json, 'other') ? undefined : GetVaultAttestationResponseLatestOtherFromJSON(json['other']),
    'physicalCount': !exists(json, 'physical_count') ? undefined : GetVaultAttestationResponseLatestOtherFromJSON(json['physical_count']),
    'insuranceCertificate': !exists(json, 'insurance_certificate') ? undefined : GetVaultAttestationResponseLatestOtherFromJSON(json['insurance_certificate']),
    'soc1Type2': !exists(json, 'soc1_type2') ? undefined : GetVaultAttestationResponseLatestOtherFromJSON(json['soc1_type2']),
    'soc2': !exists(json, 'soc2') ? undefined : GetVaultAttestationResponseLatestOtherFromJSON(json['soc2']),
  };
}

export function GetVaultAttestationResponseLatestToJSON(value?: GetVaultAttestationResponseLatest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'other': GetVaultAttestationResponseLatestOtherToJSON(value.other),
    'physical_count': GetVaultAttestationResponseLatestOtherToJSON(value.physicalCount),
    'insurance_certificate': GetVaultAttestationResponseLatestOtherToJSON(value.insuranceCertificate),
    'soc1_type2': GetVaultAttestationResponseLatestOtherToJSON(value.soc1Type2),
    'soc2': GetVaultAttestationResponseLatestOtherToJSON(value.soc2),
  };
}

