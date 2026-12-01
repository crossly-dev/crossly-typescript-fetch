export interface GetWorldExperienceShowcaseResponseDataShowcase {
	id: string;
	title: string;
	price: string;
	imageUrl?: string | null;
	href: string;
}
export function GetWorldExperienceShowcaseResponseDataShowcaseFromJSON(json: any): GetWorldExperienceShowcaseResponseDataShowcase {
	return GetWorldExperienceShowcaseResponseDataShowcaseFromJSONTyped(json, false);
}
export function GetWorldExperienceShowcaseResponseDataShowcaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponseDataShowcase {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'price': json['price'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'href': json['href'],
	};
}
export function GetWorldExperienceShowcaseResponseDataShowcaseToJSON(value?: GetWorldExperienceShowcaseResponseDataShowcase | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'price': value.price,
		'imageUrl': value.imageUrl,
		'href': value.href,
	};
}
