export interface ListNeighbourhoodsItemAnchor {
	kind: string;
	label: string;
}
export function ListNeighbourhoodsItemAnchorFromJSON(json: any): ListNeighbourhoodsItemAnchor {
	return ListNeighbourhoodsItemAnchorFromJSONTyped(json, false);
}
export function ListNeighbourhoodsItemAnchorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNeighbourhoodsItemAnchor {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'label': json['label'],
	};
}
export function ListNeighbourhoodsItemAnchorToJSON(value?: ListNeighbourhoodsItemAnchor | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'label': value.label,
	};
}
