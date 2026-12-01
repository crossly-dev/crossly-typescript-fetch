import { exists } from '../../runtime.ts';
export interface GetProductionEarningResponseEarningsLines {
	inventory: { [key: string]: any; };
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
	designBrief?: { [key: string]: any; } | null;
	fundingAtEligibleCents: number;
	greenlitAt?: Date | null;
	completedAt?: Date | null;
	createdAt: Date;
}
export function GetProductionEarningResponseEarningsLinesFromJSON(json: any): GetProductionEarningResponseEarningsLines {
	return GetProductionEarningResponseEarningsLinesFromJSONTyped(json, false);
}
export function GetProductionEarningResponseEarningsLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponseEarningsLines {
	if (json == null) return json;
	return {
		'inventory': json['inventory'],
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
		'designBrief': json['designBrief'] ?? undefined,
		'fundingAtEligibleCents': json['fundingAtEligibleCents'],
		'greenlitAt': !exists(json, 'greenlitAt') ? undefined : (json['greenlitAt'] === null ? null : new Date(json['greenlitAt'])),
		'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetProductionEarningResponseEarningsLinesToJSON(value?: GetProductionEarningResponseEarningsLines | null): any {
	if (value == null) return value;
	return {
		'inventory': value.inventory,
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
		'designBrief': value.designBrief,
		'fundingAtEligibleCents': value.fundingAtEligibleCents,
		'greenlitAt': value.greenlitAt === undefined ? undefined : (value.greenlitAt === null ? null : value.greenlitAt.toISOString()),
		'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
