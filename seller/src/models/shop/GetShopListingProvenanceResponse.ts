import { exists, mapValues } from '../../runtime.ts';
import {
  GetShopListingProvenanceResponseProvenance,
  GetShopListingProvenanceResponseProvenanceFromJSON,
  GetShopListingProvenanceResponseProvenanceFromJSONTyped,
  GetShopListingProvenanceResponseProvenanceToJSON,
} from './GetShopListingProvenanceResponseProvenance.ts';

export interface GetShopListingProvenanceResponse {
  provenance?: GetShopListingProvenanceResponseProvenance | null;
}

export function GetShopListingProvenanceResponseFromJSON(json: any): GetShopListingProvenanceResponse {
  return GetShopListingProvenanceResponseFromJSONTyped(json, false);
}

export function GetShopListingProvenanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopListingProvenanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provenance': !exists(json, 'provenance') ? undefined : GetShopListingProvenanceResponseProvenanceFromJSON(json['provenance']),
  };
}

export function GetShopListingProvenanceResponseToJSON(value?: GetShopListingProvenanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provenance': GetShopListingProvenanceResponseProvenanceToJSON(value.provenance),
  };
}

