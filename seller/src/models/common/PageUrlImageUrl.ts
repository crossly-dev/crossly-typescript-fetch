export interface PageUrlImageUrl {
	pageUrl: string;
	imageUrl: string;
}
export function PageUrlImageUrlFromJSON(json: any): PageUrlImageUrl {
	return PageUrlImageUrlFromJSONTyped(json, false);
}
export function PageUrlImageUrlFromJSONTyped(json: any, ignoreDiscriminator: boolean): PageUrlImageUrl {
	if (json == null) return json;
	return {
		'pageUrl': json['pageUrl'],
		'imageUrl': json['imageUrl'],
	};
}
export function PageUrlImageUrlToJSON(value?: PageUrlImageUrl | null): any {
	if (value == null) return value;
	return {
		'pageUrl': value.pageUrl,
		'imageUrl': value.imageUrl,
	};
}
