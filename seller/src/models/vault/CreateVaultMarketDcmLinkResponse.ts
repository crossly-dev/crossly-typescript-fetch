import { CreateVaultMarketDcmLinkResponseOneOfAccount, CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON, CreateVaultMarketDcmLinkResponseOneOfAccountToJSON } from './CreateVaultMarketDcmLinkResponseOneOfAccount.ts';
import { CreateVaultMarketDcmLinkResponseOneOfPositions, CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON, CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON } from './CreateVaultMarketDcmLinkResponseOneOfPositions.ts';
export interface CreateVaultMarketDcmLinkResponse {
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
export function CreateVaultMarketDcmLinkResponseFromJSON(json: any): CreateVaultMarketDcmLinkResponse {
	return CreateVaultMarketDcmLinkResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponse {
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
export function CreateVaultMarketDcmLinkResponseToJSON(value?: CreateVaultMarketDcmLinkResponse | null): any {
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
