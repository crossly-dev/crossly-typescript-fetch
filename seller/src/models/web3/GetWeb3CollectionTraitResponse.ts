import { GetWeb3CollectionTraitResponseTraits, GetWeb3CollectionTraitResponseTraitsFromJSON, GetWeb3CollectionTraitResponseTraitsToJSON } from './GetWeb3CollectionTraitResponseTraits.ts';
export interface GetWeb3CollectionTraitResponse {
	total?: number | null;
	traits: Array<GetWeb3CollectionTraitResponseTraits>;
}
export function GetWeb3CollectionTraitResponseFromJSON(json: any): GetWeb3CollectionTraitResponse {
	return GetWeb3CollectionTraitResponseFromJSONTyped(json, false);
}
export function GetWeb3CollectionTraitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionTraitResponse {
	if (json == null) return json;
	return {
		'total': json['total'] ?? undefined,
		'traits': ((json['traits'] as Array<any>).map(GetWeb3CollectionTraitResponseTraitsFromJSON)),
	};
}
export function GetWeb3CollectionTraitResponseToJSON(value?: GetWeb3CollectionTraitResponse | null): any {
	if (value == null) return value;
	return {
		'total': value.total,
		'traits': ((value.traits as Array<any>).map(GetWeb3CollectionTraitResponseTraitsToJSON)),
	};
}
