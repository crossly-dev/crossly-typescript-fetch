export interface CreateProductFeedCopyResponseCreatedSettings {
	/**
	 * Brand to send when a listing has none. Google and Meta both want a brand;
	 * a shop's own goods are legitimately branded with the shop name.
	 */
	fallbackBrand?: string | null;
	/** Prefix added to every item id, so two feeds into one catalogue cannot collide. */
	idPrefix?: string | null;
	/** Per output column: where its value comes from (absent column = Crossly's own mapping). */
	fieldMap?: { [key: string]: any; } | null;
	/** Google product category id sent when none can be derived from the listing's category. */
	defaultGoogleCategory?: string | null;
	/** Generic CSV / JSON / RSS feeds: which columns, in order (absent = all). */
	columns?: Array<string> | null;
	/** ISO 4217 currency the prices are sent in (converted at the daily rate). Absent = USD, no conversion. */
	currency?: string | null;
	/** ISO 3166-1 alpha-2 country the feed targets (shipping rows default to it). */
	targetCountry?: string | null;
	/** BCP 47 language of the content ("en", "en-GB"); generic RSS/Atom/JSON carry it. */
	language?: string | null;
	/** Flat shipping rates to state per item. */
	shipping?: Array<{ [key: string]: any; }> | null;
	/** Image choice. */
	images?: { [key: string]: any; } | null;
	/** UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}. */
	utm?: { [key: string]: any; } | null;
	/** Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once). */
	rotationGraceHours?: number | null;
}
export function CreateProductFeedCopyResponseCreatedSettingsFromJSON(json: any): CreateProductFeedCopyResponseCreatedSettings {
	return CreateProductFeedCopyResponseCreatedSettingsFromJSONTyped(json, false);
}
export function CreateProductFeedCopyResponseCreatedSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreatedSettings {
	if (json == null) return json;
	return {
		'fallbackBrand': json['fallbackBrand'] ?? undefined,
		'idPrefix': json['idPrefix'] ?? undefined,
		'fieldMap': json['fieldMap'] ?? undefined,
		'defaultGoogleCategory': json['defaultGoogleCategory'] ?? undefined,
		'columns': json['columns'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'targetCountry': json['targetCountry'] ?? undefined,
		'language': json['language'] ?? undefined,
		'shipping': json['shipping'] ?? undefined,
		'images': json['images'] ?? undefined,
		'utm': json['utm'] ?? undefined,
		'rotationGraceHours': json['rotationGraceHours'] ?? undefined,
	};
}
export function CreateProductFeedCopyResponseCreatedSettingsToJSON(value?: CreateProductFeedCopyResponseCreatedSettings | null): any {
	if (value == null) return value;
	return {
		'fallbackBrand': value.fallbackBrand,
		'idPrefix': value.idPrefix,
		'fieldMap': value.fieldMap,
		'defaultGoogleCategory': value.defaultGoogleCategory,
		'columns': value.columns,
		'currency': value.currency,
		'targetCountry': value.targetCountry,
		'language': value.language,
		'shipping': value.shipping,
		'images': value.images,
		'utm': value.utm,
		'rotationGraceHours': value.rotationGraceHours,
	};
}
