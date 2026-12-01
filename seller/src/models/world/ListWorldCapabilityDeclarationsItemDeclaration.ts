import { ListWorldCapabilityDeclarationsItemDeclarationCapabilities, ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSON, ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesToJSON } from './ListWorldCapabilityDeclarationsItemDeclarationCapabilities.ts';
import { ListWorldCapabilityDeclarationsItemDeclarationCollection, ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSON, ListWorldCapabilityDeclarationsItemDeclarationCollectionToJSON } from './ListWorldCapabilityDeclarationsItemDeclarationCollection.ts';
export interface ListWorldCapabilityDeclarationsItemDeclaration {
	spec: string;
	collection: ListWorldCapabilityDeclarationsItemDeclarationCollection;
	name?: string | null;
	capabilities: Array<ListWorldCapabilityDeclarationsItemDeclarationCapabilities>;
}
export function ListWorldCapabilityDeclarationsItemDeclarationFromJSON(json: any): ListWorldCapabilityDeclarationsItemDeclaration {
	return ListWorldCapabilityDeclarationsItemDeclarationFromJSONTyped(json, false);
}
export function ListWorldCapabilityDeclarationsItemDeclarationFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsItemDeclaration {
	if (json == null) return json;
	return {
		'spec': json['spec'],
		'collection': ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSON(json['collection']),
		'name': json['name'] ?? undefined,
		'capabilities': ((json['capabilities'] as Array<any>).map(ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSON)),
	};
}
export function ListWorldCapabilityDeclarationsItemDeclarationToJSON(value?: ListWorldCapabilityDeclarationsItemDeclaration | null): any {
	if (value == null) return value;
	return {
		'spec': value.spec,
		'collection': ListWorldCapabilityDeclarationsItemDeclarationCollectionToJSON(value.collection),
		'name': value.name,
		'capabilities': ((value.capabilities as Array<any>).map(ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesToJSON)),
	};
}
