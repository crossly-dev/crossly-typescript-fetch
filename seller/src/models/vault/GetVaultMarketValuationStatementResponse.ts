import { exists } from '../../runtime.ts';
import { CreateVaultMarketValuationStatementResponseAccount, CreateVaultMarketValuationStatementResponseAccountFromJSON, CreateVaultMarketValuationStatementResponseAccountToJSON } from './CreateVaultMarketValuationStatementResponseAccount.ts';
import { CreateVaultMarketValuationStatementResponseShares, CreateVaultMarketValuationStatementResponseSharesFromJSON, CreateVaultMarketValuationStatementResponseSharesToJSON } from './CreateVaultMarketValuationStatementResponseShares.ts';
import { CreateVaultMarketValuationStatementResponseTotals, CreateVaultMarketValuationStatementResponseTotalsFromJSON, CreateVaultMarketValuationStatementResponseTotalsToJSON } from './CreateVaultMarketValuationStatementResponseTotals.ts';
import { CreateVaultMarketValuationStatementResponseUnits, CreateVaultMarketValuationStatementResponseUnitsFromJSON, CreateVaultMarketValuationStatementResponseUnitsToJSON } from './CreateVaultMarketValuationStatementResponseUnits.ts';
import { GetVaultMarketValuationStatementResponseSeal, GetVaultMarketValuationStatementResponseSealFromJSON, GetVaultMarketValuationStatementResponseSealToJSON } from './GetVaultMarketValuationStatementResponseSeal.ts';
import { GetVaultMarketValuationStatementResponseVerify, GetVaultMarketValuationStatementResponseVerifyFromJSON, GetVaultMarketValuationStatementResponseVerifyToJSON } from './GetVaultMarketValuationStatementResponseVerify.ts';
export interface GetVaultMarketValuationStatementResponse {
	issued: boolean;
	hash: string;
	seal: GetVaultMarketValuationStatementResponseSeal;
	verify: GetVaultMarketValuationStatementResponseVerify;
	kind: string;
	version: string;
	id?: string | null;
	purpose: GetVaultMarketValuationStatementResponsePurposeEnum;
	title: string;
	asOf: string;
	issuedAt: string;
	account: CreateVaultMarketValuationStatementResponseAccount;
	preparedFor?: string | null;
	policyRef?: string | null;
	units: Array<CreateVaultMarketValuationStatementResponseUnits>;
	totals: CreateVaultMarketValuationStatementResponseTotals;
	methodology: Array<string>;
	notes: Array<string>;
	verifyUrl?: string | null;
	venue: string;
	shares?: CreateVaultMarketValuationStatementResponseShares | null;
}
export enum GetVaultMarketValuationStatementResponsePurposeEnum {
	Appraisal = 'appraisal',
	Insurance = 'insurance'
}
export function GetVaultMarketValuationStatementResponseFromJSON(json: any): GetVaultMarketValuationStatementResponse {
	return GetVaultMarketValuationStatementResponseFromJSONTyped(json, false);
}
export function GetVaultMarketValuationStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponse {
	if (json == null) return json;
	return {
		'issued': json['issued'],
		'hash': json['hash'],
		'seal': GetVaultMarketValuationStatementResponseSealFromJSON(json['seal']),
		'verify': GetVaultMarketValuationStatementResponseVerifyFromJSON(json['verify']),
		'kind': json['kind'],
		'version': json['version'],
		'id': json['id'] ?? undefined,
		'purpose': json['purpose'],
		'title': json['title'],
		'asOf': json['asOf'],
		'issuedAt': json['issuedAt'],
		'account': CreateVaultMarketValuationStatementResponseAccountFromJSON(json['account']),
		'preparedFor': json['preparedFor'] ?? undefined,
		'policyRef': json['policyRef'] ?? undefined,
		'units': ((json['units'] as Array<any>).map(CreateVaultMarketValuationStatementResponseUnitsFromJSON)),
		'totals': CreateVaultMarketValuationStatementResponseTotalsFromJSON(json['totals']),
		'methodology': json['methodology'],
		'notes': json['notes'],
		'verifyUrl': json['verifyUrl'] ?? undefined,
		'venue': json['venue'],
		'shares': !exists(json, 'shares') ? undefined : CreateVaultMarketValuationStatementResponseSharesFromJSON(json['shares']),
	};
}
export function GetVaultMarketValuationStatementResponseToJSON(value?: GetVaultMarketValuationStatementResponse | null): any {
	if (value == null) return value;
	return {
		'issued': value.issued,
		'hash': value.hash,
		'seal': GetVaultMarketValuationStatementResponseSealToJSON(value.seal),
		'verify': GetVaultMarketValuationStatementResponseVerifyToJSON(value.verify),
		'kind': value.kind,
		'version': value.version,
		'id': value.id,
		'purpose': value.purpose,
		'title': value.title,
		'asOf': value.asOf,
		'issuedAt': value.issuedAt,
		'account': CreateVaultMarketValuationStatementResponseAccountToJSON(value.account),
		'preparedFor': value.preparedFor,
		'policyRef': value.policyRef,
		'units': ((value.units as Array<any>).map(CreateVaultMarketValuationStatementResponseUnitsToJSON)),
		'totals': CreateVaultMarketValuationStatementResponseTotalsToJSON(value.totals),
		'methodology': value.methodology,
		'notes': value.notes,
		'verifyUrl': value.verifyUrl,
		'venue': value.venue,
		'shares': CreateVaultMarketValuationStatementResponseSharesToJSON(value.shares),
	};
}
