import { exists } from '../../runtime.ts';
import { CreateProductionCandidateAcceptRequestSpec, CreateProductionCandidateAcceptRequestSpecFromJSON, CreateProductionCandidateAcceptRequestSpecToJSON } from './CreateProductionCandidateAcceptRequestSpec.ts';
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
	if (json == null) return json;
	return {
		'editionSize': json['editionSize'],
		'retailPriceCents': json['retailPriceCents'],
		'unitCostCents': json['unitCostCents'] ?? undefined,
		'spec': !exists(json, 'spec') ? undefined : CreateProductionCandidateAcceptRequestSpecFromJSON(json['spec']),
		'designerRoyaltyBps': json['designerRoyaltyBps'] ?? undefined,
		'holderPriority': json['holderPriority'] ?? undefined,
		'holderPriceCents': json['holderPriceCents'] ?? undefined,
	};
}
export function CreateProductionCandidateAcceptRequestToJSON(value?: CreateProductionCandidateAcceptRequest | null): any {
	if (value == null) return value;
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
