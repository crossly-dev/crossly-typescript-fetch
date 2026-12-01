export interface GetGameHuntBuildResponseDataPlace {
	kind: string;
	name: string;
	slug?: string | null;
	sceneId: string;
}
export function GetGameHuntBuildResponseDataPlaceFromJSON(json: any): GetGameHuntBuildResponseDataPlace {
	return GetGameHuntBuildResponseDataPlaceFromJSONTyped(json, false);
}
export function GetGameHuntBuildResponseDataPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataPlace {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'slug': json['slug'] ?? undefined,
		'sceneId': json['sceneId'],
	};
}
export function GetGameHuntBuildResponseDataPlaceToJSON(value?: GetGameHuntBuildResponseDataPlace | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'slug': value.slug,
		'sceneId': value.sceneId,
	};
}
