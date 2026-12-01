export interface CreateWorldOutfitResponseDataPresetAppearance {
	skin: string;
	hair: string;
	hairColour: string;
	eyes: string;
	build: string;
	/** Face presets (BROW_STYLES, MOUTH_RESTS). Optional: a look saved before they existed is the defaults. */
	brows?: string | null;
	mouth?: string | null;
	/** A body shape (BODY_SHAPES). Optional, like the face presets. */
	shape?: string | null;
	/**
	 * The basic outfit (basic-wardrobe.ts): what this person wears in every
	 * slot nothing they own fills. Absent means never chosen -- the client
	 * seeds one (`outfitFor`) and keeps it, so nobody stands bare and a crowd
	 * of newcomers is not one outfit repeated.
	 */
	outfit?: { [key: string]: any; } | null;
}
export function CreateWorldOutfitResponseDataPresetAppearanceFromJSON(json: any): CreateWorldOutfitResponseDataPresetAppearance {
	return CreateWorldOutfitResponseDataPresetAppearanceFromJSONTyped(json, false);
}
export function CreateWorldOutfitResponseDataPresetAppearanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitResponseDataPresetAppearance {
	if (json == null) return json;
	return {
		'skin': json['skin'],
		'hair': json['hair'],
		'hairColour': json['hairColour'],
		'eyes': json['eyes'],
		'build': json['build'],
		'brows': json['brows'] ?? undefined,
		'mouth': json['mouth'] ?? undefined,
		'shape': json['shape'] ?? undefined,
		'outfit': json['outfit'] ?? undefined,
	};
}
export function CreateWorldOutfitResponseDataPresetAppearanceToJSON(value?: CreateWorldOutfitResponseDataPresetAppearance | null): any {
	if (value == null) return value;
	return {
		'skin': value.skin,
		'hair': value.hair,
		'hairColour': value.hairColour,
		'eyes': value.eyes,
		'build': value.build,
		'brows': value.brows,
		'mouth': value.mouth,
		'shape': value.shape,
		'outfit': value.outfit,
	};
}
