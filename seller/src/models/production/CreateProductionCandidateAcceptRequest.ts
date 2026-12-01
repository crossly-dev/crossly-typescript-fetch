import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionCandidateAcceptRequestSpec,
  CreateProductionCandidateAcceptRequestSpecFromJSON,
  CreateProductionCandidateAcceptRequestSpecFromJSONTyped,
  CreateProductionCandidateAcceptRequestSpecToJSON,
} from './CreateProductionCandidateAcceptRequestSpec.ts';

export interface CreateProductionCandidateAcceptRequest {
  editionSize: any | null;
  retailPriceCents: any | null;
  unitCostCents?: any | null;
  spec?: CreateProductionCandidateAcceptRequestSpec | null;
  designerRoyaltyBps?: any | null;
  holderPriority?: boolean;
  holderPriceCents?: any | null;
}

export function CreateProductionCandidateAcceptRequestFromJSON(json: any): CreateProductionCandidateAcceptRequest {
  return CreateProductionCandidateAcceptRequestFromJSONTyped(json, false);
}

export function CreateProductionCandidateAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateAcceptRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'editionSize': json['editionSize'],
    'retailPriceCents': json['retailPriceCents'],
    'unitCostCents': !exists(json, 'unitCostCents') ? undefined : json['unitCostCents'],
    'spec': !exists(json, 'spec') ? undefined : CreateProductionCandidateAcceptRequestSpecFromJSON(json['spec']),
    'designerRoyaltyBps': !exists(json, 'designerRoyaltyBps') ? undefined : json['designerRoyaltyBps'],
    'holderPriority': !exists(json, 'holderPriority') ? undefined : json['holderPriority'],
    'holderPriceCents': !exists(json, 'holderPriceCents') ? undefined : json['holderPriceCents'],
  };
}

export function CreateProductionCandidateAcceptRequestToJSON(value?: CreateProductionCandidateAcceptRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'editionSize': value.editionSize,
    'retailPriceCents': value.retailPriceCents,
    'unitCostCents': value.unitCostCents,
    'spec': CreateProductionCandidateAcceptRequestSpecToJSON(value.spec),
    'designerRoyaltyBps': value.designerRoyaltyBps,
    'holderPriority': value.holderPriority,
    'holderPriceCents': value.holderPriceCents,
  };
}

