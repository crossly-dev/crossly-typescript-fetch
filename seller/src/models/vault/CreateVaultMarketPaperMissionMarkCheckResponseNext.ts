export interface CreateVaultMarketPaperMissionMarkCheckResponseNext {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
}
export function CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSON(json: any): CreateVaultMarketPaperMissionMarkCheckResponseNext {
	return CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSONTyped(json, false);
}
export function CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperMissionMarkCheckResponseNext {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function CreateVaultMarketPaperMissionMarkCheckResponseNextToJSON(value?: CreateVaultMarketPaperMissionMarkCheckResponseNext | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
	};
}
