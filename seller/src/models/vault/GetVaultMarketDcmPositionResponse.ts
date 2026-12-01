import { CreateVaultMarketDcmLinkResponseOneOfAccount, CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON, CreateVaultMarketDcmLinkResponseOneOfAccountToJSON } from './CreateVaultMarketDcmLinkResponseOneOfAccount.ts';
import { CreateVaultMarketDcmLinkResponseOneOfPositions, CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON, CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON } from './CreateVaultMarketDcmLinkResponseOneOfPositions.ts';
export interface GetVaultMarketDcmPositionResponse {
	linked: boolean;
	accountRef: any | null;
	linkedAt: any | null;
	hedgesReportedAt?: any | null;
	positions: Array<CreateVaultMarketDcmLinkResponseOneOfPositions>;
	dcm?: string | null;
	open: boolean;
	missing: Array<string>;
	readOnly: string;
	account: CreateVaultMarketDcmLinkResponseOneOfAccount;
}
export function GetVaultMarketDcmPositionResponseFromJSON(json: any): GetVaultMarketDcmPositionResponse {
	return GetVaultMarketDcmPositionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketDcmPositionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmPositionResponse {
	if (json == null) return json;
	return {
		'linked': json['linked'],
		'accountRef': json['accountRef'],
		'linkedAt': json['linkedAt'],
		'hedgesReportedAt': json['hedgesReportedAt'] ?? undefined,
		'positions': ((json['positions'] as Array<any>).map(CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON)),
		'dcm': json['dcm'] ?? undefined,
		'open': json['open'],
		'missing': json['missing'],
		'readOnly': json['readOnly'],
		'account': CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON(json['account']),
	};
}
export function GetVaultMarketDcmPositionResponseToJSON(value?: GetVaultMarketDcmPositionResponse | null): any {
	if (value == null) return value;
	return {
		'linked': value.linked,
		'accountRef': value.accountRef,
		'linkedAt': value.linkedAt,
		'hedgesReportedAt': value.hedgesReportedAt,
		'positions': ((value.positions as Array<any>).map(CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON)),
		'dcm': value.dcm,
		'open': value.open,
		'missing': value.missing,
		'readOnly': value.readOnly,
		'account': CreateVaultMarketDcmLinkResponseOneOfAccountToJSON(value.account),
	};
}
