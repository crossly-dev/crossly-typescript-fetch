export interface UpdateSpatialSceneShopLayoutResponseDataSections {
	/** Stable id, `[a-z0-9-]{1,16}`. Pins and signs key on it. */
	id: string;
	/** The display apparatus: a space profile slug (`sneakers`, `cards_graded`, `*` …). */
	profile: string;
	/** Where the seller stood it. Absent = laid out automatically. */
	position?: Array<number> | null;
	rotationY?: number | null;
	/** A sign over it, ≤ 40 chars. Absent = the profile's label. */
	sign?: string | null;
	/** Shown to visitors? A hidden section keeps its stock off the floor. */
	hidden?: boolean | null;
	/**
	 * How many units (cases, bays, pages) it stands with, at least; absent = as many as its stock needs.
	 * Set from the showroom organizer so an empty display has slots to fill (shared showroom/).
	 */
	units?: number | null;
	/** The holder model it stands as (showroom/fixtures.ts FIXTURE_HOLDERS); absent = its type's free holder. */
	holder?: string | null;
}
export function UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSON(json: any): UpdateSpatialSceneShopLayoutResponseDataSections {
	return UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSONTyped(json, false);
}
export function UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutResponseDataSections {
	if (json == null) return json;
	return {
		'id': json['id'],
		'profile': json['profile'],
		'position': json['position'] ?? undefined,
		'rotationY': json['rotationY'] ?? undefined,
		'sign': json['sign'] ?? undefined,
		'hidden': json['hidden'] ?? undefined,
		'units': json['units'] ?? undefined,
		'holder': json['holder'] ?? undefined,
	};
}
export function UpdateSpatialSceneShopLayoutResponseDataSectionsToJSON(value?: UpdateSpatialSceneShopLayoutResponseDataSections | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'profile': value.profile,
		'position': value.position,
		'rotationY': value.rotationY,
		'sign': value.sign,
		'hidden': value.hidden,
		'units': value.units,
		'holder': value.holder,
	};
}
