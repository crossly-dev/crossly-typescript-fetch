import { GetVaultAttestationResponseAttestations, GetVaultAttestationResponseAttestationsFromJSON, GetVaultAttestationResponseAttestationsToJSON } from './GetVaultAttestationResponseAttestations.ts';
import { GetVaultAttestationResponseInsurance, GetVaultAttestationResponseInsuranceFromJSON, GetVaultAttestationResponseInsuranceToJSON } from './GetVaultAttestationResponseInsurance.ts';
import { GetVaultAttestationResponseKindsItem, GetVaultAttestationResponseKindsItemFromJSON, GetVaultAttestationResponseKindsItemToJSON } from './GetVaultAttestationResponseKindsItem.ts';
import { GetVaultAttestationResponseLatest, GetVaultAttestationResponseLatestFromJSON, GetVaultAttestationResponseLatestToJSON } from './GetVaultAttestationResponseLatest.ts';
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
	if (json == null) return json;
	return {
		'latest': GetVaultAttestationResponseLatestFromJSON(json['latest']),
		'attestations': ((json['attestations'] as Array<any>).map(GetVaultAttestationResponseAttestationsFromJSON)),
		'insurance': GetVaultAttestationResponseInsuranceFromJSON(json['insurance']),
		'kinds': ((json['kinds'] as Array<any>).map(GetVaultAttestationResponseKindsItemFromJSON)),
	};
}
export function GetVaultAttestationResponseToJSON(value?: GetVaultAttestationResponse | null): any {
	if (value == null) return value;
	return {
		'latest': GetVaultAttestationResponseLatestToJSON(value.latest),
		'attestations': ((value.attestations as Array<any>).map(GetVaultAttestationResponseAttestationsToJSON)),
		'insurance': GetVaultAttestationResponseInsuranceToJSON(value.insurance),
		'kinds': ((value.kinds as Array<any>).map(GetVaultAttestationResponseKindsItemToJSON)),
	};
}
