import { GetVaultAttestationResponseInsuranceKeysOverOccurrence, GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSON, GetVaultAttestationResponseInsuranceKeysOverOccurrenceToJSON } from './GetVaultAttestationResponseInsuranceKeysOverOccurrence.ts';
export interface GetVaultAttestationResponseInsurance {
	certificateId?: string | null;
	certificateExpiresOn?: string | null;
	unitsWithoutInsuredValue: number;
	warningCode?: string | null;
	totalInsuredCents: number;
	aggregateLimitCents?: number | null;
	/** Aggregate limit over total insured value; null without a certificate. */
	coverageBps?: number | null;
	/** Insured value the aggregate limit does not reach. */
	uncoveredCents: number;
	/** Keys whose units together exceed the per-occurrence limit (one loss event). */
	keysOverOccurrence: Array<GetVaultAttestationResponseInsuranceKeysOverOccurrence>;
	warning?: string | null;
}
export function GetVaultAttestationResponseInsuranceFromJSON(json: any): GetVaultAttestationResponseInsurance {
	return GetVaultAttestationResponseInsuranceFromJSONTyped(json, false);
}
export function GetVaultAttestationResponseInsuranceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseInsurance {
	if (json == null) return json;
	return {
		'certificateId': json['certificateId'] ?? undefined,
		'certificateExpiresOn': json['certificateExpiresOn'] ?? undefined,
		'unitsWithoutInsuredValue': json['unitsWithoutInsuredValue'],
		'warningCode': json['warningCode'] ?? undefined,
		'totalInsuredCents': json['totalInsuredCents'],
		'aggregateLimitCents': json['aggregateLimitCents'] ?? undefined,
		'coverageBps': json['coverageBps'] ?? undefined,
		'uncoveredCents': json['uncoveredCents'],
		'keysOverOccurrence': ((json['keysOverOccurrence'] as Array<any>).map(GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSON)),
		'warning': json['warning'] ?? undefined,
	};
}
export function GetVaultAttestationResponseInsuranceToJSON(value?: GetVaultAttestationResponseInsurance | null): any {
	if (value == null) return value;
	return {
		'certificateId': value.certificateId,
		'certificateExpiresOn': value.certificateExpiresOn,
		'unitsWithoutInsuredValue': value.unitsWithoutInsuredValue,
		'warningCode': value.warningCode,
		'totalInsuredCents': value.totalInsuredCents,
		'aggregateLimitCents': value.aggregateLimitCents,
		'coverageBps': value.coverageBps,
		'uncoveredCents': value.uncoveredCents,
		'keysOverOccurrence': ((value.keysOverOccurrence as Array<any>).map(GetVaultAttestationResponseInsuranceKeysOverOccurrenceToJSON)),
		'warning': value.warning,
	};
}
