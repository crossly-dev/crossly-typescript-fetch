import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionCandidateResponseCandidatesDesignBrief,
  GetProductionCandidateResponseCandidatesDesignBriefFromJSON,
  GetProductionCandidateResponseCandidatesDesignBriefFromJSONTyped,
  GetProductionCandidateResponseCandidatesDesignBriefToJSON,
} from './GetProductionCandidateResponseCandidatesDesignBrief.ts';
import {
  GetProductionLineResponseLinesInventory,
  GetProductionLineResponseLinesInventoryFromJSON,
  GetProductionLineResponseLinesInventoryFromJSONTyped,
  GetProductionLineResponseLinesInventoryToJSON,
} from './GetProductionLineResponseLinesInventory.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventory': GetProductionLineResponseLinesInventoryFromJSON(json['inventory']),
    'id': json['id'],
    'cosmeticId': json['cosmeticId'],
    'cosmeticName': json['cosmeticName'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'status': json['status'],
    'editionSize': !exists(json, 'editionSize') ? undefined : json['editionSize'],
    'unitCostCents': !exists(json, 'unitCostCents') ? undefined : json['unitCostCents'],
    'runCostCents': !exists(json, 'runCostCents') ? undefined : json['runCostCents'],
    'retailPriceCents': !exists(json, 'retailPriceCents') ? undefined : json['retailPriceCents'],
    'designerRoyaltyBps': json['designerRoyaltyBps'],
    'holderPriority': json['holderPriority'],
    'holderPriceCents': !exists(json, 'holderPriceCents') ? undefined : json['holderPriceCents'],
    'designBrief': !exists(json, 'designBrief') ? undefined : GetProductionCandidateResponseCandidatesDesignBriefFromJSON(json['designBrief']),
    'fundingAtEligibleCents': json['fundingAtEligibleCents'],
    'greenlitAt': !exists(json, 'greenlitAt') ? undefined : (json['greenlitAt'] === null ? null : new Date(json['greenlitAt'])),
    'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetProductionLineResponseLinesToJSON(value?: GetProductionLineResponseLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

