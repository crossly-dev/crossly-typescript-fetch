import { exists } from '../../runtime.ts';
import { GetShopListingProvenanceResponseProvenance, GetShopListingProvenanceResponseProvenanceFromJSON, GetShopListingProvenanceResponseProvenanceToJSON } from './GetShopListingProvenanceResponseProvenance.ts';
export interface GetShopListingProvenanceResponse {
	provenance?: GetShopListingProvenanceResponseProvenance | null;
}
export function GetShopListingProvenanceResponseFromJSON(json: any): GetShopListingProvenanceResponse {
	return GetShopListingProvenanceResponseFromJSONTyped(json, false);
}
export function GetShopListingProvenanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopListingProvenanceResponse {
	if (json == null) return json;
	return {
		'provenance': !exists(json, 'provenance') ? undefined : GetShopListingProvenanceResponseProvenanceFromJSON(json['provenance']),
	};
}
export function GetShopListingProvenanceResponseToJSON(value?: GetShopListingProvenanceResponse | null): any {
	if (value == null) return value;
	return {
		'provenance': GetShopListingProvenanceResponseProvenanceToJSON(value.provenance),
	};
}
