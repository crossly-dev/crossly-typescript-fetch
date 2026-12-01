import { exists } from '../../runtime.ts';
import { ListVaultMarketGradeToVaultItemAsk, ListVaultMarketGradeToVaultItemAskFromJSON, ListVaultMarketGradeToVaultItemAskToJSON } from './ListVaultMarketGradeToVaultItemAsk.ts';
import { ListVaultMarketGradeToVaultItemEvidence, ListVaultMarketGradeToVaultItemEvidenceFromJSON, ListVaultMarketGradeToVaultItemEvidenceToJSON } from './ListVaultMarketGradeToVaultItemEvidence.ts';
import { ListVaultMarketGradeToVaultItemGates, ListVaultMarketGradeToVaultItemGatesFromJSON, ListVaultMarketGradeToVaultItemGatesToJSON } from './ListVaultMarketGradeToVaultItemGates.ts';
import { ListVaultMarketGradeToVaultItemMarket, ListVaultMarketGradeToVaultItemMarketFromJSON, ListVaultMarketGradeToVaultItemMarketToJSON } from './ListVaultMarketGradeToVaultItemMarket.ts';
import { ListVaultMarketGradeToVaultItemSubmission, ListVaultMarketGradeToVaultItemSubmissionFromJSON, ListVaultMarketGradeToVaultItemSubmissionToJSON } from './ListVaultMarketGradeToVaultItemSubmission.ts';
import { ListVaultMarketGradeToVaultItemUnit, ListVaultMarketGradeToVaultItemUnitFromJSON, ListVaultMarketGradeToVaultItemUnitToJSON } from './ListVaultMarketGradeToVaultItemUnit.ts';
export interface ListVaultMarketGradeToVaultItem {
	id: string;
	source: ListVaultMarketGradeToVaultItemSourceEnum;
	step: ListVaultMarketGradeToVaultItemStepEnum;
	stepLabel: string;
	nextAction: ListVaultMarketGradeToVaultItemNextActionEnum;
	title?: string | null;
	imageUrl?: string | null;
	inventoryItemId?: string | null;
	vaultItemId?: string | null;
	submissionId?: string | null;
	runId?: string | null;
	declaredValueCents?: number | null;
	targetPriceCents?: number | null;
	prescreen: boolean;
	missMode: string;
	submission?: ListVaultMarketGradeToVaultItemSubmission | null;
	unit?: ListVaultMarketGradeToVaultItemUnit | null;
	gradeKey?: string | null;
	market?: ListVaultMarketGradeToVaultItemMarket | null;
	ask?: ListVaultMarketGradeToVaultItemAsk | null;
	listedPriceCents?: number | null;
	priceConfirmedAt?: string | null;
	endReason?: string | null;
	endReasonText?: string | null;
	lastError?: string | null;
	evidence?: ListVaultMarketGradeToVaultItemEvidence | null;
	gates: ListVaultMarketGradeToVaultItemGates;
	createdAt: string;
	updatedAt: string;
}
export enum ListVaultMarketGradeToVaultItemSourceEnum {
	Inventory = 'inventory',
	VaultUnit = 'vault_unit'
}/**
*/
export enum ListVaultMarketGradeToVaultItemStepEnum {
	Grading = 'grading',
	Listed = 'listed',
	Ended = 'ended',
	Picked = 'picked',
	InVault = 'in_vault'
}/**
*/
export enum ListVaultMarketGradeToVaultItemNextActionEnum {
	None = 'none',
	Book = 'book',
	ShipToHub = 'ship_to_hub',
	WaitForGrade = 'wait_for_grade',
	ConfirmPrice = 'confirm_price'
}
export function ListVaultMarketGradeToVaultItemFromJSON(json: any): ListVaultMarketGradeToVaultItem {
	return ListVaultMarketGradeToVaultItemFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'step': json['step'],
		'stepLabel': json['stepLabel'],
		'nextAction': json['nextAction'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'submissionId': json['submissionId'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'targetPriceCents': json['targetPriceCents'] ?? undefined,
		'prescreen': json['prescreen'],
		'missMode': json['missMode'],
		'submission': !exists(json, 'submission') ? undefined : ListVaultMarketGradeToVaultItemSubmissionFromJSON(json['submission']),
		'unit': !exists(json, 'unit') ? undefined : ListVaultMarketGradeToVaultItemUnitFromJSON(json['unit']),
		'gradeKey': json['gradeKey'] ?? undefined,
		'market': !exists(json, 'market') ? undefined : ListVaultMarketGradeToVaultItemMarketFromJSON(json['market']),
		'ask': !exists(json, 'ask') ? undefined : ListVaultMarketGradeToVaultItemAskFromJSON(json['ask']),
		'listedPriceCents': json['listedPriceCents'] ?? undefined,
		'priceConfirmedAt': json['priceConfirmedAt'] ?? undefined,
		'endReason': json['endReason'] ?? undefined,
		'endReasonText': json['endReasonText'] ?? undefined,
		'lastError': json['lastError'] ?? undefined,
		'evidence': !exists(json, 'evidence') ? undefined : ListVaultMarketGradeToVaultItemEvidenceFromJSON(json['evidence']),
		'gates': ListVaultMarketGradeToVaultItemGatesFromJSON(json['gates']),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListVaultMarketGradeToVaultItemToJSON(value?: ListVaultMarketGradeToVaultItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'step': value.step,
		'stepLabel': value.stepLabel,
		'nextAction': value.nextAction,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'inventoryItemId': value.inventoryItemId,
		'vaultItemId': value.vaultItemId,
		'submissionId': value.submissionId,
		'runId': value.runId,
		'declaredValueCents': value.declaredValueCents,
		'targetPriceCents': value.targetPriceCents,
		'prescreen': value.prescreen,
		'missMode': value.missMode,
		'submission': ListVaultMarketGradeToVaultItemSubmissionToJSON(value.submission),
		'unit': ListVaultMarketGradeToVaultItemUnitToJSON(value.unit),
		'gradeKey': value.gradeKey,
		'market': ListVaultMarketGradeToVaultItemMarketToJSON(value.market),
		'ask': ListVaultMarketGradeToVaultItemAskToJSON(value.ask),
		'listedPriceCents': value.listedPriceCents,
		'priceConfirmedAt': value.priceConfirmedAt,
		'endReason': value.endReason,
		'endReasonText': value.endReasonText,
		'lastError': value.lastError,
		'evidence': ListVaultMarketGradeToVaultItemEvidenceToJSON(value.evidence),
		'gates': ListVaultMarketGradeToVaultItemGatesToJSON(value.gates),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
