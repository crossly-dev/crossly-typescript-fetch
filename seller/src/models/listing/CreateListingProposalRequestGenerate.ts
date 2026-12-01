import { CreateListingProposalRequestGenerateFieldsItem, CreateListingProposalRequestGenerateFieldsItemFromJSON, CreateListingProposalRequestGenerateFieldsItemToJSON } from './CreateListingProposalRequestGenerateFieldsItem.ts';
export interface CreateListingProposalRequestGenerate {
	fields: Array<CreateListingProposalRequestGenerateFieldsItem>;
	instructions?: string;
}
export function CreateListingProposalRequestGenerateFromJSON(json: any): CreateListingProposalRequestGenerate {
	return CreateListingProposalRequestGenerateFromJSONTyped(json, false);
}
export function CreateListingProposalRequestGenerateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequestGenerate {
	if (json == null) return json;
	return {
		'fields': ((json['fields'] as Array<any>).map(CreateListingProposalRequestGenerateFieldsItemFromJSON)),
		'instructions': json['instructions'] ?? undefined,
	};
}
export function CreateListingProposalRequestGenerateToJSON(value?: CreateListingProposalRequestGenerate | null): any {
	if (value == null) return value;
	return {
		'fields': ((value.fields as Array<any>).map(CreateListingProposalRequestGenerateFieldsItemToJSON)),
		'instructions': value.instructions,
	};
}
