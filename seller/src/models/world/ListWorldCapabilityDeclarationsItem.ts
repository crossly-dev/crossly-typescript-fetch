import { ListWorldCapabilityDeclarationsItemCapabilities, ListWorldCapabilityDeclarationsItemCapabilitiesFromJSON, ListWorldCapabilityDeclarationsItemCapabilitiesToJSON } from './ListWorldCapabilityDeclarationsItemCapabilities.ts';
import { ListWorldCapabilityDeclarationsItemDeclaration, ListWorldCapabilityDeclarationsItemDeclarationFromJSON, ListWorldCapabilityDeclarationsItemDeclarationToJSON } from './ListWorldCapabilityDeclarationsItemDeclaration.ts';
export interface ListWorldCapabilityDeclarationsItem {
	id: string;
	chain: string;
	contract: string;
	declarer: ListWorldCapabilityDeclarationsItemDeclarerEnum;
	/** Who declared it (a seller's own perks apply in that seller's shop). */
	declaredBy: string;
	reviewState: ListWorldCapabilityDeclarationsItemReviewStateEnum;
	reviewNote?: string | null;
	declaration: ListWorldCapabilityDeclarationsItemDeclaration;
	createdAt: string;
	/** Each capability with its one-line meaning, for the collection page. */
	capabilities: Array<ListWorldCapabilityDeclarationsItemCapabilities>;
}
export enum ListWorldCapabilityDeclarationsItemDeclarerEnum {
	Crossly = 'crossly',
	Creator = 'creator',
	Community = 'community'
}/**
*/
export enum ListWorldCapabilityDeclarationsItemReviewStateEnum {
	Live = 'live',
	Pending = 'pending',
	Rejected = 'rejected'
}
export function ListWorldCapabilityDeclarationsItemFromJSON(json: any): ListWorldCapabilityDeclarationsItem {
	return ListWorldCapabilityDeclarationsItemFromJSONTyped(json, false);
}
export function ListWorldCapabilityDeclarationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'chain': json['chain'],
		'contract': json['contract'],
		'declarer': json['declarer'],
		'declaredBy': json['declaredBy'],
		'reviewState': json['reviewState'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'declaration': ListWorldCapabilityDeclarationsItemDeclarationFromJSON(json['declaration']),
		'createdAt': json['createdAt'],
		'capabilities': ((json['capabilities'] as Array<any>).map(ListWorldCapabilityDeclarationsItemCapabilitiesFromJSON)),
	};
}
export function ListWorldCapabilityDeclarationsItemToJSON(value?: ListWorldCapabilityDeclarationsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'chain': value.chain,
		'contract': value.contract,
		'declarer': value.declarer,
		'declaredBy': value.declaredBy,
		'reviewState': value.reviewState,
		'reviewNote': value.reviewNote,
		'declaration': ListWorldCapabilityDeclarationsItemDeclarationToJSON(value.declaration),
		'createdAt': value.createdAt,
		'capabilities': ((value.capabilities as Array<any>).map(ListWorldCapabilityDeclarationsItemCapabilitiesToJSON)),
	};
}
