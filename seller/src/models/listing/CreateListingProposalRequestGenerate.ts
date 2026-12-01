import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingProposalRequestGenerateFieldsItem,
  CreateListingProposalRequestGenerateFieldsItemFromJSON,
  CreateListingProposalRequestGenerateFieldsItemFromJSONTyped,
  CreateListingProposalRequestGenerateFieldsItemToJSON,
} from './CreateListingProposalRequestGenerateFieldsItem.ts';

export interface CreateListingProposalRequestGenerate {
  fields: Array<CreateListingProposalRequestGenerateFieldsItem>;
  instructions?: string;
}

export function CreateListingProposalRequestGenerateFromJSON(json: any): CreateListingProposalRequestGenerate {
  return CreateListingProposalRequestGenerateFromJSONTyped(json, false);
}

export function CreateListingProposalRequestGenerateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequestGenerate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fields': ((json['fields'] as Array<any>).map(CreateListingProposalRequestGenerateFieldsItemFromJSON)),
    'instructions': !exists(json, 'instructions') ? undefined : json['instructions'],
  };
}

export function CreateListingProposalRequestGenerateToJSON(value?: CreateListingProposalRequestGenerate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fields': ((value.fields as Array<any>).map(CreateListingProposalRequestGenerateFieldsItemToJSON)),
    'instructions': value.instructions,
  };
}

