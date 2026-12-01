export interface ListMileagePlacesItem {
	lat?: number | null;
	lng?: number | null;
	id: string;
	name: string;
	createdAt: Date;
	updatedAt: Date;
	userId: string;
	isHome: boolean;
	address?: string | null;
}
export function ListMileagePlacesItemFromJSON(json: any): ListMileagePlacesItem {
	return ListMileagePlacesItemFromJSONTyped(json, false);
}
export function ListMileagePlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMileagePlacesItem {
	if (json == null) return json;
	return {
		'lat': json['lat'] ?? undefined,
		'lng': json['lng'] ?? undefined,
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'isHome': json['isHome'],
		'address': json['address'] ?? undefined,
	};
}
export function ListMileagePlacesItemToJSON(value?: ListMileagePlacesItem | null): any {
	if (value == null) return value;
	return {
		'lat': value.lat,
		'lng': value.lng,
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'isHome': value.isHome,
		'address': value.address,
	};
}
