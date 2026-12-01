export interface ListMeTemplatesItem {
	id: string;
	brand?: string | null;
	name: string;
	createdAt: Date;
	updatedAt: Date;
	userId: string;
	description?: string | null;
	notes?: string | null;
	isDefault: boolean;
	condition?: string | null;
	size?: string | null;
	material?: string | null;
	style?: string | null;
	pattern?: string | null;
	department?: string | null;
	gender?: string | null;
	itemType?: string | null;
	sizeSystem?: string | null;
	color?: string | null;
	tags?: Array<string> | null;
	sortOrder: number;
	weightOz?: number | null;
	title?: string | null;
	scope: string;
	descriptionVariants?: Array<string> | null;
	titleVariants?: Array<string> | null;
	defaultForCategory?: string | null;
	defaultForAll: boolean;
	shareToken?: string | null;
}
export function ListMeTemplatesItemFromJSON(json: any): ListMeTemplatesItem {
	return ListMeTemplatesItemFromJSONTyped(json, false);
}
export function ListMeTemplatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMeTemplatesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'brand': json['brand'] ?? undefined,
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'description': json['description'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'isDefault': json['isDefault'],
		'condition': json['condition'] ?? undefined,
		'size': json['size'] ?? undefined,
		'material': json['material'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'color': json['color'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'sortOrder': json['sortOrder'],
		'weightOz': json['weightOz'] ?? undefined,
		'title': json['title'] ?? undefined,
		'scope': json['scope'],
		'descriptionVariants': json['descriptionVariants'] ?? undefined,
		'titleVariants': json['titleVariants'] ?? undefined,
		'defaultForCategory': json['defaultForCategory'] ?? undefined,
		'defaultForAll': json['defaultForAll'],
		'shareToken': json['shareToken'] ?? undefined,
	};
}
export function ListMeTemplatesItemToJSON(value?: ListMeTemplatesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'brand': value.brand,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'description': value.description,
		'notes': value.notes,
		'isDefault': value.isDefault,
		'condition': value.condition,
		'size': value.size,
		'material': value.material,
		'style': value.style,
		'pattern': value.pattern,
		'department': value.department,
		'gender': value.gender,
		'itemType': value.itemType,
		'sizeSystem': value.sizeSystem,
		'color': value.color,
		'tags': value.tags,
		'sortOrder': value.sortOrder,
		'weightOz': value.weightOz,
		'title': value.title,
		'scope': value.scope,
		'descriptionVariants': value.descriptionVariants,
		'titleVariants': value.titleVariants,
		'defaultForCategory': value.defaultForCategory,
		'defaultForAll': value.defaultForAll,
		'shareToken': value.shareToken,
	};
}
