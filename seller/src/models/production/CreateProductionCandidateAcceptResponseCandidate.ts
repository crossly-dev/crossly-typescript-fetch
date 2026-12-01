import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignSpecResponsePrefsBrief,
  CreateProductionDesignSpecResponsePrefsBriefFromJSON,
  CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsBriefToJSON,
} from './CreateProductionDesignSpecResponsePrefsBrief.ts';
import {
  CreateProductionDesignSpecResponsePrefsSpec,
  CreateProductionDesignSpecResponsePrefsSpecFromJSON,
  CreateProductionDesignSpecResponsePrefsSpecFromJSONTyped,
  CreateProductionDesignSpecResponsePrefsSpecToJSON,
} from './CreateProductionDesignSpecResponsePrefsSpec.ts';

export interface CreateProductionCandidateAcceptResponseCandidate {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  retailPriceCents?: number | null;
  merchantId: string;
  unitCostCents?: number | null;
  acceptedAt?: Date | null;
  completedAt?: Date | null;
  creatorUserId?: string | null;
  cosmeticId: string;
  creatorSubjectId: string;
  editionSize?: number | null;
  runCostCents?: number | null;
  designerRoyaltyBps: number;
  fundingAtEligibleCents: number;
  distinctHoldersAtEligible: number;
  holderPriority: boolean;
  holderPriceCents?: number | null;
  designBrief?: CreateProductionDesignSpecResponsePrefsBrief | null;
  spec?: CreateProductionDesignSpecResponsePrefsSpec | null;
  ipClearedAt?: Date | null;
  greenlitAt?: Date | null;
  declineReason?: string | null;
}

export function CreateProductionCandidateAcceptResponseCandidateFromJSON(json: any): CreateProductionCandidateAcceptResponseCandidate {
  return CreateProductionCandidateAcceptResponseCandidateFromJSONTyped(json, false);
}

export function CreateProductionCandidateAcceptResponseCandidateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateAcceptResponseCandidate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'retailPriceCents': !exists(json, 'retailPriceCents') ? undefined : json['retailPriceCents'],
    'merchantId': json['merchantId'],
    'unitCostCents': !exists(json, 'unitCostCents') ? undefined : json['unitCostCents'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : (json['acceptedAt'] === null ? null : new Date(json['acceptedAt'])),
    'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
    'creatorUserId': !exists(json, 'creatorUserId') ? undefined : json['creatorUserId'],
    'cosmeticId': json['cosmeticId'],
    'creatorSubjectId': json['creatorSubjectId'],
    'editionSize': !exists(json, 'editionSize') ? undefined : json['editionSize'],
    'runCostCents': !exists(json, 'runCostCents') ? undefined : json['runCostCents'],
    'designerRoyaltyBps': json['designerRoyaltyBps'],
    'fundingAtEligibleCents': json['fundingAtEligibleCents'],
    'distinctHoldersAtEligible': json['distinctHoldersAtEligible'],
    'holderPriority': json['holderPriority'],
    'holderPriceCents': !exists(json, 'holderPriceCents') ? undefined : json['holderPriceCents'],
    'designBrief': !exists(json, 'designBrief') ? undefined : CreateProductionDesignSpecResponsePrefsBriefFromJSON(json['designBrief']),
    'spec': !exists(json, 'spec') ? undefined : CreateProductionDesignSpecResponsePrefsSpecFromJSON(json['spec']),
    'ipClearedAt': !exists(json, 'ipClearedAt') ? undefined : (json['ipClearedAt'] === null ? null : new Date(json['ipClearedAt'])),
    'greenlitAt': !exists(json, 'greenlitAt') ? undefined : (json['greenlitAt'] === null ? null : new Date(json['greenlitAt'])),
    'declineReason': !exists(json, 'declineReason') ? undefined : json['declineReason'],
  };
}

export function CreateProductionCandidateAcceptResponseCandidateToJSON(value?: CreateProductionCandidateAcceptResponseCandidate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'retailPriceCents': value.retailPriceCents,
    'merchantId': value.merchantId,
    'unitCostCents': value.unitCostCents,
    'acceptedAt': value.acceptedAt === undefined ? undefined : (value.acceptedAt === null ? null : value.acceptedAt.toISOString()),
    'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
    'creatorUserId': value.creatorUserId,
    'cosmeticId': value.cosmeticId,
    'creatorSubjectId': value.creatorSubjectId,
    'editionSize': value.editionSize,
    'runCostCents': value.runCostCents,
    'designerRoyaltyBps': value.designerRoyaltyBps,
    'fundingAtEligibleCents': value.fundingAtEligibleCents,
    'distinctHoldersAtEligible': value.distinctHoldersAtEligible,
    'holderPriority': value.holderPriority,
    'holderPriceCents': value.holderPriceCents,
    'designBrief': CreateProductionDesignSpecResponsePrefsBriefToJSON(value.designBrief),
    'spec': CreateProductionDesignSpecResponsePrefsSpecToJSON(value.spec),
    'ipClearedAt': value.ipClearedAt === undefined ? undefined : (value.ipClearedAt === null ? null : value.ipClearedAt.toISOString()),
    'greenlitAt': value.greenlitAt === undefined ? undefined : (value.greenlitAt === null ? null : value.greenlitAt.toISOString()),
    'declineReason': value.declineReason,
  };
}

