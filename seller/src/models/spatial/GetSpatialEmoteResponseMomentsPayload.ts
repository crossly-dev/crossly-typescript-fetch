export interface GetSpatialEmoteResponseMomentsPayload {
	title: string;
	imageUrl?: string | null;
	/** slab_flip: the grade as printed on the label ("PSA 10"). */
	grade?: string | null;
	/** handshake: the other trader's display name, when they chose to be named. */
	partner?: string | null;
}
export function GetSpatialEmoteResponseMomentsPayloadFromJSON(json: any): GetSpatialEmoteResponseMomentsPayload {
	return GetSpatialEmoteResponseMomentsPayloadFromJSONTyped(json, false);
}
export function GetSpatialEmoteResponseMomentsPayloadFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponseMomentsPayload {
	if (json == null) return json;
	return {
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'partner': json['partner'] ?? undefined,
	};
}
export function GetSpatialEmoteResponseMomentsPayloadToJSON(value?: GetSpatialEmoteResponseMomentsPayload | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'partner': value.partner,
	};
}
