export interface ListSpatialSceneMovementsItem {
	id: string;
	at: string;
	kind: string;
	source: string;
	quantity: number;
	itemId: string;
	unitId?: string | null;
	title?: string | null;
	fromNodeId?: string | null;
	toNodeId?: string | null;
	fromCode?: string | null;
	toCode?: string | null;
	/**
	 * NULL when nothing human did it, OR when attribution is redacted for this
	 * caller. `actorsRedacted` on the payload distinguishes the two.
	 */
	actorId?: string | null;
}
export function ListSpatialSceneMovementsItemFromJSON(json: any): ListSpatialSceneMovementsItem {
	return ListSpatialSceneMovementsItemFromJSONTyped(json, false);
}
export function ListSpatialSceneMovementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneMovementsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
		'kind': json['kind'],
		'source': json['source'],
		'quantity': json['quantity'],
		'itemId': json['itemId'],
		'unitId': json['unitId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'fromNodeId': json['fromNodeId'] ?? undefined,
		'toNodeId': json['toNodeId'] ?? undefined,
		'fromCode': json['fromCode'] ?? undefined,
		'toCode': json['toCode'] ?? undefined,
		'actorId': json['actorId'] ?? undefined,
	};
}
export function ListSpatialSceneMovementsItemToJSON(value?: ListSpatialSceneMovementsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
		'kind': value.kind,
		'source': value.source,
		'quantity': value.quantity,
		'itemId': value.itemId,
		'unitId': value.unitId,
		'title': value.title,
		'fromNodeId': value.fromNodeId,
		'toNodeId': value.toNodeId,
		'fromCode': value.fromCode,
		'toCode': value.toCode,
		'actorId': value.actorId,
	};
}
