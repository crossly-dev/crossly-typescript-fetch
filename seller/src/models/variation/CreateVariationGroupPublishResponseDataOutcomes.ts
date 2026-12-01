export interface CreateVariationGroupPublishResponseDataOutcomes {
	platform: string;
	mode: CreateVariationGroupPublishResponseDataOutcomesModeEnum;
	ok: boolean;
	/**
	 * The marketplace listing id — the GROUP's on a grouped platform, absent
	 * on a separate one where each option has its own.
	 */
	listingId?: string | null;
	/** Dispatcher job ids, on the separate path. */
	jobIds?: Array<string> | null;
	/**
	 * Grouped: every option that went live, with its own id on the platform. publishGroupToPlatform records one
	 * platform_listings row per entry (variation-publish-members.ts), so a sale or delist acts on that option.
	 */
	members?: Array<{ [key: string]: any; }> | null;
	/** Grouped: options that did not go live. Reported in `warnings`; the live ones are still recorded. */
	failed?: Array<{ [key: string]: any; }> | null;
	/**
	 * Grouped: work that needs the option rows to exist (a POS stock base, markPosPushed), run right after they are
	 * recorded. Returns warnings for the seller; must not throw for one option.
	 */
	afterRecorded?: { [key: string]: any; } | null;
	/**
	 * The publisher tracks its options itself, not as platform_listings rows (Crossly: crossly_listing_variants with
	 * the member listing id, variation-publish-crossly.ts), so no `members` is not a gap.
	 */
	ownOptionRows?: boolean | null;
	warnings: Array<string>;
	error?: string | null;
}
export enum CreateVariationGroupPublishResponseDataOutcomesModeEnum {
	Separate = 'separate',
	Grouped = 'grouped'
}
export function CreateVariationGroupPublishResponseDataOutcomesFromJSON(json: any): CreateVariationGroupPublishResponseDataOutcomes {
	return CreateVariationGroupPublishResponseDataOutcomesFromJSONTyped(json, false);
}
export function CreateVariationGroupPublishResponseDataOutcomesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishResponseDataOutcomes {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'mode': json['mode'],
		'ok': json['ok'],
		'listingId': json['listingId'] ?? undefined,
		'jobIds': json['jobIds'] ?? undefined,
		'members': json['members'] ?? undefined,
		'failed': json['failed'] ?? undefined,
		'afterRecorded': json['afterRecorded'] ?? undefined,
		'ownOptionRows': json['ownOptionRows'] ?? undefined,
		'warnings': json['warnings'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateVariationGroupPublishResponseDataOutcomesToJSON(value?: CreateVariationGroupPublishResponseDataOutcomes | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'mode': value.mode,
		'ok': value.ok,
		'listingId': value.listingId,
		'jobIds': value.jobIds,
		'members': value.members,
		'failed': value.failed,
		'afterRecorded': value.afterRecorded,
		'ownOptionRows': value.ownOptionRows,
		'warnings': value.warnings,
		'error': value.error,
	};
}
