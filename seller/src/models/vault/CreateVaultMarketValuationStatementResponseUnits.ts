import { exists } from '../../runtime.ts';
import { CreateVaultMarketValuationStatementResponseUnitsLastTrade, CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON, CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON } from './CreateVaultMarketValuationStatementResponseUnitsLastTrade.ts';
export interface CreateVaultMarketValuationStatementResponseUnits {
	vaultItemId: string;
	receiptNo?: string | null;
	bookKey: string;
	title: string;
	categoryName?: string | null;
	condition: string;
	/** "PSA 10"; null = ungraded. */
	grade?: string | null;
	grader?: string | null;
	certNo?: string | null;
	/** The mark for the statement day (or the newest within 90 days before it); null = no mark. */
	markCents?: number | null;
	markQuality: CreateVaultMarketValuationStatementResponseUnitsMarkQualityEnum;
	markDay?: string | null;
	lastTrade?: CreateVaultMarketValuationStatementResponseUnitsLastTrade | null;
	/** What the statement counts the unit at: the mark, or null when it has none. */
	valueCents?: number | null;
	pledged: boolean;
	/** The value the vault's own policy carries for the unit while in custody, if recorded. */
	vaultInsuredCents?: number | null;
}
export enum CreateVaultMarketValuationStatementResponseUnitsMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function CreateVaultMarketValuationStatementResponseUnitsFromJSON(json: any): CreateVaultMarketValuationStatementResponseUnits {
	return CreateVaultMarketValuationStatementResponseUnitsFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseUnits {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'receiptNo': json['receiptNo'] ?? undefined,
		'bookKey': json['bookKey'],
		'title': json['title'],
		'categoryName': json['categoryName'] ?? undefined,
		'condition': json['condition'],
		'grade': json['grade'] ?? undefined,
		'grader': json['grader'] ?? undefined,
		'certNo': json['certNo'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
		'markDay': json['markDay'] ?? undefined,
		'lastTrade': !exists(json, 'lastTrade') ? undefined : CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON(json['lastTrade']),
		'valueCents': json['valueCents'] ?? undefined,
		'pledged': json['pledged'],
		'vaultInsuredCents': json['vaultInsuredCents'] ?? undefined,
	};
}
export function CreateVaultMarketValuationStatementResponseUnitsToJSON(value?: CreateVaultMarketValuationStatementResponseUnits | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'receiptNo': value.receiptNo,
		'bookKey': value.bookKey,
		'title': value.title,
		'categoryName': value.categoryName,
		'condition': value.condition,
		'grade': value.grade,
		'grader': value.grader,
		'certNo': value.certNo,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'markDay': value.markDay,
		'lastTrade': CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON(value.lastTrade),
		'valueCents': value.valueCents,
		'pledged': value.pledged,
		'vaultInsuredCents': value.vaultInsuredCents,
	};
}
