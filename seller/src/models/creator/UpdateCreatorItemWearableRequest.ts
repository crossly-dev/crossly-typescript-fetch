import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemWearablesItemColourways,
  ListCreatorItemWearablesItemColourwaysFromJSON,
  ListCreatorItemWearablesItemColourwaysFromJSONTyped,
  ListCreatorItemWearablesItemColourwaysToJSON,
} from './ListCreatorItemWearablesItemColourways.ts';

export interface UpdateCreatorItemWearableRequest {
  name?: string;
  description?: string;
  maxSupply?: number | null;
  colourways?: Array<ListCreatorItemWearablesItemColourways>;
  /**
   * Whole COSM.
   */
  priceCosm?: number;
}

export function UpdateCreatorItemWearableRequestFromJSON(json: any): UpdateCreatorItemWearableRequest {
  return UpdateCreatorItemWearableRequestFromJSONTyped(json, false);
}

export function UpdateCreatorItemWearableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCreatorItemWearableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'colourways': !exists(json, 'colourways') ? undefined : ((json['colourways'] as Array<any>).map(ListCreatorItemWearablesItemColourwaysFromJSON)),
    'priceCosm': !exists(json, 'priceCosm') ? undefined : json['priceCosm'],
  };
}

export function UpdateCreatorItemWearableRequestToJSON(value?: UpdateCreatorItemWearableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'maxSupply': value.maxSupply,
    'colourways': value.colourways === undefined ? undefined : ((value.colourways as Array<any>).map(ListCreatorItemWearablesItemColourwaysToJSON)),
    'priceCosm': value.priceCosm,
  };
}

