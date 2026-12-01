export enum GetVaultAttestationResponseKindsItem {
  Other = 'other',
  PhysicalCount = 'physical_count',
  InsuranceCertificate = 'insurance_certificate',
  Soc1Type2 = 'soc1_type2',
  Soc2 = 'soc2'
}

export function GetVaultAttestationResponseKindsItemFromJSON(json: any): GetVaultAttestationResponseKindsItem {
  return GetVaultAttestationResponseKindsItemFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseKindsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseKindsItem {
  return json as GetVaultAttestationResponseKindsItem;
}

export function GetVaultAttestationResponseKindsItemToJSON(value?: GetVaultAttestationResponseKindsItem | null): any {
  return value as any;
}

