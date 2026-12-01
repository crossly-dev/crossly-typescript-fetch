import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemWearablesItemColourways,
  ListCreatorItemWearablesItemColourwaysFromJSON,
  ListCreatorItemWearablesItemColourwaysFromJSONTyped,
  ListCreatorItemWearablesItemColourwaysToJSON,
} from './ListCreatorItemWearablesItemColourways.ts';

export interface CreateCreatorItemWearableRequest {
  templateKey: string;
  slug: string;
  name: string;
  colourways: Array<ListCreatorItemWearablesItemColourways>;
  /**
   * Whole COSM.
   */
  priceCosm: number;
  description?: string;
  maxSupply?: number | null;
}

export function CreateCreatorItemWearableRequestFromJSON(json: any): CreateCreatorItemWearableRequest {
  return CreateCreatorItemWearableRequestFromJSONTyped(json, false);
}

export function CreateCreatorItemWearableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemWearableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'templateKey': json['templateKey'],
    'slug': json['slug'],
    'name': json['name'],
    'colourways': ((json['colourways'] as Array<any>).map(ListCreatorItemWearablesItemColourwaysFromJSON)),
    'priceCosm': json['priceCosm'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
  };
}

export function CreateCreatorItemWearableRequestToJSON(value?: CreateCreatorItemWearableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'templateKey': value.templateKey,
    'slug': value.slug,
    'name': value.name,
    'colourways': ((value.colourways as Array<any>).map(ListCreatorItemWearablesItemColourwaysToJSON)),
    'priceCosm': value.priceCosm,
    'description': value.description,
    'maxSupply': value.maxSupply,
  };
}

