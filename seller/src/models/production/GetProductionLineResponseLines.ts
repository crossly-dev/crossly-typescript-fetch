import { exists } from '../../runtime.ts';
import { GetProductionCandidateResponseCandidatesDesignBrief, GetProductionCandidateResponseCandidatesDesignBriefFromJSON, GetProductionCandidateResponseCandidatesDesignBriefToJSON } from './GetProductionCandidateResponseCandidatesDesignBrief.ts';
import { GetProductionLineResponseLinesInventory, GetProductionLineResponseLinesInventoryFromJSON, GetProductionLineResponseLinesInventoryToJSON } from './GetProductionLineResponseLinesInventory.ts';
export interface GetProductionLineResponseLines {
	inventory: GetProductionLineResponseLinesInventory;
	id: string;
	cosmeticId: string;
	cosmeticName: string;
	previewImageUrl?: string | null;
	status: string;
	editionSize?: number | null;
	unitCostCents?: number | null;
	runCostCents?: number | null;
	retailPriceCents?: number | null;
	designerRoyaltyBps: number;
	holderPriority: boolean;
	holderPriceCents?: number | null;
	designBrief?: GetProductionCandidateResponseCandidatesDesignBrief | null;
	fundingAtEligibleCents: number;
	greenlitAt?: Date | null;
	completedAt?: Date | null;
	createdAt: Date;
}
export function GetProductionLineResponseLinesFromJSON(json: any): GetProductionLineResponseLines {
	return GetProductionLineResponseLinesFromJSONTyped(json, false);
}
export function GetProductionLineResponseLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionLineResponseLines {
	if (json == null) return json;
	return {
		'inventory': GetProductionLineResponseLinesInventoryFromJSON(json['inventory']),
		'id': json['id'],
		'cosmeticId': json['cosmeticId'],
		'cosmeticName': json['cosmeticName'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'status': json['status'],
		'editionSize': json['editionSize'] ?? undefined,
		'unitCostCents': json['unitCostCents'] ?? undefined,
		'runCostCents': json['runCostCents'] ?? undefined,
		'retailPriceCents': json['retailPriceCents'] ?? undefined,
		'designerRoyaltyBps': json['designerRoyaltyBps'],
		'holderPriority': json['holderPriority'],
		'holderPriceCents': json['holderPriceCents'] ?? undefined,
		'designBrief': !exists(json, 'designBrief') ? undefined : GetProductionCandidateResponseCandidatesDesignBriefFromJSON(json['designBrief']),
		'fundingAtEligibleCents': json['fundingAtEligibleCents'],
		'greenlitAt': !exists(json, 'greenlitAt') ? undefined : (json['greenlitAt'] === null ? null : new Date(json['greenlitAt'])),
		'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetProductionLineResponseLinesToJSON(value?: GetProductionLineResponseLines | null): any {
	if (value == null) return value;
	return {
		'inventory': GetProductionLineResponseLinesInventoryToJSON(value.inventory),
		'id': value.id,
		'cosmeticId': value.cosmeticId,
		'cosmeticName': value.cosmeticName,
		'previewImageUrl': value.previewImageUrl,
		'status': value.status,
		'editionSize': value.editionSize,
		'unitCostCents': value.unitCostCents,
		'runCostCents': value.runCostCents,
		'retailPriceCents': value.retailPriceCents,
		'designerRoyaltyBps': value.designerRoyaltyBps,
		'holderPriority': value.holderPriority,
		'holderPriceCents': value.holderPriceCents,
		'designBrief': GetProductionCandidateResponseCandidatesDesignBriefToJSON(value.designBrief),
		'fundingAtEligibleCents': value.fundingAtEligibleCents,
		'greenlitAt': value.greenlitAt === undefined ? undefined : (value.greenlitAt === null ? null : value.greenlitAt.toISOString()),
		'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
