import { exists } from '../../runtime.ts';
import { GetVaultMarketTodMyClaimResponseGate, GetVaultMarketTodMyClaimResponseGateFromJSON, GetVaultMarketTodMyClaimResponseGateToJSON } from './GetVaultMarketTodMyClaimResponseGate.ts';
import { GetVaultMarketTodResponseBeneficiaries, GetVaultMarketTodResponseBeneficiariesFromJSON, GetVaultMarketTodResponseBeneficiariesToJSON } from './GetVaultMarketTodResponseBeneficiaries.ts';
import { GetVaultMarketTodResponseClaims, GetVaultMarketTodResponseClaimsFromJSON, GetVaultMarketTodResponseClaimsToJSON } from './GetVaultMarketTodResponseClaims.ts';
import { GetVaultMarketTodResponseUnits, GetVaultMarketTodResponseUnitsFromJSON, GetVaultMarketTodResponseUnitsToJSON } from './GetVaultMarketTodResponseUnits.ts';
import { GetVaultMarketTodResponseVaultShares, GetVaultMarketTodResponseVaultSharesFromJSON, GetVaultMarketTodResponseVaultSharesToJSON } from './GetVaultMarketTodResponseVaultShares.ts';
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
	if (json == null) return json;
	return {
		'gate': GetVaultMarketTodMyClaimResponseGateFromJSON(json['gate']),
		'accepted': json['accepted'],
		'acceptedVersion': json['acceptedVersion'],
		'acceptedAt': json['acceptedAt'] ?? undefined,
		'locked': json['locked'],
		'beneficiaries': ((json['beneficiaries'] as Array<any>).map(GetVaultMarketTodResponseBeneficiariesFromJSON)),
		'sharesProblem': json['sharesProblem'] ?? undefined,
		'units': ((json['units'] as Array<any>).map(GetVaultMarketTodResponseUnitsFromJSON)),
		'claims': ((json['claims'] as Array<any>).map(GetVaultMarketTodResponseClaimsFromJSON)),
		'vaultShares': !exists(json, 'vaultShares') ? undefined : GetVaultMarketTodResponseVaultSharesFromJSON(json['vaultShares']),
	};
}
export function GetVaultMarketTodResponseToJSON(value?: GetVaultMarketTodResponse | null): any {
	if (value == null) return value;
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
