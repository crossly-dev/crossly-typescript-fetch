export interface CreateWeb3PhygitalResponsePhygitalItem {
	id: string;
	title?: string | null;
	imageUrl?: string | null;
}
export function CreateWeb3PhygitalResponsePhygitalItemFromJSON(json: any): CreateWeb3PhygitalResponsePhygitalItem {
	return CreateWeb3PhygitalResponsePhygitalItemFromJSONTyped(json, false);
}
export function CreateWeb3PhygitalResponsePhygitalItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponsePhygitalItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function CreateWeb3PhygitalResponsePhygitalItemToJSON(value?: CreateWeb3PhygitalResponsePhygitalItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
	};
}
