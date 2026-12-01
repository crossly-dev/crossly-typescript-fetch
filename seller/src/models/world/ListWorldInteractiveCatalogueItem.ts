export interface ListWorldInteractiveCatalogueItem {
	/** The piece model a layout stores. */
	model: string;
	decorValue: string;
	source: ListWorldInteractiveCatalogueItemSourceEnum;
	name: string;
	blurb?: string | null;
	size: Array<number>;
	fallbackMesh: string;
	/** The SKU that sells it, when it is on sale (COSM for creator designs). */
	cosmeticId?: string | null;
	/** Creator designs: the approved version every copy runs. */
	version?: number | null;
}
export enum ListWorldInteractiveCatalogueItemSourceEnum {
	Creator = 'creator',
	FirstParty = 'first_party'
}
export function ListWorldInteractiveCatalogueItemFromJSON(json: any): ListWorldInteractiveCatalogueItem {
	return ListWorldInteractiveCatalogueItemFromJSONTyped(json, false);
}
export function ListWorldInteractiveCatalogueItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveCatalogueItem {
	if (json == null) return json;
	return {
		'model': json['model'],
		'decorValue': json['decorValue'],
		'source': json['source'],
		'name': json['name'],
		'blurb': json['blurb'] ?? undefined,
		'size': json['size'],
		'fallbackMesh': json['fallbackMesh'],
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'version': json['version'] ?? undefined,
	};
}
export function ListWorldInteractiveCatalogueItemToJSON(value?: ListWorldInteractiveCatalogueItem | null): any {
	if (value == null) return value;
	return {
		'model': value.model,
		'decorValue': value.decorValue,
		'source': value.source,
		'name': value.name,
		'blurb': value.blurb,
		'size': value.size,
		'fallbackMesh': value.fallbackMesh,
		'cosmeticId': value.cosmeticId,
		'version': value.version,
	};
}
