import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCapabilityDeclarationsItemDeclarationCapabilities,
  ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSON,
  ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSONTyped,
  ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesToJSON,
} from './ListWorldCapabilityDeclarationsItemDeclarationCapabilities.ts';
import {
  ListWorldCapabilityDeclarationsItemDeclarationCollection,
  ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSON,
  ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSONTyped,
  ListWorldCapabilityDeclarationsItemDeclarationCollectionToJSON,
} from './ListWorldCapabilityDeclarationsItemDeclarationCollection.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spec': json['spec'],
    'collection': ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSON(json['collection']),
    'name': !exists(json, 'name') ? undefined : json['name'],
    'capabilities': ((json['capabilities'] as Array<any>).map(ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSON)),
  };
}

export function ListWorldCapabilityDeclarationsItemDeclarationToJSON(value?: ListWorldCapabilityDeclarationsItemDeclaration | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spec': value.spec,
    'collection': ListWorldCapabilityDeclarationsItemDeclarationCollectionToJSON(value.collection),
    'name': value.name,
    'capabilities': ((value.capabilities as Array<any>).map(ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesToJSON)),
  };
}

