export interface GetPublicTemplateResponseTemplate {
	id: string;
	scope: string;
	name: string;
	notes?: string | null;
	description?: string | null;
	descriptionVariants?: Array<string> | null;
	title?: string | null;
	titleVariants?: Array<string> | null;
	brand?: string | null;
	condition?: string | null;
	color?: string | null;
	material?: string | null;
	size?: string | null;
	sizeSystem?: string | null;
	weightOz?: number | null;
	department?: string | null;
	gender?: string | null;
	style?: string | null;
	pattern?: string | null;
	itemType?: string | null;
	tags?: Array<string> | null;
	createdAt: Date;
}
export function GetPublicTemplateResponseTemplateFromJSON(json: any): GetPublicTemplateResponseTemplate {
	return GetPublicTemplateResponseTemplateFromJSONTyped(json, false);
}
export function GetPublicTemplateResponseTemplateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicTemplateResponseTemplate {
	if (json == null) return json;
	return {
		'id': json['id'],
		'scope': json['scope'],
		'name': json['name'],
		'notes': json['notes'] ?? undefined,
		'description': json['description'] ?? undefined,
		'descriptionVariants': json['descriptionVariants'] ?? undefined,
		'title': json['title'] ?? undefined,
		'titleVariants': json['titleVariants'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'color': json['color'] ?? undefined,
		'material': json['material'] ?? undefined,
		'size': json['size'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetPublicTemplateResponseTemplateToJSON(value?: GetPublicTemplateResponseTemplate | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'scope': value.scope,
		'name': value.name,
		'notes': value.notes,
		'description': value.description,
		'descriptionVariants': value.descriptionVariants,
		'title': value.title,
		'titleVariants': value.titleVariants,
		'brand': value.brand,
		'condition': value.condition,
		'color': value.color,
		'material': value.material,
		'size': value.size,
		'sizeSystem': value.sizeSystem,
		'weightOz': value.weightOz,
		'department': value.department,
		'gender': value.gender,
		'style': value.style,
		'pattern': value.pattern,
		'itemType': value.itemType,
		'tags': value.tags,
		'createdAt': (value.createdAt.toISOString()),
	};
}
